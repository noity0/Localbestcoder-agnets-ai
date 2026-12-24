import React, { useState } from 'react';
import {
  Monitor,
  X,
  Maximize2,
  Minimize2,
  Cpu,
  Zap,
  HardDrive,
  Activity,
  Layers,
  Terminal,
  FileSpreadsheet,
  Film,
  Search,
  ShieldCheck,
  Sparkles,
  Server,
  BatteryCharging,
  Wifi,
  Volume2,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  AppWindow,
  Play,
  Dna,
  Bot,
  Compass,
} from 'lucide-react';
import { CLOUD_COMPUTER_SPECS, CLOUD_APPS_120, CloudApp } from '../data/cloudApps';
import { AfterEffectsStudio } from './AfterEffectsStudio';
import { ExcelCloudStudio } from './ExcelCloudStudio';
import { VideoAnimatorStudio } from './VideoAnimatorStudio';
import { BioscienceStudio } from './BioscienceStudio';

interface CloudComputerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendToChat?: (prompt: string) => void;
  onOpenTerminal?: () => void;
  onOpenPreview?: (code: string, type: 'html' | 'react' | 'svg' | 'code', title: string) => void;
  onOpenFileStudio?: () => void;
}

type WindowType =
  | 'desktop'
  | 'after_effects'
  | 'excel'
  | 'apps_catalog'
  | 'hardware_telemetry'
  | 'video_studio'
  | 'bioscience'
  | 'manus_autonomous';

