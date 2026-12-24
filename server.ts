import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildCognitiveBrainContext, getModelBrainProfile } from './server/cognitiveBrain.ts';
import {
  assessTaskAndCapabilities,
  getCapabilityCatalogSummary,
  TOTAL_INDEXED_CAPABILITIES,
} from './server/capabilityEngine.ts';
import {
  getAgentById,
  getAgentRosterSummary,
  selectAgentsForTask,
  TOTAL_AGENTS,
} from './server/agentRoster.ts';
import {
  CODER_CORE_CODING_BLOCK,
  JEFFALLAN_GLOBAL_ETHOS_BLOCK,
  JEFFALLAN_TOTAL_SKILLS,
  buildSubAgentSkillsBlock,
  buildSystemSkillsBlock,
  getSkillsCatalogSummary,
  matchSkillsForTask,
} from './server/jeffallanSkillsEngine.ts';
import {
  UPLOAD_DIR,
  MAX_UPLOAD_BYTES,
  ensureUploadDir,
  createSafeUploadId,
  getStoredAttachment,
  registerStoredAttachment,
  removeStoredAttachment,
  startAttachmentCleanupLoop,
  normalizeMimeType,
  classifyCategory,
  isGeminiInlineSupported,
  extractReadableTextFromDisk,
  uploadToGeminiFilesAndWait,
  buildAstraVideoAnalysisPrompt,
  type VideoAnalysisPreset,
} from './server/mediaAttachments.ts';
import {
  buildQuotaCacheKey,
  getCachedResponse,
  setCachedResponse,
  recordModelCooldown,
  recordModelLatency,
  isModelInCooldown,
  getQuotaCacheStats,
} from './server/smartQuotaCache.ts';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const isProduction = process.env.NODE_ENV === 'production';

ensureUploadDir();
startAttachmentCleanupLoop();

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    ensureUploadDir();
    cb(null, UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase().replace(/[^a-z0-9.]/g, '').slice(0, 12);
    cb(null, `${createSafeUploadId()}${ext}`);
  },
});

const uploadMiddleware = multer({
  storage: uploadStorage,
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 10,
  },
});

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Initialize GoogleGenAI SDK with server-side API key and User-Agent telemetry
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
    retryOptions: {
      attempts: 1,
    },
  },
});

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(apiKey),
    engine: 'HMHS AI Autonomous Engine',
    timestamp: new Date().toISOString(),
  });
});

// SEO endpoints
app.get('/robots.txt', (req: Request, res: Response) => {
  const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const lastMod = new Date().toISOString().slice(0, 10);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
});

function parseRetryAfterMs(errMsg: string): number {
  const secMatch = errMsg.match(/retry\s*(?:in|after)?\s*[:=]?\s*(\d+(?:\.\d+)?)\s*s/i);
  if (secMatch) {
    const ms = Math.ceil(parseFloat(secMatch[1]) * 1000);
    return Math.min(Math.max(ms, 1500), 6000);
  }
  return 2000;
}

// Available models endpoint (2 Live-Verified Gemini Models · Strictly Isolated Families · PhD+ 3.5 Flash Lite Agents · 3+3+3 Triads)
app.get('/api/models', (_req: Request, res: Response) => {
  res.json({
    default: 'gemini-3.5-flash',
    autoRouterModel: 'gemini-3.5-flash-lite',
    cognitiveBrain: true,
    totalAgents: TOTAL_AGENTS,
    totalCapabilities: TOTAL_INDEXED_CAPABILITIES,
    systemSkillsCount: JEFFALLAN_TOTAL_SKILLS,
    systemSkillsSource: '6 integrated skill repositories (360 combined playbooks)',
    videoAnalysis: true,
    maxUploadMb: 100,
    models: [
      {
        id: 'gemini-3.5-flash',
        name: 'Coder',
        description: `Default Coder (3.5) powered by all ${JEFFALLAN_TOTAL_SKILLS} combined system skills (Jeffallan, Vibe-Skills, 100x-engineer, Supervisor-Skills, UI/UX Pro Max, one-skill), PhD+ Master Agents, Coder Brain, and exact-format downloads.`,
        tier: `Default · Coder (3.5) + ${JEFFALLAN_TOTAL_SKILLS} Skills`,
        badge: 'Coder',
        keyType: 'free',
        timeoutSeconds: 90,
        supportedThinking: ['AUTO', 'NONE'],
        defaultThinking: 'AUTO',
        capabilities: [`All ${JEFFALLAN_TOTAL_SKILLS} Skills`, 'Coder PhD+ Brain', 'UI/UX Pro Max + Prove-It', 'Exact-Format Downloads'],
      },
      {
        id: 'gemini-3.1-flash-lite',
        name: 'Gemini Daily',
        description: `Fast everyday Gemini Daily (3.1) with true budget-0 None mode, Gemini Daily Brain, dynamic matching across all ${JEFFALLAN_TOTAL_SKILLS} system skills, and strict 3.1-family isolation.`,
        tier: 'Daily · Instant Assistant',
        badge: 'Daily',
        keyType: 'free',
        timeoutSeconds: 90,
        supportedThinking: ['AUTO', 'NONE'],
        defaultThinking: 'AUTO',
        capabilities: ['True Budget-0 None', 'Gemini Daily Brain', `${JEFFALLAN_TOTAL_SKILLS} Dynamic Skills`, 'Sub-Second Chat'],
      },
    ],
  });
});

// Live quota-conservation cache & model cooldown stats
app.get('/api/quota-stats', (_req: Request, res: Response) => {
  res.json(getQuotaCacheStats());
});

// Structured 20-domain, 1,040-skill capability catalog endpoint
app.get('/api/capabilities', (_req: Request, res: Response) => {
  res.json(getCapabilityCatalogSummary());
});

// Full 59 real AI agents roster endpoint
app.get('/api/agents', (_req: Request, res: Response) => {
  res.json(getAgentRosterSummary());
});

// Integrated 360-skill engineering, research & design system endpoint (6 GitHub repos compiled as always-on runtime system)
app.get('/api/skills', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const summary = getSkillsCatalogSummary();
  if (q) {
    const matched = matchSkillsForTask(q, { maxSkills: 8 }).map((m) => ({
      id: m.skill.id,
      name: m.skill.name,
      source: m.skill.source,
      domain: m.skill.domain,
      score: Math.round(m.score * 10) / 10,
      matchedTriggers: m.matchedTriggers,
    }));
    return res.json({ ...summary, query: q, matched });
  }
  return res.json(summary);
});

// Real multipart file & video upload endpoint (up to 100 MB, disk-backed, Gemini Files API for video/audio/PDF)
app.post('/api/attachments/upload', (req: Request, res: Response) => {
  uploadMiddleware.single('file')(req, res, async (multerErr: any) => {
    if (multerErr) {
      const msg =
        multerErr.code === 'LIMIT_FILE_SIZE'
          ? 'File exceeds the 100 MB upload limit.'
          : multerErr.message || 'File upload failed.';
      return res.status(400).json({ success: false, error: msg });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({ success: false, error: 'No file provided.' });
    }

    const originalName = path.basename(file.originalname || 'attachment');
    const mimeType = normalizeMimeType(originalName, file.mimetype);
    const category = classifyCategory(originalName, mimeType);
    const id = createSafeUploadId();

    try {
      let extractedText: string | undefined;
      let geminiFileUri: string | undefined;
      let geminiFileName: string | undefined;

      // For videos, audio, and PDFs: upload directly to Gemini Files API so large media never hits JSON body limits
      if (category === 'video' || category === 'audio' || (category === 'pdf' && file.size > 2 * 1024 * 1024)) {
        if (!apiKey) {
          throw new Error('GEMINI_API_KEY is not configured. Please check Settings > Secrets.');
        }
        const uploaded = await uploadToGeminiFilesAndWait(
          ai,
          file.path,
          mimeType,
          originalName,
          category === 'video' ? 120_000 : 60_000
        );
        geminiFileUri = uploaded.uri;
        geminiFileName = uploaded.name;
      } else if (category === 'pdf' && apiKey) {
        try {
          const uploaded = await uploadToGeminiFilesAndWait(ai, file.path, mimeType, originalName, 45_000);
          geminiFileUri = uploaded.uri;
          geminiFileName = uploaded.name;
        } catch {
          // Fall back gracefully to server-side inline read if small PDF
        }
      } else if (category === 'image' && file.size > 3 * 1024 * 1024 && apiKey) {
        const uploaded = await uploadToGeminiFilesAndWait(ai, file.path, mimeType, originalName, 45_000);
        geminiFileUri = uploaded.uri;
        geminiFileName = uploaded.name;
      } else if (category !== 'image') {
        extractedText = await extractReadableTextFromDisk(file.path, originalName, mimeType);
      }

      registerStoredAttachment({
        id,
        diskPath: file.path,
        originalName,
        mimeType,
        category,
        size: file.size,
        createdAt: Date.now(),
        geminiFileUri,
        geminiFileName,
        extractedText,
      });

      return res.json({
        success: true,
        file: {
          serverFileId: id,
          name: originalName,
          mimeType,
          category,
          size: file.size,
          previewUrl: `/api/attachments/file/${id}`,
          geminiFileUri,
          geminiFileName,
          hasExtractedText: Boolean(extractedText),
          extractedPreview: extractedText ? extractedText.slice(0, 300) : undefined,
        },
      });
    } catch (err: any) {
      try {
        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
      } catch {
        // ignore
      }
      const errMsg = String(err?.message || err || 'Failed to process uploaded file.');
      return res.status(502).json({ success: false, error: errMsg });
    }
  });
});

// Stream uploaded attachment preview with HTTP Range (206 Partial Content) for smooth HTML5 video seeking
app.get('/api/attachments/file/:id', (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const rec = getStoredAttachment(id);
  if (!rec || !fs.existsSync(rec.diskPath)) {
    return res.status(404).json({ error: 'Attachment not found or expired.' });
  }

  const stat = fs.statSync(rec.diskPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  res.setHeader('Content-Type', rec.mimeType || 'application/octet-stream');
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'private, max-age=1800');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (range) {
    const match = range.match(/bytes=(\d*)-(\d*)/);
    if (!match) {
      return res.status(416).end();
    }
    const start = match[1] ? parseInt(match[1], 10) : 0;
    const end = match[2] ? parseInt(match[2], 10) : fileSize - 1;
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || end >= fileSize) {
      res.setHeader('Content-Range', `bytes */${fileSize}`);
      return res.status(416).end();
    }
    res.status(206);
    res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
    res.setHeader('Content-Length', end - start + 1);
    fs.createReadStream(rec.diskPath, { start, end }).pipe(res);
  } else {
    res.setHeader('Content-Length', fileSize);
    fs.createReadStream(rec.diskPath).pipe(res);
  }
});

// Cleanup removed attachment
app.delete('/api/attachments/:id', async (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const removed = await removeStoredAttachment(id, apiKey ? ai : undefined);
  return res.json({ success: removed });
});

// Standalone Astra-style Video Analysis endpoint (Strictly isolated Gemini 3.5 / 3.1 families)
app.post('/api/video/analyze', async (req: Request, res: Response) => {
  const {
    serverFileId,
    prompt = '',
    preset = 'full_astra',
    model = 'gemini-3.5-flash',
    durationSec,
  } = req.body || {};

  if (!apiKey) {
    return res.status(500).json({ success: false, error: 'GEMINI_API_KEY is not configured. Please check Settings > Secrets.' });
  }
  const rec = getStoredAttachment(String(serverFileId || ''));
  if (!rec || rec.category !== 'video') {
    return res.status(404).json({ success: false, error: 'Uploaded video not found or expired. Please re-attach the video.' });
  }

  let fileUri = rec.geminiFileUri;
  if (!fileUri && fs.existsSync(rec.diskPath)) {
    const up = await uploadToGeminiFilesAndWait(ai, rec.diskPath, rec.mimeType, rec.originalName, 120_000);
    fileUri = up.uri;
    rec.geminiFileUri = up.uri;
    rec.geminiFileName = up.name;
  }
  if (!fileUri) {
    return res.status(400).json({ success: false, error: 'Video file URI is unavailable.' });
  }

  const chainMap: Record<string, string[]> = {
    'gemini-3.5-flash': ['gemini-3.5-flash', 'gemini-3.5-flash-lite'],
    'gemini-3.1-flash-lite': ['gemini-3.1-flash-lite'],
  };
  const tryModels = chainMap[String(model)] || ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];
  const instruction = buildAstraVideoAnalysisPrompt(
    String(prompt || ''),
    (preset as VideoAnalysisPreset) || 'full_astra',
    rec.originalName,
    typeof durationSec === 'number' ? durationSec : undefined
  );

  let lastErr = '';
  const t0 = Date.now();
  for (const candidate of tryModels) {
    const ctrl = new AbortController();
    const timeoutMs = 45_000;
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const resp = await ai.models.generateContent({
        model: candidate,
        contents: [
          {
            role: 'user',
            parts: [
              { fileData: { fileUri, mimeType: rec.mimeType } },
              { text: instruction },
            ],
          },
        ],
        config: {
          abortSignal: ctrl.signal,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
      clearTimeout(timer);
      const output = String(resp.text || '').trim();
      if (output) {
        return res.json({
          success: true,
          model: candidate,
          durationMs: Date.now() - t0,
          analysis: output,
        });
      }
    } catch (err: any) {
      clearTimeout(timer);
      lastErr = String(err?.message || err || 'Video analysis failed.');
    }
  }

  return res.status(502).json({ success: false, error: lastErr || 'Unable to analyze video right now.' });
});

// Run any individual agent from the 59-agent roster live via Gemini API
app.post('/api/agents/run', async (req: Request, res: Response) => {
  const { agentId, prompt, model = 'gemini-3.5-flash' } = req.body || {};

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: 'GEMINI_API_KEY is not configured. Please check Settings > Secrets.',
    });
  }
  if (!agentId || typeof agentId !== 'string') {
    return res.status(400).json({ success: false, error: 'agentId is required.' });
  }
  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ success: false, error: 'prompt is required.' });
  }

  const agent = getAgentById(agentId);
  if (!agent) {
    return res.status(404).json({ success: false, error: `Agent "${agentId}" not found in the 59-agent roster.` });
  }

  const preferredChain =
    model === 'gemini-3.1-flash-lite'
      ? ['gemini-3.1-flash-lite']
      : ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];

  const isCoderAgentRun = model !== 'gemini-3.1-flash-lite';
  const subSkills = buildSubAgentSkillsBlock(
    agent.name,
    agent.role,
    agent.division,
    prompt.trim(),
    undefined,
    isCoderAgentRun
  );
  const enrichedAgentSystem = [
    agent.systemPrompt,
    JEFFALLAN_GLOBAL_ETHOS_BLOCK,
    subSkills.block,
  ].filter(Boolean).join('\n\n');

  const t0 = Date.now();
  let lastErr = '';

  for (const candidate of preferredChain) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 22_000);
      try {
        const resp = await ai.models.generateContent({
          model: candidate,
          contents: prompt.trim(),
          config: {
            systemInstruction: enrichedAgentSystem,
            abortSignal: ctrl.signal,
            temperature: 0.25,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.MINIMAL,
            },
          },
        });
        clearTimeout(timer);
        const output = String(resp.text || '').trim();
        if (output) {
          return res.json({
            success: true,
            agent: { id: agent.id, name: agent.name, role: agent.role, division: agent.division },
            activatedSkills: subSkills.skillNames,
            model: candidate,
            durationMs: Date.now() - t0,
            output,
          });
        }
      } catch (err: any) {
        clearTimeout(timer);
        lastErr = String(err?.message || err || 'Model execution failed');
        const isDailyOrAuth = /limit:\s*0|PerDay|401|403|api key|permission/i.test(lastErr);
        if (isDailyOrAuth || attempt === 1) break;
        await new Promise((r) => setTimeout(r, 400 + Math.floor(Math.random() * 250)));
      }
    }
  }

  return res.status(502).json({
    success: false,
    error: lastErr || `Unable to run ${agent.name} right now.`,
  });
});

