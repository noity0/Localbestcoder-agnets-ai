import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  FileCode,
  Download,
  FolderArchive,
  Play,
  Copy,
  Check,
  Search,
  Plus,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  X,
  Loader2,
  Wand2,
  FileSpreadsheet,
  Presentation,
  FileText,
  Sparkles,
  Cloud,
  Layers,
} from 'lucide-react';
import {
  UNIVERSAL_FORMATS_100,
  FileFormatDefinition,
  getFormatByExtension,
  searchFormats,
} from '../utils/fileRegistry';
import {
  downloadUniversalFile,
  downloadZip,
  formatBytes,
  buildStandalonePreview,
  parsePresentationData,
} from '../utils/fileHelpers';
import { parseSpreadsheetMatrix } from '../utils/officeGenerators';
import { auth, db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { GeminiModelId } from '../types';

export interface StudioFile {
  id: string;
  name: string;
  format: string;
  content: string;
  isModified?: boolean;
}

interface UniversalFileStudioProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPreview?: (code: string, type: 'html' | 'react' | 'svg' | 'code', title: string) => void;
  initialFile?: { name: string; format: string; content: string };
  activeModel?: GeminiModelId;
}

const QUICK_FORMATS = ['zip', 'pptx', 'xlsx', 'xls', 'csv', 'pdf', 'docx', 'html', 'py', 'sql', 'json', 'yaml', 'svg', 'md', 'sh', 'ps1', 'me'];

const STACK_OPTIONS = [
  { id: 'node-express-html', label: 'Node.js + Express + Web UI', hint: 'server.js + public/ + package.json' },
  { id: 'react-express-ts', label: 'React + TypeScript + Express API', hint: 'src/ + server.ts + Vite' },
  { id: 'python-fastapi', label: 'Python FastAPI + Web UI', hint: 'app/ + static/ + requirements.txt' },
  { id: 'static-web', label: 'Multi-File Static Web App', hint: 'index.html + styles.css + app.js' },
];

const CONVERT_TARGETS: Record<string, string[]> = {
  pptx: ['pptx', 'pdf', 'md', 'json'],
  xlsx: ['xlsx', 'xls', 'csv', 'json', 'pdf'],
  xls: ['xls', 'xlsx', 'csv', 'json'],
  csv: ['csv', 'xlsx', 'xls', 'json'],
  docx: ['docx', 'pdf', 'md', 'txt'],
  pdf: ['pdf', 'docx', 'md', 'txt'],
  md: ['md', 'pdf', 'docx', 'html', 'txt'],
  html: ['html', 'txt', 'md'],
  svg: ['svg', 'html', 'txt'],
  json: ['json', 'yaml', 'csv', 'txt'],
};

