import React, { useState } from 'react';
import {
  Terminal,
  X,
  Play,
  Trash2,
  Sparkles,
  Command,
  Cpu,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ShellType = 'powershell' | 'cmd' | 'kali';

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [shell, setShell] = useState<ShellType>('powershell');
  const [inputCmd, setInputCmd] = useState('');
  const [logs, setLogs] = useState<Record<ShellType, Array<{ type: 'input' | 'output' | 'error'; text: string }>>>({
    powershell: [
      { type: 'output', text: 'Windows PowerShell 7.5.0-preview.2 [Dual-Kernel Windows 11 Enterprise Hypervisor]' },
      { type: 'output', text: 'HMHS Box Cloud Rig · 120 GB RAM · 54 PB Storage · Engineered by Hafiz Muhammad Huzaifa Shamim' },
      { type: 'output', text: 'Type any cmdlet (e.g. Get-Process, Test-NetConnection, Get-ComputerInfo, Get-Service) or script.' },
    ],
    cmd: [
      { type: 'output', text: 'Microsoft Windows [Version 10.0.22631.3880] (Command Prompt CMD.exe)' },
      { type: 'output', text: '(c) Microsoft Corporation & Hafiz Muhammad Huzaifa Shamim Systems. All rights reserved.' },
      { type: 'output', text: 'C:\\HMHS-Box> Ready for batch commands, ipconfig, netstat, tasklist, systeminfo, sfc.' },
    ],
    kali: [
      { type: 'output', text: 'Kali Linux 2026.4 (Rolling) [Kernel 6.8.0-kali-amd64] · Headless ZFS Cluster' },
      { type: 'output', text: 'HMHS Box Agent Colony Terminal active. Type "status", "uname -a", "whoami", or shell commands.' },
    ],
  });
  const [isExecuting, setIsExecuting] = useState(false);

  if (!isOpen) return null;

  const currentLogs = logs[shell];

  const getPromptPrefix = () => {
    switch (shell) {
      case 'powershell':
        return 'PS C:\\HMHS-Box>';
      case 'cmd':
        return 'C:\\Windows\\System32>';
      case 'kali':
        return 'root@kali-hmhs:~#';
    }
  };

  const handleRunCommand = async (cmdToRun?: string) => {
    const cmd = cmdToRun || inputCmd;
    if (!cmd.trim()) return;

    const promptDisplay = `${getPromptPrefix()} ${cmd}`;
    setLogs((prev) => ({
      ...prev,
      [shell]: [...prev[shell], { type: 'input', text: promptDisplay }],
    }));
    if (!cmdToRun) setInputCmd('');
    setIsExecuting(true);

    const lower = cmd.trim().toLowerCase();

    if (lower === 'clear' || lower === 'cls') {
      setLogs((prev) => ({
        ...prev,
        [shell]: [],
      }));
      setIsExecuting(false);
      return;
    }

    try {
      const res = await fetch('/api/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmd, shell }),
      });
      const data = await res.json();
      if (data.stdout) {
        setLogs((prev) => ({
          ...prev,
          [shell]: [...prev[shell], { type: 'output', text: data.stdout }],
        }));
      }
      if (data.stderr) {
        setLogs((prev) => ({
          ...prev,
          [shell]: [...prev[shell], { type: 'error', text: data.stderr }],
        }));
      }
      if (!data.stdout && !data.stderr) {
        setLogs((prev) => ({
          ...prev,
          [shell]: [...prev[shell], { type: 'output', text: 'Command executed with exit code 0.' }],
        }));
      }
    } catch (err: any) {
      setLogs((prev) => ({
        ...prev,
        [shell]: [...prev[shell], { type: 'error', text: err.message || 'Execution failed' }],
      }));
    } finally {
      setIsExecuting(false);
    }
  };

  const getPills = () => {
    switch (shell) {
      case 'powershell':
        return [
          { label: 'Get-Process', cmd: 'Get-Process' },
          { label: 'Get-Service', cmd: 'Get-Service' },
          { label: 'Test-NetConnection', cmd: 'Test-NetConnection google.com' },
          { label: 'Get-ComputerInfo', cmd: 'Get-ComputerInfo' },
          { label: '$PSVersionTable', cmd: '$PSVersionTable' },
          { label: 'Clear-Host', cmd: 'Clear-Host' },
        ];
      case 'cmd':
        return [
          { label: 'ipconfig /all', cmd: 'ipconfig /all' },
          { label: 'systeminfo', cmd: 'systeminfo' },
          { label: 'tasklist', cmd: 'tasklist' },
          { label: 'netstat -ano', cmd: 'netstat -ano' },
          { label: 'sfc /verifyonly', cmd: 'sfc /verifyonly' },
          { label: 'dir', cmd: 'dir' },
          { label: 'ver', cmd: 'ver' },
        ];
      case 'kali':
        return [
          { label: 'uname -a', cmd: 'uname -a' },
          { label: 'whoami', cmd: 'whoami' },
          { label: 'status', cmd: 'status' },
          { label: 'clear', cmd: 'clear' },
        ];
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl h-[560px] rounded-3xl bg-[#08090f] border border-emerald-500/30 shadow-2xl flex flex-col overflow-hidden">
        {/* Terminal Header */}
        <div className="h-13 bg-zinc-900/90 border-b border-zinc-800 px-4 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-zinc-200 hidden sm:inline">HMHS Box Terminal</span>
            </div>

            {/* Shell Switcher Tabs */}
            <div className="flex items-center bg-black/50 p-1 rounded-xl border border-white/5 space-x-1">
              <button
                onClick={() => setShell('powershell')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
                  shell === 'powershell'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>PowerShell</span>
              </button>

              <button
                onClick={() => setShell('cmd')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
                  shell === 'cmd'
                    ? 'bg-zinc-700 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>CMD.exe</span>
              </button>

              <button
                onClick={() => setShell('kali')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
                  shell === 'kali'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Kali Linux</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() =>
                setLogs((prev) => ({
                  ...prev,
                  [shell]: [],
                }))
              }
              className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition text-[11px] cursor-pointer"
            >
              Clear
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Logs Area */}
        <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-2 bg-[#050609]">
          {currentLogs.map((log, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                log.type === 'input'
                  ? shell === 'powershell'
                    ? 'text-sky-300 font-bold'
                    : shell === 'cmd'
                    ? 'text-amber-200 font-bold'
                    : 'text-emerald-300 font-bold'
                  : log.type === 'error'
                  ? 'text-rose-400'
                  : 'text-zinc-300'
              }`}
            >
              {log.text}
            </div>
          ))}
          {isExecuting && (
            <div className="text-zinc-500 animate-pulse font-mono text-xs">
              [HMHS Box Cloud Rig] Executing via Windows 11 / Kali Dual-Kernel...
            </div>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 bg-zinc-950 border-t border-zinc-900 flex items-center space-x-2 text-[11px] font-mono overflow-x-auto">
          <span className="text-zinc-500 flex-shrink-0">Quick {shell.toUpperCase()}:</span>
          {getPills().map((pill) => (
            <button
              key={pill.label}
              onClick={() => handleRunCommand(pill.cmd)}
              className="px-2.5 py-0.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition whitespace-nowrap cursor-pointer"
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Terminal Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleRunCommand();
          }}
          className="p-3 bg-zinc-900 border-t border-zinc-800 flex items-center space-x-2"
        >
          <span
            className={`font-mono text-xs font-bold ${
              shell === 'powershell'
                ? 'text-sky-400'
                : shell === 'cmd'
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}
          >
            {getPromptPrefix()}
          </span>
          <input
            type="text"
            value={inputCmd}
            onChange={(e) => setInputCmd(e.target.value)}
            placeholder={
              shell === 'powershell'
                ? 'Run PowerShell cmdlet or script (e.g. Get-Process, Test-NetConnection)...'
                : shell === 'cmd'
                ? 'Run CMD command (e.g. ipconfig /all, systeminfo, tasklist, netstat)...'
                : 'Run Linux command (e.g. uname -a, status, whoami)...'
            }
            className="flex-1 bg-transparent text-xs font-mono text-white placeholder-zinc-500 outline-none"
          />
          <button
            type="submit"
            className={`px-3 py-1 rounded-lg text-white font-mono text-xs transition cursor-pointer ${
              shell === 'powershell'
                ? 'bg-blue-600 hover:bg-blue-500'
                : shell === 'cmd'
                ? 'bg-zinc-700 hover:bg-zinc-600'
                : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
};