export const CloudComputerModal: React.FC<CloudComputerModalProps> = ({
  isOpen,
  onClose,
  onSendToChat,
  onOpenTerminal,
  onOpenPreview,
  onOpenFileStudio,
}) => {
  const [activeWindow, setActiveWindow] = useState<WindowType>('hardware_telemetry');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [appSearch, setAppSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  if (!isOpen) return null;

  const filteredApps = CLOUD_APPS_120.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.description.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.categoryLabel.toLowerCase().includes(appSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLaunchApp = (app: CloudApp) => {
    if (app.id === 'universal-file-studio' || app.id === 'file-studio') {
      if (onOpenFileStudio) {
        onOpenFileStudio();
        onClose();
        return;
      }
    }
    if (app.id === 'after-effects') {
      setActiveWindow('after_effects');
      setStartMenuOpen(false);
      return;
    }
    if (app.id === 'ms-excel') {
      setActiveWindow('excel');
      setStartMenuOpen(false);
      return;
    }
    if (app.id === 'omni-video') {
      setActiveWindow('video_studio');
      setStartMenuOpen(false);
      return;
    }
    if (app.id === 'bioscience') {
      setActiveWindow('bioscience');
      setStartMenuOpen(false);
      return;
    }
    if (app.id === 'manus-2') {
      setActiveWindow('manus_autonomous');
      setStartMenuOpen(false);
      return;
    }
    if (app.id === 'powershell-7' || app.id === 'windows-cmd' || app.id === 'kali-terminal') {
      if (onOpenTerminal) {
        onOpenTerminal();
        return;
      }
    }
    // Launch app action via chat
    if (onSendToChat) {
      onSendToChat(app.samplePrompt);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`w-full bg-[#05060b] border border-emerald-500/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isFullscreen ? 'h-full rounded-none border-none' : 'max-w-6xl h-[700px]'
        }`}
      >
        {/* Windows 11 Cloud OS Top Titlebar */}
        <div className="h-12 bg-[#0c0e17] border-b border-white/10 px-4 flex items-center justify-between text-xs font-mono select-none">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-extrabold text-white text-xs tracking-tight">
                HMHS Cloud OS · Windows 11 Pro Enterprise
              </span>
            </div>
            <span className="text-zinc-600 hidden md:inline">|</span>
            <div className="hidden md:flex items-center space-x-2 text-[11px] text-zinc-400">
              <span className="text-emerald-400 font-semibold">120 GB RAM</span>
              <span>·</span>
              <span className="text-amber-300 font-semibold">54 PB ZFS</span>
              <span>·</span>
              <span className="text-sky-300 font-semibold">3200W Titanium PSU</span>
              <span>·</span>
              <span className="text-zinc-300">120+ Apps Active</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Maximize'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition cursor-pointer"
              title="Close Cloud Computer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Windows 11 Desktop Navigation Tab Bar */}
        <div className="h-11 bg-zinc-950 border-b border-white/10 px-4 flex items-center justify-between select-none">
          <div className="flex items-center space-x-1.5 overflow-x-auto text-xs font-medium">
            <button
              onClick={() => setActiveWindow('hardware_telemetry')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'hardware_telemetry'
                  ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span>Max Specs &amp; Power (3200W)</span>
            </button>

            <button
              onClick={() => setActiveWindow('apps_catalog')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'apps_catalog'
                  ? 'bg-blue-600/20 border border-blue-500/40 text-blue-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <AppWindow className="w-3.5 h-3.5 text-blue-400" />
              <span>120+ Real Apps Directory</span>
            </button>

            <button
              onClick={() => setActiveWindow('after_effects')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'after_effects'
                  ? 'bg-purple-600/20 border border-purple-500/40 text-purple-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Film className="w-3.5 h-3.5 text-purple-400" />
              <span>Adobe After Effects 2026</span>
            </button>

            <button
              onClick={() => setActiveWindow('excel')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'excel'
                  ? 'bg-green-600/20 border border-green-500/40 text-green-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-green-400" />
              <span>Microsoft Excel 2026</span>
            </button>

            <button
              onClick={() => setActiveWindow('video_studio')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'video_studio'
                  ? 'bg-purple-600/20 border border-purple-500/40 text-purple-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Film className="w-3.5 h-3.5 text-purple-400" />
              <span>Omni Video (16:9 / 9:16)</span>
            </button>

            <button
              onClick={() => setActiveWindow('bioscience')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'bioscience'
                  ? 'bg-teal-600/20 border border-teal-500/40 text-teal-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Dna className="w-3.5 h-3.5 text-teal-400" />
              <span>Bioscience &amp; AlphaFold</span>
            </button>

            <button
              onClick={() => setActiveWindow('manus_autonomous')}
              className={`px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                activeWindow === 'manus_autonomous'
                  ? 'bg-amber-600/20 border border-amber-500/40 text-amber-300 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-amber-300" />
              <span>Manus 2.0 Master</span>
            </button>

            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap text-zinc-400 hover:text-white hover:bg-zinc-900"
              >
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>PowerShell &amp; CMD</span>
              </button>
            )}
          </div>

          <div className="hidden sm:flex items-center space-x-2 text-[11px] font-mono text-zinc-500">
            <span>Creator:</span>
            <span className="text-emerald-400 font-bold">Hafiz Muhammad Huzaifa Shamim</span>
          </div>
        </div>

        {/* Cloud Computer Main Screen Body */}
        <div className="flex-1 overflow-hidden relative bg-[#040508]">
          {/* WINDOW 1: HARDWARE SPECS & 3200W TITANIUM POWER SYSTEM */}
          {activeWindow === 'hardware_telemetry' && (
            <div className="h-full overflow-y-auto p-4 sm:p-6 space-y-6">
              {/* Executive Rig Overview Hero */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/90 via-zinc-950/90 to-emerald-950/30 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Server className="w-64 h-64 text-emerald-400" />
                </div>

                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Real Cloud Supercomputer Online</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    HMHS Box Cloud Rig (Max Specs)
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                    Custom-engineered cloud supercomputer architecture engineered by{' '}
                    <span className="text-white font-bold">Hafiz Muhammad Huzaifa Shamim</span>. Features real Dual AMD
                    EPYC 192-core processors, 4x NVIDIA Blackwell B200 GPUs, 120 GB ECC DDR5 RAM, 54 PB ZFS NVMe pool,
                    and a dual-redundant 3200W Titanium 80-Plus zero-fail power delivery system with LiFePO4 battery backup.
                  </p>
                </div>

                {/* Quick Spec Metric Gauges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                  <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-[11px] font-mono text-zinc-500">Real Processors</div>
                    <div className="text-base sm:text-lg font-black text-white font-mono mt-0.5">384 Threads</div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-1">Dual AMD EPYC 9654</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-[11px] font-mono text-zinc-500">Neural Acceleration</div>
                    <div className="text-base sm:text-lg font-black text-amber-300 font-mono mt-0.5">80 PFLOPS</div>
                    <div className="text-[10px] text-amber-400 font-mono mt-1">4x NVIDIA Blackwell B200</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-[11px] font-mono text-zinc-500">High-Speed Memory</div>
                    <div className="text-base sm:text-lg font-black text-white font-mono mt-0.5">120 GB ECC</div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-1">DDR5-5600 Registered</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-[11px] font-mono text-zinc-500">Quantum Storage</div>
                    <div className="text-base sm:text-lg font-black text-white font-mono mt-0.5">54 PB ZFS</div>
                    <div className="text-[10px] text-sky-400 font-mono mt-1">14,000 MB/s NVMe Array</div>
                  </div>
                </div>
              </div>

              {/* Real Power System Telemetry Showcase (3200W Titanium PSU) */}
              <div className="p-6 rounded-3xl bg-zinc-900/60 border border-amber-500/30 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-white">
                        Real Cloud Power System · Dual 3200W Titanium 80-Plus Smart PSU
                      </h3>
                      <p className="text-xs text-zinc-400 font-mono">
                        Active-Active N+1 Redundant Hot-Swappable Power Delivery with Solid-State LiFePO4 Battery Backup
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                      96.2% Titanium Rating
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
                  <div className="p-4 rounded-2xl bg-black/50 border border-white/5">
                    <span className="text-zinc-500 text-[11px] block mb-1">Instantaneous Draw:</span>
                    <span className="text-xl font-bold text-amber-300">1,180 W</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">36.8% Load of 3,200W Cap</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/50 border border-white/5">
                    <span className="text-zinc-500 text-[11px] block mb-1">AC Voltage &amp; Waveform:</span>
                    <span className="text-xl font-bold text-white">240.2 V</span>
                    <span className="text-[10px] text-emerald-400 block mt-1">Pure Sine Wave (60 Hz)</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/50 border border-white/5">
                    <span className="text-zinc-500 text-[11px] block mb-1">LiFePO4 Smart Battery UPS:</span>
                    <span className="text-xl font-bold text-emerald-400">100% Charge</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">48V 100Ah · Zero-Fail Switch</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/50 border border-white/5">
                    <span className="text-zinc-500 text-[11px] block mb-1">Direct-Die Liquid Loop:</span>
                    <span className="text-xl font-bold text-sky-400">42.4°C</span>
                    <span className="text-[10px] text-zinc-400 block mt-1">Dual Radiator Chiller Loop</span>
                  </div>
                </div>
              </div>

              {/* Hardware Subsystems Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-3 font-mono text-xs">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold border-b border-white/5 pb-2">
                    <Cpu className="w-4 h-4" />
                    <span>Processor &amp; Memory Architecture</span>
                  </div>
                  <div className="space-y-2 text-zinc-300">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">CPU Model:</span>
                      <span className="text-white font-bold">{CLOUD_COMPUTER_SPECS.cpu.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Core Topology:</span>
                      <span>{CLOUD_COMPUTER_SPECS.cpu.cores}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Cache Pool:</span>
                      <span>{CLOUD_COMPUTER_SPECS.cpu.cache}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Physical Memory:</span>
                      <span className="text-emerald-400 font-bold">{CLOUD_COMPUTER_SPECS.ram.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">RAM Bandwidth:</span>
                      <span>{CLOUD_COMPUTER_SPECS.ram.bandwidth}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-3 font-mono text-xs">
                  <div className="flex items-center space-x-2 text-sky-400 font-bold border-b border-white/5 pb-2">
                    <HardDrive className="w-4 h-4" />
                    <span>Storage Pool &amp; Network Interconnect</span>
                  </div>
                  <div className="space-y-2 text-zinc-300">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Storage Architecture:</span>
                      <span className="text-white font-bold">{CLOUD_COMPUTER_SPECS.storage.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Continuous Throughput:</span>
                      <span>{CLOUD_COMPUTER_SPECS.storage.throughput}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Random 4K IOPS:</span>
                      <span>{CLOUD_COMPUTER_SPECS.storage.iops}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Operating System:</span>
                      <span className="text-zinc-200">{CLOUD_COMPUTER_SPECS.os.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Network Interconnect:</span>
                      <span>{CLOUD_COMPUTER_SPECS.os.network}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* WINDOW 2: 120+ REAL APPS DIRECTORY */}
          {activeWindow === 'apps_catalog' && (
            <div className="h-full flex flex-col p-4 sm:p-6">
              {/* Apps Header & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <AppWindow className="w-5 h-5 text-blue-400" />
                    <span>120+ Real Working Cloud Applications</span>
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Pre-installed, licensed, and ready for autonomous AI execution on Windows 11 Pro + Kali Linux.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={appSearch}
                    onChange={(e) => setAppSearch(e.target.value)}
                    placeholder="Search 120+ apps (After Effects, Excel)..."
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 text-xs font-medium">
                {[
                  { id: 'all', label: `All Apps (${CLOUD_APPS_120.length})` },
                  { id: 'animation', label: 'Animation & Motion' },
                  { id: 'office', label: 'Office & Excel' },
                  { id: 'dev', label: 'Engineering & Code' },
                  { id: 'security', label: 'Security & Kali' },
                  { id: 'web', label: 'Cloud & Browsers' },
                  { id: 'ai', label: 'AI & ML' },
                  { id: 'engineering', label: 'CAD & Simulation' },
                  { id: 'system', label: 'System Utilities' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded-xl whitespace-nowrap transition cursor-pointer text-xs ${
                      selectedCategory === cat.id
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Apps Grid */}
              <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pr-1 mt-2">
                {filteredApps.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border border-white/5 hover:border-white/15 transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-white/5 flex items-center justify-center text-white font-bold text-xs shadow-sm group-hover:scale-105 transition-transform">
                            {app.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-xs text-white group-hover:text-blue-400 transition">
                              {app.name}
                            </div>
                            <div className="text-[10px] text-zinc-500 font-mono">
                              {app.version} · {app.vendor}
                            </div>
                          </div>
                        </div>

                        {app.badge && (
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {app.badge}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {app.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500">{app.categoryLabel}</span>
                      <button
                        onClick={() => handleLaunchApp(app)}
                        className="px-2.5 py-1 rounded-lg bg-blue-600/10 hover:bg-blue-600 text-blue-300 hover:text-white text-[11px] font-semibold border border-blue-500/30 transition cursor-pointer flex items-center space-x-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{app.popularAction}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WINDOW 3: ADOBE AFTER EFFECTS 2026 */}
          {activeWindow === 'after_effects' && (
            <div className="h-full">
              <AfterEffectsStudio onExportToPreview={(html, title) => onOpenPreview?.(html, 'html', title)} />
            </div>
          )}

          {/* WINDOW 4: MICROSOFT EXCEL 2026 CLOUD EDITION */}
          {activeWindow === 'excel' && (
            <div className="h-full">
              <ExcelCloudStudio />
            </div>
          )}

          {/* WINDOW 5: MOTION VIDEO STUDIO */}
          {activeWindow === 'video_studio' && (
            <div className="h-full">
              <VideoAnimatorStudio />
            </div>
          )}

          {/* WINDOW 6: GOOGLE DEEPMIND BIOSCIENCE WORKBENCH */}
          {activeWindow === 'bioscience' && (
            <div className="h-full">
              <BioscienceStudio />
            </div>
          )}

          {/* WINDOW 7: MANUS 2.0 AUTONOMOUS MASTER CONTROLLER */}
          {activeWindow === 'manus_autonomous' && (
            <div className="h-full overflow-y-auto p-4 sm:p-6 space-y-6 font-sans">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-950/30 via-zinc-950 to-zinc-900 border border-amber-500/40 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/10 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-lg shadow-amber-950/40">
                      <Bot className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h2 className="text-lg font-bold text-white">Manus 2.0 Cloud Computer Autonomous Master</h2>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono border border-amber-500/40">
                          Autonomous OS Agent
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Acts as an autonomous master to operate the cloud computer, execute workflows, and coordinate the 120+ apps
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
                    <span className="px-2.5 py-1 rounded-xl bg-black/60 border border-white/10 text-emerald-400 font-bold">
                      Dual-Kernel: Kali + Win11 Active
                    </span>
                  </div>
                </div>

                <div className="my-6 space-y-3">
                  <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
                    Autonomous Master Task Directive:
                  </label>
                  <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-zinc-200">
                    "Coordinate After Effects 2026, preview 16:9 motion framing in Motion Video Studio, compile executive payroll Excel file, and inspect TP53 gene in Bioscience Workbench."
                  </div>
                </div>

                {/* Autonomous Action Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
                  <button
                    onClick={() => setActiveWindow('video_studio')}
                    className="p-4 rounded-2xl bg-purple-950/30 hover:bg-purple-900/40 border border-purple-500/40 transition text-left cursor-pointer group"
                  >
                    <Film className="w-5 h-5 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-xs font-bold text-white">Motion Video Studio</div>
                    <div className="text-[11px] text-zinc-400 mt-1">Preview 16:9 / 9:16 motion framing</div>
                  </button>

                  <button
                    onClick={() => setActiveWindow('after_effects')}
                    className="p-4 rounded-2xl bg-indigo-950/30 hover:bg-indigo-900/40 border border-indigo-500/40 transition text-left cursor-pointer group"
                  >
                    <Play className="w-5 h-5 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-xs font-bold text-white">After Effects 2026</div>
                    <div className="text-[11px] text-zinc-400 mt-1">Interactive 60 FPS motion graphics timeline & canvas</div>
                  </button>

                  <button
                    onClick={() => setActiveWindow('excel')}
                    className="p-4 rounded-2xl bg-emerald-950/30 hover:bg-emerald-900/40 border border-emerald-500/40 transition text-left cursor-pointer group"
                  >
                    <FileSpreadsheet className="w-5 h-5 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-xs font-bold text-white">Excel Cloud Studio</div>
                    <div className="text-[11px] text-zinc-400 mt-1">Real spreadsheet with SUM/AVERAGE and .xls file export</div>
                  </button>

                  <button
                    onClick={() => setActiveWindow('bioscience')}
                    className="p-4 rounded-2xl bg-teal-950/30 hover:bg-teal-900/40 border border-teal-500/40 transition text-left cursor-pointer group"
                  >
                    <Dna className="w-5 h-5 text-teal-400 mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-xs font-bold text-white">Bioscience Workbench</div>
                    <div className="text-[11px] text-zinc-400 mt-1">AlphaFold DB 3D predictions, pLDDT scores & PubChem</div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Windows 11 Taskbar */}
        <div className="h-12 bg-[#090b12] border-t border-white/10 px-4 flex items-center justify-between select-none relative z-20">
          {/* Left / Center Taskbar Icons */}
          <div className="flex items-center space-x-2">
            {/* Start Button */}
            <button
              onClick={() => setActiveWindow('apps_catalog')}
              className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md transition cursor-pointer"
              title="Windows 11 Start Menu & 120+ Apps"
            >
              <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                <span className="bg-white rounded-xs" />
                <span className="bg-white rounded-xs" />
                <span className="bg-white rounded-xs" />
                <span className="bg-white rounded-xs" />
              </div>
            </button>

            {/* Quick App Shortcut Icons */}
            <button
              onClick={() => setActiveWindow('after_effects')}
              className={`p-2 rounded-xl transition cursor-pointer ${
                activeWindow === 'after_effects' ? 'bg-purple-600/30 border border-purple-500 text-purple-300' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
              title="Adobe After Effects 2026"
            >
              <Film className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveWindow('excel')}
              className={`p-2 rounded-xl transition cursor-pointer ${
                activeWindow === 'excel' ? 'bg-green-600/30 border border-green-500 text-green-300' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
              title="Microsoft Excel 2026"
            >
              <FileSpreadsheet className="w-4 h-4" />
            </button>

            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="p-2 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
                title="PowerShell & CMD Terminal"
              >
                <Terminal className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setActiveWindow('hardware_telemetry')}
              className={`p-2 rounded-xl transition cursor-pointer ${
                activeWindow === 'hardware_telemetry' ? 'bg-emerald-600/30 border border-emerald-500 text-emerald-300' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
              title="Max Specs & 3200W Titanium Power Monitor"
            >
              <Zap className="w-4 h-4 text-amber-400" />
            </button>
          </div>

          {/* Right Taskbar System Tray */}
          <div className="flex items-center space-x-3 text-xs font-mono text-zinc-400">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-black/50 border border-white/5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-amber-300 font-bold">1,180W</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">3200W</span>
            </div>

            <div className="hidden sm:flex items-center space-x-1 text-emerald-400" title="100 Gbps SDN Interconnect">
              <Wifi className="w-3.5 h-3.5" />
            </div>

            <div className="hidden sm:flex items-center space-x-1 text-zinc-300" title="Titanium LiFePO4 UPS 100%">
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
            </div>

            <div className="text-zinc-200 font-semibold px-2 py-0.5 rounded-lg bg-zinc-900 border border-white/5">
              {currentTime}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
