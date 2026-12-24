import type { ComplexityAssessment } from './capabilityEngine.ts';
import { buildSystemSkillsBlock } from './jeffallanSkillsEngine.ts';

export type BrainDomain =
  | 'code_app'
  | 'image_gen'
  | 'file_creation'
  | 'web_search'
  | 'data_analysis'
  | 'deep_reasoning'
  | 'general';

export interface BrainMessageLike {
  role?: string;
  content?: string;
}

export interface CognitiveBrainReport {
  enabled: boolean;
  domain: BrainDomain;
  brainModel: string;
  brainLabel: string;
  playbooksActive: string[];
  memoryFactsCount: number;
  isRomanUrdu: boolean;
  complexity: ComplexityAssessment['complexity'];
  autoThinking: ComplexityAssessment['autoThinking'];
  matchedSkills: string[];
  systemBlock: string;
}

export interface ModelBrainProfile {
  model: string;
  label: string;
  badge: string;
  directives: string[];
  subAgentDirective: string;
}

export function getModelBrainProfile(modelId?: string): ModelBrainProfile {
  switch (modelId) {
    case 'gemini-3.1-flash-lite':
      return {
        model: 'gemini-3.1-flash-lite',
        label: 'Gemini Daily Brain',
        badge: 'DAILY BRAIN',
        directives: [
          'Use Gemini Daily Instant Architecture: answer fast, clearly, accurately, and practically with zero fluff and complete outputs.',
          'Apply matching system skills across all 6 integrated repos (including Supervisor-Skills evidence calibration, UI/UX Pro Max, prove-it, deslop, and task-observer) whenever relevant.',
        ],
        subAgentDirective:
          'You are the Gemini Daily Brain. Rapidly decompose the request, calibrate claims to evidence (Supervisor-Skills), surface key edge cases, and hand the Master CEO a tight verified blueprint (max 120 words).',
      };
    case 'gemini-3.5-flash':
    case 'gemini-3.5-flash-lite':
    default:
      return {
        model: 'gemini-3.5-flash-lite',
        label: 'Coder PhD+ Master Brain',
        badge: 'CODER BRAIN',
        directives: [
          'Use Coder PhD+ Master Architecture (3.5): ALWAYS engage matched playbooks across all 6 combined skill systems (Jeffallan, Vibe-Skills, 100x-engineer, Supervisor-Skills, UI/UX Pro Max, one-skill-to-rule-them-all).',
          'Enforce formal problem decomposition, prove-it verification, deslop zero-noise code, Supervisor-Skills fatal-flaw & evidence rigor, UI/UX Pro Max accessibility/responsiveness (on UI tasks), task-observer continuity, and exact file-format syntax.',
        ],
        subAgentDirective:
          'You are the Coder PhD+ Master Brain (3.5). Execute doctoral-level root-cause analysis with full combined skill rigor (Fullstack Guardian, TypeScript Pro, Debugging Wizard, Prove-It, Deslop, Supervisor-Skills, UI/UX Pro Max, Secure Code Guardian, Task Observer) and deliver a razor-sharp verified blueprint for the Master CEO (max 150 words).',
      };
  }
}

function detectRomanUrdu(text: string): boolean {
  return /\b(kya|kyun|kaise|kaisa|banao|bana do|likho|likh do|kro|karo|krna|karna|hai|hay|nahi|nhi|bhai|yaar|mera|meri|apna|tum|aap|acha|theek|chahiye|dalo|hata|phir|bhi|aur|yeh|ye|wo|sirf|zyada|bahut)\b/i.test(
    text
  );
}

function extractConversationMemory(messages: BrainMessageLike[]): string[] {
  const facts: string[] = [];
  const prior = messages.slice(0, -1).slice(-8);

  for (const m of prior) {
    const raw = String(m.content || '').replace(/\s+/g, ' ').trim();
    if (!raw) continue;
    const roleLabel = m.role === 'user' ? 'User' : 'Prior Assistant';

    if (
      m.role === 'user' &&
      (raw.length <= 240 || /\b(always|never|only|prefer|must|use|default|language|fix|remember|keep|remove|make)\b/i.test(raw))
    ) {
      facts.push(`- ${roleLabel} context: ${raw.slice(0, 220)}`);
    } else if (m.role !== 'user' && raw.length > 0) {
      const firstSentence = raw.split(/(?<=[.!?])\s+/)[0] || raw;
      facts.push(`- ${roleLabel} summary: ${firstSentence.slice(0, 180)}`);
    }
  }

  return facts.slice(-6);
}

