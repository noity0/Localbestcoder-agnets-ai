import {
  JEFFALLAN_AGENT_PLAYBOOKS,
  JEFFALLAN_SKILLS_CATALOG,
  JEFFALLAN_SKILLS_SOURCE,
  type JeffallanSkill,
} from './jeffallanSkillsCatalog.ts';
import {
  EXTRA_SKILLS_CATALOG,
  EXTRA_SKILLS_SOURCES,
} from './extraSkillsCatalog.ts';
import {
  SUPERVISOR_SKILLS_CATALOG,
  SUPERVISOR_SKILLS_SOURCE,
} from './supervisorSkillsCatalog.ts';

export interface UnifiedSystemSkill extends JeffallanSkill {
  source: string;
}

export const ALL_SYSTEM_SKILLS: UnifiedSystemSkill[] = [
  ...JEFFALLAN_SKILLS_CATALOG.map((s) => ({ ...s, source: 'jeffallan' })),
  ...EXTRA_SKILLS_CATALOG,
  ...SUPERVISOR_SKILLS_CATALOG,
];

export const JEFFALLAN_TOTAL_SKILLS = ALL_SYSTEM_SKILLS.length;

export const SYSTEM_SKILL_SOURCES = [
  { id: 'jeffallan', label: 'Jeffallan/claude-skills', url: JEFFALLAN_SKILLS_SOURCE, count: JEFFALLAN_SKILLS_CATALOG.length },
  { id: 'vibe-skills', label: 'Vibe-Skills', url: 'https://github.com/foryourhealth111-pixel/Vibe-Skills', count: EXTRA_SKILLS_SOURCES['vibe-skills'] || 0 },
  { id: '100x-engineer', label: '100x-engineer-skill', url: 'https://github.com/DeadInternetStudios/100x-engineer-skill', count: EXTRA_SKILLS_SOURCES['100x-engineer'] || 0 },
  { id: 'supervisor-skills', label: 'Supervisor-Skills', url: SUPERVISOR_SKILLS_SOURCE, count: SUPERVISOR_SKILLS_CATALOG.length },
  { id: 'ui-ux-pro-max', label: 'ui-ux-pro-max-skill', url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill', count: EXTRA_SKILLS_SOURCES['ui-ux-pro-max'] || 0 },
  { id: 'one-skill', label: 'one-skill-to-rule-them-all', url: 'https://github.com/rebelytics/one-skill-to-rule-them-all', count: EXTRA_SKILLS_SOURCES['one-skill'] || 0 },
];

export { JEFFALLAN_SKILLS_SOURCE };

export interface MatchedSkillResult {
  skill: UnifiedSystemSkill;
  score: number;
  matchedTriggers: string[];
}

export interface MatchSkillsOptions {
  taskType?: string;
  complexity?: 'easy' | 'medium' | 'hard' | 'extreme';
  agentName?: string;
  agentRole?: string;
  agentDivision?: string;
  maxSkills?: number;
  includeRelatedBoost?: boolean;
  isCoderMode?: boolean;
}

const CODER_CORE_CODING_IDS = new Set([
  'fullstack-guardian',
  'typescript-pro',
  'javascript-pro',
  'react-expert',
  'api-designer',
  'architecture-designer',
  'debugging-wizard',
  'code-reviewer',
  'secure-code-guardian',
  'test-master',
  'sql-pro',
  'postgres-pro',
  'python-pro',
  'database-optimizer',
  'code-documenter',
  'nextjs-developer',
  'nestjs-expert',
  'fastapi-expert',
  'devops-engineer',
  'sre-engineer',
  'spec-miner',
  'the-fool',
  'prove-it',
  'deslop',
  'unslop-text',
  'ui-ux-pro-max',
  'design-system',
  'ui-styling',
  'task-observer',
  '100x-cook',
  '100x-judge',
  'create-plan',
  'error-resolver',
  'architecture-patterns',
]);

export const CODER_CORE_CODING_BLOCK = [
  `[CODER MODEL (3.5) — ALWAYS-ON MASTER SYSTEM (${JEFFALLAN_TOTAL_SKILLS} COMBINED SKILLS)]`,
  'Always execute these integrated coding, verification, UI/UX, and anti-slop playbooks across the brain, every sub-agent, and the final answer:',
  '- Fullstack Guardian & Architecture Designer: Wire frontend, API, DB schema, validation, and env configs end-to-end in minimal cohesive modules with zero stubs or broken imports.',
  '- TypeScript / Language Pro: Strict types, explicit return types on public APIs, discriminated unions, zero unchecked any.',
  '- Debugging Wizard & Prove-It (100x): Trace Root Cause → Pattern Analysis → Hypothesis → Minimal Fix. Name what must work and verify edge cases/syntax/imports before claiming done.',
  '- Secure Code Guardian: Validate every input, parameterize SQL/queries, sanitize outputs, never hardcode secrets, enforce server-side auth.',
  '- Deslop (Vibe-Skills) & Unslop (100x): Zero redundant comments, zero dead boilerplate, zero unnecessary try/catch noise, and crisp natural prose.',
  '- UI/UX Pro Max (for any UI/HTML/React/CSS): WCAG 4.5:1 contrast, 44x44px touch targets, mobile-first zero horizontal overflow, semantic theme tokens, SVG icons (no emoji icons), clear loading/error states, CLS < 0.1.',
  '- Task Observer (One-Skill) & Code Reviewer: Remember user corrections/preferences from recent turns and perform a 2-stage internal check (1. Spec Compliance → 2. Code Quality).',
  '[END CODER MODEL MASTER SYSTEM]',
].join('\n');

/**
 * Unified always-on operating ethos compiled from all 6 integrated skill repositories:
 * Jeffallan/claude-skills + Vibe-Skills + 100x-engineer-skill + HKUSTDial/Supervisor-Skills + ui-ux-pro-max-skill + one-skill-to-rule-them-all.
 */
export const JEFFALLAN_GLOBAL_ETHOS: string[] = [
  '1% Activation Rule (Jeffallan): Whenever a task touches coding, UI/UX, architecture, debugging, security, testing, data, science, ML, cloud, docs, or planning, automatically execute the matched system playbooks—never rationalize skipping them.',
  'Prove-It Verification (100x-engineer): Never claim work is done, fixed, or passing without checking the concrete logic, types, imports, formulas, and output format; explicitly flag anything unverified.',
  'Systematic 4-Phase Debugging (Jeffallan): Trace (1) Root Cause → (2) Pattern Analysis → (3) Hypothesis Check → (4) Minimal Verified Fix. Rethink architecture after 3 failed approaches.',
  'Deslop & Unslop Discipline (Vibe-Skills + 100x): Strip AI-generated slop—no redundant comments, no dead boilerplate, no unchecked `any`, no fake-insight filler prose.',
  'UI/UX Pro Max Priority (nextlevelbuilder): On any visual/UI task enforce 4.5:1 contrast, keyboard/ARIA accessibility, 44x44px touch targets, mobile-first zero overflow, semantic tokens, and crisp SVG icons (no emoji UI icons).',
  'Task Observer Awareness (one-skill-to-rule-them-all): Track corrections, repeated patterns, and stated user preferences across turns so validated lessons stay applied automatically.',
  'Research & Supervisor Rigor (HKUSTDial/Supervisor-Skills): Calibrate claims to evidence, screen ideas for fatal flaws (significance, novelty, feasibility, clarity), structure deep research/papers/benchmarks rigorously, and review submissions critically before finalizing.',
  'Two-Stage Review & YAGNI (Jeffallan): Verify (1) Spec Compliance FIRST, then (2) Code Quality, security, and edge cases. Touch only what is needed and match existing project style.',
  'Direct Communication: Zero agreement theater or sycophancy ("Great question!", "You are absolutely right!"). Lead directly with the verified solution, fenced code blocks, or exact-format downloadable files.',
];

export const JEFFALLAN_GLOBAL_ETHOS_BLOCK = [
  `[UNIFIED ENGINEERING, RESEARCH & DESIGN SYSTEM — ${JEFFALLAN_TOTAL_SKILLS} SKILLS ACROSS 6 REPOS (ALWAYS ON)]`,
  ...JEFFALLAN_GLOBAL_ETHOS.map((rule) => `- ${rule}`),
  '[END UNIFIED SYSTEM ETHOS]',
].join('\n');

const SKILL_BY_ID = new Map<string, UnifiedSystemSkill>(
  ALL_SYSTEM_SKILLS.map((s) => [s.id.toLowerCase(), s])
);

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'using',
  'use', 'when', 'make', 'build', 'create', 'app', 'code', 'file', 'help', 'need',
  'want', 'give', 'please', 'can', 'how', 'what', 'why', 'kro', 'karo', 'banao',
  'hai', 'hay', 'aur', 'ye', 'yeh', 'mera', 'isko', 'liye', 'mujhe', 'ek', 'all',
]);