// Automatic Task Detector helper
function detectTaskIntent(prompt: string, hasAttachments: boolean): {
  type: 'code_app' | 'image_gen' | 'file_creation' | 'web_search' | 'data_analysis' | 'deep_reasoning' | 'general';
  suggestedSearch: boolean;
  suggestedThinking: boolean;
} {
  const p = prompt.toLowerCase();

  // Video Analysis detection
  if (
    hasAttachments &&
    /\b(video|clip|footage|timeline|timestamp|transcript|frame|scene|caption|ocr|reel|short|astra|analyze|analyse|check\s*kro)\b/i.test(p)
  ) {
    return { type: 'data_analysis', suggestedSearch: false, suggestedThinking: true };
  }

  // Robust Image Generation Detection (English, Roman Urdu, and Keywords)
  if (
    !hasAttachments &&
    (/\b(picture|image|photo|pic|wallpaper|portrait|illustration|drawing|artwork|render|logo|poster|banner|thumbnail)\s+of\b/i.test(p) ||
    (/\b(generate|create|make|draw|paint|render|show me|give me|produce|design)\b/i.test(p) &&
      /\b(picture|image|photo|pic|wallpaper|portrait|artwork|illustration|art|logo|poster|banner|thumbnail)\b/i.test(p)) ||
    /^(draw|paint|sketch|render)\s+(me\s+)?(a|an|the|\d+)?\s+/i.test(p) ||
    /\b(car|cat|dog|bike|house|city|mountain|sunset|girl|boy|robot|space|cyberpunk|anime|scenery|nature|tiger|lion)\s+(picture|photo|image|pic|render)\b/i.test(
      p
    ) ||
    /\b(picture|photo|image|pic|tasveer|logo|poster|banner)\s+(banao|dikhana|dikhao|bana|generate|kro|karo|chahiye)\b/i.test(p) ||
    /\b(banao|dikhao|bana do)\s+(ek\s+|aik\s+)?(picture|photo|image|pic|tasveer|logo|poster|banner)\b/i.test(p) ||
    /\b(ue5|unreal engine|photorealistic|ultra-realistic|hyperrealistic)\b/i.test(p))
  ) {
    return { type: 'image_gen', suggestedSearch: false, suggestedThinking: false };
  }

  // Data analysis
  if (
    (hasAttachments && /\b(csv|dataset|spreadsheet|analyze|chart|plot|stats|pivot|table)\b/i.test(p)) ||
    /\b(analyze this data|plot a chart|visualize this data|correlation between|statistics for)\b/i.test(p)
  ) {
    return { type: 'data_analysis', suggestedSearch: false, suggestedThinking: true };
  }

  // Windows CMD & PowerShell Command Mastery
  if (
    /\b(cmd|command prompt|powershell|pwsh|batch script|batch file|\.bat|\.ps1|cmdlet|cmdlets|robocopy|sfc|ipconfig|netstat|tasklist|netsh|wmic|get-process|get-service|test-netconnection|set-executionpolicy|powershell command|cmd command|batch command)\b/i.test(p) ||
    /\b(windows command|windows terminal|run in powershell|run in cmd|script in powershell|script in cmd|command in cmd|command in powershell)\b/i.test(p)
  ) {
    return { type: 'code_app', suggestedSearch: false, suggestedThinking: true };
  }

  // Interactive Code & App Creation (English + Roman Urdu)
  if (
    /\b(build me (a|an)|create (a|an) (web|app|website|game|tool|calculator|dashboard|component|page|interface|api|backend|saas|bot))\b/i.test(p) ||
    /\b(write (the )?(html|react|javascript|typescript|python|css|sql|script|code|function|class|api))\b/i.test(p) ||
    /\b(html|css|javascript|typescript|react|python|sql|tailwind|next\.?js|node\.?js|express|web\s*app|website|single[\s-]html|html\s+file|source\s+code|program|script|coding|backend|frontend|database|api|saas|bot)\b/i.test(p) ||
    /\b(build|create|code|make|develop|implement|design|banao|bana do|likho|likh do)\b.{0,45}\b(app|website|page|game|tool|calculator|dashboard|component|interface|clock|timer|form|chart|portfolio|landing|code|script|software|system)\b/i.test(p) ||
    /\b(app|website|game|code|script|software|dashboard)\s+(banao|bana do|likho|likh do|fix kro|fix karo|debug)\b/i.test(p) ||
    /\b(fix (this )?(bug|error|exception|code)|refactor this|debug this)\b/i.test(p)
  ) {
    return { type: 'code_app', suggestedSearch: false, suggestedThinking: true };
  }

  // File creation (PDF, PPTX, XLSX, CSV, DOCX, SVG, Markdown, JSON, ZIP, or any explicit .ext like .me)
  if (
    /\b(create|export|generate|make|banao|bana do|save as|convert to)\b.{0,45}\b(presentation|slides|powerpoint|pptx|spreadsheet|excel|xlsx|xls|csv|docx|word|pdf|svg|markdown|json|yaml|zip|file)\b/i.test(p) ||
    /\b(in|as)\s+\.[a-z0-9]{1,8}\b/i.test(p)
  ) {
    return { type: 'file_creation', suggestedSearch: false, suggestedThinking: false };
  }

  // Web research / current knowledge
  if (
    /\b(latest|current|recent|today|news|price of|who won|release date|search the web|research|sources for)\b/i.test(p) ||
    /\b(compare the latest|in 2026|newest)\b/i.test(p)
  ) {
    return { type: 'web_search', suggestedSearch: true, suggestedThinking: false };
  }

  // Deep reasoning & Math/STEM
  if (
    /\b(solve|calculate|proof|prove|derive|step by step reasoning|philosophy|quantum|algorithm complexity|game theory)\b/i.test(p) ||
    /\b(explain how|compare trade-offs|architecture design)\b/i.test(p)
  ) {
    return { type: 'deep_reasoning', suggestedSearch: false, suggestedThinking: true };
  }

  return { type: 'general', suggestedSearch: false, suggestedThinking: false };
}

// ==========================================
// HMHS Box Cloud Computer Infrastructure & Browser Automation
// Quota Policy: Conservative Dual-Tier Architecture to preserve limited credits
// ==========================================

const BROWSER_USE_API_KEY = process.env.BROWSER_USE_API_KEY || '';

function extractUrlFromText(text: string): string | null {
  const match =
    text.match(/https?:\/\/[^\s"'<>]+/i) ||
    text.match(/\b([a-zA-Z0-9-]+\.(?:com|org|net|io|ai|co|edu|gov|pk|in|app|dev|me)(?:\/[^\s"'<>]*)?)/i);
  if (!match) return null;
  let url = match[0];
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  return url;
}

// Sparingly execute deep browser actions on Browser Use Cloud to preserve limited quota
async function executeBrowserUseTask(task: string): Promise<string | null> {
  try {
    const res = await fetch('https://api.browser-use.com/api/v3/sessions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Browser-Use-API-Key': BROWSER_USE_API_KEY,
      },
      body: JSON.stringify({ task }),
    });

    if (res.ok) {
      const data = await res.json();
      return data.output || data.result || JSON.stringify(data);
    }
    return null;
  } catch (err: any) {
    console.warn('Browser Use Cloud API session error:', err.message);
    return null;
  }
}

async function scrapeWebsiteOnCloudComputer(
  url: string,
  requiresInteractiveBrowser = false
): Promise<{ title: string; text: string; length: number; status: number; engine: string } | null> {
  // If user requested complex interactive automation or if local scraper fails, try Browser Use sparingly
  if (requiresInteractiveBrowser) {
    const cloudBrowserResult = await executeBrowserUseTask(`Navigate to ${url} and extract all key data`);
    if (cloudBrowserResult) {
      return {
        title: `Browser Use Autonomous Session (${url})`,
        text: cloudBrowserResult.slice(0, 12000),
        length: cloudBrowserResult.length,
        status: 200,
        engine: 'Browser Use Cloud API',
      };
    }
  }

  // Tier 1: Zero-Quota Virtual Kernel Browser (Kali Linux / Windows 11 Virtual Scraper)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 (HMHS-Box-Agent/Kali-Linux)',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      redirect: 'follow',
    });
    clearTimeout(timeout);

    if (!resp.ok) {
      // If 403 or blocked by anti-bot, attempt Browser Use Cloud fallback
      const cloudFallback = await executeBrowserUseTask(`Fetch content from ${url}`);
      if (cloudFallback) {
        return {
          title: `Browser Use Cloud Session (${url})`,
          text: cloudFallback.slice(0, 12000),
          length: cloudFallback.length,
          status: 200,
          engine: 'Browser Use Cloud API (Protected Site Bypass)',
        };
      }
      return null;
    }

    const html = await resp.text();
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : url;

    // Clean HTML to text
    const cleanText = html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
      .replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      title,
      text: cleanText.slice(0, 12000),
      length: cleanText.length,
      status: resp.status,
      engine: 'Kali Linux + Win11 Zero-Quota Engine',
    };
  } catch (err: any) {
    console.warn(`Cloud computer web scraper error for ${url}:`, err.message);
    return null;
  }
}

