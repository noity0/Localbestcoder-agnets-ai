import crypto from 'crypto';

interface CacheEntry {
  text: string;
  model: string;
  thinkingLevel: string;
  createdAt: number;
  hits: number;
}

const MAX_CACHE_ENTRIES = 200;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const responseCache = new Map<string, CacheEntry>();

const modelCooldowns = new Map<string, { until: number; reason: string; lastLatencyMs?: number }>();

export function buildQuotaCacheKey(params: {
  model: string;
  thinkingLevel: string;
  prompt: string;
  systemInstruction?: string;
  enableSearch?: boolean;
  historyCount: number;
}): string {
  const h = crypto.createHash('sha256');
  h.update(params.model);
  h.update('|');
  h.update(params.thinkingLevel);
  h.update('|');
  h.update(String(Boolean(params.enableSearch)));
  h.update('|');
  h.update(String(params.historyCount));
  h.update('|');
  h.update((params.systemInstruction || '').slice(0, 800));
  h.update('|');
  h.update(params.prompt.trim().toLowerCase());
  return h.digest('hex');
}

export function getCachedResponse(key: string): CacheEntry | undefined {
  const entry = responseCache.get(key);
  if (!entry) return undefined;
  if (Date.now() - entry.createdAt > CACHE_TTL_MS) {
    responseCache.delete(key);
    return undefined;
  }
  entry.hits += 1;
  // Refresh LRU position
  responseCache.delete(key);
  responseCache.set(key, entry);
  return entry;
}

export function setCachedResponse(
  key: string,
  text: string,
  model: string,
  thinkingLevel: string
) {
  if (!text || text.length > 25_000) return;
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, {
    text,
    model,
    thinkingLevel,
    createdAt: Date.now(),
    hits: 0,
  });
}

export function recordModelCooldown(model: string, durationMs: number, reason: string) {
  modelCooldowns.set(model, {
    until: Date.now() + Math.min(Math.max(durationMs, 5_000), 120_000),
    reason: reason.slice(0, 200),
  });
}

export function recordModelLatency(model: string, latencyMs: number) {
  const existing = modelCooldowns.get(model);
  modelCooldowns.set(model, {
    until: existing && existing.until > Date.now() ? existing.until : 0,
    reason: existing && existing.until > Date.now() ? existing.reason : '',
    lastLatencyMs: latencyMs,
  });
}

export function isModelInCooldown(model: string): { cooling: boolean; remainingSec: number; reason: string } {
  const entry = modelCooldowns.get(model);
  if (!entry || entry.until <= Date.now()) {
    return { cooling: false, remainingSec: 0, reason: '' };
  }
  return {
    cooling: true,
    remainingSec: Math.ceil((entry.until - Date.now()) / 1000),
    reason: entry.reason,
  };
}

export function getQuotaCacheStats() {
  let totalHits = 0;
  for (const e of responseCache.values()) {
    totalHits += e.hits;
  }
  return {
    entries: responseCache.size,
    totalHits,
    ttlMinutes: CACHE_TTL_MS / 60_000,
    cooldowns: Array.from(modelCooldowns.entries())
      .filter(([, v]) => v.until > Date.now())
      .map(([model, v]) => ({
        model,
        remainingSec: Math.ceil((v.until - Date.now()) / 1000),
        reason: v.reason,
      })),
  };
}