/**
 * Model-matched PhD+ Cognitive Support Brain layer.
 * Routes 3.5 family -> 3.5 Flash Lite PhD+ Master Brain, 3.1 -> 3.1 PhD+ Support Brain.
 */
export function buildCognitiveBrainContext(
  messages: BrainMessageLike[],
  latestPrompt: string,
  primaryDomain: BrainDomain,
  assessment: ComplexityAssessment,
  enabled = true,
  targetModel?: string
): CognitiveBrainReport {
  const profile = getModelBrainProfile(targetModel);

  if (!enabled) {
    return {
      enabled: false,
      domain: primaryDomain,
      brainModel: profile.model,
      brainLabel: profile.label,
      playbooksActive: assessment.matchedDomains,
      memoryFactsCount: 0,
      isRomanUrdu: false,
      complexity: assessment.complexity,
      autoThinking: assessment.autoThinking,
      matchedSkills: assessment.matchedSkills,
      systemBlock: '',
    };
  }

  const isRomanUrdu = detectRomanUrdu(latestPrompt);
  const memoryFacts = extractConversationMemory(messages);
  const isCoderMode = targetModel !== 'gemini-3.1-flash-lite';
  const systemSkills = buildSystemSkillsBlock(latestPrompt, {
    taskType: primaryDomain,
    complexity: assessment.complexity,
    isCoderMode,
    maxSkills: isCoderMode
      ? assessment.complexity === 'easy'
        ? 3
        : 6
      : assessment.complexity === 'easy'
        ? 2
        : 4,
    compact: !isCoderMode && assessment.complexity === 'easy',
  });
  const mergedSkills = Array.from(new Set([...systemSkills.skillNames, ...assessment.matchedSkills])).slice(0, 10);

  const lines: string[] = [
    `[HMHS ${profile.badge} · ${profile.label.toUpperCase()} (${profile.model}) · TASK TIER: ${assessment.complexity.toUpperCase()} · THINKING: ${assessment.autoThinking}]`,
    `Active Domains: ${assessment.matchedDomains.join(', ')}`,
    `Active System Skills (${systemSkills.skillIds.length}): ${systemSkills.skillNames.join(', ')}`,
    `Key Capabilities Engaged: ${assessment.matchedSkills.join(', ')}`,
    'Model-Matched Brain Protocol:',
    ...profile.directives.map((d) => `- ${d}`),
    assessment.complexity === 'easy'
      ? '- Answer cleanly, directly, and accurately with zero unnecessary verbosity.'
      : '- Break the request into sub-steps, inspect edge cases and constraints, verify accuracy internally, then deliver the single sharpest verified answer.',
  ];

  if (isRomanUrdu) {
    lines.push(
      '- Language Alignment: The user wrote in Roman Urdu/English mix — respond clearly in natural Roman Urdu/English blend while keeping code, APIs, and technical terms cleanly in English.'
    );
  }

  if (assessment.checklist.length > 0) {
    lines.push('\nTargeted Quality Directives:');
    for (const item of assessment.checklist) {
      lines.push(`- ${item}`);
    }
  }

  if (memoryFacts.length > 0) {
    lines.push('\nDistilled Working Memory from Recent Turns:');
    lines.push(...memoryFacts);
  }

  lines.push(`[END ${profile.badge}]`);

  return {
    enabled: true,
    domain: primaryDomain,
    brainModel: profile.model,
    brainLabel: profile.label,
    playbooksActive: assessment.matchedDomains,
    memoryFactsCount: memoryFacts.length,
    isRomanUrdu,
    complexity: assessment.complexity,
    autoThinking: assessment.autoThinking,
    matchedSkills: mergedSkills,
    systemBlock: lines.join('\n'),
  };
}