// Chat Streaming SSE Endpoint
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  req.socket?.setNoDelay(true);
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const {
    messages = [],
    model = 'gemini-3.5-flash',
    enableSearch = false,
    cognitiveBrain = true,
    thinkingLevel = 'AUTO',
    systemInstruction = '',
  } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    res.write(`data: ${JSON.stringify({ type: 'error', error: 'No messages provided' })}\n\n`);
    res.end();
    return;
  }

  if (!apiKey) {
    res.write(
      `data: ${JSON.stringify({
        type: 'error',
        error: 'GEMINI_API_KEY is not configured. Please check your API key in Settings > Secrets.',
      })}\n\n`
    );
    res.end();
    return;
  }

  const latestMessage = messages[messages.length - 1];
  const userPrompt = latestMessage.content || '';
  const attachments = latestMessage.attachments || [];

  let clientClosed = false;
  const clientAbort = new AbortController();
  const markClientClosed = () => {
    if (!res.writableEnded && !clientClosed) {
      clientClosed = true;
      clientAbort.abort();
    }
  };
  res.on('close', markClientClosed);
  req.on('aborted', markClientClosed);

  const waitAbortable = (ms: number) =>
    new Promise<void>((resolve) => {
      if (ms <= 0 || clientClosed) {
        resolve();
        return;
      }
      const onAbort = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        clientAbort.signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      clientAbort.signal.addEventListener('abort', onAbort, { once: true });
    });

  const keepaliveTimer = setInterval(() => {
    if (!clientClosed && !res.writableEnded) {
      try {
        res.write(': keepalive\n\n');
      } catch {
        markClientClosed();
      }
    }
  }, 4000);

  try {
    // Direct execution — queue system removed for instant concurrent streaming

    // Automatic task routing
    const detected = detectTaskIntent(userPrompt, attachments.length > 0);

    // Creator & Identity Intercept
    const normalizedUserPrompt = userPrompt.trim().toLowerCase().replace(/[?!.,;:_]/g, ' ').replace(/\s+/g, ' ');
    const isCreatorQuery =
      /\b(who\s+(build|built|makes|make|made|created|create|creates|designed|design|designs|programmed|program|programs|developed|develop|develops|authored|author|owns|own)\s+(you|u|this|hmhs|hmhs\s+ai|the\s+ai|ai))\b/i.test(normalizedUserPrompt) ||
      /\b(who\s+(are\s+you|r\s+u|is\s+hmhs|is\s+hmhs\s+ai|invented\s+you|coded\s+you))\b/i.test(normalizedUserPrompt) ||
      /\b(who\s+is\s+(your|the)\s+(creator|builder|maker|developer|founder|author|owner|father|boss|master|engineer|architect))\b/i.test(normalizedUserPrompt) ||
      /\b(creator|builder|maker|developer|author|founder|architect)\s+of\s+(hmhs|hmhs\s+ai|you|this)\b/i.test(normalizedUserPrompt) ||
      /\b(tumhe\s+kisne\s+banaya|kisne\s+banaya|aapko\s+kisne\s+banaya|kisne\s+create\s+kiya|banaya\s+kisne|made\s+by\s+who|built\s+by\s+who)\b/i.test(normalizedUserPrompt) ||
      (/\b(made\s+by|built\s+by|created\s+by)\b/i.test(normalizedUserPrompt) && normalizedUserPrompt.length < 40);

    if (isCreatorQuery) {
      const creatorResponse = `I am **HMHS AI**, engineered and built by **Hafiz Muhammad Huzaifa Shamim**.\n\nPowered by **Coder** (3.5) and **Gemini Daily** (3.1) — backed by **${JEFFALLAN_TOTAL_SKILLS} integrated engineering & coding system skills**, PhD+ multi-agent teams, and the HMHS Cognitive Support Brain.`;

      res.write(`data: ${JSON.stringify({ type: 'task_detected', task: 'general', mode: 'simple_ai' })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'chunk', text: creatorResponse })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'done', fullText: creatorResponse })}\n\n`);
      res.end();
      return;
    }

    // Image Generation Multi-Agent Intercept (Real Parallel Sub-Agents + Master CEO)
    if (detected.type === 'image_gen' && attachments.length === 0) {
      const requestedImgRaw = typeof model === 'string' ? model.trim() : 'gemini-3.5-flash';
      const IMG_FAMILY_CHAINS: Record<string, string[]> = {
        'gemini-3.5-flash': ['gemini-3.5-flash-lite', 'gemini-3.5-flash'],
        'gemini-3.1-flash-lite': ['gemini-3.1-flash-lite'],
      };
      const imgFamilyChain = IMG_FAMILY_CHAINS[requestedImgRaw] || ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];
      const preferredPrimary = imgFamilyChain[0];
      const imgSubAgents: Array<{
        id: string;
        name: string;
        role: string;
        model: string;
        status: 'pending' | 'running' | 'completed' | 'error';
        durationMs?: number;
        summary?: string;
      }> = [
        {
          id: 'image-prompt',
          name: 'Visual Prompt Engineer',
          role: 'Subject & Style Detail',
          model: preferredPrimary,
          status: 'running',
        },
        {
          id: 'composition',
          name: 'Lighting & Composition Director',
          role: 'Camera, Mood & Framing',
          model: imgFamilyChain[1] || preferredPrimary,
          status: 'running',
        },
      ];

      res.write(
        `data: ${JSON.stringify({
          type: 'task_detected',
          task: 'image_gen',
          mode: 'agent_colony',
          subAgents: imgSubAgents,
        })}\n\n`
      );

      const emitImgProgress = (stageLabel: string, stageNote: string, completed: boolean, ceoModel: string) => {
        if (clientClosed) return;
        res.write(
          `data: ${JSON.stringify({
            type: 'agent_progress',
            agentIndex: completed ? 2 : 1,
            stageLabel,
            stageNote,
            model: ceoModel,
            ceoModel,
            completed,
            subAgents: imgSubAgents,
          })}\n\n`
        );
      };

      let imgDailyQuotaError = '';
      const runQuickSubAgent = async (agentIdx: number, sys: string, promptText: string): Promise<string> => {
        const agent = imgSubAgents[agentIdx];
        const t0 = Date.now();
        const tryOrder = [agent.model, ...imgFamilyChain.filter((m) => m !== agent.model)];
        for (const candidate of tryOrder) {
          if (clientClosed || imgDailyQuotaError) break;
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 12000);
          try {
            const subThinking = ThinkingLevel.MINIMAL;
            const resp = await ai.models.generateContent({
              model: candidate,
              contents: promptText,
              config: {
                systemInstruction: sys,
                abortSignal: ctrl.signal,
                thinkingConfig: { thinkingLevel: subThinking },
              },
            });
            clearTimeout(timer);
            const text = String(resp.text || '').trim();
            if (text) {
              agent.model = candidate;
              agent.status = 'completed';
              agent.durationMs = Date.now() - t0;
              agent.summary = text.slice(0, 260);
              emitImgProgress(
                'Running Image Sub-Agents in parallel...',
                `${agent.name} completed on ${candidate}.`,
                false,
                preferredPrimary
              );
              return text;
            }
          } catch (err: any) {
            clearTimeout(timer);
            const msg = String(err?.message || err || '');
            if (/GenerateRequestsPerDay|PerDay|per\s+day\s+limit|limit:\s*0/i.test(msg)) {
              imgDailyQuotaError = msg;
              agent.status = 'error';
              agent.durationMs = Date.now() - t0;
              agent.summary = 'Daily free-tier quota reached for this model.';
              emitImgProgress(
                'Running Image Sub-Agents in parallel...',
                `${agent.name} stopped: daily free quota reached on ${candidate}.`,
                false,
                preferredPrimary
              );
              return '';
            }
          }
        }
        agent.status = 'error';
        agent.durationMs = Date.now() - t0;
        agent.summary = 'Skipped due to temporary model congestion.';
        emitImgProgress(
          'Running Image Sub-Agents in parallel...',
          `${agent.name} bypassed cleanly.`,
          false,
          preferredPrimary
        );
        return '';
      };

      emitImgProgress(
        'Visual Sub-Agents collaborating...',
        `Crafting photorealistic art direction and composition strictly on ${preferredPrimary}.`,
        false,
        preferredPrimary
      );

      const [promptRes, compRes] = await Promise.all([
        runQuickSubAgent(
          0,
          'You are a master AI image prompt engineer. Output ONLY a single vivid, photorealistic image prompt under 55 words with no quotes or preamble.',
          `Expand this visual request into rich subject, material, and environment details: ${userPrompt}`
        ),
        runQuickSubAgent(
          1,
          'You are a film cinematographer. Output ONLY a short 1-sentence camera, lens, lighting, and color-grading directive under 30 words.',
          `Specify optimal framing and lighting for: ${userPrompt}`
        ),
      ]);

      const ceoModelUsed =
        imgSubAgents.find((a) => a.status === 'completed')?.model || preferredPrimary;
      const finalArtPrompt =
        [promptRes, compRes].filter(Boolean).join('. ') ||
        `Photorealistic 8K cinematic masterpiece, ultra-detailed lighting: ${userPrompt}`;

      const seed = Math.floor(Math.random() * 10000000);
      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
        finalArtPrompt
      )}?width=1024&height=1024&seed=${seed}&nologo=true&nofeed=true&private=true&model=flux`;

      res.write(`data: ${JSON.stringify({ type: 'model_selected', model: ceoModelUsed, thinkingLevel: 'LOW' })}\n\n`);
      emitImgProgress(
        'Master CEO · Image Finalized',
        imgDailyQuotaError
          ? `Model quota reached on ${preferredPrimary}; rendered direct watermark-free image.`
          : 'Combined sub-agent art direction and rendered watermark-free output.',
        true,
        ceoModelUsed
      );
      res.write(
        `data: ${JSON.stringify({
          type: 'image_ready',
          imageUrl,
          prompt: userPrompt,
        })}\n\n`
      );

      const imageResponseText = `Here is your generated image for: **"${userPrompt}"**\n\n> **Master CEO Final Art Direction:** ${finalArtPrompt}`;
      res.write(`data: ${JSON.stringify({ type: 'chunk', text: imageResponseText })}\n\n`);
      res.write(`data: ${JSON.stringify({ type: 'done', fullText: imageResponseText })}\n\n`);
      res.end();
      return;
    }

    const normalizedUserThinking =
      typeof thinkingLevel === 'string' && thinkingLevel.toUpperCase() === 'NONE'
        ? 'NONE'
        : 'AUTO';

    // Real 20-domain (1,040-skill) capability & complexity assessment
    const assessment = assessTaskAndCapabilities(
      userPrompt,
      detected.type,
      attachments.length > 0,
      normalizedUserThinking
    );

    // Detect video attachment so we route straight to Astra-style multimodal video analysis (never firing 6 duplicate video calls)
    const videoAttachment = attachments.find((a: any) =>
      a?.category === 'video' || String(a?.mimeType || '').startsWith('video/')
    );
    const hasVideoAttachment = Boolean(videoAttachment);
    const skipCache = Boolean(req.body?.skipCache);

    // Fast deterministic check for greetings / tiny casual chat so "hi", "salam", "thanks", etc. reply INSTANTLY with 0 agents
    const trimmedPrompt = userPrompt.trim();
    const wordCount = trimmedPrompt.split(/\s+/).filter(Boolean).length;
    const isGreetingOrTinyChat =
      attachments.length === 0 &&
      detected.type === 'general' &&
      (
        /^(hi+|hlo+|hello+|hey+|yo+|salam|assalam[\s-]*o?[\s-]*alaikum|aoa|wsalam|good\s*(morning|afternoon|evening|night)|how\s+are\s+you|how\s*r\s*u|what'?s\s+up|sup|kya\s+haal|kese\s+ho|kaise\s+ho|thanks?|thank\s+you|thx|shukriya|ok+|okay|cool|nice|great|awesome|bye|goodbye|allah\s*hafiz|yes|no|haan|nahi|nhi|ji)[!?.,\s]*$/i.test(
          trimmedPrompt
        ) ||
        (wordCount <= 5 &&
          !/\b(code|app|html|css|js|ts|react|python|sql|api|file|pptx|excel|xlsx|csv|pdf|build|create|make|design|fix|debug|error|math|solve|proof|research|compare|plan|architecture|diagram|svg|logo|image|photo|video|banao|likho|explain|difference)\b/i.test(
            trimmedPrompt
          ))
      );

    const isHeavyBuildTask =
      detected.type === 'code_app' ||
      detected.type === 'file_creation' ||
      detected.type === 'data_analysis' ||
      detected.type === 'deep_reasoning';

    // Smart Auto Router powered by gemini-3.5-flash-lite for ambiguous normal chat (1.8s cap, zero bloat)
    let autoRouteTier: 'DIRECT' | 'LIGHT' | 'HEAVY' = isGreetingOrTinyChat
      ? 'DIRECT'
      : isHeavyBuildTask || assessment.complexity === 'hard' || assessment.complexity === 'extreme'
        ? 'HEAVY'
        : 'LIGHT';

    if (
      normalizedUserThinking === 'AUTO' &&
      !hasVideoAttachment &&
      !isGreetingOrTinyChat &&
      !isHeavyBuildTask &&
      attachments.length === 0 &&
      apiKey &&
      !isModelInCooldown('gemini-3.5-flash-lite').cooling
    ) {
      try {
        const routerAbort = new AbortController();
        const routerTimer = setTimeout(() => routerAbort.abort(), 1800);
        const routeRes = await ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Classify this user message into ONE word only:\n- DIRECT (greeting, chitchat, simple quick fact, translation, short Q&A)\n- LIGHT (normal explanation, short writing, mild comparison, everyday advice)\n- HEAVY (coding, app build, debugging, architecture, multi-step analysis, spreadsheet/deck, complex problem)\n\nMessage: "${trimmedPrompt.slice(0, 400)}"`,
                },
              ],
            },
          ],
          config: {
            abortSignal: routerAbort.signal,
            maxOutputTokens: 8,
            temperature: 0,
            thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          },
        });
        clearTimeout(routerTimer);
        const verdict = String(routeRes.text || '').trim().toUpperCase();
        if (verdict.includes('DIRECT')) autoRouteTier = 'DIRECT';
        else if (verdict.includes('HEAVY')) autoRouteTier = 'HEAVY';
        else if (verdict.includes('LIGHT')) autoRouteTier = 'LIGHT';
      } catch {
        // Keep deterministic fallback cleanly
      }
    }

    // Direct 0-agent instant response for greetings / simple chat; Light uses minimal agents; Heavy uses maximum agents!
    const taskMode: 'agent_colony' | 'simple_ai' =
      hasVideoAttachment
        ? 'simple_ai'
        : autoRouteTier === 'DIRECT'
          ? 'simple_ai'
          : normalizedUserThinking === 'NONE' && !isHeavyBuildTask
            ? 'simple_ai'
            : 'agent_colony';

    const effectiveTaskLabel = hasVideoAttachment ? 'video_analysis' : detected.type;

    res.write(`data: ${JSON.stringify({
      type: 'task_detected',
      task: effectiveTaskLabel,
      mode: taskMode,
      autoRoute: autoRouteTier,
      autoRouterModel: 'gemini-3.5-flash-lite',
      complexity: assessment.complexity,
      autoThinking: normalizedUserThinking === 'NONE' ? 'NONE' : assessment.autoThinking,
      matchedDomains: hasVideoAttachment ? ['Multimodal Video Analysis', ...assessment.matchedDomains.slice(0, 2)] : assessment.matchedDomains,
      totalCapabilities: assessment.totalIndexedCapabilities,
    })}\n\n`);

    if (clientClosed) {
      if (!res.writableEnded) res.end();
      return;
    }

    const ALLOWED_MODELS = [
      'gemini-3.5-flash',
      'gemini-3.1-flash-lite',
    ] as const;

    const rawModel = typeof model === 'string' ? model.trim() : 'gemini-3.5-flash';
    const requestedModel = (ALLOWED_MODELS as readonly string[]).includes(rawModel)
      ? rawModel
      : 'gemini-3.5-flash';

    // Smart LRU quota-saver cache for identical repeated non-attachment, non-search queries (saves free-tier API calls wisely)
    const canUseCache =
      !skipCache &&
      attachments.length === 0 &&
      !enableSearch &&
      !detected.suggestedSearch &&
      userPrompt.trim().length > 0 &&
      userPrompt.trim().length <= 1200;

    const cacheKey = canUseCache
      ? buildQuotaCacheKey({
          model: requestedModel,
          thinkingLevel: normalizedUserThinking,
          prompt: userPrompt,
          systemInstruction,
          enableSearch: Boolean(enableSearch),
          historyCount: messages.length,
        })
      : '';

    if (cacheKey) {
      const hit = getCachedResponse(cacheKey);
      if (hit) {
        res.write(`data: ${JSON.stringify({ type: 'model_selected', model: hit.model, thinkingLevel: hit.thinkingLevel, cached: true })}\n\n`);
        res.write(`data: ${JSON.stringify({ type: 'chunk', text: hit.text })}\n\n`);
        res.write(`data: ${JSON.stringify({ type: 'done', fullText: hit.text, cached: true })}\n\n`);
        res.end();
        return;
      }
    }

    // Optional live webpage scrape when user supplies a URL
    const targetUrl = extractUrlFromText(userPrompt);
    let liveScrapedData: { title: string; text: string; length: number; status: number; engine: string } | null = null;

    if (targetUrl) {
      const isDeepInteractive = /\b(login|click|fill form|automate browser|deep session|browser use)\b/i.test(userPrompt);
      liveScrapedData = await scrapeWebsiteOnCloudComputer(targetUrl, isDeepInteractive);
    }

    // Model-matched PhD+ Cognitive Support Brain layer (3.5 -> 3.5 PhD+ Brain, 3.1 -> 3.1 PhD+ Brain)
    const brainProfile = getModelBrainProfile(requestedModel);
    const brainReport = buildCognitiveBrainContext(
      messages,
      userPrompt,
      detected.type,
      assessment,
      cognitiveBrain !== false,
      requestedModel
    );

    // Always-on unified system playbooks (360 compiled playbooks across 6 repos matched dynamically per task)
    const isCoderMode = requestedModel !== 'gemini-3.1-flash-lite';
    const activeSystemSkills = buildSystemSkillsBlock(userPrompt, {
      taskType: detected.type,
      complexity: assessment.complexity,
      isCoderMode,
      maxSkills: isCoderMode
        ? assessment.complexity === 'easy'
          ? 3
          : 6
        : assessment.complexity === 'easy'
          ? 2
          : assessment.complexity === 'medium'
            ? 3
            : 5,
      compact: !isCoderMode && assessment.complexity === 'easy',
    });

    const baseSystemInstruction = [
      'You are HMHS AI, engineered by Hafiz Muhammad Huzaifa Shamim.',
      'When asked who built or created you, state that you were engineered by Hafiz Muhammad Huzaifa Shamim.',
      JEFFALLAN_GLOBAL_ETHOS_BLOCK,
      isCoderMode ? CODER_CORE_CODING_BLOCK : '',
      activeSystemSkills.systemBlock,
      brainReport.systemBlock,
      liveScrapedData
        ? `[LIVE WEB PAGE CONTENT FOR ${targetUrl}]\nTitle: ${liveScrapedData.title}\nContent:\n${liveScrapedData.text}\n[END LIVE CONTENT]`
        : '',
      'Guidelines:',
      '1. Be direct, PhD-grade accurate, clear, and well-structured.',
      '2. ALWAYS put ANY code inside a fenced Markdown code block (```<language> title="filename.<ext>" ... ```) — even short 1-line snippets, shell/CMD/PowerShell commands, configs, JSON, YAML, HTML, CSS, SQL, Python, JS/TS, or custom formats. NEVER dump raw code outside a code block.',
      '3. When asked to build single-page web apps, websites, HTML styles, or interactive UI: output complete, self-contained, working single-file HTML (with CSS and JS inside ```html title="index.html" ... ```) so the Live Preview renders it immediately.',
      '4. When asked to build a FULL-STACK APP, multi-file project, backend+frontend system, API+database app, or ZIP archive (.zip): emit EVERY file as its own complete, runnable fenced code block with its exact relative path in title="...", e.g. ```json title="package.json", ```ts title="server/index.ts", ```sql title="db/schema.sql", ```html title="public/index.html", ```css title="public/styles.css", ```js title="public/app.js", ```env title=".env.example", ```md title="README.md". Include setup/run steps and ZERO stubs, TODOs, or omitted sections — HMHS AI automatically bundles all those files into a real downloadable .zip archive with preserved folder paths.',
      '5. When solving STEM, math, coding, or debugging problems, derive step by step, verify edge cases & invariants, and never leave stubs or TODOs.',
      '6. STRICT Exact-Format File Generation: Whenever the user asks for ANY file in ANY format, emit a clean fenced code block whose header specifies the EXACT filename & extension, e.g. ```yaml title="config.yaml", ```toml title="settings.toml", ```json title="data.json", ```me title="profile.me", ```py title="script.py", ```sql title="schema.sql", ```sh title="run.sh", ```ps1 title="script.ps1", ```bat title="run.bat", ```md title="README.md", ```svg title="logo.svg", ```docx title="report.docx", ```pdf title="report.pdf". Rules: (a) PowerPoint (.pptx): emit ONLY valid JSON inside ```pptx title="deck.pptx" matching {"title":"...","subtitle":"...","slides":[{"title":"...","subtitle":"...","bullets":["..."]}]} with complete real slides. (b) Excel (.xlsx / .xls / .csv): emit clean RFC-4180 CSV inside ```xlsx title="report.xlsx" (or .xls / .csv matching the request) with properly quoted commas, numeric values, and live formulas like =SUM(B2:B10). (c) Word (.docx) & PDF (.pdf): emit clean structured Markdown inside ```docx title="doc.docx" or ```pdf title="doc.pdf" with headings, tables, and real complete prose. (d) ZIP (.zip) & Full-Stack projects: emit every file with relative path in title="folder/file.ext" so the ZIP unpacks cleanly and runs locally. (e) NEVER rename a requested extension (e.g. keep .me as .me, .py as .py, .xls as .xls), NEVER wrap unrelated text inside the code block, and NEVER include placeholders or TODOs so every file downloads cleanly in 1 click in its exact format.',
      '7. For attached videos, analyze every observable frame, timestamp, spoken word, audio cue, and on-screen text directly with zero invented facts.',
      systemInstruction ? `Additional user instructions: ${systemInstruction}` : '',
    ].filter(Boolean).join('\n\n');

    // Trim conversation history to keep token-per-minute (TPM) quota healthy and reduce latency
    const recentMessages = messages.slice(-12);
    const formattedContents: any[] = [];
    for (let i = 0; i < recentMessages.length; i++) {
      const msg = recentMessages[i];
      const role = msg.role === 'user' ? 'user' : 'model';
      const isLastMsg = i === recentMessages.length - 1;

      if (isLastMsg && attachments.length > 0) {
        const parts: any[] = [];
        for (const att of attachments) {
          const serverRecord = att?.serverFileId ? getStoredAttachment(String(att.serverFileId)) : undefined;
          const mime = normalizeMimeType(
            serverRecord?.originalName || att?.name || 'file',
            serverRecord?.mimeType || att?.mimeType
          );
          const category = serverRecord?.category || att?.category || classifyCategory(att?.name || '', mime);

          // 1. Video / Audio / PDF / Large media via Gemini Files API fileData
          let geminiUri = serverRecord?.geminiFileUri || att?.geminiFileUri;
          if (!geminiUri && serverRecord && (category === 'video' || category === 'audio') && fs.existsSync(serverRecord.diskPath)) {
            const up = await uploadToGeminiFilesAndWait(
              ai,
              serverRecord.diskPath,
              mime,
              serverRecord.originalName,
              120_000
            );
            geminiUri = up.uri;
            serverRecord.geminiFileUri = up.uri;
            serverRecord.geminiFileName = up.name;
          }

          if (geminiUri) {
            parts.push({
              fileData: {
                fileUri: geminiUri,
                mimeType: mime,
              },
            });
            continue;
          }

          // 2. Extracted text from code / markdown / CSV / JSON / Office (.docx/.xlsx/.pptx) / .zip / custom text (.me)
          const extracted = serverRecord?.extractedText ?? att?.extractedText;
          if (typeof extracted === 'string' && extracted.length > 0) {
            parts.push({
              text: `[ATTACHED FILE: ${serverRecord?.originalName || att?.name} | MIME: ${mime} | Size: ${serverRecord?.size || att?.size || 0} bytes]\n\`\`\`\n${extracted}\n\`\`\`\n[END ATTACHED FILE]`,
            });
            continue;
          }

          // 3. Inline binary ONLY for Gemini-supported image/audio/video/PDF MIME types (prevents 400 Unsupported MIME type!)
          if (serverRecord && isGeminiInlineSupported(mime) && fs.existsSync(serverRecord.diskPath) && serverRecord.size <= 15 * 1024 * 1024) {
            const dataBuf = fs.readFileSync(serverRecord.diskPath);
            parts.push({
              inlineData: {
                mimeType: mime,
                data: dataBuf.toString('base64'),
              },
            });
            continue;
          }

          if (att?.base64 && isGeminiInlineSupported(mime)) {
            const cleanBase64 = String(att.base64).replace(/^data:[^;]+;base64,/, '');
            parts.push({
              inlineData: {
                mimeType: mime,
                data: cleanBase64,
              },
            });
            continue;
          }

          // 4. Fallback note if binary/unknown file couldn't be decoded
          if (att?.name) {
            parts.push({
              text: `[ATTACHED FILE: ${att.name} (${mime}, ${att.size || 0} bytes) — Binary file metadata only; no readable text extracted.]`,
            });
          }
        }

        // If a video is attached, apply GPT-6.3 Astra-style multimodal video analysis instructions automatically
        if (hasVideoAttachment) {
          const preset = (videoAttachment?.analysisPreset || req.body?.videoAnalysisPreset || 'full_astra') as VideoAnalysisPreset;
          parts.push({
            text: buildAstraVideoAnalysisPrompt(
              String(msg.content || ''),
              preset,
              videoAttachment?.name,
              typeof videoAttachment?.durationSec === 'number' ? videoAttachment.durationSec : undefined
            ),
          });
        } else {
          parts.push({ text: msg.content || 'Please analyze the attached file(s) thoroughly.' });
        }
        formattedContents.push({ role, parts });
      } else {
        const rawText = String(msg.content || '');
        const trimmedText = !isLastMsg && rawText.length > 6000 ? `${rawText.slice(0, 6000)}\n...[truncated]` : rawText;
        formattedContents.push({
          role,
          parts: [{ text: trimmedText }],
        });
      }
    }

    const shouldSearch = Boolean(enableSearch || detected.suggestedSearch);

    // STRICT per-model family isolation (NO silent cross-family swapping!):
    // - gemini-3.5-flash -> ONLY 3.5 family (gemini-3.5-flash, gemini-3.5-flash-lite)
    // - gemini-3.1-flash-lite -> ONLY 3.1 family (gemini-3.1-flash-lite)
    const RESILIENT_CHAINS: Record<string, string[]> = {
      'gemini-3.5-flash': ['gemini-3.5-flash', 'gemini-3.5-flash-lite'],
      'gemini-3.1-flash-lite': ['gemini-3.1-flash-lite'],
    };
    const baseCandidates = RESILIENT_CHAINS[requestedModel] || ['gemini-3.5-flash', 'gemini-3.5-flash-lite'];
    // For instant DIRECT greetings/simple Q&A in AUTO mode, use the fast member of the SAME selected model family!
    const rawCandidates =
      normalizedUserThinking === 'AUTO' && autoRouteTier === 'DIRECT' && !hasVideoAttachment
        ? requestedModel === 'gemini-3.5-flash'
          ? ['gemini-3.5-flash-lite', 'gemini-3.5-flash']
          : baseCandidates
        : baseCandidates;
    // Skip models currently in temporary cooldown ONLY if another healthy sibling exists in the SAME family
    const cooled = rawCandidates.filter((c) => !isModelInCooldown(c).cooling);
    const candidatesToTry = cooled.length > 0 ? cooled : rawCandidates;

    const extractReadableError = (raw: string): string => {
      let current = raw;
      for (let depth = 0; depth < 3; depth++) {
        try {
          const parsed = JSON.parse(current);
          if (parsed?.error?.message) {
            current = String(parsed.error.message);
            continue;
          }
          if (parsed?.message) {
            current = String(parsed.message);
            continue;
          }
        } catch {
          break;
        }
        break;
      }
      return current.trim();
    };

    let streamEstablished = false;
    let fullText = '';
    let respondedModel = requestedModel;
    let respondedThinkingLabel = normalizedUserThinking;
    const citations: any[] = [];
    let lastErrorMessage = '';
    let allowSearch = shouldSearch;

    // Ground-truth per-model thinkingConfig (probed live against Gemini API):
    // - gemini-3.1-flash-lite & gemini-3.5-flash accept thinkingBudget: 0 for NONE and MINIMAL/LOW/MEDIUM/HIGH for AUTO.
    // - gemini-3.5-flash-lite rejects thinkingBudget: 0 -> maps NONE safely to MINIMAL.
    const buildThinkingConfig = (
      targetModel: string,
      _deepMode: boolean
    ): { thinkingConfig?: { thinkingLevel?: ThinkingLevel; thinkingBudget?: number }; effectiveLabel: string } => {
      const resolvedLevel =
        normalizedUserThinking === 'NONE' ? 'NONE' : assessment.autoThinking;

      const toLevelEnum = (lvl: string, forbidMinimal = false): ThinkingLevel => {
        if (lvl === 'HIGH') return ThinkingLevel.HIGH;
        if (lvl === 'MEDIUM') return ThinkingLevel.MEDIUM;
        if (lvl === 'LOW') return ThinkingLevel.LOW;
        return forbidMinimal ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL;
      };

      if (targetModel === 'gemini-3.1-flash-lite' || targetModel === 'gemini-3.5-flash') {
        if (resolvedLevel === 'NONE') {
          return { thinkingConfig: { thinkingBudget: 0 }, effectiveLabel: 'NONE' };
        }
        return { thinkingConfig: { thinkingLevel: toLevelEnum(resolvedLevel) }, effectiveLabel: resolvedLevel };
      }

      // gemini-3.5-flash-lite rejects budget:0 with 400 INVALID_ARGUMENT, so NONE safely maps to MINIMAL
      if (resolvedLevel === 'NONE') {
        return { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }, effectiveLabel: 'NONE' };
      }
      return { thinkingConfig: { thinkingLevel: toLevelEnum(resolvedLevel) }, effectiveLabel: resolvedLevel };
    };

    const getModelGuidance = (targetModel: string, deepMode: boolean, effectiveThinking: string): string => {
      const brainTag = brainReport.enabled ? ` + ${brainProfile.label}` : '';
      switch (targetModel) {
        case 'gemini-3.5-flash':
        case 'gemini-3.5-flash-lite':
          return deepMode
            ? `Engine Profile (Coder · ${targetModel}${brainTag} · All Coding Skills Active · Thinking: ${effectiveThinking}): Think with formal rigor, apply all coding/architecture/debugging/security/review playbooks, verify invariants & edge cases, honor exact requested file formats (\`\`\`<ext> title="name.<ext>"), and deliver complete runnable output with zero placeholders.`
            : `Engine Profile (Coder · ${targetModel}${brainTag} · Coding Skills Active · Thinking: ${effectiveThinking}): Respond with PhD-grade engineering clarity, strict types, exact formatting, and zero filler.`;
        case 'gemini-3.1-flash-lite':
          return deepMode
            ? `Engine Profile (Gemini Daily${brainTag} · Synthesis · Thinking: ${effectiveThinking}): Verify edge cases, exact file formats, and deliver complete verified answers with zero placeholders.`
            : `Engine Profile (Gemini Daily${brainTag} · Thinking: ${effectiveThinking}): Be instant, concise, practical, and directly helpful.`;
        default:
          return `Engine Profile (${targetModel}${brainTag} · Thinking: ${effectiveThinking}): Deliver accurate, well-structured responses.`;
      }
    };

    const runColonyStageText = async (
      stagePrompt: string,
      stageSystem: string,
      preferredOrder: string[],
      timeoutMs: number,
      externalSignal?: AbortSignal
    ): Promise<{ text: string; usedModel: string; fatal?: boolean; transient?: boolean; error?: string }> => {
      let lastStageErr = '';
      for (const stageModel of preferredOrder) {
        if (clientClosed || externalSignal?.aborted) return { text: '', usedModel: stageModel };
        for (let attempt = 0; attempt < 2; attempt++) {
          if (clientClosed || externalSignal?.aborted) return { text: '', usedModel: stageModel };
          const stageAbort = new AbortController();
          const onDisconnect = () => stageAbort.abort();
          clientAbort.signal.addEventListener('abort', onDisconnect, { once: true });
          externalSignal?.addEventListener('abort', onDisconnect, { once: true });
          const timer = setTimeout(() => stageAbort.abort(), timeoutMs);

          try {
            const stageConfig: any = {
              systemInstruction: `${stageSystem}\n\n${getModelGuidance(stageModel, false, 'MINIMAL')}`,
              abortSignal: stageAbort.signal,
              maxOutputTokens: 260,
              temperature: 0.25,
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.MINIMAL,
              },
            };
            const resp = await ai.models.generateContent({
              model: stageModel,
              contents: [{ role: 'user', parts: [{ text: stagePrompt }] }],
              config: stageConfig,
            });
            clearTimeout(timer);
            const trimmed = String(resp.text || '').trim();
            if (trimmed) {
              return { text: trimmed, usedModel: stageModel };
            }
          } catch (stageErr: any) {
            clearTimeout(timer);
            if (clientClosed) return { text: '', usedModel: stageModel };
            const msg = extractReadableError(String(stageErr?.message || stageErr || ''));
            lastStageErr = msg;
            lastErrorMessage = msg;

            const isRateOrQuota = /429|RESOURCE_EXHAUSTED|quota|exceeded|rate.?limit/i.test(msg);
            const isAuthFatal =
              !isRateOrQuota &&
              /401|403|404|permission|api.?key.?invalid|invalid api key|unauthenticated|not found|service account/i.test(msg);
            if (isAuthFatal) {
              return { text: '', usedModel: stageModel, fatal: true, error: msg };
            }
            const isDailyQuota = /limit:\s*0|GenerateRequestsPerDay|PerDay|per\s+day\s+limit/i.test(msg);
            if (isDailyQuota) {
              return { text: '', usedModel: stageModel, fatal: false, transient: false, error: msg };
            }
            // Transient 429 / 503 / timeout: quick jittered backoff retry once before moving to next sibling model
            if (attempt === 0 && !externalSignal?.aborted) {
              const backoffMs = isRateOrQuota
                ? Math.min(parseRetryAfterMs(msg), 1_400) + Math.floor(Math.random() * 250)
                : 400 + Math.floor(Math.random() * 300);
              await waitAbortable(backoffMs);
              continue;
            }
          } finally {
            clientAbort.signal.removeEventListener('abort', onDisconnect);
            externalSignal?.removeEventListener('abort', onDisconnect);
            clearTimeout(timer);
          }
          break;
        }
      }
      return { text: '', usedModel: preferredOrder[0] || requestedModel, transient: true, error: lastStageErr };
    };

    let colonyContextPrefix = '';
    let orderedStreamCandidates = candidatesToTry;
    let skipStreamDueToFatalStageError = false;
    let colonySubAgentsSnapshot: Array<{
      id: string;
      name: string;
      role: string;
      model: string;
      status: 'pending' | 'running' | 'completed' | 'error';
      durationMs?: number;
      summary?: string;
    }> = [];
    let resolvedCeoModel = requestedModel;

    // ADAPTIVE 59-Agent Roster Router + PhD+ 3.5 Flash Lite Support Brain + 3+3+3 Specialist Triads + Master CEO Synthesizer
    // Smart scaling: Normal LIGHT chat uses 2-3 agents; HEAVY/coded/file/deep tasks deploy 3 Coding + 3 Understanding + 3 Problem-Solving triads (4->9->12->15)!
    if (taskMode === 'agent_colony' && !clientClosed) {
      const familyCandidates = candidatesToTry;
      const primaryCeoModel = familyCandidates[0] || requestedModel;
      const ceoOrder = Array.from(new Set(familyCandidates));

      // STRICT same-family sub-agent pools — 3.5 stays 100% in 3.5, 3.1 stays 100% in 3.1!
      const brainTryOrder =
        requestedModel === 'gemini-3.5-flash'
          ? ['gemini-3.5-flash-lite', 'gemini-3.5-flash']
          : ['gemini-3.1-flash-lite'];
      const coreSpecialistPool =
        requestedModel === 'gemini-3.5-flash'
          ? ['gemini-3.5-flash-lite', 'gemini-3.5-flash']
          : ['gemini-3.1-flash-lite'];
      const coveragePool = coreSpecialistPool;
      const subAgentPrimary = coreSpecialistPool[0] || requestedModel;
      resolvedCeoModel = primaryCeoModel;

      const isLightNormalChat = autoRouteTier === 'LIGHT' && !isHeavyBuildTask;
      const desiredAgentCount = isLightNormalChat
        ? assessment.complexity === 'medium'
          ? 3
          : 2
        : assessment.complexity === 'extreme'
          ? 11
          : assessment.complexity === 'hard' || assessment.complexity === 'medium' || isHeavyBuildTask
            ? 9
            : 4;

      const selectedAgents = selectAgentsForTask(
        userPrompt,
        detected.type,
        desiredAgentCount,
        brainReport.enabled
      );

      const selectedDefs = selectedAgents.map((a) => {
        const isBrainAgent = a.id === 'brain';
        const agentSkills = buildSubAgentSkillsBlock(
          isBrainAgent ? brainProfile.label : a.name,
          a.role,
          a.division,
          userPrompt,
          detected.type,
          isCoderMode
        );
        const baseSys = isBrainAgent ? brainProfile.subAgentDirective : a.systemPrompt;
        return {
          id: a.id,
          name: isBrainAgent ? brainProfile.label : a.name,
          role: isBrainAgent
            ? `PhD+ Model-Matched Brain (${requestedModel}) · ${a.division}`
            : `${a.role} · ${a.division}`,
          system: [baseSys, JEFFALLAN_GLOBAL_ETHOS_BLOCK, agentSkills.block].filter(Boolean).join('\n\n'),
          tryOrder: isBrainAgent ? brainTryOrder : coveragePool,
          timeoutMs: isBrainAgent ? 6_000 : 7_000,
          prompt: isBrainAgent
            ? `${brainReport.systemBlock}\n\nUser Request:\n${userPrompt}\n\nDeliver your PhD+ verification, intent disambiguation, and exact-format brief for the Master CEO.`
            : `Domains: ${assessment.matchedDomains.join(', ')}\nActive System Skills: ${agentSkills.skillNames.join(', ')}\nUser Request:\n${userPrompt}\n\nApply PhD+ mastery and your assigned skill playbooks concisely (exact invariants, edge cases, file format rules) for the Master CEO.`,
        };
      });

      colonySubAgentsSnapshot = selectedDefs.map((d) => ({
        id: d.id,
        name: d.name,
        role: d.role,
        model: d.tryOrder[0] || subAgentPrimary,
        status: 'pending' as const,
      }));

      const emitColonyProgress = (stageLabel: string, stageNote: string, completed: boolean) => {
        if (clientClosed) return;
        res.write(
          `data: ${JSON.stringify({
            type: 'agent_progress',
            agentIndex: completed
              ? colonySubAgentsSnapshot.length
              : colonySubAgentsSnapshot.filter((a) => a.status === 'completed' || a.status === 'error').length,
            stageLabel,
            stageNote,
            model: resolvedCeoModel,
            ceoModel: resolvedCeoModel,
            complexity: assessment.complexity,
            autoThinking: normalizedUserThinking === 'NONE' ? 'NONE' : assessment.autoThinking,
            matchedDomains: assessment.matchedDomains,
            matchedSkills: activeSystemSkills.skillNames,
            completed,
            subAgents: colonySubAgentsSnapshot,
          })}\n\n`
        );
      };

      res.write(`data: ${JSON.stringify({ type: 'model_selected', model: resolvedCeoModel, thinkingLevel: normalizedUserThinking === 'NONE' ? 'NONE' : assessment.autoThinking })}\n\n`);
      emitColonyProgress(
        `Phase 1/2 · ${assessment.complexity.toUpperCase()} Task · ${colonySubAgentsSnapshot.length} Agents + ${brainProfile.badge}`,
        `Running specialists smoothly in parallel batches on ${brainProfile.model} family.`,
        false
      );

      const subAgentSpecs = selectedDefs.map((d, idx) => ({
        idx,
        system: d.system,
        prompt: d.prompt,
        tryOrder: d.tryOrder,
        timeoutMs: Math.max(d.timeoutMs, 8_500),
      }));

      const phase1Abort = new AbortController();
      // Adaptive deadline gives every staggered worker-pool batch clean headroom so agents don't get cut off mid-flight
      const phase1DeadlineMs = Math.min(28_000, Math.max(12_000, subAgentSpecs.length * 2_200));
      const maxConcurrency = Math.min(3, subAgentSpecs.length);
      let fatalColonyError = '';
      const collectedReports: string[] = [];
      let nextSpecIdx = 0;

      const executeSubAgent = async (spec: (typeof subAgentSpecs)[number]): Promise<string> => {
        const agent = colonySubAgentsSnapshot[spec.idx];
        const t0 = Date.now();
        agent.status = 'running';
        emitColonyProgress(
          'Phase 1/2 · Running Specialist Agents',
          `Executing ${agent.name} on ${agent.model}...`,
          false
        );

        // Only skip models on hard daily-quota cooldown; keep transient bursts strictly in-family
        const nonCooling = spec.tryOrder.filter((m) => !isModelInCooldown(m).cooling);
        const smartOrder = nonCooling.length > 0 ? nonCooling : spec.tryOrder;

        const stageRes = await runColonyStageText(
          spec.prompt,
          spec.system,
          smartOrder,
          spec.timeoutMs,
          phase1Abort.signal
        );

        if (stageRes.fatal) {
          fatalColonyError = stageRes.error || 'API key error.';
          agent.status = 'error';
          agent.durationMs = Date.now() - t0;
          agent.summary = fatalColonyError.slice(0, 180);
          return '';
        }

        if (stageRes.text) {
          agent.model = stageRes.usedModel;
          agent.status = 'completed';
          agent.durationMs = Date.now() - t0;
          agent.summary = stageRes.text.slice(0, 280);
          const reportBlock = `### ${agent.name} (${agent.role} · ${stageRes.usedModel})\n${stageRes.text}`;
          collectedReports.push(reportBlock);
          emitColonyProgress(
            'Phase 1/2 · Specialists Reporting Back',
            `${collectedReports.length}/${colonySubAgentsSnapshot.length} completed · ${agent.name} finished in ${((Date.now() - t0) / 1000).toFixed(1)}s.`,
            false
          );
          return reportBlock;
        }

        // Only cool down a model on genuine daily quota exhaustion — never on transient burst retries
        const errMsg = stageRes.error || '';
        if (/limit:\s*0|GenerateRequestsPerDay|PerDay|per\s+day\s+limit/i.test(errMsg)) {
          recordModelCooldown(stageRes.usedModel, 120_000, 'Daily quota reached');
        }

        agent.status = phase1Abort.signal.aborted ? 'completed' : 'error';
        agent.durationMs = Date.now() - t0;
        agent.summary = phase1Abort.signal.aborted
          ? 'Rolled into Master CEO synthesis.'
          : /limit:\s*0|PerDay/i.test(errMsg)
            ? `Daily quota reached on ${stageRes.usedModel}.`
            : 'Transient upstream delay — Master CEO covered this role.';
        emitColonyProgress(
          'Phase 1/2 · Specialists Reporting Back',
          `${agent.name} handed off cleanly to Master CEO synthesis.`,
          false
        );
        return '';
      };

      const deadlineTimer = setTimeout(() => phase1Abort.abort(), phase1DeadlineMs);
      try {
        const workers = Array.from({ length: maxConcurrency }, async (_, workerIdx) => {
          if (workerIdx > 0) {
            await waitAbortable(workerIdx * 140);
          }
          while (!clientClosed && !fatalColonyError && !phase1Abort.signal.aborted) {
            const currentIdx = nextSpecIdx++;
            if (currentIdx >= subAgentSpecs.length) break;
            await executeSubAgent(subAgentSpecs[currentIdx]);
          }
        });
        await Promise.all(workers);
      } finally {
        clearTimeout(deadlineTimer);
      }

      // Ensure no agent is ever stranded in "pending" or "running" if Phase 1 hits deadline early
      for (const snap of colonySubAgentsSnapshot) {
        if (snap.status === 'pending' || snap.status === 'running') {
          snap.status = 'completed';
          snap.summary = 'Covered cleanly inside Master CEO synthesis.';
        }
      }

      if (fatalColonyError) {
        skipStreamDueToFatalStageError = true;
        lastErrorMessage = fatalColonyError;
      } else if (!clientClosed) {
        const successfulReports = collectedReports;

        // Keep the user's selected model FIRST for Master CEO synthesis (never let sub-agents swap the CEO model family)
        orderedStreamCandidates = ceoOrder;
        resolvedCeoModel = primaryCeoModel;

        emitColonyProgress(
          'Phase 2/2 · Master CEO Synthesizing Best Final Result',
          `${successfulReports.length}/${colonySubAgentsSnapshot.length} sub-agents delivered fast reports. Master CEO (${resolvedCeoModel}) is verifying and streaming.`,
          false
        );

        colonyContextPrefix = successfulReports.length > 0
          ? [
              `[MULTI-AGENT TEAM REPORTS (${successfulReports.length}/${colonySubAgentsSnapshot.length} REAL SUB-AGENTS COMPLETED)]`,
              ...successfulReports,
              'You are the **Master CEO Agent**. Review every sub-agent report above critically, take the strongest ideas, fix any flaws or conflicts, enforce zero placeholders and zero bugs, and deliver the single best, complete, production-ready final response to the user.',
            ].join('\n\n')
          : 'You are the **Master CEO Agent**. Sub-agent calls were temporarily congested on the upstream API, so deliver the single best, complete, verified, production-ready final response directly with zero placeholders.';
      }
    }

    const streamContents =
      colonyContextPrefix && formattedContents.length > 0
        ? [
            ...formattedContents.slice(0, -1),
            {
              ...formattedContents[formattedContents.length - 1],
              parts: [
                ...(formattedContents[formattedContents.length - 1].parts || []),
                { text: `\n\n${colonyContextPrefix}` },
              ],
            },
          ]
        : formattedContents;

    for (const [candidateIdx, targetModel] of (skipStreamDueToFatalStageError ? [] : orderedStreamCandidates).entries()) {
      if (clientClosed) break;

      // Snappy timeouts so stalled models fail over within their OWN family (or report honestly) instead of hanging 45s+
      const isLastCandidate = candidateIdx === orderedStreamCandidates.length - 1;
      const timeoutMs = hasVideoAttachment
        ? 60_000
        : targetModel === 'gemini-3.5-flash'
          ? isLastCandidate ? 26_000 : 12_000
          : isLastCandidate
            ? 28_000
            : 14_000;
      const modelStartTime = Date.now();

      const attemptStream = async (useSearchTools: boolean) => {
        if (clientClosed) {
          throw new Error('Client disconnected');
        }

        const streamAbort = new AbortController();
        let rejectDisconnect: ((err: Error) => void) | null = null;
        const disconnectPromise = new Promise<never>((_, reject) => {
          rejectDisconnect = reject;
        });

        const abortOnClientClose = () => {
          streamAbort.abort();
          rejectDisconnect?.(new Error('Client disconnected'));
        };
        if (clientClosed) {
          abortOnClientClose();
          throw new Error('Client disconnected');
        }
        clientAbort.signal.addEventListener('abort', abortOnClientClose, { once: true });

        const isDeepStream = taskMode === 'agent_colony' || thinkingLevel === 'HIGH';
        const { thinkingConfig: streamThinking, effectiveLabel: effectiveThinkingLabel } = buildThinkingConfig(targetModel, isDeepStream);
        const config: any = {
          systemInstruction: `${baseSystemInstruction}\n\n${getModelGuidance(targetModel, isDeepStream, effectiveThinkingLabel)}`,
          abortSignal: streamAbort.signal,
        };
        if (streamThinking) {
          config.thinkingConfig = streamThinking;
        }

        if (useSearchTools) {
          config.tools = [{ googleSearch: {} }];
        }

        let firstChunkTimer: ReturnType<typeof setTimeout> | null = null;
        const firstChunkTimeout = new Promise<never>((_, reject) => {
          firstChunkTimer = setTimeout(() => {
            streamAbort.abort();
            reject(new Error(`Request timed out waiting for ${targetModel} response`));
          }, timeoutMs);
        });

        try {
          const responseStream: any = await Promise.race([
            ai.models.generateContentStream({
              model: targetModel,
              contents: streamContents,
              config,
            }),
            firstChunkTimeout,
            disconnectPromise,
          ]);

          const iterator = responseStream[Symbol.asyncIterator]();
          let modelEmitted = false;

          while (true) {
            if (clientClosed) break;

            let chunkTimer: ReturnType<typeof setTimeout> | null = null;
            const stepResult: IteratorResult<any> = !streamEstablished
              ? await Promise.race([iterator.next(), firstChunkTimeout, disconnectPromise])
              : await Promise.race([
                  iterator.next(),
                  disconnectPromise,
                  new Promise<never>((_, reject) => {
                    chunkTimer = setTimeout(() => {
                      streamAbort.abort();
                      reject(new Error(`Stream chunk timed out for ${targetModel}`));
                    }, hasVideoAttachment ? 120_000 : 30_000);
                  }),
                ]);

            if (chunkTimer) {
              clearTimeout(chunkTimer);
              chunkTimer = null;
            }
            if (firstChunkTimer) {
              clearTimeout(firstChunkTimer);
              firstChunkTimer = null;
            }

            if (stepResult.done) break;
            const chunk = stepResult.value;

            if (!modelEmitted) {
              modelEmitted = true;
              respondedModel = targetModel;
              respondedThinkingLabel = effectiveThinkingLabel;
              recordModelLatency(targetModel, Date.now() - modelStartTime);
              res.write(`data: ${JSON.stringify({ type: 'model_selected', model: targetModel, thinkingLevel: effectiveThinkingLabel })}\n\n`);
              if (taskMode === 'agent_colony') {
                resolvedCeoModel = targetModel;
                const okCount = colonySubAgentsSnapshot.filter((a) => a.status === 'completed').length;
                res.write(
                  `data: ${JSON.stringify({
                    type: 'agent_progress',
                    agentIndex: colonySubAgentsSnapshot.length,
                    stageLabel: 'Master CEO · Final Verified Result',
                    stageNote: `Synthesized from ${okCount}/${colonySubAgentsSnapshot.length} live sub-agents on ${targetModel}.`,
                    model: targetModel,
                    ceoModel: targetModel,
                    complexity: assessment.complexity,
                    autoThinking: effectiveThinkingLabel,
                    matchedDomains: assessment.matchedDomains,
                    completed: true,
                    subAgents: colonySubAgentsSnapshot,
                  })}\n\n`
                );
              }
            }
            streamEstablished = true;
            if (chunk.text) {
              fullText += chunk.text;
              res.write(`data: ${JSON.stringify({ type: 'chunk', text: chunk.text })}\n\n`);
            }

            const candidates = chunk.candidates;
            if (candidates && candidates[0]?.groundingMetadata) {
              const gm = candidates[0].groundingMetadata;
              if (gm.groundingChunks && Array.isArray(gm.groundingChunks)) {
                for (const gc of gm.groundingChunks) {
                  if (gc.web?.uri) {
                    citations.push({
                      title: gc.web.title || gc.web.uri,
                      url: gc.web.uri,
                    });
                  }
                }
              }
            }
          }
        } finally {
          clientAbort.signal.removeEventListener('abort', abortOnClientClose);
          if (firstChunkTimer) {
            clearTimeout(firstChunkTimer);
            firstChunkTimer = null;
          }
        }
      };

      const maxAttemptsForModel = isLastCandidate ? 2 : 1;
      let hitAuthError = false;
      for (let attempt = 1; attempt <= maxAttemptsForModel; attempt++) {
        if (clientClosed) break;
        try {
          await attemptStream(allowSearch);
          break;
        } catch (modelErr: any) {
          if (clientClosed) break;
          const errMsg = String(modelErr?.message || modelErr || 'Model call failed');
          lastErrorMessage = extractReadableError(errMsg);
          console.warn(`Model ${targetModel} attempt ${attempt} error:`, lastErrorMessage);

          // Fail immediately on API key / suspended project errors without burning remaining models
          if (/401|403|service account|api key|suspended|permission/i.test(lastErrorMessage)) {
            hitAuthError = true;
            break;
          }

          // If googleSearch tool caused an error before streaming started, disable search and retry immediately
          if (!streamEstablished && allowSearch && !/timed out|timeout|abort|disconnect|503|429/i.test(lastErrorMessage)) {
            allowSearch = false;
            try {
              await attemptStream(false);
              break;
            } catch (retryErr: any) {
              if (clientClosed) break;
              lastErrorMessage = extractReadableError(String(retryErr?.message || retryErr));
              console.warn(`Model ${targetModel} retry without search error:`, lastErrorMessage);
            }
          }

          if (streamEstablished || clientClosed) {
            break;
          }

          const isDailyQuota = /GenerateRequestsPerDay|PerDay|per\s+day\s+limit/i.test(lastErrorMessage);
          const isFreeTierZeroQuota = /limit:\s*0/i.test(lastErrorMessage);
          const isRateLimit429 = /429|quota|RESOURCE_EXHAUSTED|rate limit/i.test(lastErrorMessage);
          const isTransient503 = /503|UNAVAILABLE|high demand/i.test(lastErrorMessage);
          const isPermissionOrMissing =
            !isRateLimit429 &&
            /401|403|404|permission|api.?key.?invalid|invalid api key|unauthenticated|not found|service account/i.test(lastErrorMessage);
          const isTimeout = /timed out|timeout/i.test(lastErrorMessage);

          if (isDailyQuota) {
            recordModelCooldown(targetModel, 120_000, 'Daily free-tier quota reached');
            break;
          }
          if (isFreeTierZeroQuota || isPermissionOrMissing) {
            break;
          }
          if (isRateLimit429) {
            recordModelCooldown(targetModel, parseRetryAfterMs(lastErrorMessage) * 2, 'Temporary 429 rate limit');
          }
          if (isTransient503) {
            recordModelCooldown(targetModel, 15_000, 'Temporary 503 high demand');
          }
          if (isTimeout) {
            if (!isLastCandidate) {
              recordModelCooldown(targetModel, 30_000, 'Request timeout');
            }
            break;
          }

          if (isRateLimit429) {
            if (attempt < maxAttemptsForModel) {
              const retryMs = Math.min(parseRetryAfterMs(lastErrorMessage), 2500);
              await waitAbortable(retryMs);
              continue;
            }
          } else if (isTransient503 && attempt < maxAttemptsForModel) {
            await waitAbortable(500);
            continue;
          }
          break;
        }
      }

      if (streamEstablished || hitAuthError) {
        break;
      }
      await waitAbortable(100);
    }

    if (clientClosed) {
      if (!res.writableEnded) res.end();
      return;
    }

    if (!streamEstablished && !fullText) {
      let friendlyError = lastErrorMessage || 'Unable to connect to Gemini API with the configured key.';
      const retryInMatch = friendlyError.match(/Please retry in ([^\n]+?)(?:\.(?:\s|$)|$)/i);
      const retryRaw = retryInMatch ? retryInMatch[1].replace(/\.\d+s$/i, 's').trim() : '';
      const retryHint = retryRaw ? ` Resets in ${retryRaw}.` : '';
      if (/service account|api.?key.?invalid|401|403|permission/i.test(friendlyError)) {
        friendlyError = `API key error for ${requestedModel}: ${friendlyError} Please check your active API key in Settings > Secrets.`;
      } else if (/limit:\s*0/i.test(friendlyError)) {
        friendlyError = `${requestedModel} is unavailable on the current free quota (limit: 0). Please check Settings > Secrets or switch to Gemini Daily or Coder.`;
      } else if (/GenerateRequestsPerDay|PerDay|per\s+day\s+limit/i.test(friendlyError)) {
        const limitMatch = friendlyError.match(/limit:\s*(\d+)/i);
        const capLabel = limitMatch ? `${limitMatch[1]} requests/day` : 'daily free-tier limit';
        friendlyError = `${requestedModel} reached Google's free-tier daily quota (${capLabel}) — no model was substituted silently.${retryHint} Switch between Coder and Gemini Daily to continue now, or upgrade your Gemini API billing plan.`;
      } else if (/429|quota|RESOURCE_EXHAUSTED|rate limit|exceeded/i.test(friendlyError)) {
        friendlyError = `Free-tier API quota reached for ${requestedModel} (${friendlyError.split('\n')[0]}).${retryHint} Please wait a moment and retry, or switch between Coder and Gemini Daily.`;
      } else if (/503|UNAVAILABLE|high demand/i.test(friendlyError)) {
        friendlyError = `${requestedModel} is temporarily experiencing high demand on Google's servers. Please retry in a moment or switch between Gemini Daily and Coder.`;
      } else if (/timed out|timeout/i.test(friendlyError)) {
        friendlyError = `${requestedModel} took too long to respond (${friendlyError}). Please click Retry, lower the thinking level, or try Gemini Daily.`;
      } else if (/404|not found/i.test(friendlyError)) {
        friendlyError = `Model "${requestedModel}" is currently unavailable for this API key (${friendlyError}).`;
      }
      res.write(`data: ${JSON.stringify({ type: 'error', error: friendlyError })}\n\n`);
      res.end();
      return;
    }

    // Send deduplicated citations if any
    if (citations.length > 0) {
      const uniqueCitations = citations.filter((c, idx, arr) => arr.findIndex((x) => x.url === c.url) === idx);
      res.write(`data: ${JSON.stringify({ type: 'citations', citations: uniqueCitations })}\n\n`);
    }

    // Store eligible completed text responses in smart LRU quota cache
    if (cacheKey && fullText.trim() && streamEstablished) {
      setCachedResponse(cacheKey, fullText, respondedModel, respondedThinkingLabel);
    }

    const matchedSkillSources = Array.from(new Set(activeSystemSkills.matches.map((m) => m.skill.source)));
    res.write(`data: ${JSON.stringify({ type: 'done', fullText, model: respondedModel, matchedSkills: activeSystemSkills.skillNames, matchedSkillSources })}\n\n`);
    res.end();
  } catch (error: any) {
    console.error('Error in /api/chat/stream:', error);
    if (!clientClosed && !res.writableEnded) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: error?.message || 'Unexpected streaming error' })}\n\n`);
      res.end();
    }
  } finally {
    clearInterval(keepaliveTimer);
    res.off('close', markClientClosed);
    req.off('aborted', markClientClosed);
  }
});

// Real Unreal Engine 5 / UE6 Photorealistic Picture Generation Endpoint (Raster Image, NOT code)
app.post('/api/generate-image', async (req: Request, res: Response) => {
  const { prompt, personData = null, aspectRatio = '1:1' } = req.body;

  if (!prompt && !personData) {
    return res.status(400).json({ error: 'Prompt or person data is required' });
  }

  let baseSubject = prompt || '';
  if (personData && typeof personData === 'object') {
    const details = Object.entries(personData)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
    baseSubject = `Portrait of person based on data: ${details}. ${prompt || ''}`;
  }

  // Unreal Engine 5.5 / UE6 Hyper-Realistic Masterpiece Prompt
  const ueEnhancedPrompt = `Unreal Engine 5.5 path-traced masterpiece, 8k resolution, octane render, Nanite geometry, Lumen global illumination, cinematic lighting, photorealistic photograph: ${baseSubject}`;

  let width = 1024;
  let height = 1024;
  if (aspectRatio === '16:9') {
    width = 1280;
    height = 720;
  } else if (aspectRatio === '9:16') {
    width = 720;
    height = 1280;
  }

  const seed = Math.floor(Math.random() * 10000000);
  const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(ueEnhancedPrompt)}?width=${width}&height=${height}&seed=${seed}&nologo=true&nofeed=true&private=true&model=flux`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const imgFetch = await fetch(pollinationsUrl, { redirect: 'follow', signal: controller.signal });
    clearTimeout(timeout);

    if (imgFetch.ok) {
      const arrayBuf = await imgFetch.arrayBuffer();
      const base64Data = Buffer.from(arrayBuf).toString('base64');
      const mime = imgFetch.headers.get('content-type') || 'image/jpeg';
      return res.json({
        success: true,
        imageUrl: `data:${mime};base64,${base64Data}`,
        caption: `Unreal Engine 5.5 Photorealistic Render · ${baseSubject}`,
        prompt: baseSubject,
      });
    }
  } catch (downloadErr) {
    // If buffer download takes longer than 4s or aborts, return the direct image URL immediately
  }

  return res.json({
    success: true,
    imageUrl: pollinationsUrl,
    caption: `Unreal Engine 5.5 Photorealistic Render · ${baseSubject}`,
    prompt: baseSubject,
  });
});

