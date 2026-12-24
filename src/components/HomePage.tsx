import React, { useState } from 'react';
import {
  ArrowRight,
  Code2,
  FileSpreadsheet,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AppSettings, GeminiModelId, ThinkingMode } from '../types';
import { FREE_KEY_MODELS, getModelMeta, normalizeThinkingForModel } from '../utils/models';

interface HomePageProps {
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onEnterChat: (initialPrompt?: string, model?: GeminiModelId, thinking?: ThinkingMode) => void;
  onOpenFileStudio?: () => void;
  onOpenAgents?: () => void;
  artifactCount: number;
}

const SKILL_REPOS = [
  {
    name: 'Vibe-Skills',
    owner: 'foryourhealth111-pixel/Vibe-Skills',
    count: 253,
    focus: 'Full-stack execution, deslop cleanup, peer review, literature review, and domain playbooks.',
    url: 'https://github.com/foryourhealth111-pixel/Vibe-Skills',
  },
  {
    name: 'Claude Skills',
    owner: 'Jeffallan/claude-skills',
    count: 71,
    focus: 'Architecture design, TypeScript/React/Python specialists, debugging wizard, security, and testing.',
    url: 'https://github.com/Jeffallan/claude-skills',
  },
  {
    name: '100x Engineer Skill',
    owner: 'DeadInternetStudios/100x-engineer-skill',
    count: 16,
    focus: 'Prove-it verification, unslop prose, rigorous planning, and high-signal engineering reviews.',
    url: 'https://github.com/DeadInternetStudios/100x-engineer-skill',
  },
  {
    name: 'Supervisor-Skills',
    owner: 'HKUSTDial/Supervisor-Skills',
    count: 12,
    focus: 'Deep research, fatal-flaw idea evaluation, paper drafting, rebuttal guidance, and editable Draw.io diagrams.',
    url: 'https://github.com/HKUSTDial/Supervisor-Skills',
  },
  {
    name: 'UI/UX Pro Max',
    owner: 'nextlevelbuilder/ui-ux-pro-max-skill',
    count: 7,
    focus: 'WCAG contrast, responsive layout systems, semantic color tokens, typography hierarchy, and UX polish.',
    url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
  },
  {
    name: 'One Skill To Rule Them All',
    owner: 'rebelytics/one-skill-to-rule-them-all',
    count: 1,
    focus: 'Task-observer meta-skill tracking user corrections, preferences, and verified patterns across turns.',
    url: 'https://github.com/rebelytics/one-skill-to-rule-them-all',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Which models are available in HMHS AI?',
    a: 'HMHS AI runs Coder (3.5) and Gemini Daily (3.1) — powered by 59 real AI agents across 10 divisions and 360 combined system skills from 6 GitHub repositories (Vibe-Skills, Jeffallan/claude-skills, 100x-engineer-skill, Supervisor-Skills, UI/UX Pro Max, and one-skill-to-rule-them-all).',
  },
  {
    q: 'Do both Coder and Gemini Daily use the 360 skills on every answer?',
    a: 'Yes. Both models run with the 9 always-on global ethos rules and dynamically matched task playbooks across chat replies, cognitive brains, sub-agents, File Studio, and full-stack ZIP exports — even in None thinking mode. Each reply displays the active skills applied.',
  },
  {
    q: 'How does Auto vs None thinking work?',
    a: 'Auto routes greetings directly with minimal overhead and dispatches PhD+ 3+3+3 specialist triads (Understanding, Coding, and Problem-Solving) for coding, full-stack apps, research, files, and complex reasoning. None delivers instant direct answers while keeping skills active.',
  },
  {
    q: 'What file formats and projects can HMHS AI create?',
    a: 'Every code snippet renders inside a fenced code block for clean copying, and File Studio exports PDF, PowerPoint (.pptx), Excel (.xlsx), Word (.docx), Python, SQL, YAML, SVG, custom extensions, and runnable full-stack applications bundled as .zip archives.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  onUpdateSettings,
  onEnterChat,
  onOpenFileStudio,
  onOpenAgents,
  artifactCount,
}) => {
  const [heroPrompt, setHeroPrompt] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selectedMeta = getModelMeta(settings.model);
  const selectedThinking = normalizeThinkingForModel(
    settings.model,
    settings.modelThinking?.[settings.model] || settings.thinkingLevel
  );

  const handleLaunch = (prompt?: string, model?: GeminiModelId, thinking?: ThinkingMode) => {
    const targetPrompt = prompt !== undefined ? prompt : heroPrompt.trim();
    const targetModel = model || settings.model;
    const targetThinking = normalizeThinkingForModel(
      targetModel,
      thinking || settings.modelThinking?.[targetModel] || settings.thinkingLevel
    );
    onEnterChat(targetPrompt || undefined, targetModel, targetThinking);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b0d12] dark:text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/90 dark:bg-[#0b0d12]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            HMHS AI
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#models"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Models
            </a>
            <a
              href="#skills"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#thinking"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Thinking
            </a>
            <a
              href="#capabilities"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Workspace
            </a>
            <a
              href="#faq"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <button
            onClick={() => handleLaunch()}
            className="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>Open Chat</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-14 sm:pt-20 pb-14 text-center">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-4 tracking-wide tabular-nums">
            Two isolated models
            <span aria-hidden="true" className="mx-2">·</span>
            59 real AI agents
            <span aria-hidden="true" className="mx-2">·</span>
            360 combined system skills
            <span aria-hidden="true" className="mx-2">·</span>
            6 GitHub repos
          </p>

          <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] max-w-3xl mx-auto mb-5 [text-wrap:balance]">
            Build, debug, research, and ship with Coder &amp; Gemini Daily
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Engineered by <span className="font-semibold text-slate-900 dark:text-white">Hafiz Muhammad Huzaifa Shamim</span>.
            Run <span className="font-semibold text-slate-900 dark:text-white">Coder</span> (3.5) with 360 coding, UI/UX, debugging, verification, and Supervisor-Skills research playbooks active across its brain and agents, or <span className="font-semibold text-slate-900 dark:text-white">Gemini Daily</span> (3.1) for fast everyday work backed by the same unified system.
          </p>

          {/* Interactive Prompt & Model Launcher */}
          <div className="max-w-2xl mx-auto space-y-3 text-left">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLaunch();
              }}
              className="rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus-within:border-teal-600 dark:focus-within:border-teal-400 transition-colors p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <label htmlFor="hero-prompt" className="sr-only">
                Prompt message
              </label>
              <input
                id="hero-prompt"
                type="text"
                value={heroPrompt}
                onChange={(e) => setHeroPrompt(e.target.value)}
                placeholder={`Ask ${selectedMeta.name} (${selectedThinking.toLowerCase()} thinking)...`}
                className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Start Chat</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Model & Thinking Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div
                role="tablist"
                aria-label="Select default model"
                className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {FREE_KEY_MODELS.map((m) => {
                  const active = settings.model === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onUpdateSettings({ model: m.id })}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {m.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>Thinking:</span>
                <div className="flex items-center gap-1">
                  {selectedMeta.supportedThinking.map((opt) => {
                    const active = selectedThinking === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onUpdateSettings({ thinkingLevel: opt.value })}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-teal-700 text-white dark:bg-teal-500/20 dark:text-teal-300'
                            : 'bg-slate-200/60 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Starter Prompts */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-3 text-xs text-slate-600 dark:text-slate-400">
              <span>Try:</span>
              {[
                { label: 'Interactive HTML portfolio', prompt: 'Build a responsive interactive portfolio webpage in a single HTML file' },
                { label: '6-slide presentation', prompt: 'Create a 6-slide presentation on Clean Energy Technology' },
                { label: 'Budget spreadsheet', prompt: 'Generate an Excel spreadsheet budget model with dynamic SUM formulas' },
                { label: 'Step-by-step math proof', prompt: 'Prove the Pythagorean theorem clearly with geometric intuition' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLaunch(item.prompt)}
                  className="underline decoration-slate-300 dark:decoration-slate-700 hover:decoration-teal-600 dark:hover:decoration-teal-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Two Isolated Models Section */}
        <section
          id="models"
          className="max-w-6xl mx-auto px-4 sm:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Two dedicated isolated models
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
                Every request executes strictly inside the model family you select — with zero cross-model swapping and zero waiting queue.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
              className="self-start sm:self-auto px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              {settings.theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{settings.theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FREE_KEY_MODELS.map((m) => {
              const activeMode = normalizeThinkingForModel(
                m.id,
                settings.modelThinking?.[m.id] || m.defaultThinking
              );
              const isSelected = settings.model === m.id;
              return (
                <article
                  key={m.id}
                  className={`p-6 rounded-xl bg-white dark:bg-slate-900/80 border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-teal-600 dark:border-teal-500/70'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <span>{m.series}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className={m.accentText}>{m.tierLabel}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {m.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                        {m.id}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {m.summary}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                      {m.strengths.join(' · ')}
                    </p>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-1">
                        {m.thinkingProfileTitle}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                        {m.thinkingProfileDescription}
                      </p>

                      {/* Per-model interactive thinking selector */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {m.supportedThinking.map((opt) => {
                          const active = activeMode === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() =>
                                onUpdateSettings({
                                  model: m.id,
                                  thinkingLevel: opt.value,
                                  modelThinking: { [m.id]: opt.value },
                                })
                              }
                              title={opt.summary}
                              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      Best for {m.bestFor.toLowerCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLaunch(undefined, m.id, activeMode)}
                      className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
                    >
                      <span>Chat with {m.shortName}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Unified 360-Skill System Section */}
        <section
          id="skills"
          className="max-w-6xl mx-auto px-4 sm:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
                360 unified skills from 6 GitHub repositories
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                Compiled directly into the HMHS AI system prompt, both model brains, and all 59 specialist agents — not optional plugins. Every reply from Coder (3.5) and Gemini Daily (3.1) enforces the 9 core ethos rules and selects matching task playbooks automatically.
              </p>
            </div>
            {onOpenAgents && (
              <button
                type="button"
                onClick={onOpenAgents}
                className="self-start sm:self-auto px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Browse 59 Agents &amp; 360 Skills</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-slate-200 dark:border-slate-800 pt-6">
            {SKILL_REPOS.map((repo, index) => (
              <article
                key={repo.owner}
                className="pb-5 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums mb-1">
                    <span>0{index + 1}. {repo.owner}</span>
                    <span className="font-mono font-medium text-teal-700 dark:text-teal-400 shrink-0">
                      {repo.count} {repo.count === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-teal-700 dark:hover:text-teal-300 hover:underline transition-colors"
                    >
                      {repo.name}
                    </a>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1.5">
                    {repo.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Thinking Comparison Table */}
        <section
          id="thinking"
          className="max-w-6xl mx-auto px-4 sm:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80"
        >
          <div className="max-w-2xl mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Per-model thinking matrix
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Each model receives only the exact reasoning parameters it natively supports — preventing invalid-argument errors and optimizing speed.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70">
            <table className="w-full text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <th className="py-3 px-4 whitespace-nowrap">Model</th>
                  <th className="py-3 px-4 whitespace-nowrap">Model ID</th>
                  <th className="py-3 px-4 whitespace-nowrap">Supported Thinking</th>
                  <th className="py-3 px-4 whitespace-nowrap">Auto Behavior</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">Speed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Coder</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">gemini-3.5-flash</td>
                  <td className="py-3 px-4 whitespace-nowrap">Auto · None</td>
                  <td className="py-3 px-4">360 combined skills always active · Coder Brain + 3+3+3 triads</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">Fast</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">Gemini Daily</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">gemini-3.1-flash-lite</td>
                  <td className="py-3 px-4 whitespace-nowrap">Auto · None</td>
                  <td className="py-3 px-4">Instant daily chat + dynamic system skills per task</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">Instant</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Capabilities */}
        <section
          id="capabilities"
          className="max-w-6xl mx-auto px-4 sm:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8">
            Built for daily writing, code, and files
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <Code2 className="w-5 h-5 text-teal-700 dark:text-teal-400 mb-3" />
              <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-1.5">
                Live Sandbox Preview
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Generated HTML, React, and SVG code opens directly in a side-by-side live preview drawer for immediate inspection.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3">
              <div>
                <FileSpreadsheet className="w-5 h-5 text-sky-700 dark:text-sky-400 mb-3" />
                <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-1.5">
                  File Studio &amp; Full-Stack .zip Exports
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Generate and download native PDF, PowerPoint (.pptx), Excel (.xlsx), Word (.docx), custom formats, and complete full-stack apps bundled as .zip archives.
                </p>
              </div>
              {onOpenFileStudio && (
                <button
                  type="button"
                  onClick={onOpenFileStudio}
                  className="self-start text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Open File Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <Globe className="w-5 h-5 text-amber-700 dark:text-amber-400 mb-3" />
              <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-1.5">
                Search Grounding &amp; Voice
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Toggle optional Google Search grounding with source links, attach images or documents, and listen with built-in voice readout.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section (matches JSON-LD FAQPage schema in index.html) */}
        <section
          id="faq"
          className="max-w-4xl mx-auto px-4 sm:px-8 py-14 border-t border-slate-200 dark:border-slate-800/80"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Frequently asked questions
          </h2>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-slate-900 dark:text-white hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#090b10] py-8 px-4 sm:px-8 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="font-semibold text-slate-800 dark:text-slate-200">HMHS AI</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Engineered by Hafiz Muhammad Huzaifa Shamim</span>
            {artifactCount > 0 && (
              <>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="tabular-nums">{artifactCount} saved artifacts</span>
              </>
            )}
          </div>
          <div>Coder (3.5) · Gemini Daily (3.1) · 59 Real AI Agents · 360 Combined System Skills</div>
        </div>
      </footer>
    </div>
  );
};
