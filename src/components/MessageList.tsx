import React, { useState } from 'react';
import {
  Sparkles,
  User,
  Copy,
  Check,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Brain,
  Globe,
  Code2,
  Download,
  RotateCcw,
  FileCode,
  FileSpreadsheet,
  Presentation,
  FolderArchive,
  FileText,
  Loader2,
} from 'lucide-react';
import { Message, Artifact, GeminiModelId, ThinkingMode } from '../types';
import { MarkdownView } from './MarkdownView';
import { playAudioUrl, speakBrowserTTS, stopCurrentAudio } from '../utils/speech';
import { downloadWatermarkFreeImage, downloadUniversalFile, downloadZip } from '../utils/fileHelpers';
import { CinematicMotionVideoPlayer } from './CinematicMotionVideoPlayer';
import { AgentColonyVisualizer } from './AgentColonyVisualizer';
import {
  FREE_KEY_MODELS,
  formatModelDisplayName,
  getModelMeta,
  getThinkingLabel,
} from '../utils/models';

interface MessageListProps {
  messages: Message[];
  isStreaming: boolean;
  activeModel: GeminiModelId;
  activeThinking: ThinkingMode;
  onOpenPreview: (code: string, type: Artifact['type'], title: string) => void;
  onSelectPrompt: (prompt: string, model?: GeminiModelId) => void;
  onSelectModel: (model: GeminiModelId) => void;
  onRegenerate: () => void;
  onOpenFileStudio?: (file?: { name: string; format: string; content: string }) => void;
}

const STARTER_PROMPTS = [
  {
    category: 'HTML & Live Sandbox',
    label: 'Build an interactive Pomodoro timer app in one HTML file',
    prompt: 'Build an interactive Pomodoro timer app in a single responsive HTML file with clean Tailwind styling',
    icon: Code2,
    accent: 'text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10',
  },
  {
    category: 'Presentations',
    label: 'Create a 6-slide presentation on Clean Energy Tech',
    prompt: 'Create a 6-slide PowerPoint presentation on Clean Energy Technology',
    icon: Presentation,
    accent: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
  },
  {
    category: 'Research & Grounding',
    label: 'Compare solid-state vs sodium-ion battery breakthroughs',
    prompt: 'Research the latest breakthroughs in renewable battery storage with verified sources',
    icon: Globe,
    accent: 'text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10',
  },
  {
    category: 'Full-Stack App (.zip)',
    label: 'Build a full-stack Task Tracker app packaged as a .zip',
    prompt: 'Build a complete full-stack Task Tracker app with Node.js Express backend, JSON persistence, REST API, and responsive frontend UI packaged in a .zip with relative folder paths',
    icon: FolderArchive,
    accent: 'text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10',
  },
  {
    category: 'Deep Reasoning',
    label: 'Explain the Riemann Hypothesis with clear intuition',
    prompt: 'Explain the Riemann Hypothesis clearly with mathematical intuition step by step',
    icon: Brain,
    accent: 'text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10',
  },
];