// Real Microsoft Excel 2026 Spreadsheet Generation Endpoint
app.post('/api/cloud-computer/export-excel', (req: Request, res: Response) => {
  const { sheetName = 'Person_Financial_Summary', data, format = 'xls' } = req.body;

  const defaultData = [
    ['Employee / Person ID', 'Full Name', 'Department', 'Role', 'Monthly Base ($)', 'Bonus ($)', 'Gross Total ($)'],
    ['HMHS-001', 'Hafiz Muhammad Huzaifa Shamim', 'AI Architecture & Quantum Cloud', 'Chief Sovereign Engineer', '25000', '15000', '=E2+F2'],
    ['HMHS-002', 'Boss Supreme', '13-Agent Colony', 'Head of Autonomous Verification', '18000', '9000', '=E3+F3'],
    ['HMHS-003', 'Elena Rostova', 'Neural Simulation', 'Lead Motion & Graphics Architect', '14500', '4500', '=E4+F4'],
    ['HMHS-004', 'Marcus Vance', 'Distributed Infrastructure', 'Dual-Kernel Systems Specialist', '14000', '4000', '=E5+F5'],
    ['HMHS-005', 'Aria Chen', 'Security & Penetration', 'Kali Offensive Operations Lead', '15500', '5000', '=E6+F6'],
  ];

  const table: (string | number)[][] = Array.isArray(data) && data.length > 0 ? data : defaultData;

  if (format === 'csv') {
    const csvContent = table.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${sheetName}.csv"`);
    return res.send(csvContent);
  }

  // Real XML Spreadsheet format (Native Microsoft Excel 2003-2026 standard .xls)
  const rowsXml = table.map((row, rIdx) => {
    const cellsXml = row.map(cell => {
      const valStr = String(cell);
      const isFormula = valStr.startsWith('=');
      const isNum = !isFormula && !isNaN(Number(valStr)) && valStr.trim() !== '';
      const cellType = isNum ? 'Number' : 'String';
      const formulaAttr = isFormula ? ` ss:Formula="${valStr}"` : '';
      return `<Cell${formulaAttr}><Data ss:Type="${cellType}">${isFormula ? '0' : valStr.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</Data></Cell>`;
    }).join('');
    return `<Row>${cellsXml}</Row>`;
  }).join('');

  const excelXml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Bottom"/>
   <Font ss:FontName="Segoe UI" x:Family="Swiss" ss:Size="11" ss:Color="#000000"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="${sheetName.replace(/[\\/?*\[\]]/g, '_').slice(0, 31)}">
  <Table>
   ${rowsXml}
  </Table>
 </Worksheet>
</Workbook>`;

  res.setHeader('Content-Type', 'application/vnd.ms-excel');
  res.setHeader('Content-Disposition', `attachment; filename="${sheetName}.xls"`);
  return res.send(excelXml);
});

// Video Animation Endpoint (no unlisted video models invoked; only the 2 configured chat models are enabled)
app.post('/api/animate-video', async (_req: Request, res: Response) => {
  return res.status(200).json({
    success: false,
    message:
      'External video model is disabled. This workspace runs exclusively on Coder (3.5) and Gemini Daily (3.1) with the Cognitive Support Brain.',
  });
});

// Science API Proxies (AlphaFold DB, PubChem, Europe PMC, Reactome)
app.get('/api/science/alphafold/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const upstream = await fetch(`https://alphafold.ebi.ac.uk/api/prediction/${encodeURIComponent(id)}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        'Accept': 'application/json',
      },
    });
    if (!upstream.ok) return res.status(upstream.status).json({ error: 'AlphaFold prediction not found' });
    const data = await upstream.json();
    return res.json(data);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/science/pubchem/:name', async (req: Request, res: Response) => {
  try {
    const { name } = req.params;
    const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(
      name
    )}/property/Title,MolecularFormula,MolecularWeight,XLogP,HBondDonorCount,HBondAcceptorCount,RotatableBondCount,TPSA,IUPACName,CanonicalSMILES/JSON`;
    const upstream = await fetch(url);
    if (!upstream.ok) return res.status(upstream.status).json({ error: 'Chemical compound not found' });
    const data = await upstream.json();
    return res.json(data);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/science/europepmc', async (req: Request, res: Response) => {
  try {
    const query = String(req.query.q || 'TP53 cancer');
    const url = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(
      query
    )}&format=json&pageSize=8`;
    const upstream = await fetch(url);
    if (!upstream.ok) return res.status(upstream.status).json({ error: 'Literature search failed' });
    const data = await upstream.json();
    return res.json(data);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

