import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUp,
  Square,
  Paperclip,
  Mic,
  Globe,
  Brain,
  X,
  FileText,
  ChevronDown,
} from 'lucide-react';
import { Attachment, AppSettings } from '../types';
import { SpeechListener } from '../utils/speech';
import { FREE_KEY_MODELS, getModelMeta, normalizeThinkingForModel } from '../utils/models';

interface ComposerProps {
  onSendMessage: (content: string, attachments: Attachment[]) => void;
  isStreaming: boolean;
  onStopGeneration: () => void;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
}

export const Composer: React.FC<ComposerProps> = ({
  onSendMessage,
  isStreaming,
  onStopGeneration,
  settings,
  onUpdateSettings,
}) => {
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [modelPickerOpen, setModelPickerOpen] = useState(false);
  const [thinkingPickerOpen, setThinkingPickerOpen] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const speechListenerRef = useRef<SpeechListener | null>(null);

  const activeMeta = getModelMeta(settings.model);
  const activeThinking = normalizeThinkingForModel(
    settings.model,
    settings.modelThinking?.[settings.model] || settings.thinkingLevel
  );
  const activeThinkingObj =
    activeMeta.supportedThinking.find((opt) => opt.value === activeThinking) ||
    activeMeta.supportedThinking[0];

  useEffect(() => {
    speechListenerRef.current = new SpeechListener();
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  }, [input]);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) processFile(file);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      const isImg = file.type.startsWith('image/');

      const newAttachment: Attachment = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: file.type || (isImg ? 'image/png' : 'text/plain'),
        size: file.size,
        base64,
        previewUrl: isImg ? base64 : undefined,
      };

      setAttachments((prev) => [...prev, newAttachment]);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      processFile(files[i]);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleVoice = () => {
    setVoiceNotice(null);
    if (!speechListenerRef.current?.isSupported()) {
      setVoiceNotice('Voice dictation is not supported in this browser.');
      return;
    }

    if (isRecording) {
      speechListenerRef.current.stop();
      setIsRecording(false);
    } else {
      setIsRecording(true);
      speechListenerRef.current.start(
        (transcript) => {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        },
        () => setIsRecording(false)
      );
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isStreaming) {
      onStopGeneration();
      return;
    }

    const trimmed = input.trim();
    if (!trimmed && attachments.length === 0) return;

    onSendMessage(trimmed, attachments);
    setInput('');
    setAttachments([]);

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files) {
          for (let i = 0; i < files.length; i++) processFile(files[i]);
        }
      }}
      className="relative w-full max-w-3xl mx-auto px-4 pb-4 pt-2"
    >
      {isDragging && (
        <div className="absolute inset-0 m-4 rounded-2xl border border-dashed border-teal-500 bg-teal-50/90 dark:bg-teal-950/80 flex items-center justify-center z-20 pointer-events-none">
          <div className="text-teal-800 dark:text-teal-200 font-medium text-xs flex items-center gap-2">
            <Paperclip className="w-4 h-4" />
            <span>Drop files or images here</span>
          </div>
        </div>
      )}

      {voiceNotice && (
        <div className="mb-2 text-xs text-amber-700 dark:text-amber-300 px-1">
          {voiceNotice}
        </div>
      )}

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 focus-within:border-teal-600 dark:focus-within:border-teal-500/70 transition-colors">
        {/* Attachments */}
        {attachments.length > 0 && (
          <div className="p-3 pb-0 flex flex-wrap gap-2">
            {attachments.map((att) => (
              <div
                key={att.id}
                className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200"
              >
                {att.previewUrl ? (
                  <img
                    src={att.previewUrl}
                    alt={att.name}
                    className="w-6 h-6 object-cover rounded"
                  />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                )}
                <span className="truncate max-w-[130px] text-xs font-medium">{att.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveAttachment(att.id)}
                  aria-label={`Remove ${att.name}`}
                  className="p-0.5 rounded text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-4 pt-3 pb-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${activeMeta.name} (${activeThinkingObj.label} thinking)...`}
            className="w-full bg-transparent resize-none outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm leading-relaxed max-h-[200px]"
          />
        </div>

        {/* Controls Bar */}
        <div className="px-3 py-2 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1 flex-wrap">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              accept="image/*,video/*,audio/*,.csv,.json,.txt,.md,.pdf,.docx,.xlsx,.xls,.pptx,.zip,.yaml,.yml,.toml,.sql,.js,.ts,.tsx,.jsx,.html,.css,.py,.sh,.ps1,.bat,.me,.svg,.xml"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Attach files or images"
              title="Attach files or images"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            {/* Model Picker (2 Isolated Models) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setModelPickerOpen(!modelPickerOpen);
                  setThinkingPickerOpen(false);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                title="Switch active model"
              >
                <span>{activeMeta.shortName}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {modelPickerOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setModelPickerOpen(false)} />
                  <div className="absolute bottom-full left-0 mb-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-1.5 z-50">
                    <div className="px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                      Select Model (Free API Key)
                    </div>
                    {FREE_KEY_MODELS.map((item) => {
                      const active = settings.model === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onUpdateSettings({ model: item.id });
                            setModelPickerOpen(false);
                          }}
                          className={`w-full flex flex-col px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-900 dark:text-teal-200'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="font-semibold text-xs">{item.name}</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {item.thinkingProfileTitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Per-Model Thinking Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setThinkingPickerOpen(!thinkingPickerOpen);
                  setModelPickerOpen(false);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                title={`Thinking level for ${activeMeta.name}`}
              >
                <Brain className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                <span>{activeThinkingObj.label}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {thinkingPickerOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setThinkingPickerOpen(false)} />
                  <div className="absolute bottom-full left-0 mb-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-1.5 z-50">
                    <div className="px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                      {activeMeta.name} Thinking
                    </div>
                    {activeMeta.supportedThinking.map((opt) => {
                      const active = activeThinking === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            onUpdateSettings({
                              thinkingLevel: opt.value,
                              modelThinking: { [activeMeta.id]: opt.value },
                            });
                            setThinkingPickerOpen(false);
                          }}
                          className={`w-full flex flex-col px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-900 dark:text-teal-200'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="font-semibold text-xs">{opt.label}</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {opt.summary}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => onUpdateSettings({ enableWebSearch: !settings.enableWebSearch })}
              className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                settings.enableWebSearch
                  ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Toggle Google Search grounding"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={handleToggleVoice}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isRecording
                  ? 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              aria-label={isRecording ? 'Stop voice dictation' : 'Start voice dictation'}
              title={isRecording ? 'Listening...' : 'Voice dictation'}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center shrink-0">
            {isStreaming ? (
              <button
                type="button"
                onClick={onStopGeneration}
                className="w-8 h-8 rounded-lg bg-red-600 hover:bg-red-500 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Stop generation"
                title="Stop generation"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSubmit()}
                disabled={!input.trim() && attachments.length === 0}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  input.trim() || attachments.length > 0
                    ? 'bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 cursor-pointer'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                }`}
                aria-label="Send message"
                title="Send message"
              >
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
