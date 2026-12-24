import React, { useState, useMemo } from 'react';
import {
  Crown,
  Code2,
  Compass,
  Image as ImageIcon,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  Clock,
  Brain,
  Zap,
} from 'lucide-react';
import { SubAgentStatus } from '../types';
import { formatModelDisplayName } from '../utils/models';

export interface AgentColonyVisualizerProps {
  currentAgentIndex: number;
  stageLabel: string;
  stageNote?: string;
  isCompleted: boolean;
  activeModel?: string;
  ceoModel?: string;
  complexity?: 'easy' | 'medium' | 'hard' | 'extreme';
  autoThinking?: string;
  matchedDomains?: string[];
  matchedSkills?: string[];
  subAgents?: SubAgentStatus[];
}

const getAgentIcon = (id: string) => {
  switch (id) {
    case 'architect':
    case 'research':
      return Compass;
    case 'coder':
      return Code2;
    case 'visual':
    case 'image-prompt':
    case 'composition':
      return ImageIcon;
    case 'qa':
      return ShieldCheck;
    case 'brain':
      return Brain;
    case 'optimizer':
      return Zap;
    case 'ceo':
      return Crown;
    default:
      return Compass;
  }
};

const formatDuration = (ms?: number) => {
  if (!ms || ms <= 0) return null;
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
};