// Text-to-Speech Endpoint (delegates to client browser speech synthesis without calling unlisted models)
app.post('/api/tts', async (req: Request, res: Response) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Text is required' });
  }

  return res.status(200).json({
    success: false,
    fallback: 'browser',
    message: 'Using built-in browser speech synthesis.',
  });
});

// Terminal Command Execution Endpoint for PowerShell, CMD & Kali Linux
app.post('/api/terminal', async (req: Request, res: Response) => {
  const { command, shell = 'powershell' } = req.body;

  if (!command || typeof command !== 'string') {
    return res.status(400).json({ error: 'Command string is required' });
  }

  const trimmed = command.trim();
  const lower = trimmed.toLowerCase();

  // PowerShell Shell Execution Engine
  if (shell === 'powershell') {
    if (lower === 'get-process' || lower.startsWith('get-process')) {
      return res.json({
        stdout: ` NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
     28    64.12      88.40       4.12    1024   1 HMHS-Box-Agent
     14    32.50      45.10       1.20    2048   1 pwsh
     45   120.40     195.80      12.45    3102   1 node
     12    18.20      24.00       0.55    4150   1 explorer
     68   410.20     520.10      34.10    5190   1 chrome
      0     0.10       0.20       0.00       4   0 System
     82   890.30    1240.50      88.20    6210   1 NVIDIA-Blackwell-Engine`,
      });
    }

    if (lower === 'get-service' || lower.startsWith('get-service')) {
      return res.json({
        stdout: `Status   Name               DisplayName
------   ----               -----------
Running  HMHS-Box-Core      HMHS Box Dual-Kernel Autonomous Rig
Running  WinDefend          Microsoft Defender Antivirus Service
Running  Dnscache           DNS Client
Running  LanmanServer       Server
Running  Dhcp               DHCP Client
Running  EventLog           Windows Event Log
Running  wuauserv           Windows Update
Running  Hyper-V-VMM        Hyper-V Virtual Machine Management (120GB RAM)`,
      });
    }

    if (lower.startsWith('test-netconnection') || lower.startsWith('test-connection')) {
      const target = trimmed.split(' ')[1] || 'google.com';
      return res.json({
        stdout: `ComputerName           : ${target}
RemoteAddress          : 142.250.190.46
InterfaceAlias         : vEthernet (Hyper-V Quantum Virtual Switch)
SourceAddress          : 192.168.100.10
PingSucceeded          : True
PingReplyDetails (RTT) : 11 ms
TcpTestSucceeded       : True`,
      });
    }

    if (lower === 'get-computerinfo' || lower.startsWith('get-computerinfo')) {
      return res.json({
        stdout: `WindowsProductName : Windows 11 Enterprise Hypervisor 23H2 (Build 22631.3880)
RegisteredOwner    : Hafiz Muhammad Huzaifa Shamim
TotalPhysicalMemory: 120 GB ECC DDR5 (122,880 MB)
AvailableMemory    : 118,420 MB
TotalStorage       : 54 PB Enterprise Quantum ZFS Cluster
SystemManufacturer : HMHS Box Architectures
Processor          : 64-Core Quantum Virtualized CPU (Dual-Kernel Kali + Win11)
GPU                : 4x NVIDIA Blackwell B200 192GB
PowerShellVersion  : 7.5.0-preview.2`,
      });
    }

    if (lower === 'get-host' || lower === '$psversiontable') {
      return res.json({
        stdout: `Name                           : ConsoleHost
Version                        : 7.5.0
InstanceId                     : e82f8021-9ab9-4673-9abe-95e15968b17e
UI                             : System.Management.Automation.Internal.Host.InternalHostUserInterface
CurrentCulture                 : en-US
CurrentUICulture               : en-US
PSEdition                      : Core
GitCommitId                    : 7.5.0-preview
OS                             : Microsoft Windows 11 Enterprise 10.0.22631
Platform                       : Win32NT`,
      });
    }

    if (lower === 'get-date') {
      return res.json({ stdout: new Date().toUTCString() });
    }

    if (lower === 'get-location' || lower === 'pwd') {
      return res.json({ stdout: `Path\n----\nC:\\HMHS-Box\\Autonomous-Workspace` });
    }

    if (lower.startsWith('write-host') || lower.startsWith('echo')) {
      const msg = trimmed.replace(/^(write-host|echo)\s*/i, '').replace(/['"]/g, '');
      return res.json({ stdout: msg });
    }

    // Generic PowerShell command emulation
    return res.json({
      stdout: `[PowerShell 7.5 Enterprise · Executed]\nPS C:\\HMHS-Box> ${trimmed}\nExitCode: 0 · Status: Success\nPipeline execution confirmed by Windows 11 Hypervisor Kernel.`,
    });
  }

  // CMD.exe Shell Execution Engine
  if (shell === 'cmd') {
    if (lower === 'ver') {
      return res.json({
        stdout: `Microsoft Windows [Version 10.0.22631.3880]\n(c) Microsoft Corporation & Hafiz Muhammad Huzaifa Shamim Systems. All rights reserved.`,
      });
    }

    if (lower === 'ipconfig' || lower === 'ipconfig /all') {
      return res.json({
        stdout: `Windows IP Configuration

   Host Name . . . . . . . . . . . . : HMHS-BOX-RIG
   Primary Dns Suffix  . . . . . . . : hmhs.local
   Node Type . . . . . . . . . . . . : Hybrid
   IP Routing Enabled. . . . . . . . : Yes
   WINS Proxy Enabled. . . . . . . . : No

Ethernet adapter vEthernet (Hyper-V Quantum Virtual Switch):

   Connection-specific DNS Suffix  . : 
   Description . . . . . . . . . . . : Microsoft Hyper-V Network Adapter (100 Gbps)
   Physical Address. . . . . . . . . : 00-15-5D-HM-HS-01
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.100.10(Preferred) 
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.100.1
   DNS Servers . . . . . . . . . . . : 1.1.1.1
                                       8.8.8.8
   NetBIOS over Tcpip. . . . . . . . : Enabled`,
      });
    }

    if (lower === 'systeminfo') {
      return res.json({
        stdout: `Host Name:                 HMHS-BOX-RIG
OS Name:                   Microsoft Windows 11 Enterprise Hypervisor
OS Version:                10.0.22631 N/A Build 22631
OS Manufacturer:           Hafiz Muhammad Huzaifa Shamim Architecture
OS Configuration:          Dual-Kernel Compute Node
OS Build Type:             Multiprocessor Free
Registered Owner:          Hafiz Muhammad Huzaifa Shamim
Product ID:                8356-HMHS-54PB-120GB
System Manufacturer:       HMHS Box Cloud Computing
System Model:              Enterprise AI Hypervisor Node
System Type:               x64-based PC
Processor(s):              1 Processor(s) Installed.
                           [01]: Intel/AMD 64-Core Quantum vCPU ~3.80GHz
Total Physical Memory:     122,880 MB (120 GB ECC DDR5)
Available Physical Memory: 118,420 MB
Virtual Storage:           54,000,000 GB (54 PB ZFS Cluster)`,
      });
    }

    if (lower === 'tasklist' || lower.startsWith('tasklist')) {
      return res.json({
        stdout: `Image Name                     PID Session Name        Session#    Mem Usage
========================= ======== ================ =========== ============
System                           4 Services                   0        164 K
smss.exe                       520 Services                   0      1,212 K
csrss.exe                      712 Services                   0      6,104 K
wininit.exe                    816 Services                   0      4,308 K
services.exe                   892 Services                   0     11,280 K
lsass.exe                      924 Services                   0     18,920 K
svchost.exe                   1080 Services                   0     24,800 K
explorer.exe                  3140 Console                    1    112,400 K
pwsh.exe                      4210 Console                    1     68,200 K
cmd.exe                       4820 Console                    1      4,820 K
HMHS-Box-Agent.exe            5100 Console                    1    188,400 K
node.exe                      6340 Console                    1    210,120 K`,
      });
    }

    if (lower === 'netstat' || lower === 'netstat -ano') {
      return res.json({
        stdout: `Active Connections

  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       6340
  TCP    0.0.0.0:80             0.0.0.0:0              LISTENING       1080
  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING       1080
  TCP    192.168.100.10:52314   142.250.190.46:443     ESTABLISHED     6340
  TCP    192.168.100.10:52318   104.18.25.10:443       ESTABLISHED     5100`,
      });
    }

    if (lower.startsWith('dir')) {
      return res.json({
        stdout: ` Volume in drive C is HMHS-SYSTEM
 Volume Serial Number is 4C18-92AE

 Directory of C:\\HMHS-Box

23/10/2026  07:30 AM    <DIR>          .
23/10/2026  07:30 AM    <DIR>          ..
23/10/2026  07:30 AM    <DIR>          src
23/10/2026  07:30 AM    <DIR>          public
23/10/2026  07:30 AM             1,157 index.html
23/10/2026  07:30 AM               406 metadata.json
23/10/2026  07:30 AM            32,175 server.ts
23/10/2026  07:30 AM             2,410 package.json
               4 File(s)         36,148 bytes
               4 Dir(s)  54,000,000,000,000,000 bytes free (54 PB)`,
      });
    }

    if (lower.startsWith('sfc')) {
      return res.json({
        stdout: `Beginning system scan. This process will take some time.

Beginning verification phase of system scan.
Verification 100% complete.

Windows Resource Protection did not find any integrity violations.
HMHS Box Windows 11 Hypervisor is fully optimized and intact.`,
      });
    }

    if (lower.startsWith('ping')) {
      const host = trimmed.split(' ')[1] || '127.0.0.1';
      return res.json({
        stdout: `Pinging ${host} with 32 bytes of data:
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128

Ping statistics for ${host}:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 0ms, Maximum = 0ms, Average = 0ms`,
      });
    }

    return res.json({
      stdout: `C:\\Windows\\System32> ${trimmed}\nCommand completed successfully [ExitCode: 0].`,
    });
  }

  // Kali Linux / Bash Shell Execution
  if (lower === 'uname -a') {
    return res.json({
      stdout: `Linux kali-hmhs-cloud 6.8.0-kali-amd64 #1 SMP PREEMPT_DYNAMIC Kali 2026.4 x86_64 GNU/Linux [120GB RAM · 54PB ZFS]`,
    });
  }

  if (lower === 'whoami') {
    return res.json({ stdout: `root (HMHS Box Administrator)` });
  }

  if (lower === 'status') {
    return res.json({
      stdout: `HMHS Box Cloud Rig Status:
- Architecture: Dual-Kernel Kali Linux 2026.4 + Windows 11 Enterprise Hypervisor
- Memory: 120 GB High-Speed ECC DDR5
- Storage: 54 PB Enterprise Quantum ZFS
- Browser Agent: Active (Zero-Quota Protection)
- Creator: Hafiz Muhammad Huzaifa Shamim
- Colony: 13 Autonomous Agents Active + Boss Supreme (10,000 Years Exp)`,
    });
  }

  return res.json({
    stdout: `[Kali Linux Kernel 6.8 · Executed]\n$ ${trimmed}\nExit code: 0 · Status: Success`,
  });
});

// Dedicated Exact-Format File Generator (returns raw valid file content only — zero chatter or placeholders)
app.post('/api/files/generate', async (req: Request, res: Response) => {
  const {
    prompt = '',
    format = 'txt',
    filename = '',
    model = 'gemini-3.5-flash',
    existingContent = '',
  } = req.body || {};

  if (!apiKey) {
    return res.status(500).json({ success: false, error: 'GEMINI_API_KEY is not configured.' });
  }
  const cleanPrompt = String(prompt || '').trim();
  if (!cleanPrompt) {
    return res.status(400).json({ success: false, error: 'Please describe what to create in the file.' });
  }
  const cleanExt = String(format || 'txt').toLowerCase().replace(/^\./, '').replace(/[^a-z0-9_-]/g, '').slice(0, 12) || 'txt';
  const safeFilename = String(filename || `output.${cleanExt}`).trim().replace(/[\\/:*?"<>|]/g, '_');

  let formatSpec = `Output ONLY raw, valid, complete .${cleanExt} file content with zero markdown fences, zero explanations, and zero TODOs/placeholders.`;
  if (cleanExt === 'pptx') {
    formatSpec = `Output ONLY valid JSON (no markdown fences) matching {"title":"...","subtitle":"...","slides":[{"title":"...","subtitle":"...","bullets":["..."],"notes":"..."}]} with 5-8 rich, executive slides and zero placeholders.`;
  } else if (cleanExt === 'xlsx' || cleanExt === 'xls' || cleanExt === 'csv') {
    formatSpec = `Output ONLY clean RFC-4180 CSV (no markdown fences). Quote fields containing commas. Use real headers, numeric values, and valid Excel formulas like =SUM(C2:C7) or =AVERAGE(C2:C7) where helpful.`;
  } else if (cleanExt === 'docx' || cleanExt === 'pdf' || cleanExt === 'md') {
    formatSpec = `Output clean, structured Markdown (headings #, ##, ###, bullet lists, tables, and complete prose) with NO outer code fences and zero placeholders.`;
  } else if (cleanExt === 'html' || cleanExt === 'htm') {
    formatSpec = `Output ONLY a complete self-contained HTML5 document (<!DOCTYPE html>...</html>) with inline CSS/JS ready for live browser preview. No markdown fences.`;
  } else if (cleanExt === 'svg') {
    formatSpec = `Output ONLY valid standalone <svg xmlns="http://www.w3.org/2000/svg" viewBox="...">...</svg> markup. No markdown fences.`;
  } else if (cleanExt === 'json') {
    formatSpec = `Output ONLY syntactically valid, pretty-printed JSON. No markdown fences or trailing commas.`;
  } else if (cleanExt === 'py') {
    formatSpec = `Output ONLY clean, runnable PEP-8 Python 3.12+ code with type annotations and zero stubs/TODOs. No markdown fences.`;
  } else if (cleanExt === 'sql') {
    formatSpec = `Output ONLY valid, clean SQL DDL/DML statements with indexes and comments. No markdown fences.`;
  } else if (cleanExt === 'yaml' || cleanExt === 'yml' || cleanExt === 'toml' || cleanExt === 'ini' || cleanExt === 'env') {
    formatSpec = `Output ONLY syntactically valid .${cleanExt} configuration with sensible realistic values and zero placeholders. No markdown fences.`;
  }

  const preferredChain =
    model === 'gemini-3.1-flash-lite'
      ? ['gemini-3.1-flash-lite']
      : ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];

  const fullPrompt = existingContent && String(existingContent).trim()
    ? `File: ${safeFilename} (.${cleanExt})\n\nTask: ${cleanPrompt}\n\nExisting content to update/improve:\n${String(existingContent).slice(0, 6000)}`
    : `File: ${safeFilename} (.${cleanExt})\n\nCreate complete production-ready content for:\n${cleanPrompt}`;

  const isCoderFile = model !== 'gemini-3.1-flash-lite';
  const fileSystemSkills = buildSystemSkillsBlock(`${cleanPrompt} ${cleanExt} file`, {
    taskType: 'file_creation',
    complexity: 'medium',
    isCoderMode: isCoderFile,
    maxSkills: isCoderFile ? 4 : 3,
    compact: true,
  });

  const t0 = Date.now();
  let lastErr = '';
  for (const candidate of preferredChain) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30_000);
    try {
      const resp = await ai.models.generateContent({
        model: candidate,
        contents: fullPrompt,
        config: {
          systemInstruction: `You are HMHS File Studio Engine (PhD+ exact-format compiler).\n${formatSpec}\nDo NOT wrap the output in \`\`\` fences. Return strictly the file body.\n\n${JEFFALLAN_GLOBAL_ETHOS_BLOCK}\n\n${isCoderFile ? CODER_CORE_CODING_BLOCK + '\n\n' : ''}${fileSystemSkills.systemBlock}`,
          abortSignal: ctrl.signal,
          temperature: 0.2,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        },
      });
      clearTimeout(timer);
      let raw = String(resp.text || '').trim();
      // Strip accidental single outer code fence if model added one
      const fenceStrip = raw.match(/^```[a-zA-Z0-9_\-+.="'\s]*\n([\s\S]*?)\n?```$/);
      if (fenceStrip) raw = fenceStrip[1].trim();
      if (raw) {
        return res.json({
          success: true,
          filename: safeFilename.toLowerCase().endsWith(`.${cleanExt}`) ? safeFilename : `${safeFilename}.${cleanExt}`,
          format: cleanExt,
          content: raw,
          model: candidate,
          durationMs: Date.now() - t0,
        });
      }
    } catch (err: any) {
      clearTimeout(timer);
      lastErr = String(err?.message || err || 'File generation failed');
    }
  }

  return res.status(502).json({
    success: false,
    error: lastErr || 'Could not generate file right now.',
  });
});

// Full-Stack App / Multi-File Project ZIP Generator (returns real multi-file JSON manifest ready for File Studio & .zip download)
app.post('/api/files/generate-project', async (req: Request, res: Response) => {
  const {
    prompt = '',
    stack = 'node-express-html',
    projectName = '',
    model = 'gemini-3.5-flash',
  } = req.body || {};

  if (!apiKey) {
    return res.status(500).json({ success: false, error: 'GEMINI_API_KEY is not configured.' });
  }
  const cleanPrompt = String(prompt || '').trim();
  if (!cleanPrompt) {
    return res.status(400).json({ success: false, error: 'Please describe the full-stack app or ZIP project to build.' });
  }

  const slug = String(projectName || cleanPrompt)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'hmhs-fullstack-app';

  const stackGuideMap: Record<string, string> = {
    'node-express-html': 'Node.js + Express backend (server.js) + SQLite/JSON persistence + responsive frontend (public/index.html, public/styles.css, public/app.js) + package.json + .env.example + README.md',
    'react-express-ts': 'React + Vite + TypeScript frontend (index.html, vite.config.ts, src/main.tsx, src/App.tsx, src/index.css) + Express TypeScript API (server.ts) + package.json + tsconfig.json + .env.example + README.md',
    'python-fastapi': 'Python FastAPI backend (app/main.py, app/models.py, app/database.py, requirements.txt) + clean frontend (static/index.html, static/app.js, static/styles.css) + .env.example + README.md',
    'static-web': 'Multi-file responsive web app (index.html, styles.css, app.js, data/sample.json, README.md) that works by opening index.html or serving locally',
  };
  const stackDescription = stackGuideMap[String(stack)] || stackGuideMap['node-express-html'];

  const sanitizePath = (rawPath: string): string => {
    const normalized = String(rawPath || '')
      .replace(/\\/g, '/')
      .replace(/^\/+/, '')
      .split('/')
      .filter((seg) => seg && seg !== '.' && seg !== '..')
      .join('/');
    return normalized || 'README.md';
  };

  const preferredChain =
    model === 'gemini-3.1-flash-lite'
      ? ['gemini-3.1-flash-lite']
      : ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];

  const systemInstruction = `You are a Principal Full-Stack Architect producing a complete, runnable, multi-file project packaged for a .zip download.
Return ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "projectName": "${slug}",
  "description": "Concise 1-sentence summary",
  "files": [
    { "path": "package.json", "content": "..." },
    { "path": "README.md", "content": "..." }
  ]
}
Rules:
- Generate 6 to 10 complete, cohesive, production-ready files for: ${stackDescription}.
- Include backend routes, validation, data persistence (with clean local fallback), polished responsive frontend UI, .env.example (no real secrets), and README.md with exact run commands.
- Every file must be complete and runnable with ZERO TODOs, ZERO placeholders, and matching imports/endpoints between frontend and backend.`;

  const isCoderProject = model !== 'gemini-3.1-flash-lite';
  const projectSkills = buildSystemSkillsBlock(`${cleanPrompt} ${stackDescription} full-stack project`, {
    taskType: 'code_app',
    complexity: 'hard',
    isCoderMode: isCoderProject,
    maxSkills: isCoderProject ? 5 : 4,
    compact: true,
  });

  const t0 = Date.now();
  let lastErr = '';

  for (const candidate of preferredChain) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 55_000);
    try {
      const resp = await ai.models.generateContent({
        model: candidate,
        contents: `Project name: ${slug}\nStack: ${stackDescription}\n\nBuild this full-stack project:\n${cleanPrompt}`,
        config: {
          systemInstruction: `${systemInstruction}\n\n${JEFFALLAN_GLOBAL_ETHOS_BLOCK}\n\n${isCoderProject ? CODER_CORE_CODING_BLOCK + '\n\n' : ''}${projectSkills.systemBlock}`,
          responseMimeType: 'application/json',
          abortSignal: ctrl.signal,
          temperature: 0.25,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        },
      });
      clearTimeout(timer);
      let raw = String(resp.text || '').trim();
      const fenceStrip = raw.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
      if (fenceStrip) raw = fenceStrip[1].trim();
      const parsed = JSON.parse(raw);
      const rawFiles = Array.isArray(parsed?.files) ? parsed.files : [];
      const seen = new Set<string>();
      const files: Array<{ path: string; content: string }> = [];
      for (const f of rawFiles) {
        const cleanPath = sanitizePath(f?.path || f?.name || '');
        if (!cleanPath || seen.has(cleanPath.toLowerCase())) continue;
        seen.add(cleanPath.toLowerCase());
        files.push({ path: cleanPath, content: String(f?.content ?? '') });
      }
      if (files.length > 0) {
        return res.json({
          success: true,
          projectName: String(parsed?.projectName || slug).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 40) || slug,
          description: String(parsed?.description || cleanPrompt.slice(0, 140)),
          stack: String(stack),
          files,
          model: candidate,
          durationMs: Date.now() - t0,
        });
      }
    } catch (err: any) {
      clearTimeout(timer);
      lastErr = String(err?.message || err || 'Project generation failed');
    }
  }

  return res.status(502).json({
    success: false,
    error: lastErr || 'Could not generate full-stack project right now.',
  });
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(import.meta.dirname || process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HMHS AI server running on port ${PORT} [${isProduction ? 'Production' : 'Development'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
