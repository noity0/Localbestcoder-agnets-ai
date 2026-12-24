import React, { useMemo, useState } from 'react';
import { marked } from 'marked';
import katex from 'katex';
import { Copy, Check, Play, Download, FileCode } from 'lucide-react';
import { downloadUniversalFile } from '../utils/fileHelpers';

interface MarkdownViewProps {
  content: string;
  onOpenPreview?: (code: string, type: 'html' | 'react' | 'svg' | 'code', title: string) => void;
}

const LANG_EXT_MAP: Record<string, string> = {
  javascript: 'js',
  typescript: 'ts',
  python: 'py',
  python3: 'py',
  bash: 'sh',
  shell: 'sh',
  zsh: 'sh',
  powershell: 'ps1',
  pwsh: 'ps1',
  batch: 'bat',
  cmd: 'bat',
  markdown: 'md',
  plaintext: 'txt',
  text: 'txt',
  'c++': 'cpp',
  csharp: 'cs',
  golang: 'go',
  rust: 'rs',
  ruby: 'rb',
  kotlin: 'kt',
  react: 'tsx',
  htm: 'html',
  dotenv: 'env',
};

function resolveDownloadExt(lang: string, title: string): string {
  const titleExt = title.match(/\.([a-zA-Z0-9]{1,12})$/);
  if (titleExt) return titleExt[1].toLowerCase();
  const clean = (lang || 'txt').toLowerCase().replace(/^\./, '');
  return LANG_EXT_MAP[clean] || clean || 'txt';
}

export const MarkdownView: React.FC<MarkdownViewProps> = ({ content, onOpenPreview }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [downloadedIndex, setDownloadedIndex] = useState<number | null>(null);

  const renderMathAndMarkdown = (text: string): string => {
    let processed = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
      try {
        return `<div class="katex-display">${katex.renderToString(math.trim(), {
          displayMode: true,
          throwOnError: false,
        })}</div>`;
      } catch {
        return `$$${math}$$`;
      }
    });

    processed = processed.replace(/(?<!\\)\$([^\$\n]+?)(?<!\\)\$/g, (match, math) => {
      if (/^\s*\d+([,\.]\d+)*\s*$/.test(math)) return match;
      try {
        return katex.renderToString(math.trim(), {
          displayMode: false,
          throwOnError: false,
        });
      } catch {
        return match;
      }
    });

    return marked.parse(processed, { async: false, breaks: true }) as string;
  };

  // Parse fenced code blocks AND auto-wrap unclosed trailing streaming code blocks so code is ALWAYS in a code block
  const sections = useMemo(() => {
    const list: Array<
      | { type: 'markdown'; content: string }
      | { type: 'code'; language: string; title: string; code: string; index: number }
    > = [];

    const codeRegex = /```([a-zA-Z0-9_\-+.]+)?(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let codeIndex = 0;

    while ((match = codeRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        list.push({ type: 'markdown', content: content.slice(lastIndex, match.index) });
      }
      list.push({
        type: 'code',
        language: (match[1] || 'text').toLowerCase(),
        title: (match[2] || '').trim(),
        code: match[3].trim(),
        index: codeIndex++,
      });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      const tail = content.slice(lastIndex);
      const openFence = tail.match(/```([a-zA-Z0-9_\-+.]+)?(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*)$/);
      if (openFence && openFence.index !== undefined) {
        if (openFence.index > 0) {
          list.push({ type: 'markdown', content: tail.slice(0, openFence.index) });
        }
        list.push({
          type: 'code',
          language: (openFence[1] || 'text').toLowerCase(),
          title: (openFence[2] || '').trim(),
          code: openFence[3],
          index: codeIndex++,
        });
      } else {
        list.push({ type: 'markdown', content: tail });
      }
    }

    return list;
  }, [content]);

  const handleCopy = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  const handleDownload = async (code: string, language: string, title: string, index: number) => {
    const ext = resolveDownloadExt(language, title);
    const filename = title
      ? title.replace(/[\\/:*?"<>|]/g, '_')
      : `code_${ext}_${index + 1}.${ext}`;
    await downloadUniversalFile(ext, code, filename);
    setDownloadedIndex(index);
    setTimeout(() => setDownloadedIndex(null), 2000);
  };

  const isPreviewable = (lang: string) =>
    ['html', 'htm', 'react', 'jsx', 'tsx', 'svg', 'csv', 'json', 'md', 'markdown'].includes(lang);

  return (
    <div className="space-y-4 text-sm md:text-[15px] leading-relaxed break-words">
      {sections.map((section, idx) => {
        if (section.type === 'markdown') {
          const rawHtml = renderMathAndMarkdown(section.content);
          return (
            <div
              key={idx}
              className="markdown-body"
              dangerouslySetInnerHTML={{ __html: rawHtml }}
            />
          );
        }

        const ext = resolveDownloadExt(section.language, section.title);
        const canPreview = isPreviewable(section.language);
        const previewType =
          section.language === 'svg'
            ? 'svg'
            : ['jsx', 'tsx', 'react'].includes(section.language)
              ? 'react'
              : section.language.includes('htm')
                ? 'html'
                : 'code';
        const lineCount = section.code.split('\n').length;

        // Every code snippet (even 1-line!) always renders inside a crisp formatted code block
        return (
          <div
            key={idx}
            className="my-3 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950"
          >
            <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2 min-w-0">
                <FileCode className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wide text-[11px] shrink-0">
                  {section.language}
                </span>
                {section.title && (
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    · {section.title}
                  </span>
                )}
                <span className="hidden sm:inline text-slate-400 dark:text-slate-500 tabular-nums text-[11px] shrink-0">
                  · {lineCount} {lineCount === 1 ? 'line' : 'lines'}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {canPreview && onOpenPreview && (
                  <button
                    type="button"
                    onClick={() => onOpenPreview(section.code, previewType, section.title || `Preview.${ext}`)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 font-sans font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap"
                    title="Open live preview"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span className="hidden sm:inline">Preview</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleDownload(section.code, section.language, section.title, section.index)}
                  className="flex items-center gap-1 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-sans text-xs cursor-pointer whitespace-nowrap"
                  title={`Download as .${ext}`}
                >
                  {downloadedIndex === section.index ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span className="hidden sm:inline text-teal-700 dark:text-teal-300">Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">.{ext}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(section.code, section.index)}
                  className="flex items-center gap-1 px-2 py-1 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors font-sans text-xs cursor-pointer whitespace-nowrap"
                  title="Copy code"
                >
                  {copiedIndex === section.index ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span className="hidden sm:inline text-teal-700 dark:text-teal-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-4 overflow-x-auto text-xs md:text-[13px] font-mono text-slate-100 bg-[#0b1019] leading-relaxed">
              <pre>
                <code>{section.code}</code>
              </pre>
            </div>
          </div>
        );
      })}
    </div>
  );
};