function normalizeText(text: string): string {
  return String(text || '').toLowerCase();
}

function tokenize(text: string): string[] {
  return normalizeText(text)
    .replace(/[^a-z0-9+#._/-]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getFallbackSkillIds(taskType?: string, queryLower?: string, isCoderMode = false): string[] {
  const q = queryLower || '';
  if (/\b(ui|ux|design|frontend|landing|dashboard|layout|theme|tailwind|css|html|responsive|color|modal|card|button|navbar)\b/i.test(q)) {
    return ['ui-ux-pro-max', 'design-system', 'ui-styling', 'react-expert'];
  }
  if (/\b(bug|error|fail|crash|fix|broken|not working|debug|exception|stack|issue|nahe|nahi chal|theek)\b/i.test(q)) {
    return ['debugging-wizard', 'prove-it', 'error-resolver', 'code-reviewer'];
  }
  if (/\b(clean|refactor|slop|simplify|boiler|tidy)\b/i.test(q)) {
    return ['deslop', 'unslop-text', 'code-reviewer'];
  }
  if (/\b(security|auth|jwt|oauth|xss|csrf|sql\s*injection|owasp|secret|vulnerability|rbac|encrypt)\b/i.test(q)) {
    return ['secure-code-guardian', 'security-reviewer', 'fullstack-guardian'];
  }
  if (/\b(test|vitest|jest|playwright|e2e|unit test|coverage|qa|spec)\b/i.test(q)) {
    return ['test-master', 'prove-it', 'playwright-expert'];
  }
  if (/\b(plan|architect|design|system|spec|requirement|tradeoff|scale|microservice)\b/i.test(q)) {
    return ['architecture-designer', 'create-plan', 'spec-miner', 'the-fool'];
  }
  if (/\b(research|literature\s*review|paper|survey|citation|rebuttal|benchmark|ablation|hypothesis|thesis|academic)\b/i.test(q)) {
    return ['deep-research', 'idea-evaluator', 'paper-writer', 'pre-submission-reviewer'];
  }
  if (/\b(slide|pptx|deck|presentation|powerpoint)\b/i.test(q)) {
    return ['slides', 'ui-ux-pro-max', 'design'];
  }
  if (/\b(doc|readme|prd|guide|api doc|comment|explain|pdf|docx|word)\b/i.test(q)) {
    return ['code-documenter', 'docs-writer', 'unslop-text'];
  }

  if (isCoderMode) {
    return ['fullstack-guardian', 'typescript-pro', 'debugging-wizard', 'prove-it', 'deslop'];
  }

  switch (taskType) {
    case 'code_app':
      return ['fullstack-guardian', 'architecture-designer', 'ui-ux-pro-max', 'prove-it'];
    case 'data_analysis':
      return ['sql-pro', 'pandas-pro', 'exploratory-data-analysis', 'database-optimizer'];
    case 'deep_reasoning':
      return ['the-fool', 'architecture-designer', 'task-observer', 'spec-miner'];
    case 'file_creation':
      return ['fullstack-guardian', 'code-documenter', 'unslop-text'];
    case 'web_search':
      return ['comprehensive-research-agent', 'spec-miner', 'the-fool'];
    default:
      return ['task-observer', 'prove-it', 'unslop-text'];
  }
}

/**
 * Matches the user's request (and optional delegated agent profile) against ALL 348 combined skills.
 */
export function matchSkillsForTask(
  prompt: string,
  options: MatchSkillsOptions = {}
): MatchedSkillResult[] {
  const {
    taskType,
    complexity = 'medium',
    agentName = '',
    agentRole = '',
    agentDivision = '',
    isCoderMode = false,
    maxSkills = isCoderMode
      ? complexity === 'easy'
        ? 3
        : 6
      : complexity === 'easy'
        ? 2
        : complexity === 'medium'
          ? 3
          : 5,
    includeRelatedBoost = complexity !== 'easy' || isCoderMode,
  } = options;

  const promptLower = normalizeText(prompt);
  const roleText = normalizeText(`${agentName} ${agentRole} ${agentDivision}`);
  const combinedTokens = new Set(tokenize(`${promptLower} ${roleText}`));
  const primaryScores = new Map<string, MatchedSkillResult>();

  for (const skill of ALL_SYSTEM_SKILLS) {
    let score = 0;
    const matchedTriggers: string[] = [];

    // 1) Direct id or name match inside user prompt / agent role
    const idPhrase = skill.id.replace(/-/g, ' ');
    const idRegex = new RegExp(`\\b${escapeRegex(idPhrase)}\\b`, 'i');
    if (idRegex.test(promptLower) || promptLower.includes(skill.id)) {
      score += 18;
      matchedTriggers.push(skill.id);
    } else if (roleText && idRegex.test(roleText)) {
      score += 8;
      matchedTriggers.push(skill.id);
    }

    // 2) Metadata triggers (exact phrase matches weighted highest)
    for (const rawTrigger of skill.triggers) {
      const trig = rawTrigger.toLowerCase().trim();
      if (!trig || trig.length < 2) continue;

      const trigRegex =
        /^[a-z0-9]+$/i.test(trig)
          ? new RegExp(`\\b${escapeRegex(trig)}\\b`, 'i')
          : new RegExp(escapeRegex(trig), 'i');

      if (trigRegex.test(promptLower)) {
        score += trig.includes(' ') ? 9 : 6;
        if (matchedTriggers.length < 4 && !matchedTriggers.includes(rawTrigger)) {
          matchedTriggers.push(rawTrigger);
        }
      } else if (roleText && trigRegex.test(roleText)) {
        score += trig.includes(' ') ? 3.5 : 2;
      }
    }

    // 3) Lightweight token overlap with skill name/domain/description
    if (score > 0 || combinedTokens.size > 0) {
      const metaTokens = tokenize(`${skill.name} ${skill.domain} ${skill.description}`);
      let tokenHits = 0;
      for (const t of metaTokens) {
        if (combinedTokens.has(t)) {
          tokenHits++;
          if (tokenHits >= 4) break;
        }
      }
      score += tokenHits * (score > 0 ? 1.15 : 0.7);
    }

    // 4) Cross-repo high-signal workflow intent boosts
    if (
      skill.id === 'ui-ux-pro-max' &&
      /\b(ui|ux|design|frontend|html|css|tailwind|react|page|website|landing|dashboard|modal|navbar|responsive|theme|dark\s*mode|light\s*mode|app\s*ui|redesign|ui\s*acha)\b/i.test(promptLower)
    ) {
      score += 14;
      if (!matchedTriggers.includes('ui/ux')) matchedTriggers.push('ui/ux');
    }
    if (
      skill.id === 'design-system' &&
      /\b(design\s*system|tokens?|palette|typography|spacing|brand|component\s*library|theme)\b/i.test(promptLower)
    ) {
      score += 10;
    }
    if (
      skill.id === 'prove-it' &&
      /\b(fix|bug|error|verify|test|done|working|ready|build|deploy|publish|debug|prove|check)\b/i.test(promptLower)
    ) {
      score += 10;
      if (!matchedTriggers.includes('verify')) matchedTriggers.push('verify');
    }
    if (
      skill.id === 'deslop' &&
      /\b(clean|refactor|slop|polish|simplify|review|rewrite|improve\s*code)\b/i.test(promptLower)
    ) {
      score += 11;
    }
    if (
      skill.id === 'unslop-text' &&
      /\b(write|essay|blog|readme|doc|copy|article|email|summary|rewrite|polish)\b/i.test(promptLower)
    ) {
      score += 8;
    }
    if (
      skill.id === 'task-observer' &&
      /\b(always|remember|skill|workflow|multi[\s-]?step|agent|observe|improve|system|every\s*time)\b/i.test(promptLower)
    ) {
      score += 9;
    }
    if (
      skill.id === 'debugging-wizard' &&
      /\b(bug|error|fail|crash|fix|broken|not working|debug|exception|500|404|429|timeout|nahe chal|theek)\b/i.test(promptLower)
    ) {
      score += 11;
      if (!matchedTriggers.includes('debugging')) matchedTriggers.push('debugging');
    }
    if (
      skill.id === 'code-reviewer' &&
      /\b(review|audit|refactor|clean up|improve|best practice|check code)\b/i.test(promptLower)
    ) {
      score += 9;
    }
    if (
      skill.id === 'fullstack-guardian' &&
      /\b(full[\s-]?stack|end[\s-]?to[\s-]?end|complete app|zip|backend.*frontend|frontend.*backend)\b/i.test(promptLower)
    ) {
      score += 12;
    }
    if (
      skill.id === 'secure-code-guardian' &&
      /\b(auth|jwt|oauth|login|password|rbac|security|secure|owasp|xss|csrf|sqli)\b/i.test(promptLower)
    ) {
      score += 10;
    }
    if (
      skill.id === 'test-master' &&
      /\b(test|qa|edge case|verify|regression|unit|integration|e2e)\b/i.test(promptLower)
    ) {
      score += 8;
    }
    if (
      skill.id === 'react-expert' &&
      /\b(react|jsx|tsx|hooks|usestate|useeffect|component|spa|vite)\b/i.test(promptLower)
    ) {
      score += 9;
    }
    if (
      skill.id === 'firebase-expert' &&
      /\b(firebase|firestore|cloud\s*functions|security\s*rules|authdomain)\b/i.test(promptLower)
    ) {
      score += 11;
    }
    if (
      skill.id === 'postgres-pro' &&
      /\b(postgres|postgresql|pgvector|psql|supabase|neon)\b/i.test(promptLower)
    ) {
      score += 10;
    }
    if (
      skill.id === 'slides' &&
      /\b(pptx|slides|presentation|pitch\s*deck|powerpoint)\b/i.test(promptLower)
    ) {
      score += 11;
    }

    if (
      skill.id === 'deep-research' &&
      /\b(deep\s*research|literature\s*review|systematic\s*review|state\s*of\s*the\s*art|survey|evidence|citation|sources)\b/i.test(promptLower)
    ) {
      score += 13;
      if (!matchedTriggers.includes('deep research')) matchedTriggers.push('deep research');
    }
    if (
      skill.id === 'idea-evaluator' &&
      /\b(idea|proposal|novelty|feasibility|critique|evaluate|fatal\s*flaw|worth\s*building)\b/i.test(promptLower)
    ) {
      score += 11;
    }
    if (
      skill.id === 'paper-writer' &&
      /\b(paper|manuscript|research\s*paper|icml|neurips|iclr|acl|cvpr|vldb|conference|journal|abstract|latex)\b/i.test(promptLower)
    ) {
      score += 12;
    }
    if (
      skill.id === 'pre-submission-reviewer' &&
      /\b(pre[\s-]?submission|review\s*paper|peer\s*review|submission|checklist|weakness|reviewer)\b/i.test(promptLower)
    ) {
      score += 12;
    }
    if (
      skill.id === 'rebuttal-guidance' &&
      /\b(rebuttal|reviewer\s*comment|meta[\s-]?review|response\s*to\s*reviewers|camera[\s-]?ready)\b/i.test(promptLower)
    ) {
      score += 14;
    }
    if (
      skill.id === 'figure-designer' &&
      /\b(scientific\s*figure|paper\s*figure|overview\s*figure|motivated\s*example|experimental\s*plot|matplotlib|seaborn)\b/i.test(promptLower)
    ) {
      score += 12;
    }
    if (
      skill.id === 'drawio-reconstruction' &&
      /\b(drawio|draw\.io|mxgraph|editable\s*diagram|reconstruct\s*diagram)\b/i.test(promptLower)
    ) {
      score += 14;
    }
    if (
      skill.id === 'benchmark-paper-template' &&
      /\b(benchmark|leaderboard|evaluation\s*suite|dataset\s*paper)\b/i.test(promptLower)
    ) {
      score += 11;
    }
    if (
      skill.id === 'vibe-research-workflow' &&
      /\b(vibe\s*research|research\s*workflow|experiment\s*pipeline|end[\s-]?to[\s-]?end\s*research)\b/i.test(promptLower)
    ) {
      score += 12;
    }

    // Prefer core Jeffallan + curated meta/supervisor skills slightly on ties, and boost all coding skills in Coder mode
    if (
      skill.source === 'jeffallan' ||
      skill.source === 'ui-ux-pro-max' ||
      skill.source === '100x-engineer' ||
      skill.source === 'one-skill' ||
      skill.source === 'supervisor-skills'
    ) {
      if (score >= 2.2) score += 1.2;
    }
    if (isCoderMode && CODER_CORE_CODING_IDS.has(skill.id)) {
      score += 3.5;
    }

    if (score >= 2.2) {
      primaryScores.set(skill.id, { skill, score, matchedTriggers });
    }
  }

  // 5) 1-hop relatedSkills graph boost from top 2 strong primary matches
  if (includeRelatedBoost && primaryScores.size > 0) {
    const topSeeds = Array.from(primaryScores.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .filter((r) => r.score >= 6);

    for (const seed of topSeeds) {
      for (const relId of seed.skill.relatedSkills) {
        const relSkill = SKILL_BY_ID.get(relId.toLowerCase());
        if (!relSkill) continue;
        const existing = primaryScores.get(relSkill.id);
        if (existing) {
          existing.score += 1.5;
        } else {
          primaryScores.set(relSkill.id, {
            skill: relSkill,
            score: 2.8,
            matchedTriggers: [`related:${seed.skill.id}`],
          });
        }
      }
    }
  }

  let ranked = Array.from(primaryScores.values()).sort((a, b) => b.score - a.score);

  // 6) Guarantee domain-relevant skill defaults when prompt is generic
  if (ranked.length === 0) {
    const fallbackIds = getFallbackSkillIds(taskType, promptLower, isCoderMode);
    ranked = fallbackIds
      .map((id, idx) => {
        const sk = SKILL_BY_ID.get(id);
        return sk ? { skill: sk, score: 3 - idx * 0.4, matchedTriggers: ['default-system'] } : null;
      })
      .filter((x): x is MatchedSkillResult => Boolean(x));
  }

  return ranked.slice(0, maxSkills);
}

/**
 * Formats matched system skills into a compact, actionable prompt playbook block.
 */
export function formatSkillsPlaybookBlock(
  matches: MatchedSkillResult[],
  options: { heading?: string; compact?: boolean } = {}
): string {
  if (matches.length === 0) return '';
  const { heading = 'ACTIVE SYSTEM SKILL PLAYBOOKS', compact = false } = options;

  const blocks = matches.map(({ skill }) => {
    const wf = skill.workflow.slice(0, compact ? 3 : 4);
    const md = skill.mustDo.slice(0, compact ? 3 : 4);
    const mnd = skill.mustNotDo.slice(0, compact ? 2 : 3);
    const parts: string[] = [`### Skill: ${skill.name} (${skill.id} · ${skill.source} · ${skill.domain})`];
    if (wf.length > 0) {
      parts.push(`Workflow: ${wf.join(' → ')}`);
    }
    if (md.length > 0) {
      parts.push(`MUST DO: ${md.join(' | ')}`);
    }
    if (mnd.length > 0) {
      parts.push(`MUST NOT: ${mnd.join(' | ')}`);
    }
    return parts.join('\n');
  });

  return [
    `[${heading} · ${matches.length}/${JEFFALLAN_TOTAL_SKILLS} ENGAGED]`,
    'Execute every matched workflow and enforce MUST DO / MUST NOT rules internally before responding:',
    ...blocks,
    '[END ACTIVE SYSTEM SKILL PLAYBOOKS]',
  ].join('\n\n');
}

export function buildSystemSkillsBlock(
  prompt: string,
  options: MatchSkillsOptions & { compact?: boolean } = {}
): {
  matches: MatchedSkillResult[];
  skillIds: string[];
  skillNames: string[];
  systemBlock: string;
} {
  const matches = matchSkillsForTask(prompt, options);
  const systemBlock = formatSkillsPlaybookBlock(matches, {
    compact: options.compact ?? options.complexity === 'easy',
  });
  return {
    matches,
    skillIds: matches.map((m) => m.skill.id),
    skillNames: matches.map((m) => m.skill.name),
    systemBlock,
  };
}

export function buildSubAgentSkillsBlock(
  agentName: string,
  agentRole: string,
  agentDivision: string,
  userPrompt: string,
  taskType?: string,
  isCoderMode = false
): {
  skillNames: string[];
  block: string;
} {
  const matches = matchSkillsForTask(userPrompt, {
    taskType,
    agentName,
    agentRole,
    agentDivision,
    isCoderMode,
    maxSkills: isCoderMode ? 3 : 2,
    includeRelatedBoost: isCoderMode,
  });
  const block = formatSkillsPlaybookBlock(matches, {
    heading: `ASSIGNED SYSTEM SKILLS FOR ${agentName.toUpperCase()}${isCoderMode ? ' [CODER]' : ''}`,
    compact: true,
  });
  return {
    skillNames: matches.map((m) => m.skill.name),
    block: isCoderMode ? `${CODER_CORE_CODING_BLOCK}\n\n${block}` : block,
  };
}

export function getSkillsCatalogSummary() {
  const domainCounts: Record<string, number> = {};
  for (const s of ALL_SYSTEM_SKILLS) {
    domainCounts[s.domain] = (domainCounts[s.domain] || 0) + 1;
  }
  const domains = Object.entries(domainCounts)
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count);

  return {
    source: '6 Integrated GitHub Skill Repositories',
    sources: SYSTEM_SKILL_SOURCES,
    totalSkills: JEFFALLAN_TOTAL_SKILLS,
    totalAgentPlaybooks: JEFFALLAN_AGENT_PLAYBOOKS.length,
    globalEthos: JEFFALLAN_GLOBAL_ETHOS,
    domains,
    agentPlaybooks: JEFFALLAN_AGENT_PLAYBOOKS,
    skills: ALL_SYSTEM_SKILLS.map((s) => ({
      id: s.id,
      name: s.name,
      source: s.source,
      domain: s.domain,
      role: s.role,
      scope: s.scope,
      outputFormat: s.outputFormat,
      description: s.description,
      triggers: s.triggers,
      relatedSkills: s.relatedSkills,
      workflowCount: s.workflow.length,
      mustDoCount: s.mustDo.length,
      mustNotDoCount: s.mustNotDo.length,
      workflow: s.workflow,
      mustDo: s.mustDo,
      mustNotDo: s.mustNotDo,
    })),
  };
}
