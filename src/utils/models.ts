import { GeminiModelId, ThinkingMode } from '../types';

export interface ThinkingOption {
  value: ThinkingMode;
  label: string;
  summary: string;
}

export interface ModelMetadata {
  id: GeminiModelId;
  name: string;
  shortName: string;
  series: string;
  tierLabel: string;
  summary: string;
  strengths: string[];
  thinkingProfileTitle: string;
  thinkingProfileDescription: string;
  defaultThinking: ThinkingMode;
  colonyThinking: ThinkingMode;
  supportedThinking: ThinkingOption[];
  speedProfile: string;
  reasoningProfile: string;
  bestFor: string;
  timeoutMs: number;
  accentText: string;
  accentBorder: string;
  accentBg: string;
}

const AUTO_AND_NONE_OPTIONS: ThinkingOption[] = [
  {
    value: 'AUTO',
    label: 'Auto',
    summary: 'Smart auto-router: fast direct reply for casual chat, PhD+ 3+3+3 agent triads + 360 combined system skills for coding & deep work',
  },
  {
    value: 'NONE',
    label: 'None',
    summary: 'Zero thinking overhead for instant direct replies (budget 0)',
  },
];

export const FREE_KEY_MODELS: ModelMetadata[] = [
  {
    id: 'gemini-3.5-flash',
    name: 'Coder',
    shortName: 'Coder',
    series: 'Coder (3.5) + 360 Combined Skills + Brain',
    tierLabel: 'Default · Master Coder',
    summary:
      'Primary Coder engine (3.5) with 360 combined skills (Jeffallan, Vibe-Skills, 100x-engineer, Supervisor-Skills, UI/UX Pro Max, one-skill) always active across its brain, all 59 agents, and full-stack ZIP exports.',
    strengths: ['360 Combined Skills Always On', 'Supervisor + UI/UX + Prove-It', 'Full-Stack ZIP & Code Review'],
    thinkingProfileTitle: 'Auto / None + Coder Multi-Agent',
    thinkingProfileDescription:
      'Auto engages the Coder PhD+ Brain, core coding/research/UI/verification playbooks, and 3+3+3 specialist triads matched to each task. None skips thinking overhead while keeping skills active.',
    defaultThinking: 'AUTO',
    colonyThinking: 'AUTO',
    supportedThinking: AUTO_AND_NONE_OPTIONS,
    speedProfile: 'Fast',
    reasoningProfile: 'Coder (Easy→Extreme)',
    bestFor: 'Full-stack coding, UI/UX design, deep research, debugging, security & file builds',
    timeoutMs: 95_000,
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentBorder: 'border-emerald-300 dark:border-emerald-500/40',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini Daily',
    shortName: 'Gemini Daily',
    series: 'Gemini Daily (3.1) + 360 Dynamic Skills',
    tierLabel: 'Daily · Instant Assistant',
    summary:
      'Fast everyday Gemini Daily (3.1) with true budget-0 None mode, Gemini Daily Brain, dynamic matching across 360 combined skills (incl. Supervisor-Skills), and high-throughput quota efficiency.',
    strengths: ['Sub-Second Replies', 'True Budget-0 None', 'Daily Quota Efficiency'],
    thinkingProfileTitle: 'Instant Daily / Auto Agents',
    thinkingProfileDescription:
      'Choose Auto to scale thinking and parallel agents with matching system skills. Choose None for true thinkingBudget: 0 instant everyday responses.',
    defaultThinking: 'AUTO',
    colonyThinking: 'AUTO',
    supportedThinking: AUTO_AND_NONE_OPTIONS,
    speedProfile: 'Instant',
    reasoningProfile: 'Daily (Easy→Extreme)',
    bestFor: 'Fast daily Q&A, quick edits, summaries, drafts & lightweight coding',
    timeoutMs: 95_000,
    accentText: 'text-teal-700 dark:text-teal-300',
    accentBorder: 'border-teal-300 dark:border-teal-500/40',
    accentBg: 'bg-teal-50 dark:bg-teal-950/30',
  },
];

export const ALL_MODELS: ModelMetadata[] = FREE_KEY_MODELS;

export const VALID_MODEL_IDS: GeminiModelId[] = ALL_MODELS.map((m) => m.id);

export const DEFAULT_MODEL_ID: GeminiModelId = 'gemini-3.5-flash';

export const MODEL_THINKING_OPTIONS: ThinkingOption[] = AUTO_AND_NONE_OPTIONS;

export function getModelMeta(modelId?: string): ModelMetadata {
  return ALL_MODELS.find((m) => m.id === modelId) || FREE_KEY_MODELS.find((m) => m.id === DEFAULT_MODEL_ID)!;
}

export function normalizeThinkingForModel(_modelId: GeminiModelId, mode?: ThinkingMode): ThinkingMode {
  if (mode === 'NONE') return 'NONE';
  return 'AUTO';
}

export function getThinkingLabel(_modelId: string | undefined, mode?: ThinkingMode): string {
  switch (mode) {
    case 'NONE':
      return 'None';
    case 'MINIMAL':
      return 'Minimal (Auto)';
    case 'LOW':
      return 'Low (Auto)';
    case 'MEDIUM':
      return 'Medium (Auto)';
    case 'HIGH':
      return 'High (Auto)';
    case 'AUTO':
    default:
      return 'Auto';
  }
}

export function formatModelDisplayName(modelId?: string): string {
  const found = ALL_MODELS.find((m) => m.id === modelId);
  if (found) return found.name;
  if (modelId === 'gemini-3.5-flash-lite') return 'Coder Brain';
  return 'Coder';
}
