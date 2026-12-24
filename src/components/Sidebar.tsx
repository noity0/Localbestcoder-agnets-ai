import React, { useState, useMemo } from 'react';
import {
  MessageSquare,
  Search,
  Plus,
  Trash2,
  Edit2,
  Pin,
  Download,
  Moon,
  Sun,
  X,
  Layers,
  ChevronRight,
  Home,
  FileCode,
} from 'lucide-react';
import { Conversation, Workspace, AppSettings } from '../types';
import { downloadFile } from '../utils/fileHelpers';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  onRenameConversation: (id: string, newTitle: string) => void;
  onPinConversation: (id: string) => void;
  workspaces: Workspace[];
  activeWorkspaceId: string;
  onSelectWorkspace: (id: string) => void;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
  onOpenArtifacts: () => void;
  onOpenFileStudio?: () => void;
  onNavigateHome?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onRenameConversation,
  onPinConversation,
  activeWorkspaceId,
  settings,
  onUpdateSettings,
  onOpenArtifacts,
  onOpenFileStudio,
  onNavigateHome,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const filteredConversations = useMemo(() => {
    return conversations.filter((c) => {
      const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesWorkspace = !activeWorkspaceId || !c.workspaceId || c.workspaceId === activeWorkspaceId;
      return matchesSearch && matchesWorkspace;
    });
  }, [conversations, searchQuery, activeWorkspaceId]);

  const grouped = useMemo(() => {
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    const pinned: Conversation[] = [];
    const today: Conversation[] = [];
    const yesterday: Conversation[] = [];
    const lastWeek: Conversation[] = [];
    const older: Conversation[] = [];

    for (const c of filteredConversations) {
      if (c.pinned) {
        pinned.push(c);
        continue;
      }
      const diff = now - c.updatedAt;
      if (diff < oneDay) {
        today.push(c);
      } else if (diff < 2 * oneDay) {
        yesterday.push(c);
      } else if (diff < 7 * oneDay) {
        lastWeek.push(c);
      } else {
        older.push(c);
      }
    }

    return { pinned, today, yesterday, lastWeek, older };
  }, [filteredConversations]);

  const handleStartRename = (c: Conversation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(c.id);
    setEditTitle(c.title);
  };

  const handleSaveRename = (id: string) => {
    if (editTitle.trim()) {
      onRenameConversation(id, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleExportChat = (c: Conversation, e: React.MouseEvent) => {
    e.stopPropagation();
    let md = `# ${c.title}\nExported from HMHS AI on ${new Date().toLocaleString()}\n\n---\n\n`;
    for (const msg of c.messages) {
      md += `### ${msg.role === 'user' ? 'User' : 'HMHS AI'} (${new Date(msg.timestamp).toLocaleTimeString()})\n\n`;
      if (msg.thinking) {
        md += `> **Thought Process:**\n> ${msg.thinking.replace(/\n/g, '\n> ')}\n\n`;
      }
      md += `${msg.content}\n\n---\n\n`;
    }
    downloadFile(md, `${c.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.md`, 'text/markdown');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 dark:bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-72 bg-slate-100 dark:bg-[#0c0e14] border-r border-slate-200 dark:border-slate-800/80 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Header */}
        <div className="p-3 border-b border-slate-200 dark:border-slate-800/70 flex items-center gap-2">
          {onNavigateHome && (
            <button
              type="button"
              onClick={onNavigateHome}
              className="p-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition cursor-pointer shrink-0"
              title="Return to Home"
              aria-label="Return to Home"
            >
              <Home className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            </button>
          )}

          <button
            type="button"
            onClick={onNewChat}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs transition cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>New Chat</span>
            <kbd className="hidden sm:inline-block ml-auto text-[10px] font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-3 pt-3 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              aria-label="Search conversations"
              className="w-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-lg pl-8 pr-7 py-1.5 text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-teal-500 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xs cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto px-2 py-2 space-y-4 text-xs">
          {grouped.pinned.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Pin className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                <span>Pinned</span>
              </div>
              <div className="space-y-0.5 mt-1">{grouped.pinned.map((c) => renderItem(c))}</div>
            </div>
          )}

          {grouped.today.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Today
              </div>
              <div className="space-y-0.5 mt-1">{grouped.today.map((c) => renderItem(c))}</div>
            </div>
          )}

          {grouped.yesterday.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Yesterday
              </div>
              <div className="space-y-0.5 mt-1">{grouped.yesterday.map((c) => renderItem(c))}</div>
            </div>
          )}

          {grouped.lastWeek.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Previous 7 Days
              </div>
              <div className="space-y-0.5 mt-1">{grouped.lastWeek.map((c) => renderItem(c))}</div>
            </div>
          )}

          {grouped.older.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Older
              </div>
              <div className="space-y-0.5 mt-1">{grouped.older.map((c) => renderItem(c))}</div>
            </div>
          )}

          {filteredConversations.length === 0 && (
            <div className="p-6 text-center text-slate-500 dark:text-slate-400">
              <MessageSquare className="w-6 h-6 mx-auto mb-2 opacity-40" />
              <p className="font-medium">No conversations yet</p>
              <p className="text-[11px] mt-1 text-slate-400 dark:text-slate-500">
                Start a chat to see it here
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#090b10] space-y-2">
          {onOpenFileStudio && (
            <button
              type="button"
              onClick={onOpenFileStudio}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>File Studio &amp; .zip</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenArtifacts}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Generated Artifacts</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <div className="flex items-center justify-between px-1.5 pt-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono text-[11px] truncate">HMHS AI · Direct Stream</span>

            <button
              type="button"
              onClick={() => onUpdateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition cursor-pointer"
              title={settings.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={settings.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {settings.theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );

  function renderItem(c: Conversation) {
    const isActive = c.id === activeConversationId;
    const isEditing = editingId === c.id;

    return (
      <div
        key={c.id}
        onClick={() => onSelectConversation(c.id)}
        className={`group relative flex items-center justify-between px-2.5 py-2 rounded-xl cursor-pointer transition ${
          isActive
            ? 'bg-white dark:bg-slate-800/90 text-slate-900 dark:text-white font-medium border border-slate-200 dark:border-slate-700/70 shadow-2xs'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent'
        }`}
      >
        <div className="flex items-center gap-2 truncate flex-1 min-w-0 pr-1">
          <MessageSquare
            className={`w-3.5 h-3.5 shrink-0 ${
              isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
            }`}
          />
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              autoFocus
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={() => handleSaveRename(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveRename(c.id);
                if (e.key === 'Escape') setEditingId(null);
              }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-950 border border-teal-500 px-1.5 py-0.5 rounded text-xs text-slate-900 dark:text-white outline-none w-full"
            />
          ) : (
            <span className="truncate text-xs">{c.title || 'Untitled conversation'}</span>
          )}
        </div>

        {!isEditing && (
          <div className="hidden group-hover:flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPinConversation(c.id);
              }}
              className={`p-1 rounded hover:bg-slate-300/60 dark:hover:bg-slate-700 cursor-pointer ${
                c.pinned ? 'text-teal-600 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
              }`}
              title={c.pinned ? 'Unpin' : 'Pin to top'}
            >
              <Pin className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={(e) => handleStartRename(c, e)}
              className="p-1 rounded hover:bg-slate-300/60 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              title="Rename"
            >
              <Edit2 className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={(e) => handleExportChat(c, e)}
              className="p-1 rounded hover:bg-slate-300/60 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              title="Export as Markdown"
            >
              <Download className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteConversation(c.id);
              }}
              className="p-1 rounded hover:bg-slate-300/60 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
              title="Delete chat"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    );
  }
};
