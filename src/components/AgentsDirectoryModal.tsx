import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Users,
  Search,
  Play,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Copy,
  Check,
  RotateCcw,
  Layers,
} from 'lucide-react';
import { GeminiModelId } from '../types';
import { formatModelDisplayName } from '../utils/models';

interface AgentEntry {
  id: string;
  name: string;
  role: string;
  division: string;
}

interface DivisionSummary {
  name: string;
  count: number;
}

interface SystemSkillEntry {
  id: string;
  name: string;
  source?: string;
  domain: string;
  role: string;
  scope: string;
  outputFormat?: string;
  description: string;
  triggers: string[];
  workflow: string[];
  mustDo: string[];
  mustNotDo: string[];
}

interface AgentsDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeModel: GeminiModelId;
}

export const AgentsDirectoryModal: React.FC<AgentsDirectoryModalProps> = ({
  isOpen,
  onClose,
  activeModel,
}) => {
  const [activeTab, setActiveTab] = useState<'agents' | 'skills'>('agents');
  const [agents, setAgents] = useState<AgentEntry[]>([]);
  const [divisions, setDivisions] = useState<DivisionSummary[]>([]);
  const [totalAgents, setTotalAgents] = useState<number>(59);
  const [skills, setSkills] = useState<SystemSkillEntry[]>([]);
  const [skillDomains, setSkillDomains] = useState<Array<{ id: string; count: number }>>([]);
  const [skillSources, setSkillSources] = useState<Array<{ id: string; label: string; count: number }>>([]);
  const [globalEthos, setGlobalEthos] = useState<string[]>([]);
  const [totalSkills, setTotalSkills] = useState<number>(360);
  const [selectedSkillDomain, setSelectedSkillDomain] = useState<string>('All');
  const [selectedSkillSource, setSelectedSkillSource] = useState<string>('All');
  const [skillQuery, setSkillQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<SystemSkillEntry | null>(null);
  const [skillsLoading, setSkillsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [selectedAgent, setSelectedAgent] = useState<AgentEntry | null>(null);
  const [prompt, setPrompt] = useState('');
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState('');
  const [runResult, setRunResult] = useState<{
    agentName: string;
    model: string;
    durationMs: number;
    output: string;
    activatedSkills?: string[];
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen || agents.length > 0) return;
    setLoading(true);
    setLoadError('');
    fetch('/api/agents')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load agent roster.');
        return r.json();
      })
      .then((data) => {
        setAgents(Array.isArray(data.agents) ? data.agents : []);
        setDivisions(Array.isArray(data.divisions) ? data.divisions : []);
        setTotalAgents(Number(data.totalAgents || data.agents?.length || 59));
      })
      .catch((err) => setLoadError(err?.message || 'Unable to load agents.'))
      .finally(() => setLoading(false));
  }, [isOpen, agents.length]);

  useEffect(() => {
    if (!isOpen || skills.length > 0) return;
    setSkillsLoading(true);
    fetch('/api/skills')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setSkills(Array.isArray(data.skills) ? data.skills : []);
        setSkillDomains(Array.isArray(data.domains) ? data.domains : []);
        setSkillSources(Array.isArray(data.sources) ? data.sources : []);
        setGlobalEthos(Array.isArray(data.globalEthos) ? data.globalEthos : []);
        setTotalSkills(Number(data.totalSkills || data.skills?.length || 360));
      })
      .catch(() => {})
      .finally(() => setSkillsLoading(false));
  }, [isOpen, skills.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const filteredAgents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => {
      if (selectedDivision !== 'All' && a.division !== selectedDivision) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.division.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q)
      );
    });
  }, [agents, query, selectedDivision]);

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return skills.filter((s) => {
      if (selectedSkillSource !== 'All' && s.source !== selectedSkillSource) return false;
      if (selectedSkillDomain !== 'All' && s.domain !== selectedSkillDomain) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        (s.source || '').toLowerCase().includes(q) ||
        s.domain.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.triggers.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [skills, skillQuery, selectedSkillDomain, selectedSkillSource]);

  if (!isOpen) return null;

  const handleRunAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAgent || !prompt.trim() || running) return;
    setRunning(true);
    setRunError('');
    setRunResult(null);
    try {
      const resp = await fetch('/api/agents/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: selectedAgent.id,
          prompt: prompt.trim(),
          model: activeModel,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        throw new Error(data.error || 'Agent execution failed.');
      }
      setRunResult({
        agentName: data.agent?.name || selectedAgent.name,
        model: data.model || activeModel,
        durationMs: Number(data.durationMs || 0),
        output: String(data.output || ''),
        activatedSkills: Array.isArray(data.activatedSkills) ? data.activatedSkills : undefined,
      });
    } catch (err: any) {
      setRunError(err?.message || 'Unable to run agent.');
    } finally {
      setRunning(false);
    }
  };

  const handleCopyOutput = async () => {
    if (!runResult?.output) return;
    try {
      await navigator.clipboard.writeText(runResult.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="agents-directory-title"
    >
      <div className="w-full max-w-5xl max-h-[88vh] bg-white dark:bg-[#0f1118] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#131620]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center border border-teal-200 dark:border-teal-500/30 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="agents-directory-title"
                className="text-base font-bold text-slate-900 dark:text-white tracking-tight"
              >
                {activeTab === 'agents' ? `${totalAgents} Real AI Agents` : `${totalSkills} Integrated System Skills`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeTab === 'agents'
                  ? `Every agent runs live with matched playbooks from all ${totalSkills} combined system skills across 6 GitHub repositories.`
                  : 'Compiled into HMHS AI as an always-on operating system across Coder (3.5), Gemini Daily (3.1), both brains, and all 59 agents.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 border border-slate-300/60 dark:border-slate-700 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('agents')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer inline-flex items-center gap-1 ${
                  activeTab === 'agents'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Users className="w-3 h-3" />
                <span>Agents ({totalAgents})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer inline-flex items-center gap-1 ${
                  activeTab === 'skills'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Skills ({totalSkills})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close agents directory"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {activeTab === 'skills' ? (
          <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
            <div className="flex-1 flex flex-col min-h-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    placeholder={`Search all ${totalSkills} system skills by name, trigger, or domain...`}
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-teal-500"
                  />
                </div>
                {skillSources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedSkillSource('All')}
                      className={`px-2 py-0.5 rounded border text-[10px] font-mono transition cursor-pointer ${
                        selectedSkillSource === 'All'
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-950'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      All repos ({totalSkills})
                    </button>
                    {skillSources.map((src) => (
                      <button
                        key={src.id}
                        type="button"
                        onClick={() => setSelectedSkillSource(src.id)}
                        className={`px-2 py-0.5 rounded border text-[10px] font-mono tabular-nums transition cursor-pointer whitespace-nowrap ${
                          selectedSkillSource === src.id
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-950'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {src.label} ({src.count})
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSkillDomain('All')}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition cursor-pointer ${
                      selectedSkillDomain === 'All'
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    All ({filteredSkills.length})
                  </button>
                  {skillDomains.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedSkillDomain(d.id)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition cursor-pointer whitespace-nowrap ${
                        selectedSkillDomain === d.id
                          ? 'bg-teal-600 border-teal-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {d.id} ({d.count})
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                {skillsLoading ? (
                  <div className="flex items-center justify-center py-12 text-xs text-slate-500 gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                    <span>Loading system skills...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {filteredSkills.map((sk) => {
                      const active = selectedSkill?.id === sk.id;
                      return (
                        <button
                          key={sk.id}
                          type="button"
                          onClick={() => setSelectedSkill(sk)}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                            active
                              ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/30'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{sk.name}</span>
                            <span className="text-[10px] font-mono text-teal-700 dark:text-teal-300 shrink-0">{sk.domain}</span>
                          </div>
                          {sk.source && (
                            <div className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">{sk.source}</div>
                          )}
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{sk.description}</p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="w-full lg:w-[360px] shrink-0 p-4 overflow-y-auto bg-slate-50/50 dark:bg-[#0b0d14] space-y-4">
              {selectedSkill ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-teal-700 dark:text-teal-300">
                      {selectedSkill.id} · {selectedSkill.domain}
                      {selectedSkill.source ? ` · ${selectedSkill.source}` : ''}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{selectedSkill.name}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{selectedSkill.description}</p>
                    {(selectedSkill.role || selectedSkill.scope || selectedSkill.outputFormat) && (
                      <dl className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {selectedSkill.role && (
                          <div><dt className="inline font-semibold text-slate-800 dark:text-slate-100">Role: </dt><dd className="inline">{selectedSkill.role}</dd></div>
                        )}
                        {selectedSkill.scope && (
                          <div><dt className="inline font-semibold text-slate-800 dark:text-slate-100">Scope: </dt><dd className="inline">{selectedSkill.scope}</dd></div>
                        )}
                        {selectedSkill.outputFormat && (
                          <div><dt className="inline font-semibold text-slate-800 dark:text-slate-100">Output: </dt><dd className="inline">{selectedSkill.outputFormat}</dd></div>
                        )}
                      </dl>
                    )}
                    {selectedSkill.triggers.length > 0 && (
                      <div className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">Triggers: </span>
                        {selectedSkill.triggers.slice(0, 8).join(' · ')}
                      </div>
                    )}
                  </div>
                  {selectedSkill.workflow.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-900 dark:text-white">Core Workflow</div>
                      <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {selectedSkill.workflow.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {selectedSkill.mustDo.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">MUST DO</div>
                      <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {selectedSkill.mustDo.map((rule, i) => (
                          <li key={i}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedSkill.mustNotDo.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">MUST NOT</div>
                      <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {selectedSkill.mustNotDo.map((rule, i) => (
                          <li key={i}>{rule}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">Always-On Global System Ethos</h3>
                  <ul className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {globalEthos.map((rule, idx) => (
                      <li key={idx} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ) : (
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Left: Directory */}
          <div className="flex-1 flex flex-col min-h-0 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search all ${totalAgents} agents by name, role, or division...`}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedDivision('All')}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition cursor-pointer ${
                    selectedDivision === 'All'
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  All ({totalAgents})
                </button>
                {divisions.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setSelectedDivision(d.name)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition cursor-pointer whitespace-nowrap ${
                      selectedDivision === d.name
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {d.name} ({d.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {loading && (
                <div className="flex items-center justify-center py-12 text-xs text-slate-500 gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
                  <span>Loading agent roster...</span>
                </div>
              )}

              {loadError && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-xs text-red-700 dark:text-red-300">
                  {loadError}
                </div>
              )}

              {!loading && !loadError && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {filteredAgents.map((agent) => {
                    const isSelected = selectedAgent?.id === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => {
                          setSelectedAgent(agent);
                          setRunError('');
                          setRunResult(null);
                        }}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/30'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {agent.name}
                          </span>
                          <Play className={`w-3 h-3 shrink-0 ${isSelected ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400'}`} />
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {agent.role}
                        </p>
                        <span className="inline-block mt-1.5 text-[10px] font-mono text-slate-500 dark:text-slate-500">
                          {agent.division}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Agent Runner */}
          <div className="w-full lg:w-[380px] shrink-0 flex flex-col bg-slate-50/60 dark:bg-[#0b0d12] p-4 gap-3 overflow-y-auto">
            {!selectedAgent ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-2">
                <Users className="w-7 h-7 text-slate-400" />
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Select any of the {totalAgents} agents
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Click any specialist on the left to execute it live on {formatModelDisplayName(activeModel)}.
                </p>
              </div>
            ) : (
              <>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {selectedAgent.name}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {selectedAgent.role}
                  </div>
                  <div className="text-[10px] font-mono text-teal-700 dark:text-teal-400">
                    {selectedAgent.division} · Runs on {formatModelDisplayName(activeModel)}
                  </div>
                </div>

                <form onSubmit={handleRunAgent} className="space-y-2.5">
                  <label htmlFor="agent-runner-prompt" className="sr-only">
                    Task for selected agent
                  </label>
                  <textarea
                    id="agent-runner-prompt"
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={`Give ${selectedAgent.name} a real task to execute...`}
                    className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-none focus:border-teal-500 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={running || !prompt.trim()}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white text-xs font-semibold transition cursor-pointer"
                  >
                    {running ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Running live AI call...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Run {selectedAgent.name}</span>
                      </>
                    )}
                  </button>
                </form>

                {runError && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-xs text-red-700 dark:text-red-300 space-y-2">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{runError}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleRunAgent(e as any)}
                      disabled={running}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Retry Agent</span>
                    </button>
                  </div>
                )}

                {runResult && (
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-500/30 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="flex items-center gap-1 text-teal-700 dark:text-teal-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{formatModelDisplayName(runResult.model)}</span>
                      </span>
                      <div className="flex items-center gap-2 text-slate-500 tabular-nums">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {(runResult.durationMs / 1000).toFixed(1)}s
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyOutput}
                          className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          title="Copy output"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    {runResult.activatedSkills && runResult.activatedSkills.length > 0 && (
                      <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300">
                        Skills active: {runResult.activatedSkills.join(' · ')}
                      </div>
                    )}
                    <p className="text-xs text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                      {runResult.output}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
