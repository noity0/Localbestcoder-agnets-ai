import React, { useState, useMemo } from 'react';
import {
  X,
  Layers,
  Play,
  Download,
  Search,
  Calendar,
  Check,
  Edit3,
  FolderArchive,
} from 'lucide-react';
import { Artifact } from '../types';
import { downloadUniversalFile, downloadZip } from '../utils/fileHelpers';

interface ArtifactsModalProps {
  isOpen: boolean;
  onClose: () => void;
  artifacts: Artifact[];
  onOpenPreview: (code: string, type: Artifact['type'], title: string) => void;
  onOpenFileStudio?: (file: { name: string; format: string; content: string }) => void;
}

export const ArtifactsModal: React.FC<ArtifactsModalProps> = ({
  isOpen,
  onClose,
  artifacts,
  onOpenPreview,
  onOpenFileStudio,
}) => {
  const [filter, setFilter] = useState<'all' | 'code' | 'image' | 'doc'>('all');
  const [search, setSearch] = useState('');
  const [savedId, setSavedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return artifacts.filter((art) => {
      const matchSearch = art.title.toLowerCase().includes(search.toLowerCase());
      if (!matchSearch) return false;

      if (filter === 'all') return true;
      if (filter === 'code') return ['html', 'react', 'code', 'svg'].includes(art.type);
      if (filter === 'image') return art.type === 'image' || art.type === 'svg';
      if (filter === 'doc') return ['markdown', 'csv', 'json', 'presentation'].includes(art.type);
      return true;
    });
  }, [artifacts, filter, search]);

  if (!isOpen) return null;

  const getArtifactExt = (art: Artifact) => {
    const titleExt = art.title.match(/\.([a-zA-Z0-9]{1,12})$/)?.[1]?.toLowerCase();
    if (titleExt) return titleExt;
    if (art.language) return art.language.toLowerCase().replace(/^\./, '');
    if (art.type === 'svg') return 'svg';
    if (art.type === 'html') return 'html';
    if (art.type === 'markdown') return 'md';
    if (art.type === 'csv') return 'csv';
    if (art.type === 'json') return 'json';
    return 'txt';
  };

  const handleDownload = async (art: Artifact) => {
    const ext = getArtifactExt(art);
    const stem = art.title.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_') || 'artifact';
    const filename = `${stem}.${ext}`;
    await downloadUniversalFile(ext, art.content, filename);
    setSavedId(art.id);
    window.setTimeout(() => setSavedId((p) => (p === art.id ? null : p)), 1800);
  };

  const handleExportAllZip = async () => {
    if (filtered.length === 0) return;
    await downloadZip(
      filtered.map((art, i) => {
        const ext = getArtifactExt(art);
        const stem = art.title.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_') || `artifact_${i + 1}`;
        return { name: `${stem}.${ext}`, path: `${stem}.${ext}`, content: art.content };
      }),
      `hmhs_artifacts_${new Date().toISOString().slice(0, 10)}.zip`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Generated Artifacts and Files"
        className="w-full max-w-4xl max-h-[85vh] bg-white dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0b0e14]">
          <div className="flex items-center gap-3 min-w-0">
            <Layers className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-white truncate">
                Generated Artifacts &amp; Files
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Preview, edit in File Studio, or download individually or as a ZIP archive
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {filtered.length >= 2 && (
              <button
                type="button"
                onClick={handleExportAllZip}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <FolderArchive className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download All .zip</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close artifacts modal"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1118] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs overflow-x-auto">
            {[
              { id: 'all' as const, label: `All (${artifacts.length})` },
              { id: 'code' as const, label: 'Apps & Code' },
              { id: 'image' as const, label: 'Visuals & SVG' },
              { id: 'doc' as const, label: 'Docs & Data' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1 rounded-md transition cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white dark:bg-teal-500 dark:text-slate-950 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search artifacts..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        {/* Content Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400">
              <Layers className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-medium">No artifacts found</p>
              <p className="text-xs mt-1">
                Ask HMHS AI to create a full-stack app, PDF, deck, spreadsheet, or script to populate your library.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filtered.map((art) => {
                const ext = getArtifactExt(art);
                const isSaved = savedId === art.id;
                return (
                  <div
                    key={art.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 hover:border-teal-500/60 p-4 transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] uppercase font-mono font-semibold text-teal-700 dark:text-teal-400">
                          .{ext}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          <Calendar className="w-3 h-3" />
                          <span>{new Date(art.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate font-mono">
                        {art.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 font-mono">
                        {art.content.slice(0, 120)}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                      {['html', 'react', 'svg', 'code'].includes(art.type) && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenPreview(art.content, art.type, art.title);
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-200/80 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium transition cursor-pointer"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>Preview</span>
                        </button>
                      )}

                      {onOpenFileStudio && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenFileStudio({ name: art.title, format: ext, content: art.content });
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDownload(art)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition cursor-pointer"
                      >
                        {isSaved ? <Check className="w-3 h-3" /> : <Download className="w-3 h-3" />}
                        <span>{isSaved ? 'Saved' : `.${ext}`}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
