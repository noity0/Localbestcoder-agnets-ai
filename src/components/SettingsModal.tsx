import React, { useState } from 'react';
import {
  X,
  Settings,
  Cpu,
  Brain,
  Volume2,
  Sliders,
  Trash2,
  Download,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { AppSettings, Conversation, GeminiModelId, ThinkingMode } from '../types';
import { downloadFile } from '../utils/fileHelpers';
import {
  FREE_KEY_MODELS,
  getModelMeta,
  getThinkingLabel,
  normalizeThinkingForModel,
} from '../utils/models';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
  conversations: Conversation[];
  onClearAllConversations: () => void;
  onOpenAgents?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  conversations,
  onClearAllConversations,
  onOpenAgents,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  const activeMeta = getModelMeta(settings.model);
  const activeThinking: ThinkingMode = normalizeThinkingForModel(
    activeMeta.id,
    settings.modelThinking?.[activeMeta.id] ?? settings.thinkingLevel
  );

  const handleSelectModel = (modelId: GeminiModelId) => {
    const saved = normalizeThinkingForModel(modelId, settings.modelThinking?.[modelId]);
    onUpdateSettings({
      model: modelId,
      thinkingLevel: saved,
    });
  };

  const handleSelectThinking = (mode: ThinkingMode) => {
    onUpdateSettings({
      thinkingLevel: mode,
      modelThinking: {
        ...settings.modelThinking,
        [activeMeta.id]: mode,
      },
    });
  };

  const handleExportAllBackup = () => {
    const dataStr = JSON.stringify(conversations, null, 2);
    downloadFile(
      dataStr,
      `hmhs-ai-backup-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json'
    );
  };

  const handleClose = () => {
    setConfirmClear(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[86vh] bg-white dark:bg-[#0f1118] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#131620]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center border border-teal-200 dark:border-teal-500/30 shrink-0">
              <Settings className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="settings-modal-title"
                className="text-base font-bold text-slate-900 dark:text-white tracking-tight"
              >
                Settings &amp; Model Thinking
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose your free-tier model, per-model thinking depth, voice, and memory
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close settings"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-800 dark:text-slate-200">
          {/* Free-Tier Model Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <Cpu className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Active AI Model</span>
              </label>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                2 High-Quota Models
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FREE_KEY_MODELS.map((m) => {
                const isSelected = settings.model === m.id;
                const modelMode = normalizeThinkingForModel(
                  m.id,
                  settings.modelThinking?.[m.id] ?? m.defaultThinking
                );
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectModel(m.id)}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? `${m.accentBorder} ${m.accentBg} ring-1 ring-teal-500/20`
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-semibold text-slate-900 dark:text-white text-sm">
                        {m.name}
                      </span>
                      {isSelected && (
                        <Check className={`w-4 h-4 shrink-0 ${m.accentText}`} />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
                      {m.thinkingProfileTitle}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                      <span>{m.speedProfile}</span>
                      <span className={isSelected ? m.accentText : 'text-slate-600 dark:text-slate-300'}>
                        Thinking: {getThinkingLabel(m.id, modelMode)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Per-Model Thinking Control */}
          <div className="space-y-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/40">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <Brain className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Thinking Mode for {activeMeta.name}</span>
              </label>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Saved independently per model
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {activeMeta.supportedThinking.map((opt) => {
                const isActive = activeThinking === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectThinking(opt.value)}
                    title={opt.summary}
                    className={`py-2 px-3 rounded-lg border text-center font-medium transition text-xs cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-teal-600 dark:border-teal-500 bg-teal-600 dark:bg-teal-500/20 text-white dark:text-teal-200'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {activeMeta.thinkingProfileDescription}
            </p>
          </div>

          {/* Cognitive Support Brain Toggle */}
          <div className="p-4 rounded-xl border border-teal-200 dark:border-teal-500/30 bg-teal-50/50 dark:bg-teal-950/20 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                  <Brain className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>Cognitive Support Brain · 59 Agents &amp; 1,040 Skills</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Selects the best matching real specialists from 59 agents across 10 divisions, matches playbooks from 1,040 skills, distills working memory, and scales thinking from Easy to Extreme.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.cognitiveBrain !== false}
                onClick={() => onUpdateSettings({ cognitiveBrain: !(settings.cognitiveBrain !== false) })}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  settings.cognitiveBrain !== false
                    ? 'bg-teal-600 dark:bg-teal-500'
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    settings.cognitiveBrain !== false ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {onOpenAgents && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAgents();
                }}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-teal-300 dark:border-teal-500/40 text-xs font-medium text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition cursor-pointer"
              >
                Browse &amp; Run All 59 Real Agents
              </button>
            )}
          </div>

          {/* Text-to-Speech Voice */}
          <div className="space-y-2">
            <label
              htmlFor="tts-voice-select"
              className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-sm"
            >
              <Volume2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Voice Readout Persona (TTS)</span>
            </label>
            <select
              id="tts-voice-select"
              value={settings.ttsVoice}
              onChange={(e) =>
                onUpdateSettings({ ttsVoice: e.target.value as AppSettings['ttsVoice'] })
              }
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-teal-500 transition"
            >
              <option value="Kore">Kore — Balanced, natural, articulate</option>
              <option value="Puck">Puck — Bright, cheerful, expressive</option>
              <option value="Fenrir">Fenrir — Deep, authoritative, clear</option>
              <option value="Zephyr">Zephyr — Calm, gentle, melodic</option>
              <option value="Charon">Charon — Resonant, narrative</option>
            </select>
          </div>

          {/* Custom System Instruction */}
          <div className="space-y-2">
            <label
              htmlFor="custom-system-instruction"
              className="font-semibold text-slate-900 dark:text-white flex items-center gap-2 text-sm"
            >
              <Sliders className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Custom System Instruction</span>
            </label>
            <textarea
              id="custom-system-instruction"
              rows={3}
              value={settings.customSystemInstruction}
              onChange={(e) => onUpdateSettings({ customSystemInstruction: e.target.value })}
              placeholder="e.g. Write clean TypeScript with clear comments, prefer Tailwind CSS, and keep explanations concise."
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-teal-500 resize-none transition"
            />
          </div>

          {/* Data & History */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Data &amp; History
            </h3>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleExportAllBackup}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Export Chat Backup (JSON)</span>
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/40 border border-red-200 dark:border-red-900/50 text-xs font-medium text-red-700 dark:text-red-300 transition cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All Chats</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllConversations();
                      setConfirmClear(false);
                    }}
                    className="py-2.5 px-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold transition cursor-pointer whitespace-nowrap"
                  >
                    Confirm Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 dark:bg-[#131620] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="truncate">Direct server-side Gemini execution</span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
