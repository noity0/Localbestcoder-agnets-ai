import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Zap,
  Brain,
  Cpu,
  Clock,
  Activity,
  CheckCircle2,
  Workflow,
  Layers,
  Terminal,
} from 'lucide-react';

interface BeautifulLoadingAnimationProps {
  detectedTask?: string;
  agentMode?: 'agent_colony' | 'simple_ai';
  cloudSpecs?: {
    ram?: string;
    storage?: string;
    os?: string;
    engine?: string;
  };
  hasContent?: boolean;
}

export const BeautifulLoadingAnimation: React.FC<BeautifulLoadingAnimationProps> = ({
  detectedTask = 'general',
  agentMode = 'agent_colony',
  cloudSpecs,
  hasContent = false,
}) => {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  // Reassuring animated phases so user knows exactly what the agents are executing
  const phases = [
    {
      title: 'Please Wait... Initializing Specialist Agents',
      subtitle: 'Dispatching tasks across 13 specialist agents in HMHS Box Cloud Rig',
      icon: Cpu,
      color: 'text-emerald-400',
      tag: '120 GB RAM Active',
    },
    {
      title: 'Please Wait... Deep Researchers Synthesizing Data',
      subtitle: 'Indexing primary sources, cross-verifying citations & logic trees',
      icon: Brain,
      color: 'text-blue-400',
      tag: 'Zero Hallucination',
    },
    {
      title: 'Please Wait... Vibe Coders & Engine Architects Assembling Solution',
      subtitle: 'Constructing reactive components, algorithmic proofs & visual layout',
      icon: Terminal,
      color: 'text-cyan-400',
      tag: 'Quantum Engine',
    },
    {
      title: 'Please Wait... Debugger & Difficulty Solver Auditing Edge Cases',
      subtitle: 'Eliminating syntax anomalies, null pointers & performance bottlenecks',
      icon: Zap,
      color: 'text-purple-400',
      tag: 'O(1) Optimization',
    },
    {
      title: 'Please Wait... Boss Supreme 10,000-Year Verification Audit',
      subtitle: 'Boss Supreme conducting master quality audit and autonomous sign-off',
      icon: Sparkles,
      color: 'text-amber-300',
      tag: 'Supreme Quality',
    },
    {
      title: 'Please Wait... Streaming Verified Output to Your Screen',
      subtitle: 'Streaming pristine, production-grade response in real-time',
      icon: Activity,
      color: 'text-teal-300',
      tag: 'Active Stream',
    },
  ];

  // Cycle phase text smoothly every 1.8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % phases.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [phases.length]);

  // Live timer so the user visually sees active continuous progress every 100ms
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => +(prev + 0.1).toFixed(1));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const currentPhase = phases[phaseIndex];
  const Icon = currentPhase.icon;

  return (
    <div className="relative my-3.5 w-full rounded-3xl overflow-hidden border border-emerald-500/30 bg-gradient-to-b from-[#0b0e17]/95 via-[#090b12]/95 to-[#07080f]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-2xl transition-all select-none">
      {/* Top High-Tech Shimmer Laser Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden bg-emerald-950/40">
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-shimmer-sweep shadow-[0_0_12px_#10b981]" />
      </div>

      {/* Ambient Radial Background Glow */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Left Side: Animated Rotating Neural Rings + Phase Text */}
        <div className="flex items-center space-x-3.5 min-w-0 flex-1">
          {/* Multi-layered Glowing Orb with Spinning Orbital Rings */}
          <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
            {/* Outer Pulsing Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-500/30 via-teal-400/20 to-cyan-500/30 blur-md animate-pulse-glow" />

            {/* Spinning Outer Dashed Ring */}
            <div className="absolute inset-0 rounded-2xl border border-dashed border-emerald-400/60 animate-orb-spin" />

            {/* Reverse Spinning Middle Ring */}
            <div className="absolute inset-1 rounded-xl border border-dotted border-teal-300/50 animate-orb-reverse" />

            {/* Glowing Center Core */}
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-900/60 text-white z-10">
              <Icon className="w-4 h-4 animate-pulse stroke-[2.2]" />
            </div>
          </div>

          {/* Phase Details & "Please Wait" Prominent Title */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono font-bold text-emerald-300 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>Please Wait · انتطار فرمائیں</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-800/80 text-zinc-400 border border-white/5">
                {currentPhase.tag}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-white mt-1 truncate">
              {currentPhase.title}
              <span className="inline-flex ml-1 space-x-0.5">
                <span className="animate-[dotBounce_1.2s_infinite_0s] text-emerald-400">.</span>
                <span className="animate-[dotBounce_1.2s_infinite_0.2s] text-emerald-400">.</span>
                <span className="animate-[dotBounce_1.2s_infinite_0.4s] text-emerald-400">.</span>
              </span>
            </p>

            <p className="text-[11px] text-zinc-400 truncate mt-0.5">
              {currentPhase.subtitle}
            </p>
          </div>
        </div>

        {/* Right Side: Animated Equalizer Waveform & Live Timer */}
        <div className="flex items-center space-x-3.5 self-end sm:self-center flex-shrink-0 bg-black/40 px-3.5 py-2 rounded-2xl border border-white/5">
          {/* 8 Animated Audio / Frequency Wave Bars */}
          <div className="flex items-center space-x-1 h-6">
            <span className="w-1 bg-gradient-to-t from-emerald-500 to-teal-300 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.1s]" />
            <span className="w-1 bg-gradient-to-t from-emerald-400 to-teal-300 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.25s]" />
            <span className="w-1 bg-gradient-to-t from-teal-400 to-cyan-300 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.4s]" />
            <span className="w-1 bg-gradient-to-t from-cyan-400 to-blue-400 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.15s]" />
            <span className="w-1 bg-gradient-to-t from-blue-400 to-indigo-400 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.35s]" />
            <span className="w-1 bg-gradient-to-t from-indigo-400 to-purple-400 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.5s]" />
            <span className="w-1 bg-gradient-to-t from-purple-400 to-pink-400 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.2s]" />
            <span className="w-1 bg-gradient-to-t from-emerald-400 to-teal-400 rounded-full animate-[waveBar_0.9s_ease-in-out_infinite_0.45s]" />
          </div>

          {/* Real-time Timer Counter */}
          <div className="text-right font-mono">
            <div className="text-xs font-bold text-emerald-300 flex items-center justify-end space-x-1">
              <Clock className="w-3 h-3 text-emerald-400 animate-spin" />
              <span>{secondsElapsed.toFixed(1)}s</span>
            </div>
            <div className="text-[9px] text-zinc-500 uppercase tracking-wider">
              Live Processing
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Shimmer Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] overflow-hidden bg-white/5">
        <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-laser shadow-[0_0_8px_#2dd4bf]" />
      </div>
    </div>
  );
};