export const MessageList: React.FC<MessageListProps> = ({
  messages,
  isStreaming,
  activeModel,
  activeThinking,
  onOpenPreview,
  onSelectPrompt,
  onSelectModel,
  onRegenerate,
  onOpenFileStudio,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [expandedThinking, setExpandedThinking] = useState<Record<string, boolean>>({});
  const [downloadingFileId, setDownloadingFileId] = useState<string | null>(null);
  const [downloadedFileId, setDownloadedFileId] = useState<string | null>(null);
  const [zippingMsgId, setZippingMsgId] = useState<string | null>(null);

  const activeMeta = getModelMeta(activeModel);

  const handleDownloadFile = async (file: { id: string; format: string; content: string; name: string }) => {
    setDownloadingFileId(file.id);
    try {
      await downloadUniversalFile(file.format, file.content, file.name);
      setDownloadedFileId(file.id);
      window.setTimeout(() => {
        setDownloadedFileId((prev) => (prev === file.id ? null : prev));
      }, 2000);
    } finally {
      setDownloadingFileId((prev) => (prev === file.id ? null : prev));
    }
  };

  const handleDownloadAllZip = async (msgId: string, files: Array<{ name: string; format: string; content: string }>) => {
    setZippingMsgId(msgId);
    try {
      const nonZip = files.filter((f) => f.format !== 'zip');
      const source = nonZip.length > 0 ? nonZip : files;
      await downloadZip(
        source.map((f) => ({ name: f.name, path: f.name, content: f.content })),
        `hmhs_bundle_${msgId.slice(-6)}.zip`
      );
    } finally {
      setZippingMsgId((prev) => (prev === msgId ? null : prev));
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePlayTTS = async (id: string, text: string) => {
    if (playingAudioId === id) {
      stopCurrentAudio();
      setPlayingAudioId(null);
      return;
    }

    setPlayingAudioId(id);

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (data.audioUrl) {
        playAudioUrl(data.audioUrl, () => setPlayingAudioId(null));
      } else {
        speakBrowserTTS(text, () => setPlayingAudioId(null));
      }
    } catch {
      speakBrowserTTS(text, () => setPlayingAudioId(null));
    }
  };

  const toggleThinking = (id: string) => {
    setExpandedThinking((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-10 flex flex-col items-center justify-center max-w-3xl mx-auto w-full text-center">
        <div className="w-11 h-11 rounded-2xl bg-slate-900 dark:bg-teal-500 flex items-center justify-center shadow-sm mb-5">
          <Sparkles className="w-5 h-5 text-white dark:text-slate-950" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5 text-balance">
          What would you like to build or explore?
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto mb-6 leading-relaxed">
          Currently running{' '}
          <span className="font-semibold text-slate-900 dark:text-white">{activeMeta.name}</span>{' '}
          with{' '}
          <span className="font-semibold text-teal-700 dark:text-teal-300">
            {getThinkingLabel(activeMeta.id, activeThinking)}
          </span>{' '}
          thinking. Every reply streams directly with no queue.
        </p>

        {/* Quick 2-Model Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {FREE_KEY_MODELS.map((m) => {
            const isSelected = m.id === activeModel;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectModel(m.id)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                    : 'bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        {/* Starter Prompts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left">
          {STARTER_PROMPTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.category}
                type="button"
                onClick={() => onSelectPrompt(item.prompt, activeModel)}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-teal-400/60 dark:hover:border-teal-500/40 transition-colors flex items-start gap-3 cursor-pointer"
              >
                <div className={`p-2 rounded-xl shrink-0 ${item.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-0.5">
                    {item.category}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug">
                    {item.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-7 max-w-3xl mx-auto w-full">
      {messages.map((msg, index) => {
        const isUser = msg.role === 'user';
        const isLatest = index === messages.length - 1;
        const isThinkingExpanded = expandedThinking[msg.id] ?? false;
        const isCurrentlyStreaming = Boolean(msg.isStreaming && isLatest);

        if (isUser) {
          return (
            <div key={msg.id} className="flex justify-end items-start gap-3">
              <div className="max-w-[85%] md:max-w-[80%] rounded-2xl px-4 py-3 bg-slate-900 text-slate-50 dark:bg-[#171b26] dark:text-slate-100 border border-slate-800/40 dark:border-white/5 shadow-xs text-sm leading-relaxed break-words">
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mb-2.5 flex flex-wrap gap-2">
                    {msg.attachments.map((att) => (
                      <div
                        key={att.id}
                        className="rounded-xl overflow-hidden border border-white/15 bg-black/20"
                      >
                        {att.previewUrl ? (
                          <img
                            src={att.previewUrl}
                            alt={att.name}
                            className="max-h-40 max-w-xs object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-200">
                            <FileCode className="w-3.5 h-3.5 text-teal-400" />
                            <span className="font-medium truncate max-w-[140px]">{att.name}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-white/10 flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-400 mt-0.5">
                <User className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        }

        const modelDisplay = formatModelDisplayName(msg.activeModel);
        const thinkingLabel = msg.thinkingLevelUsed
          ? getThinkingLabel(msg.activeModel, msg.thinkingLevelUsed)
          : null;

        return (
          <div key={msg.id} className="flex items-start gap-3 py-1">
            <div className="w-7 h-7 rounded-xl bg-teal-600 dark:bg-teal-500 flex items-center justify-center shrink-0 text-white dark:text-slate-950 shadow-xs mt-0.5">
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            <div className="flex-1 min-w-0 space-y-2.5">
              {/* Clean Unboxed Metadata Line */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">HMHS AI</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                  {modelDisplay}
                </span>
                {thinkingLabel && (
                  <>
                    <span className="text-slate-300 dark:text-slate-700">·</span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {thinkingLabel} thinking
                    </span>
                  </>
                )}
              </div>

              {msg.agentMode !== 'agent_colony' && msg.matchedSkills && msg.matchedSkills.length > 0 && (
                <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  <span className="font-medium text-slate-600 dark:text-slate-300">Active skills:</span>{' '}
                  {msg.matchedSkills.join(' · ')}
                  {msg.matchedSkillSources && msg.matchedSkillSources.length > 0 && (
                    <span className="text-slate-400 dark:text-slate-500">
                      {' '}({msg.matchedSkillSources.join(', ')})
                    </span>
                  )}
                </div>
              )}

              {/* Real Multi-Agent Team & Master CEO */}
              {msg.agentMode === 'agent_colony' && msg.colonyProgress && (
                <AgentColonyVisualizer
                  currentAgentIndex={msg.colonyProgress.currentAgentIndex}
                  stageLabel={msg.colonyProgress.stageLabel}
                  stageNote={msg.colonyProgress.stageNote}
                  isCompleted={msg.colonyProgress.completed}
                  activeModel={msg.colonyProgress.model || msg.activeModel}
                  ceoModel={msg.colonyProgress.ceoModel}
                  complexity={msg.colonyProgress.complexity}
                  autoThinking={msg.colonyProgress.autoThinking}
                  matchedDomains={msg.colonyProgress.matchedDomains}
                  matchedSkills={msg.colonyProgress.matchedSkills}
                  subAgents={msg.colonyProgress.subAgents}
                />
              )}

              {/* Direct Streaming Progress Before First Token */}
              {isCurrentlyStreaming &&
                !msg.content &&
                !msg.error &&
                !msg.imageUrl &&
                msg.agentMode !== 'agent_colony' && (
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 py-1">
                    <Loader2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-spin shrink-0" />
                    <span>Streaming directly from {modelDisplay}...</span>
                  </div>
                )}

              {/* Collapsible Reasoning Trace */}
              {msg.thinking && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleThinking(msg.id)}
                    className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800/60 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Brain className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>
                        Reasoning Process
                        {msg.thinkingDurationSeconds ? ` · ${msg.thinkingDurationSeconds}s` : ''}
                      </span>
                    </div>
                    {isThinkingExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                    )}
                  </button>

                  {isThinkingExpanded && (
                    <div className="px-3.5 py-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 font-mono whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto">
                      {msg.thinking}
                    </div>
                  )}
                </div>
              )}

              {/* Generated Image */}
              {msg.imageUrl && (
                <div className="my-3 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-lg max-w-lg group">
                  <div className="relative overflow-hidden aspect-square sm:aspect-[4/3] bg-slate-900 flex items-center justify-center">
                    <img
                      src={msg.imageUrl}
                      alt={msg.imagePrompt || 'Generated image'}
                      className="w-full h-full object-cover object-[50%_40%] scale-[1.06] transition-transform duration-500 group-hover:scale-110"
                      loading="eager"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.retried) {
                          target.dataset.retried = '1';
                          target.src = `https://image.pollinations.ai/prompt/${encodeURIComponent(
                            'Photorealistic ' + (msg.imagePrompt || 'scene')
                          )}?width=1024&height=1024&seed=${Math.floor(
                            Math.random() * 1000000
                          )}&nologo=true&nofeed=true&private=true&model=flux`;
                        }
                      }}
                    />
                  </div>

                  <div className="p-3.5 bg-slate-900 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">
                        {msg.imagePrompt || 'Generated Visual'}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                        Clean watermark-free export
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadWatermarkFreeImage(msg.imageUrl!, `hmhs_${Date.now()}.jpg`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-medium text-xs transition cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Generated Video */}
              {msg.videoUrl && (
                <CinematicMotionVideoPlayer
                  videoUrl={msg.videoUrl}
                  prompt={msg.videoPrompt}
                  aspectRatio={msg.videoAspectRatio}
                  onOpenFileStudio={onOpenFileStudio}
                />
              )}

              {/* Generated Downloadable Files */}
              {msg.generatedFiles && msg.generatedFiles.length > 0 && (
                <div className="my-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 max-w-2xl">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Deliverable Files Ready ({msg.generatedFiles.length})
                    </div>
                    {msg.generatedFiles.length >= 2 && (
                      <button
                        type="button"
                        onClick={() => handleDownloadAllZip(msg.id, msg.generatedFiles!)}
                        disabled={zippingMsgId === msg.id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer whitespace-nowrap"
                      >
                        {zippingMsgId === msg.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <FolderArchive className="w-3 h-3 text-violet-600 dark:text-violet-400" />
                        )}
                        <span>{zippingMsgId === msg.id ? 'Bundling...' : 'Download All (.zip)'}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 max-w-2xl">
                    {msg.generatedFiles.map((file) => {
                      const isPptx = file.format === 'pptx';
                      const isXlsx = file.format === 'xlsx' || file.format === 'xls' || file.format === 'csv';
                      const isZip = file.format === 'zip';
                      const isDocx = file.format === 'docx';
                      const isPdf = file.format === 'pdf';
                      const isSaving = downloadingFileId === file.id;
                      const isSaved = downloadedFileId === file.id;

                      return (
                        <div
                          key={file.id}
                          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-teal-400/60 dark:hover:border-teal-500/40 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                                isPptx
                                  ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-600 dark:text-amber-400'
                                  : isXlsx
                                    ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                                    : isZip
                                      ? 'bg-violet-50 dark:bg-violet-500/15 border-violet-200 dark:border-violet-500/30 text-violet-600 dark:text-violet-400'
                                      : isPdf
                                        ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400'
                                        : isDocx
                                          ? 'bg-sky-50 dark:bg-sky-500/15 border-sky-200 dark:border-sky-500/30 text-sky-600 dark:text-sky-400'
                                          : 'bg-teal-50 dark:bg-teal-500/15 border-teal-200 dark:border-teal-500/30 text-teal-600 dark:text-teal-400'
                              }`}
                            >
                              {isPptx ? (
                                <Presentation className="w-5 h-5" />
                              ) : isXlsx ? (
                                <FileSpreadsheet className="w-5 h-5" />
                              ) : isZip ? (
                                <FolderArchive className="w-5 h-5" />
                              ) : isPdf || isDocx ? (
                                <FileText className="w-5 h-5" />
                              ) : (
                                <FileCode className="w-5 h-5" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-slate-900 dark:text-white text-sm truncate font-mono">
                                  {file.name}
                                </span>
                                <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 shrink-0">
                                  .{file.format}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 truncate">
                                {file.description || file.title || 'Downloadable deliverable file'}
                              </p>
                              {file.meta && (
                                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                                  {file.meta.slidesCount && <span>{file.meta.slidesCount} slides</span>}
                                  {file.meta.rowsCount && <span>{file.meta.rowsCount} rows</span>}
                                  {file.meta.filesCount && <span>{file.meta.filesCount} files</span>}
                                  <span>{file.size || 'Ready'}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 w-full sm:w-auto justify-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800">
                            {onOpenFileStudio && (
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenFileStudio({
                                    name: file.name,
                                    format: file.format,
                                    content: file.content,
                                  })
                                }
                                className="px-3 py-1.5 rounded-lg bg-slate-200/80 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium transition cursor-pointer whitespace-nowrap"
                              >
                                {isZip ? 'Inspect' : 'Edit'}
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => handleDownloadFile(file)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 disabled:opacity-60 text-white dark:text-slate-950 font-semibold text-xs transition cursor-pointer whitespace-nowrap"
                            >
                              {isSaving ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : isSaved ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Download className="w-3.5 h-3.5" />
                              )}
                              <span>{isSaving ? 'Saving...' : isSaved ? 'Saved' : `Download .${file.format}`}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Markdown Response */}
              {msg.content && (
                <div className="text-slate-800 dark:text-slate-100 text-sm leading-relaxed">
                  <MarkdownView
                    content={msg.content}
                    onOpenPreview={(code, type, title) => onOpenPreview(code, type, title)}
                  />
                  {isCurrentlyStreaming && (
                    <span
                      className="w-1.5 h-4 bg-teal-600 dark:bg-teal-400 inline-block ml-1 animate-pulse rounded-xs align-middle"
                      aria-hidden="true"
                    />
                  )}
                </div>
              )}

              {/* Grounding Citations */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="pt-2">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                    <span>Sources</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.citations.map((cite, i) => (
                      <a
                        key={i}
                        href={cite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs text-sky-700 dark:text-sky-300 transition max-w-xs truncate"
                      >
                        <span className="truncate text-[11px]">{cite.title || cite.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Error State */}
              {msg.error && (
                <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-xs text-red-800 dark:text-red-200 flex items-center justify-between gap-3">
                  <span className="leading-relaxed">{msg.error}</span>
                  {isLatest && !isStreaming && (
                    <button
                      type="button"
                      onClick={onRegenerate}
                      className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium flex items-center gap-1.5 shrink-0 transition cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              )}

              {/* Clean Message Actions */}
              {!msg.isStreaming && (
                <div className="flex items-center gap-1.5 pt-1 text-slate-500 dark:text-slate-400">
                  {msg.content && (
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition cursor-pointer"
                      title="Copy message"
                      aria-label="Copy message"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  {msg.content && (
                    <button
                      type="button"
                      onClick={() => handlePlayTTS(msg.id, msg.content)}
                      className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer ${
                        playingAudioId === msg.id
                          ? 'text-teal-600 dark:text-teal-400'
                          : 'hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                      title={playingAudioId === msg.id ? 'Stop audio' : 'Read aloud'}
                      aria-label={playingAudioId === msg.id ? 'Stop audio' : 'Read aloud'}
                    >
                      {playingAudioId === msg.id ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  {isLatest && (
                    <button
                      type="button"
                      onClick={onRegenerate}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition cursor-pointer"
                      title="Regenerate response"
                      aria-label="Regenerate response"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