export const UniversalFileStudio: React.FC<UniversalFileStudioProps> = ({
  isOpen,
  onClose,
  onOpenPreview,
  initialFile,
  activeModel = 'gemini-3.5-flash',
}) => {
  const [files, setFiles] = useState<StudioFile[]>([
    {
      id: 'f-pptx-1',
      name: 'project_overview.pptx',
      format: 'pptx',
      content: UNIVERSAL_FORMATS_100.find((f) => f.ext === 'pptx')?.sampleContent || '',
    },
    {
      id: 'f-xlsx-2',
      name: 'quarterly_budget.xlsx',
      format: 'xlsx',
      content: UNIVERSAL_FORMATS_100.find((f) => f.ext === 'xlsx')?.sampleContent || '',
    },
    {
      id: 'f-pdf-3',
      name: 'executive_summary.pdf',
      format: 'pdf',
      content: `# Executive Summary\n\n## Overview\nThis document is ready for direct PDF export with headings, wrapped text, bullet points, and page numbers.\n\n## Key Priorities\n- Ship clean, exact-format exports across Office, PDF, code, and config files\n- Keep every generated file editable before downloading\n- Support instant single-file and multi-file ZIP downloads\n`,
    },
  ]);

  const [activeFileId, setActiveFileId] = useState<string>('f-pptx-1');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [formatModalOpen, setFormatModalOpen] = useState(false);
  const [formatSearch, setFormatSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [customExtInput, setCustomExtInput] = useState('');
  const [customNameInput, setCustomNameInput] = useState('');

  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [viewAllSlides, setViewAllSlides] = useState(false);

  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [showFindBar, setShowFindBar] = useState(false);

  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectNameInput, setProjectNameInput] = useState('');
  const [projectStack, setProjectStack] = useState('node-express-html');
  const [projectPromptInput, setProjectPromptInput] = useState('');
  const [isBuildingProject, setIsBuildingProject] = useState(false);
  const [activeZipName, setActiveZipName] = useState<string>('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const showToast = (kind: 'success' | 'error', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3000);
  };

  useEffect(() => {
    if (initialFile) {
      const ext = initialFile.format.toLowerCase().replace(/^\./, '') || 'txt';
      // Unpack .zip JSON manifests into real editable project tabs automatically
      if (ext === 'zip') {
        try {
          const parsed = JSON.parse(initialFile.content);
          const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.files) ? parsed.files : [];
          if (arr.length > 0) {
            const unpacked: StudioFile[] = arr.map((item: any, idx: number) => {
              const entryPath = String(item?.path || item?.name || `file_${idx + 1}.txt`);
              const entryExt = entryPath.match(/\.([a-zA-Z0-9]{1,12})$/)?.[1]?.toLowerCase() || 'txt';
              return {
                id: `f-zip-${Date.now()}-${idx}`,
                name: entryPath,
                format: entryExt,
                content: String(item?.content ?? ''),
              };
            });
            setFiles(unpacked);
            setActiveFileId(unpacked[0].id);
            setActiveZipName(initialFile.name.toLowerCase().endsWith('.zip') ? initialFile.name : `${initialFile.name}.zip`);
            setSlideIndex(0);
            showToast('success', `Opened ${unpacked.length} files from ${initialFile.name}`);
            return;
          }
        } catch {
          // fall through to normal single-file open
        }
      }

      const newFile: StudioFile = {
        id: `f-${Date.now()}`,
        name: initialFile.name.toLowerCase().endsWith(`.${ext}`)
          ? initialFile.name
          : `${initialFile.name}.${ext}`,
        format: ext,
        content: initialFile.content,
      };
      setFiles((prev) => [newFile, ...prev]);
      setActiveFileId(newFile.id);
      setSlideIndex(0);
    }
  }, [initialFile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (projectModalOpen) setProjectModalOpen(false);
        else if (formatModalOpen) setFormatModalOpen(false);
        else if (exportMenuOpen) setExportMenuOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, projectModalOpen, formatModalOpen, exportMenuOpen, onClose]);

  const activeFile = useMemo(
    () => files.find((f) => f.id === activeFileId) || files[0],
    [files, activeFileId]
  );

  const formatDef = useMemo(
    () => getFormatByExtension(activeFile?.format || 'txt'),
    [activeFile?.format]
  );

  const stats = useMemo(() => {
    const content = activeFile?.content || '';
    return {
      lines: content.split('\n').length,
      words: content.trim() ? content.trim().split(/\s+/).length : 0,
      bytes: formatBytes(new Blob([content]).size),
    };
  }, [activeFile]);

  const filteredFormats = useMemo(
    () => searchFormats(formatSearch, selectedCategory),
    [formatSearch, selectedCategory]
  );

  const pptxSlides = useMemo(() => {
    if (activeFile?.format !== 'pptx') return null;
    return parsePresentationData(activeFile.content, activeFile.name.replace(/\.pptx$/i, ''));
  }, [activeFile]);

  const tableData = useMemo(() => {
    if (!['csv', 'tsv', 'xlsx', 'xls'].includes(activeFile?.format || '')) return null;
    return parseSpreadsheetMatrix(activeFile?.content || '');
  }, [activeFile]);

  const svgSrcDoc = useMemo(() => {
    if (activeFile?.format !== 'svg') return '';
    return buildStandalonePreview(activeFile.content, 'svg');
  }, [activeFile]);

  const zipEntries = useMemo<Array<{ path: string; content: string }> | null>(() => {
    if (activeFile?.format !== 'zip') return null;
    try {
      const parsed = JSON.parse(activeFile.content);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.files) ? parsed.files : null;
      if (!arr) return null;
      return arr.map((item: { path?: string; name?: string; content?: string }, idx: number) => ({
        path: String(item?.path || item?.name || `file_${idx + 1}.txt`),
        content: String(item?.content ?? ''),
      }));
    } catch {
      return null;
    }
  }, [activeFile]);

  useEffect(() => {
    setSlideIndex(0);
  }, [activeFileId]);

  if (!isOpen) return null;

  const updateActiveFile = (patch: Partial<StudioFile>) => {
    setFiles((prev) => prev.map((f) => (f.id === activeFileId ? { ...f, ...patch } : f)));
  };

  const handleRenameFile = (rawName: string) => {
    const clean = rawName.replace(/[\\/:*?"<>|]/g, '_');
    const extMatch = clean.match(/\.([a-zA-Z0-9]{1,12})$/);
    updateActiveFile({
      name: clean,
      ...(extMatch ? { format: extMatch[1].toLowerCase() } : {}),
      isModified: true,
    });
  };

  const handleCreateFromFormat = (fmt: FileFormatDefinition) => {
    const ext = fmt.ext.replace('_ae', '').toLowerCase();
    const newFile: StudioFile = {
      id: `file-${Date.now()}`,
      name: `new_${ext}_file.${ext}`,
      format: ext,
      content: fmt.sampleContent || '',
    };
    setFiles((prev) => [...prev, newFile]);
    setActiveFileId(newFile.id);
    setFormatModalOpen(false);
    showToast('success', `Created ${newFile.name}`);
  };

  const handleCreateCustomFile = (e: React.FormEvent) => {
    e.preventDefault();
    const rawExt = customExtInput.trim().toLowerCase().replace(/^\./, '').replace(/[^a-z0-9_-]/g, '');
    if (!rawExt) return;
    const base = (customNameInput.trim() || `custom_${rawExt}_file`).replace(/[\\/:*?"<>|]/g, '_');
    const filename = base.toLowerCase().endsWith(`.${rawExt}`) ? base : `${base}.${rawExt}`;
    const template = getFormatByExtension(rawExt)?.sampleContent || '';
    const newFile: StudioFile = {
      id: `file-${Date.now()}`,
      name: filename,
      format: rawExt,
      content: template,
    };
    setFiles((prev) => [...prev, newFile]);
    setActiveFileId(newFile.id);
    setCustomExtInput('');
    setCustomNameInput('');
    setFormatModalOpen(false);
    showToast('success', `Created ${filename}`);
  };

  const handleCloseTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (files.length <= 1) return;
    const next = files.filter((f) => f.id !== id);
    setFiles(next);
    if (activeFileId === id) setActiveFileId(next[0].id);
  };

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadAs = async (targetExt?: string) => {
    if (!activeFile) return;
    const ext = (targetExt || activeFile.format || 'txt').toLowerCase().replace(/^\./, '');
    const stem = activeFile.name.replace(/\.[^.]+$/, '') || 'file';
    const outName = `${stem}.${ext}`;
    setIsDownloading(true);
    setExportMenuOpen(false);
    try {
      const res = await downloadUniversalFile(ext, activeFile.content, outName);
      showToast('success', `Downloaded ${res?.filename || outName}${res?.bytes ? ` · ${formatBytes(res.bytes)}` : ''}`);
    } catch (err: any) {
      showToast('error', err?.message || `Failed to export .${ext}`);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDownloadAllZip = async () => {
    setIsDownloading(true);
    try {
      const zipName = activeZipName || `hmhs_project_${new Date().toISOString().slice(0, 10)}.zip`;
      const res = await downloadZip(
        files.map((f) => ({ name: f.name, path: f.name, content: f.content })),
        zipName
      );
      showToast('success', `Downloaded ${res?.filename || zipName} (${files.length} files · ${formatBytes(res?.bytes || 0)})`);
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to create ZIP archive');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleBuildFullStackProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectPromptInput.trim() || isBuildingProject) return;
    setIsBuildingProject(true);
    try {
      const resp = await fetch('/api/files/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: projectPromptInput.trim(),
          stack: projectStack,
          projectName: projectNameInput.trim(),
          model: activeModel,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data?.success || !Array.isArray(data?.files) || data.files.length === 0) {
        throw new Error(data?.error || 'Could not generate full-stack project');
      }
      const nextFiles: StudioFile[] = data.files.map((item: { path: string; content: string }, idx: number) => {
        const ext = item.path.match(/\.([a-zA-Z0-9]{1,12})$/)?.[1]?.toLowerCase() || 'txt';
        return {
          id: `proj-${Date.now()}-${idx}`,
          name: item.path,
          format: ext,
          content: String(item.content ?? ''),
          isModified: true,
        };
      });
      const zipName = `${data.projectName || 'hmhs-fullstack-app'}.zip`;
      setFiles(nextFiles);
      setActiveFileId(nextFiles[0].id);
      setActiveZipName(zipName);
      setProjectModalOpen(false);
      setProjectPromptInput('');
      setProjectNameInput('');
      // Immediately trigger real compressed .zip download
      const dl = await downloadZip(
        nextFiles.map((f) => ({ name: f.name, path: f.name, content: f.content })),
        zipName
      );
      showToast('success', `Built & downloaded ${dl.filename} (${nextFiles.length} files via ${data.model})`);
    } catch (err: any) {
      showToast('error', err?.message || 'Full-stack project generation failed');
    } finally {
      setIsBuildingProject(false);
    }
  };

  const handleSaveToCloud = async () => {
    if (!activeFile) return;
    const user = auth.currentUser;
    if (!user) {
      showToast('error', 'Sign in with Google from the header to save files to the cloud.');
      return;
    }
    try {
      await setDoc(
        doc(db, 'users', user.uid, 'files', activeFile.id),
        {
          fileId: activeFile.id,
          userId: user.uid,
          name: activeFile.name,
          format: activeFile.format,
          content: activeFile.content,
          size: new Blob([activeFile.content]).size,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
      updateActiveFile({ isModified: false });
      showToast('success', `Saved ${activeFile.name} to cloud`);
    } catch (err: any) {
      showToast('error', err?.message || 'Cloud save failed');
    }
  };

  const handleFindReplace = () => {
    if (!findText || !activeFile) return;
    const count = activeFile.content.split(findText).length - 1;
    updateActiveFile({
      content: activeFile.content.replaceAll(findText, replaceText),
      isModified: true,
    });
    showToast('success', `Replaced ${count} occurrence${count === 1 ? '' : 's'}`);
  };

  // Real AI exact-format file synthesis via /api/files/generate
  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim() || !activeFile || isGenerating) return;
    setIsGenerating(true);
    try {
      const resp = await fetch('/api/files/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          format: activeFile.format,
          filename: activeFile.name,
          model: activeModel,
          existingContent: activeFile.isModified ? activeFile.content : '',
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data?.success) {
        throw new Error(data?.error || 'Could not generate file content');
      }
      updateActiveFile({
        content: data.content,
        isModified: true,
      });
      setAiPrompt('');
      showToast('success', `Generated .${activeFile.format} via ${data.model}`);
    } catch (err: any) {
      showToast('error', err?.message || 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const exportChoices = Array.from(
    new Set([activeFile?.format || 'txt', ...(CONVERT_TARGETS[activeFile?.format || ''] || ['txt', 'md', 'pdf', 'json'])])
  );

  const renderFormatIcon = (ext: string) => {
    if (ext === 'pptx') return <Presentation className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />;
    if (['xlsx', 'xls', 'csv', 'tsv'].includes(ext)) return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    if (['pdf', 'docx', 'doc', 'md', 'txt'].includes(ext)) return <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />;
    return <FileCode className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="File Studio and Download Manager"
        className={`w-full bg-white dark:bg-[#0d1118] text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden shadow-2xl ${
          isFullscreen ? 'h-full rounded-none border-none' : 'max-w-7xl h-full sm:h-[90vh] sm:rounded-2xl'
        }`}
      >
        {/* Top Bar */}
        <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b0e14] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <FileCode className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
            <div className="flex items-baseline gap-2 min-w-0">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                File Studio
              </h2>
              <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 truncate">
                Exact-format editor &amp; downloader
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setProjectModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              title="Build a complete full-stack app and download as .zip"
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full-Stack .zip</span>
              <span className="sm:hidden">App .zip</span>
            </button>

            <button
              type="button"
              onClick={() => setFormatModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New File</span>
            </button>

            <button
              type="button"
              onClick={handleSaveToCloud}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              title="Save active file to cloud"
            >
              <Cloud className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span>Save</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="hidden sm:flex p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close File Studio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* File Tabs */}
        <div className="bg-slate-100/80 dark:bg-[#090c12] border-b border-slate-200 dark:border-slate-800 px-3 py-1.5 flex items-center justify-between gap-3 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1 min-w-0">
            {files.map((file) => {
              const isActive = file.id === activeFileId;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setActiveFileId(file.id)}
                  className={`group flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white/70 dark:hover:bg-slate-800/50 border border-transparent'
                  }`}
                >
                  {renderFormatIcon(file.format)}
                  <span className="max-w-[160px] truncate font-mono">{file.name}</span>
                  {file.isModified && <span className="text-amber-600 dark:text-amber-400">*</span>}
                  {files.length > 1 && (
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => handleCloseTab(file.id, e)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCloseTab(file.id, e as any)}
                      className="opacity-60 group-hover:opacity-100 hover:text-red-500 p-0.5 rounded"
                      aria-label={`Close ${file.name}`}
                    >
                      <X className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
            <span>{stats.lines} lines</span>
            <span aria-hidden="true">·</span>
            <span>{stats.bytes}</span>
          </div>
        </div>

        {/* AI Generator + Rename + Export Toolbar */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1118] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleGenerateWithAI();
            }}
            className="flex items-center flex-1 min-w-[240px] max-w-xl gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus-within:border-teal-600 dark:focus-within:border-teal-400"
          >
            <Wand2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder={`Describe what to generate in .${activeFile?.format}...`}
              className="w-full bg-transparent text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isGenerating || !aiPrompt.trim()}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 disabled:opacity-40 text-white dark:text-slate-950 font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span>{isGenerating ? 'Generating' : 'Generate'}</span>
            </button>
          </form>

          <div className="flex items-center gap-1.5 flex-wrap">
            <input
              type="text"
              value={activeFile?.name || ''}
              onChange={(e) => handleRenameFile(e.target.value)}
              aria-label="Filename and extension"
              title="Edit filename or extension (e.g. report.pdf, config.me, sheet.xlsx)"
              className="w-40 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-800 dark:text-slate-200 focus:outline-none focus:border-teal-600"
            />

            <button
              type="button"
              onClick={() => setShowFindBar(!showFindBar)}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                showFindBar
                  ? 'bg-teal-50 dark:bg-teal-500/15 border-teal-300 dark:border-teal-500/40 text-teal-800 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Find
            </button>

            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{showPreview ? 'Hide Preview' : 'Preview'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            {/* Primary Download + Convert Dropdown */}
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => handleDownloadAs()}
                disabled={isDownloading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-l-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {isDownloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                <span>Download .{activeFile?.format}</span>
              </button>
              <button
                type="button"
                onClick={() => setExportMenuOpen(!exportMenuOpen)}
                aria-label="Export as different format"
                className="px-2 py-1.5 rounded-r-lg border-l border-teal-800/30 dark:border-slate-900/30 bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
              >
                ▾
              </button>
              {exportMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setExportMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl p-1.5 z-50">
                    <div className="px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Export as format
                    </div>
                    {exportChoices.map((ext) => (
                      <button
                        key={ext}
                        type="button"
                        onClick={() => handleDownloadAs(ext)}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <span className="font-mono font-semibold">.{ext}</span>
                        <span className="text-[11px] text-slate-400">Download</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleDownloadAllZip}
              disabled={isDownloading}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              title="Download all open files as ZIP"
            >
              <FolderArchive className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">ZIP All</span>
            </button>
          </div>
        </div>

        {/* Toast Feedback */}
        {toast && (
          <div
            role="status"
            className={`px-4 py-2 text-xs font-medium border-b flex items-center justify-between shrink-0 ${
              toast.kind === 'success'
                ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200'
                : 'bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}
          >
            <span>{toast.text}</span>
            <button type="button" onClick={() => setToast(null)} className="cursor-pointer opacity-70 hover:opacity-100">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Find & Replace */}
        {showFindBar && (
          <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 flex flex-wrap items-center gap-2 text-xs shrink-0">
            <input
              type="text"
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              placeholder="Find..."
              className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-teal-600"
            />
            <input
              type="text"
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              placeholder="Replace with..."
              className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-teal-600"
            />
            <button
              type="button"
              onClick={handleFindReplace}
              className="px-3 py-1 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold text-xs cursor-pointer"
            >
              Replace All
            </button>
          </div>
        )}

        {/* Split Editor + Live Preview */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
          <div className="flex-1 flex flex-col min-w-0 bg-slate-950">
            <textarea
              ref={textareaRef}
              value={activeFile?.content || ''}
              onChange={(e) => updateActiveFile({ content: e.target.value, isModified: true })}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const s = e.currentTarget.selectionStart;
                  const end = e.currentTarget.selectionEnd;
                  const val = e.currentTarget.value;
                  const nextVal = val.substring(0, s) + '  ' + val.substring(end);
                  updateActiveFile({ content: nextVal, isModified: true });
                  requestAnimationFrame(() => {
                    if (textareaRef.current) {
                      textareaRef.current.selectionStart = textareaRef.current.selectionEnd = s + 2;
                    }
                  });
                }
              }}
              spellCheck={false}
              aria-label="File content editor"
              className="w-full h-full p-4 bg-transparent text-slate-100 font-mono text-xs md:text-[13px] leading-relaxed resize-none focus:outline-none selection:bg-teal-500/30"
            />
          </div>

          {showPreview && (
            <div className="flex-1 lg:max-w-[50%] flex flex-col min-w-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0a0d14]">
              <div className="h-9 px-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between text-xs shrink-0">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Preview · .{activeFile?.format}
                </span>
                <div className="flex items-center gap-2">
                  {formatDef && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
                      {formatDef.name}
                    </span>
                  )}
                  {onOpenPreview && ['html', 'htm', 'svg', 'jsx', 'tsx'].includes(activeFile?.format || '') && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPreview(
                          activeFile.content,
                          activeFile.format === 'svg' ? 'svg' : activeFile.format.includes('htm') ? 'html' : 'react',
                          activeFile.name
                        )
                      }
                      className="flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>Expand</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 min-h-0">
                {pptxSlides ? (
                  <div className="flex flex-col h-full gap-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400 tabular-nums">
                        {pptxSlides.slides.length + 1} slides
                      </span>
                      <button
                        type="button"
                        onClick={() => setViewAllSlides(!viewAllSlides)}
                        className="px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {viewAllSlides ? 'Single Slide' : 'View All'}
                      </button>
                    </div>

                    {viewAllSlides ? (
                      <div className="space-y-3 overflow-y-auto">
                        <div className="p-5 rounded-xl bg-slate-900 text-white">
                          <div className="text-[11px] text-teal-300 mb-1">Slide 1 · Cover</div>
                          <h3 className="text-lg font-bold">{pptxSlides.title}</h3>
                          {pptxSlides.subtitle && <p className="text-xs text-slate-300 mt-1">{pptxSlides.subtitle}</p>}
                        </div>
                        {pptxSlides.slides.map((s, i) => (
                          <div key={i} className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">Slide {i + 2}</div>
                            <h4 className="text-base font-semibold text-slate-900 dark:text-white">{s.title}</h4>
                            {s.subtitle && <p className="text-xs text-teal-700 dark:text-teal-400 mt-0.5">{s.subtitle}</p>}
                            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                              {(s.bullets || []).map((b, bi) => <li key={bi}>{b}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-between gap-3">
                        <div
                          className={`flex-1 rounded-xl p-6 flex flex-col justify-center ${
                            slideIndex === 0
                              ? 'bg-slate-900 text-white'
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          <div className={`text-xs mb-2 tabular-nums ${slideIndex === 0 ? 'text-teal-300' : 'text-slate-500 dark:text-slate-400'}`}>
                            Slide {slideIndex + 1} of {pptxSlides.slides.length + 1}
                          </div>
                          {slideIndex === 0 ? (
                            <>
                              <h2 className="text-2xl font-bold leading-tight">{pptxSlides.title}</h2>
                              {pptxSlides.subtitle && <p className="text-sm text-slate-300 mt-2">{pptxSlides.subtitle}</p>}
                            </>
                          ) : (
                            <>
                              <h3 className="text-xl font-bold">{pptxSlides.slides[slideIndex - 1]?.title}</h3>
                              {pptxSlides.slides[slideIndex - 1]?.subtitle && (
                                <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">
                                  {pptxSlides.slides[slideIndex - 1]?.subtitle}
                                </p>
                              )}
                              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                                {(pptxSlides.slides[slideIndex - 1]?.bullets || []).map((b, idx) => (
                                  <li key={idx}>{b}</li>
                                ))}
                              </ul>
                            </>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => setSlideIndex(Math.max(0, slideIndex - 1))}
                            disabled={slideIndex === 0}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Prev</span>
                          </button>
                          <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                            {slideIndex + 1} / {pptxSlides.slides.length + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSlideIndex(Math.min(pptxSlides.slides.length, slideIndex + 1))}
                            disabled={slideIndex === pptxSlides.slides.length}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : tableData ? (
                  <div className="h-full flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="px-3.5 py-2 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                      {tableData.rows.length} rows · {tableData.headers.length} columns
                    </div>
                    <div className="flex-1 overflow-auto">
                      <table className="w-full text-left text-xs font-mono border-collapse tabular-nums">
                        <thead>
                          <tr className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                            {tableData.headers.map((h, i) => (
                              <th key={i} className="px-3 py-2 border-b border-r border-slate-200 dark:border-slate-700 font-semibold whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableData.rows.map((row, ri) => (
                            <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300">
                              {row.map((val, ci) => (
                                <td key={ci} className="px-3 py-2 border-b border-r border-slate-100 dark:border-slate-800 whitespace-nowrap">
                                  {String(val)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : activeFile?.format === 'svg' ? (
                  <iframe
                    title="SVG Preview"
                    srcDoc={svgSrcDoc}
                    sandbox="allow-scripts"
                    className="w-full h-full min-h-[260px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                ) : activeFile?.format === 'html' || activeFile?.format === 'htm' ? (
                  <iframe
                    title="HTML Live Preview"
                    srcDoc={buildStandalonePreview(activeFile.content, 'html')}
                    sandbox="allow-scripts"
                    className="w-full h-full min-h-[280px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
                  />
                ) : zipEntries ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col h-full">
                    <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
                        Archive Contents ({zipEntries.length} files)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const unpacked: StudioFile[] = zipEntries.map((item, idx) => ({
                            id: `unpacked-${Date.now()}-${idx}`,
                            name: item.path,
                            format: item.path.match(/\.([a-zA-Z0-9]{1,12})$/)?.[1]?.toLowerCase() || 'txt',
                            content: item.content,
                          }));
                          setFiles(unpacked);
                          setActiveFileId(unpacked[0].id);
                          setActiveZipName(activeFile.name.toLowerCase().endsWith('.zip') ? activeFile.name : `${activeFile.name}.zip`);
                          showToast('success', `Unpacked ${unpacked.length} files into tabs`);
                        }}
                        className="px-2.5 py-1 rounded-md bg-teal-700 hover:bg-teal-600 text-white font-semibold cursor-pointer"
                      >
                        Unpack to Tabs
                      </button>
                    </div>
                    <div className="flex-1 overflow-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {zipEntries.map((entry, idx) => (
                        <div key={`${entry.path}-${idx}`} className="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
                          <span className="font-mono text-slate-800 dark:text-slate-200 truncate">{entry.path}</span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            {formatBytes(new Blob([entry.content]).size)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : ['pdf', 'docx', 'doc', 'md'].includes(activeFile?.format || '') ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 max-w-2xl mx-auto shadow-xs">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-3">
                      Document preview · exports natively as .{activeFile.format}
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {activeFile.content}
                    </pre>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 overflow-auto h-full">
                    <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                      {activeFile?.content}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Format Catalog + Custom Extension Modal */}
      {formatModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="w-full max-w-4xl max-h-[85vh] bg-white dark:bg-[#0f131b] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Create New File (Any Format)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Pick from 100+ built-in formats or enter any custom extension (e.g. .me, .env, .toml, .srt).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormatModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Custom Extension Creator */}
            <form
              onSubmit={handleCreateCustomFile}
              className="px-5 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2"
            >
              <input
                type="text"
                value={customNameInput}
                onChange={(e) => setCustomNameInput(e.target.value)}
                placeholder="Filename (e.g. profile)"
                className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-teal-600"
              />
              <input
                type="text"
                value={customExtInput}
                onChange={(e) => setCustomExtInput(e.target.value)}
                placeholder=".ext (e.g. .me, .yaml)"
                className="w-36 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono focus:outline-none focus:border-teal-600"
              />
              <button
                type="submit"
                disabled={!customExtInput.trim()}
                className="px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 disabled:opacity-40 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
              >
                Create Custom File
              </button>
            </form>

            {/* Quick Format Buttons */}
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {QUICK_FORMATS.map((ext) => (
                  <button
                    key={ext}
                    type="button"
                    onClick={() => {
                      const found = getFormatByExtension(ext);
                      if (found) handleCreateFromFormat(found);
                      else {
                        const nf: StudioFile = { id: `file-${Date.now()}`, name: `new_file.${ext}`, format: ext, content: '' };
                        setFiles((prev) => [...prev, nf]);
                        setActiveFileId(nf.id);
                        setFormatModalOpen(false);
                      }
                    }}
                    className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-teal-500 text-xs font-mono font-medium text-slate-800 dark:text-slate-200 cursor-pointer transition-colors"
                  >
                    .{ext}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={formatSearch}
                    onChange={(e) => setFormatSearch(e.target.value)}
                    placeholder="Search formats (pptx, xlsx, pdf, python, yaml, sql)..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div className="flex items-center gap-1 overflow-x-auto text-xs">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'office', label: 'Office' },
                    { id: 'web', label: 'Web' },
                    { id: 'scripting', label: 'Code' },
                    { id: 'config', label: 'Config' },
                    { id: 'archive', label: 'Archive' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        selectedCategory === cat.id
                          ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-semibold'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredFormats.map((fmt) => (
                <button
                  key={fmt.ext}
                  type="button"
                  onClick={() => handleCreateFromFormat(fmt)}
                  className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 bg-slate-50/70 dark:bg-slate-900/60 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
                        .{fmt.ext}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {fmt.categoryLabel}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {fmt.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {fmt.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full-Stack App (.zip) Project Generator Modal */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <form
            onSubmit={handleBuildFullStackProject}
            className="w-full max-w-xl bg-white dark:bg-[#0f131b] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Build Full-Stack App (.zip)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Generates backend, frontend, config, and README — opens in tabs and downloads as a real .zip archive.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Project Folder / ZIP Name
                </label>
                <input
                  type="text"
                  value={projectNameInput}
                  onChange={(e) => setProjectNameInput(e.target.value)}
                  placeholder="e.g. task-tracker-app"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Tech Stack
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {STACK_OPTIONS.map((opt) => {
                    const selected = projectStack === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setProjectStack(opt.id)}
                        className={`text-left p-2.5 rounded-xl border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-teal-50 dark:bg-teal-500/15 border-teal-500 text-slate-900 dark:text-white'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-semibold">{opt.label}</div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{opt.hint}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Describe Your Full-Stack App
                </label>
                <textarea
                  rows={4}
                  required
                  value={projectPromptInput}
                  onChange={(e) => setProjectPromptInput(e.target.value)}
                  placeholder="e.g. Build a complete Expense Tracker with REST API CRUD, categories, summary dashboard, JSON persistence, and responsive UI..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-teal-600 resize-none"
                />
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isBuildingProject || !projectPromptInput.trim()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 disabled:opacity-40 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
              >
                {isBuildingProject ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FolderArchive className="w-3.5 h-3.5" />}
                <span>{isBuildingProject ? 'Building Project...' : 'Build & Download .zip'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
