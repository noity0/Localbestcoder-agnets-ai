import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  Smartphone,
  Tablet,
  Monitor,
  Laptop,
  Download,
  Copy,
  Check,
  Code2,
  Eye,
  Columns2,
  FileArchive,
  Terminal,
  Trash2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import { buildStandalonePreview, downloadFile, downloadZip } from '../utils/fileHelpers';
import { Artifact } from '../types';

interface LivePreviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  type: Artifact['type'];
  title: string;
}

interface PreviewLogEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  message: string;
  ts: number;
}

export const LivePreviewDrawer: React.FC<LivePreviewDrawerProps> = ({
  isOpen,
  onClose,
  code,
  type,
  title,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'split' | 'code'>('preview');
  const [viewport, setViewport] = useState<'desktop' | 'laptop' | 'tablet' | 'mobile'>('desktop');
  const [landscape, setLandscape] = useState(false);
  const [zoom, setZoom] = useState<number>(100);
  const [svgBg, setSvgBg] = useState<'dark' | 'light' | 'checker'>('dark');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<PreviewLogEntry[]>([]);
  const [logFilter, setLogFilter] = useState<'all' | 'error' | 'warn' | 'log'>('all');
  const [showConsole, setShowConsole] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editableCode, setEditableCode] = useState(code);
  const [debouncedCode, setDebouncedCode] = useState(code);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync incoming code prop when a different artifact opens
  useEffect(() => {
    setEditableCode(code);
    setDebouncedCode(code);
    setLogs([]);
  }, [code, title, type]);

  // Debounce live edits inside the sandbox so typing stays silky smooth
  useEffect(() => {
    const t = setTimeout(() => setDebouncedCode(editableCode), 280);
    return () => clearTimeout(t);
  }, [editableCode]);

  // Escape key closes fullscreen first, then closes drawer
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) setIsFullscreen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, isFullscreen, onClose]);

  // Listen for live iframe console & runtime error messages
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.source === 'hmhs-preview-console') {
        const lvl = (['error', 'warn', 'info', 'log'].includes(e.data.level)
          ? e.data.level
          : 'log') as PreviewLogEntry['level'];
        setLogs((prev) => [
          ...prev.slice(-99),
          { level: lvl, message: String(e.data.message || ''), ts: e.data.ts || Date.now() },
        ]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const htmlContent = useMemo(() => {
    return buildStandalonePreview(debouncedCode, type, { svgBg });
  }, [debouncedCode, type, svgBg]);

  const openBlobUrl = useMemo(() => {
    if (!isOpen) return '';
    try {
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
      return URL.createObjectURL(blob);
    } catch {
      return '';
    }
  }, [htmlContent, isOpen]);

  useEffect(() => {
    return () => {
      if (openBlobUrl) URL.revokeObjectURL(openBlobUrl);
    };
  }, [openBlobUrl]);

  const filteredLogs = useMemo(() => {
    if (logFilter === 'all') return logs;
    if (logFilter === 'log') return logs.filter((l) => l.level === 'log' || l.level === 'info');
    return logs.filter((l) => l.level === logFilter);
  }, [logs, logFilter]);

  const errorCount = logs.filter((l) => l.level === 'error').length;
  const lineCount = useMemo(() => editableCode.split(/\r?\n/).length, [editableCode]);
  const sizeKb = useMemo(() => (new Blob([editableCode]).size / 1024).toFixed(1), [editableCode]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(editableCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadSingle = () => {
    const ext =
      type === 'svg'
        ? 'svg'
        : type === 'react'
          ? 'tsx'
          : type === 'json'
            ? 'json'
            : type === 'csv'
              ? 'csv'
              : type === 'markdown'
                ? 'md'
                : 'html';
    const mime =
      type === 'svg'
        ? 'image/svg+xml'
        : type === 'json'
          ? 'application/json'
          : type === 'csv'
            ? 'text/csv'
            : 'text/html';
    const cleanName = (title || 'preview').replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
    downloadFile(type === 'html' ? htmlContent : editableCode, `${cleanName}.${ext}`, mime);
  };

  const handleDownloadZip = async () => {
    const cleanName = (title || 'project').replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
    const files = [
      { name: 'index.html', content: htmlContent },
      { name: 'source.txt', content: editableCode },
      {
        name: 'README.md',
        content: `# ${title || 'HMHS Preview'}\nExported from HMHS AI Live Preview on ${new Date().toLocaleDateString()}.\n\n## Run Locally\nOpen \`index.html\` in any browser or run \`npx serve .\`.`,
      },
    ];
    await downloadZip(files, `${cleanName}-project.zip`);
  };

  const handleRefresh = () => {
    setLogs([]);
    setRefreshKey((k) => k + 1);
  };

  const viewportSizeStyle = (): { width: string; maxWidth: string } => {
    if (viewport === 'desktop') return { width: '100%', maxWidth: '100%' };
    if (viewport === 'laptop') return { width: '1280px', maxWidth: '100%' };
    if (viewport === 'tablet') {
      return { width: landscape ? '1024px' : '768px', maxWidth: '100%' };
    }
    return { width: landscape ? '812px' : '375px', maxWidth: '100%' };
  };

  const frameSize = viewportSizeStyle();

  const renderPreviewFrame = () => (
    <div className="flex-1 h-full overflow-auto flex justify-center bg-[#090c12] p-0 sm:p-2">
      <div
        className="h-full transition-all duration-200 flex flex-col origin-top"
        style={{
          width: frameSize.width,
          maxWidth: frameSize.maxWidth,
          transform: zoom === 100 ? undefined : `scale(${zoom / 100})`,
          transformOrigin: 'top center',
        }}
      >
        <iframe
          key={refreshKey}
          ref={iframeRef}
          srcDoc={htmlContent}
          title={title || 'HMHS Live Preview'}
          sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
          className={`w-full h-full border border-zinc-800/80 bg-white ${
            viewport === 'desktop' ? 'rounded-lg' : 'rounded-2xl shadow-2xl'
          }`}
        />
      </div>
    </div>
  );

  const renderCodeEditor = () => (
    <div className="flex-1 h-full flex flex-col bg-[#0a0d14] min-w-0">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800/80 bg-[#0f131d] text-[11px] text-zinc-400">
        <div className="flex items-center gap-3 font-mono">
          <span className="text-emerald-400 font-semibold">LIVE EDIT</span>
          <span>{lineCount} lines</span>
          <span>{sizeKb} KB</span>
        </div>
        <div className="flex items-center gap-1.5">
          {editableCode !== code && (
            <button
              type="button"
              onClick={() => setEditableCode(code)}
              className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition cursor-pointer"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <textarea
        value={editableCode}
        onChange={(e) => setEditableCode(e.target.value)}
        spellCheck={false}
        className="flex-1 w-full p-4 bg-[#0a0d14] text-emerald-200/95 font-mono text-xs md:text-[13px] leading-relaxed resize-none focus:outline-none selection:bg-emerald-500/30"
        aria-label="Live preview source code editor"
      />
    </div>
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex items-stretch justify-end bg-black/75 backdrop-blur-sm transition-all duration-200 ${
        isFullscreen ? 'p-0' : 'p-2 md:p-4'
      }`}
    >
      <div
        className={`bg-[#0e1017] border border-zinc-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden transition-all duration-200 ${
          isFullscreen ? 'w-full h-full rounded-none border-none' : 'w-full max-w-6xl h-full'
        }`}
      >
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#141722] border-b border-zinc-800 text-zinc-300">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="font-semibold text-sm text-white truncate max-w-[180px] sm:max-w-xs">
              {title || 'HMHS Live Sandbox'}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono uppercase">
              {type}
            </span>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-teal-600 text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('split')}
                className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md transition cursor-pointer ${
                  activeTab === 'split'
                    ? 'bg-teal-600 text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>Split</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition cursor-pointer ${
                  activeTab === 'code'
                    ? 'bg-teal-600 text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Code</span>
              </button>
            </div>

            {/* Viewport & Zoom */}
            {activeTab !== 'code' && (
              <div className="hidden sm:flex items-center gap-1">
                <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    className={`p-1.5 rounded-md transition cursor-pointer ${
                      viewport === 'desktop' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                    title="Desktop (100%)"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('laptop')}
                    className={`p-1.5 rounded-md transition cursor-pointer ${
                      viewport === 'laptop' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                    title="Laptop (1280px)"
                  >
                    <Laptop className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('tablet')}
                    className={`p-1.5 rounded-md transition cursor-pointer ${
                      viewport === 'tablet' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                    title="Tablet (768px)"
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    className={`p-1.5 rounded-md transition cursor-pointer ${
                      viewport === 'mobile' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                    title="Mobile (375px)"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                  {(viewport === 'tablet' || viewport === 'mobile') && (
                    <button
                      type="button"
                      onClick={() => setLandscape((l) => !l)}
                      className={`p-1.5 rounded-md transition cursor-pointer ${
                        landscape ? 'bg-teal-700/60 text-teal-200' : 'text-zinc-500 hover:text-zinc-200'
                      }`}
                      title="Rotate Orientation"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <select
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  aria-label="Preview zoom"
                  className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-[11px] font-mono text-zinc-300 focus:outline-none cursor-pointer"
                >
                  <option value={75}>75%</option>
                  <option value={90}>90%</option>
                  <option value={100}>100%</option>
                  <option value={125}>125%</option>
                </select>

                {type === 'svg' && (
                  <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5 text-[10px] font-mono">
                    {(['dark', 'light', 'checker'] as const).map((bg) => (
                      <button
                        key={bg}
                        type="button"
                        onClick={() => setSvgBg(bg)}
                        className={`px-1.5 py-1 rounded uppercase cursor-pointer ${
                          svgBg === bg ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        {bg}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRefresh}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition cursor-pointer"
              title="Reload Preview"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowConsole((s) => !s)}
              className={`flex items-center gap-1 px-2 py-1 text-xs rounded-lg border transition cursor-pointer ${
                showConsole
                  ? 'bg-zinc-800 border-teal-500/50 text-teal-300'
                  : errorCount > 0
                    ? 'bg-red-950/60 border-red-700/60 text-red-300'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
              }`}
              title="Toggle Console"
            >
              {errorCount > 0 ? (
                <AlertTriangle className="w-3.5 h-3.5" />
              ) : (
                <Terminal className="w-3.5 h-3.5" />
              )}
              <span className="font-mono text-[11px]">{logs.length}</span>
            </button>

            {openBlobUrl && (
              <a
                href={openBlobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
                title="Open standalone tab"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={handleDownloadSingle}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition cursor-pointer"
              title="Download standalone file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>File</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadZip}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition cursor-pointer"
              title="Export project ZIP"
            >
              <FileArchive className="w-3.5 h-3.5" />
              <span>ZIP</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-red-400 rounded-lg hover:bg-zinc-800 transition cursor-pointer"
              title="Close Sandbox (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Workspace Body */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-[#090c12]">
          <div className="flex-1 min-h-0 flex overflow-hidden">
            {activeTab === 'preview' && renderPreviewFrame()}
            {activeTab === 'code' && renderCodeEditor()}
            {activeTab === 'split' && (
              <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-800 h-full overflow-hidden">
                {renderCodeEditor()}
                {renderPreviewFrame()}
              </div>
            )}
          </div>

          {/* Live Console Drawer */}
          {showConsole && (
            <div className="h-44 border-t border-zinc-800 bg-[#0b0e14] flex flex-col font-mono text-xs shrink-0">
              <div className="flex items-center justify-between px-3 py-1.5 bg-[#121620] border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-teal-400" />
                  <span className="text-zinc-300 font-semibold">Console</span>
                  <div className="flex items-center gap-1 ml-2">
                    {(['all', 'error', 'warn', 'log'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setLogFilter(f)}
                        className={`px-1.5 py-0.5 rounded text-[10px] uppercase cursor-pointer ${
                          logFilter === f
                            ? 'bg-teal-600/30 text-teal-300 border border-teal-500/40'
                            : 'text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLogs([])}
                  className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-1">
                {filteredLogs.length === 0 ? (
                  <p className="text-zinc-500 text-[11px]">
                    No console output captured yet. Logs and runtime errors from the preview appear here live.
                  </p>
                ) : (
                  filteredLogs.map((entry, idx) => (
                    <div
                      key={`${entry.ts}-${idx}`}
                      className={`px-2 py-1 rounded break-words ${
                        entry.level === 'error'
                          ? 'bg-red-950/50 text-red-300 border border-red-900/40'
                          : entry.level === 'warn'
                            ? 'bg-amber-950/40 text-amber-300'
                            : 'text-zinc-300'
                      }`}
                    >
                      <span className="uppercase text-[10px] opacity-70 mr-2">[{entry.level}]</span>
                      {entry.message}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
