import React, { useState, useEffect } from 'react';
import {
  Globe,
  Settings,
  Plus,
  ChevronDown,
  Menu,
  LogIn,
  LogOut,
  User as UserIcon,
  Check,
  Users,
  FileCode,
} from 'lucide-react';
import { AppSettings, Workspace } from '../types';
import { auth, loginWithGoogle, logoutUser } from '../firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { FREE_KEY_MODELS, getModelMeta, normalizeThinkingForModel } from '../utils/models';

interface HeaderProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  workspaces: Workspace[];
  activeWorkspaceId: string;
  onSelectWorkspace: (id: string) => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
  onOpenAgents?: () => void;
  onOpenFileStudio?: () => void;
  onToggleSidebar: () => void;
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onUpdateSettings,
  workspaces,
  activeWorkspaceId,
  onSelectWorkspace,
  onNewChat,
  onOpenSettings,
  onOpenAgents,
  onOpenFileStudio,
  onToggleSidebar,
  onNavigateHome,
}) => {
  const activeWorkspace = workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0];
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  const currentModel = getModelMeta(settings.model);
  const activeThinking = normalizeThinkingForModel(
    settings.model,
    settings.modelThinking?.[settings.model] || settings.thinkingLevel
  );

  return (
    <header className="h-14 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#0b0d12]/90 backdrop-blur-md px-3 sm:px-5 flex items-center justify-between gap-4 z-30 sticky top-0 text-slate-800 dark:text-slate-200">
      {/* Left: Brand & Workspace */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors lg:hidden cursor-pointer"
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onNavigateHome}
          className="text-base font-bold tracking-tight text-slate-900 dark:text-white hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          title="Back to Home"
        >
          HMHS AI
        </button>

        <div className="relative group hidden sm:block">
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <span className="max-w-[130px] truncate">{activeWorkspace.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <div className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-1.5 hidden group-hover:block z-50">
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                type="button"
                onClick={() => onSelectWorkspace(ws.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors text-left cursor-pointer ${
                  ws.id === activeWorkspaceId
                    ? 'bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="truncate">{ws.name}</span>
                {ws.id === activeWorkspaceId && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Center: Active Model Switcher (2 Isolated Models) */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => setModelMenuOpen(!modelMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors cursor-pointer whitespace-nowrap"
            aria-haspopup="listbox"
            aria-expanded={modelMenuOpen}
            title="Switch active model"
          >
            <span className="font-semibold">{currentModel.name}</span>
            <span className="text-slate-400 dark:text-slate-500 hidden sm:inline">·</span>
            <span className="text-slate-600 dark:text-slate-400 capitalize hidden sm:inline">
              {activeThinking.toLowerCase()}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                modelMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {modelMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setModelMenuOpen(false)} />
              <div
                role="listbox"
                aria-label="Choose Gemini model"
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-2 z-50"
              >
                <div className="px-2.5 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                  Isolated Models · 360 Combined Skills
                </div>
                {FREE_KEY_MODELS.map((m) => {
                  const isSelected = settings.model === m.id;
                  const savedMode = normalizeThinkingForModel(
                    m.id,
                    settings.modelThinking?.[m.id] || m.defaultThinking
                  );
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onUpdateSettings({ model: m.id });
                        setModelMenuOpen(false);
                      }}
                      className={`w-full flex flex-col gap-0.5 p-2.5 rounded-lg text-left transition-colors cursor-pointer mb-0.5 ${
                        isSelected
                          ? 'bg-teal-50 dark:bg-teal-500/15 text-slate-900 dark:text-white'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-xs">{m.name}</span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
                          {savedMode.toLowerCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-1">
                        {m.bestFor}
                      </p>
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
          className={`p-2 rounded-lg border transition-colors cursor-pointer ${
            settings.enableWebSearch
              ? 'bg-teal-50 dark:bg-teal-500/15 border-teal-300 dark:border-teal-500/40 text-teal-700 dark:text-teal-300'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          aria-pressed={settings.enableWebSearch}
          aria-label="Toggle web search grounding"
          title="Google Search Grounding"
        >
          <Globe className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          title="New Chat (Ctrl+K)"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Chat</span>
        </button>

        {onOpenFileStudio && (
          <button
            type="button"
            onClick={onOpenFileStudio}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            title="Open File Studio & Full-Stack .zip Builder"
          >
            <FileCode className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span className="hidden md:inline">Files</span>
          </button>
        )}

        {onOpenAgents && (
          <button
            type="button"
            onClick={onOpenAgents}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            title="Browse & run 59 AI agents and 360 combined system skills"
          >
            <Users className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span className="hidden md:inline">Agents &amp; Skills</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenSettings}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Open settings"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {currentUser ? (
          <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200 dark:border-slate-800">
            {currentUser.photoURL ? (
              <img
                src={currentUser.photoURL}
                alt={currentUser.displayName || 'User'}
                referrerPolicy="no-referrer"
                className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-700"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs">
                <UserIcon className="w-3.5 h-3.5" />
              </div>
            )}
            <button
              type="button"
              onClick={() => logoutUser()}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
              aria-label="Sign out"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => loginWithGoogle()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-xs transition-colors cursor-pointer whitespace-nowrap"
            title="Sign in with Google"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign in</span>
          </button>
        )}
      </div>
    </header>
  );
};