export const AgentColonyVisualizer: React.FC<AgentColonyVisualizerProps> = ({
  stageLabel,
  stageNote,
  isCompleted,
  activeModel,
  ceoModel,
  complexity,
  autoThinking,
  matchedDomains,
  matchedSkills,
  subAgents = [],
}) => {
  const [expanded, setExpanded] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'error'>('all');

  const ceoDisplay = formatModelDisplayName(ceoModel || activeModel);
  const completedCount = subAgents.filter((a) => a.status === 'completed').length;
  const errorCount = subAgents.filter((a) => a.status === 'error').length;
  const runningCount = subAgents.filter((a) => a.status === 'running').length;
  const pendingCount = subAgents.filter((a) => a.status === 'pending').length;
  const totalCount = subAgents.length;

  const avgDurationMs = useMemo(() => {
    const withDur = subAgents.filter((a) => typeof a.durationMs === 'number' && a.durationMs > 0);
    if (withDur.length === 0) return 0;
    return Math.round(withDur.reduce((acc, a) => acc + (a.durationMs || 0), 0) / withDur.length);
  }, [subAgents]);

  const visibleAgents = useMemo(() => {
    if (statusFilter === 'all') return subAgents;
    return subAgents.filter((a) => a.status === statusFilter);
  }, [subAgents, statusFilter]);

  const passedPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const errPct = totalCount > 0 ? Math.round((errorCount / totalCount) * 100) : 0;
  const progressPercent = isCompleted
    ? 100
    : totalCount > 0
      ? Math.min(95, Math.round(((completedCount + errorCount) / totalCount) * 86) + (runningCount > 0 ? 8 : 4))
      : 20;

  if (isCompleted) {
    const allSucceeded = totalCount > 0 && errorCount === 0;
    return (
      <div className="w-full my-2.5 rounded-2xl bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
        <div className="p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-500/15 border border-teal-200 dark:border-teal-500/30 flex items-center justify-center text-teal-700 dark:text-teal-400 shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Master CEO Verified
                </span>
                <span className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                  {ceoDisplay}
                </span>
                {complexity && (
                  <span className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                    · {complexity}
                    {autoThinking ? ` (${autoThinking})` : ''}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {totalCount > 0 && (
                  <span className={allSucceeded ? 'text-teal-700 dark:text-teal-400 font-medium' : 'text-slate-600 dark:text-slate-300'}>
                    {completedCount}/{totalCount} passed
                  </span>
                )}
                {errorCount > 0 && (
                  <span className="text-amber-700 dark:text-amber-400">
                    · {errorCount} covered by CEO
                  </span>
                )}
                {avgDurationMs > 0 && (
                  <span>· avg {formatDuration(avgDurationMs)}</span>
                )}
              </div>
            </div>
          </div>

          {subAgents.length > 0 && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{expanded ? 'Hide Agents' : `Inspect (${totalCount})`}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {/* Thin Segmented Status Bar */}
        {totalCount > 0 && (
          <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 flex">
            <div className="h-full bg-teal-600 dark:bg-teal-400 transition-all" style={{ width: `${passedPct}%` }} />
            {errPct > 0 && (
              <div className="h-full bg-amber-500 transition-all" style={{ width: `${errPct}%` }} />
            )}
          </div>
        )}

        {expanded && subAgents.length > 0 && (
          <div className="p-3.5 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0a0d14] space-y-3">
            {/* Compact Filter + Domain Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1">
                {[
                  { id: 'all' as const, label: `All (${totalCount})` },
                  { id: 'completed' as const, label: `Passed (${completedCount})` },
                  ...(errorCount > 0 ? [{ id: 'error' as const, label: `Covered (${errorCount})` }] : []),
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                      statusFilter === tab.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {(matchedSkills && matchedSkills.length > 0) ? (
                <span className="text-emerald-700 dark:text-emerald-300 truncate max-w-md font-medium">
                  Skills: {matchedSkills.join(' · ')}
                </span>
              ) : matchedDomains && matchedDomains.length > 0 ? (
                <span className="text-slate-500 dark:text-slate-400 truncate max-w-md">
                  {matchedDomains.join(' · ')}
                </span>
              ) : null}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-0.5">
              {visibleAgents.map((agent) => {
                const Icon = getAgentIcon(agent.id);
                const dur = formatDuration(agent.durationMs);
                const ok = agent.status === 'completed';

                return (
                  <div
                    key={agent.id}
                    className={`p-3 rounded-xl border space-y-1.5 ${
                      ok
                        ? 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
                        : 'bg-amber-50/40 dark:bg-amber-950/15 border-amber-200/80 dark:border-amber-800/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            ok ? 'text-teal-600 dark:text-teal-400' : 'text-amber-600 dark:text-amber-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {agent.name}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {agent.role}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono tabular-nums shrink-0">
                        {dur && <span className="text-slate-400 dark:text-slate-500">{dur}</span>}
                        {ok ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                        )}
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      {formatModelDisplayName(agent.model)}
                    </div>

                    {agent.summary && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap line-clamp-3">
                        {agent.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full my-2.5 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0d1119] space-y-3">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Crown className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
            {stageLabel}
          </span>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums shrink-0">
          {totalCount > 0 && (
            <span className="text-slate-500 dark:text-slate-400">
              {completedCount}/{totalCount} done
              {runningCount > 0 ? ` · ${runningCount} active` : ''}
              {pendingCount > 0 ? ` · ${pendingCount} queued` : ''}
            </span>
          )}
          <span className="font-semibold text-teal-700 dark:text-teal-400">{progressPercent}%</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {stageNote && (
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{stageNote}</p>
      )}

      {/* Live Worker-Pool Sub-Agents Grid */}
      {subAgents.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {subAgents.map((agent) => {
            const Icon = getAgentIcon(agent.id);
            const dur = formatDuration(agent.durationMs);
            const isRunning = agent.status === 'running';
            const isDone = agent.status === 'completed';
            const isErr = agent.status === 'error';

            return (
              <div
                key={agent.id}
                className={`p-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
                  isDone
                    ? 'bg-white dark:bg-slate-900/90 border-teal-300/80 dark:border-teal-500/40'
                    : isRunning
                      ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600'
                      : isErr
                        ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40'
                        : 'bg-slate-100/70 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/60 opacity-75'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isDone
                        ? 'text-teal-600 dark:text-teal-400'
                        : isErr
                          ? 'text-amber-600 dark:text-amber-400'
                          : isRunning
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">
                      {agent.name}
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      {isRunning ? 'Running...' : isDone ? formatModelDisplayName(agent.model) : isErr ? 'Covered' : 'Queued'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 font-mono text-[10px] tabular-nums">
                  {dur && <span className="text-slate-500 dark:text-slate-400">{dur}</span>}
                  {isRunning && <Loader2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-spin" />}
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />}
                  {isErr && <AlertCircle className="w-3.5 h-3.5 text-amber-500" />}
                  {agent.status === 'pending' && <Clock className="w-3 h-3 text-slate-400" />}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400">
        Rate-safe parallel pool (3 workers) · Master CEO finalizes on {ceoDisplay}
      </div>
    </div>
  );
};
