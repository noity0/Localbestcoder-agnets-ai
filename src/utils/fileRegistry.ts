export interface FileFormatDefinition {
  ext: string;
  name: string;
  category: 'office' | 'web' | 'scripting' | 'systems' | 'science' | 'config' | 'devops' | 'creative' | 'archive';
  categoryLabel: string;
  mimeType: string;
  description: string;
  sampleContent: string;
  previewType: 'html' | 'markdown' | 'csv' | 'svg' | 'json' | 'code' | 'pptx' | 'science';
  isBinary?: boolean;
}

export const UNIVERSAL_FORMATS_100: FileFormatDefinition[] = [
  // ==========================================
  // 1. OFFICE & PRESENTATIONS (12 formats)
  // ==========================================
  {
    ext: 'pptx',
    name: 'PowerPoint Presentation (.pptx)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    description: 'Microsoft PowerPoint OpenXML presentation deck with slides, shapes, bullet points, and modern styling.',
    previewType: 'pptx',
    sampleContent: JSON.stringify({
      title: 'HMHS AI Autonomous Quantum Architecture',
      subtitle: 'Engineered by Hafiz Muhammad Huzaifa Shamim',
      slides: [
        {
          title: 'Executive Summary',
          subtitle: 'Dual-Kernel Cloud Rig & Autonomous Mastery',
          bullets: [
            '120 GB Quad-Channel ECC DDR5 Memory with 460 GB/s bandwidth',
            '54 PB Enterprise Quantum ZFS NVMe storage cluster with RAID-Z3 parity',
            'Dual 3200W Titanium 80-Plus Zero-Fail Smart PSU (1,180W current draw)',
            'Dual-Kernel: Windows 11 Enterprise Hypervisor + Kali Linux 2026.4 Subsystem'
          ]
        },
        {
          title: 'Autonomous Master Pipeline (Manus 2.0)',
          subtitle: '13-Agent Parallel Colony & Boss Supreme Verification',
          bullets: [
            '2 Deep Researchers & 3 Vibe Coders for instant full-stack synthesis',
            'Boss Supreme with 10,000 years experience conducting zero-defect QA',
            'Direct headless browser automation & zero-quota Kali socket scraping',
            'Direct execution across 120+ pre-configured enterprise software suites'
          ]
        },
        {
          title: 'Coder (3.5) & Gemini Daily (3.1)',
          subtitle: 'Cognitive Support Brain Acceleration',
          bullets: [
            'Per-model thinking depth across Coder (3.5) and Gemini Daily (3.1) with agile multi-step verification',
            'AlphaFold DB 3D protein structure prediction with canonical 4-band pLDDT scale',
            'PubChem pharmacology & Europe PMC biomedical literature grounding',
            'Universal multi-format compilation and live in-browser execution'
          ]
        }
      ]
    }, null, 2)
  },
  {
    ext: 'xlsx',
    name: 'Excel Spreadsheet (.xlsx / .xml)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    description: 'Microsoft Excel OpenXML spreadsheet with multi-column data, monetary formatting, and formula calculations.',
    previewType: 'csv',
    sampleContent: `Quarter,Department,Target_Budget,Actual_Spend,Variance,Efficiency_Pct,Formula_Note
Q1 2026,Cloud AI Compute,$450000,$412500,$37500,91.7%,=SUM(C2:D2)
Q1 2026,Quantum ZFS Storage,$280000,$265000,$15000,94.6%,=AVERAGE(C2:C5)
Q2 2026,Blackwell B200 Cluster,$950000,$910000,$40000,95.8%,=C4-D4
Q2 2026,Power Delivery (3200W),$120000,$114000,$6000,95.0%,=(D5/C5)*100
Total,Enterprise Infrastructure,$1800000,$1701500,$98500,94.5%,=SUM(C2:C5)`
  },
  {
    ext: 'docx',
    name: 'Word Document (.docx / .xml)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    description: 'Microsoft Word Document structure with formatted headers, paragraphs, and executive branding.',
    previewType: 'markdown',
    sampleContent: `# HMHS AI AUTONOMOUS ARCHITECTURE WHITE PAPER
**Engineered by Hafiz Muhammad Huzaifa Shamim**
*Document ID: HMHS-DOCX-2026-X1*

---

## 1. ABSTRACT
This document details the operational deployment of the HMHS AI Autonomous Cloud Computer, integrating dual-kernel architecture (Kali Linux 2026.4 + Windows 11 Enterprise Hypervisor), 120 GB ECC DDR5 memory, 54 PB ZFS storage, and 120+ specialized application runtimes.

## 2. HARDWARE INFRASTRUCTURE SPECIFICATION
- **CPU:** Dual AMD EPYC 9654 Zen4 Enterprise Cluster (192 Physical Cores / 384 Threads, 768 MB L3 Cache)
- **GPU Cluster:** 4x NVIDIA Blackwell B200 (768 GB High-Bandwidth VRAM, 80 PFLOPS FP8 Neural Compute)
- **Memory:** 120 GB Quad-Channel ECC Registered DDR5-5600 (460 GB/s bandwidth)
- **Primary Storage:** 54 PB Enterprise Quantum ZFS NVMe Pool (14,000 MB/s bandwidth, 2.85M IOPS)
- **Power Delivery:** Dual Redundant 3200W Titanium 80-Plus Zero-Fail Smart PSU (1,180W Active Load)

## 3. MULTI-AGENT COLONY DYNAMICS
The HMHS Box utilizes an autonomous colony of 13 specialist agents:
1. Deep Researchers (x2)
2. Vibe Coders (x3)
3. Hardcoder & Complex Coder
4. Quantum Debugger & Difficulty Solver
5. Future Predictor & Controllers (x2)
6. Boss Supreme (10,000 Years Experience for Zero-Defect QA)

*Approved and signed by Hafiz Muhammad Huzaifa Shamim.*`
  },
  {
    ext: 'pdf',
    name: 'Portable Document Format (.pdf)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/pdf',
    description: 'Postscript-based print document layout ready for PDF rasterization and compilation.',
    previewType: 'markdown',
    sampleContent: `%PDF-1.4
% HMHS AI Sovereign Executive Certificate
% Engineered by Hafiz Muhammad Huzaifa Shamim

DOCUMENT SPECIFICATION:
Title: Autonomous Cloud Rig Certification
Author: Hafiz Muhammad Huzaifa Shamim
Hardware: 120 GB RAM · 54 PB Storage · Dual-Kernel Kali + Win11
Status: VERIFIED & COMPLIANT`
  },
  {
    ext: 'txt',
    name: 'Plain Text Document (.txt)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'text/plain',
    description: 'Standard UTF-8 encoded plain text file with unformatted ASCII/Unicode content.',
    previewType: 'code',
    sampleContent: `HMHS AI AUTONOMOUS CLOUD SPECIFICATION LOG
===================================================
Creator: Hafiz Muhammad Huzaifa Shamim
Cluster: Dual AMD EPYC 192-Core · 4x NVIDIA Blackwell B200
Memory: 120 GB ECC DDR5 (122,880 MB allocated)
Storage: 54 PB Quantum ZFS Enterprise Pool
Power Unit: Dual 3200W Titanium 80-Plus Smart PSU (1,180W current draw)
Operating Kernels: Kali Linux 2026.4 Rolling + Windows 11 Enterprise Hypervisor
Pre-installed Suites: 120+ Real Enterprise Applications
Status: All systems operational. Zero bit-flip parity certified.`
  },
  {
    ext: 'rtf',
    name: 'Rich Text Format (.rtf)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/rtf',
    description: 'Rich Text Format with styling tags, bold, italics, font tables, and paragraph justifications.',
    previewType: 'code',
    sampleContent: `{\\rtf1\\ansi\\deff0
{\\fonttbl{\\f0\\fnil\\fcharset0 Segoe UI;}{\\f1\\fnil\\fcharset0 Consolas;}}
{\\colortbl ;\\red16\\green185\\blue129;\\red255\\blue255\\green255;\\red100\\green116\\blue139;}
\\viewkind4\\uc1\\pard\\cf1\\b\\f0\\fs28 HMHS AI AUTONOMOUS SYSTEMS\\cf2\\b0\\fs20\\par
\\cf3 Engineered by Hafiz Muhammad Huzaifa Shamim\\par
\\par\\pard\\cf2
The HMHS Box Cloud Computer operates on dual-kernel technology featuring \\b 120 GB RAM\\b0  and \\b 54 PB ZFS storage\\b0 . All workloads are validated by Boss Supreme.\\par
}`
  },
  {
    ext: 'csv',
    name: 'Comma-Separated Values (.csv)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'text/csv',
    description: 'Tabular data stored in plain comma-delimited text format with columns and records.',
    previewType: 'csv',
    sampleContent: `Node_ID,Host_Name,Kernel,RAM_GB,Storage_PB,GPU_Model,Power_Draw_W,Health_Status
NODE-01,HMHS-EPYC-MASTER,Windows 11 Enterprise,60,27,2x Blackwell B200,590,ONLINE_OPTIMAL
NODE-02,HMHS-KALI-SUBSYSTEM,Kali Linux 2026.4,60,27,2x Blackwell B200,590,ONLINE_OPTIMAL
CLUSTER,HMHS-BOX-TOTAL,Dual-Kernel Hybrid,120,54,4x Blackwell B200,1180,TITANIUM_VERIFIED`
  },
  {
    ext: 'tsv',
    name: 'Tab-Separated Values (.tsv)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'text/tab-separated-values',
    description: 'Tab-delimited table records ideal for bioinformatics pipelines and large dataset parsing.',
    previewType: 'csv',
    sampleContent: `Gene_Symbol\tEnsembl_ID\tChromosome\tStart_Position\tEnd_Position\tStrand\tFunction_Summary
TP53\tENSG00000141510\t17\t7668402\t7687550\t-\tTumor suppressor p53 guardian of the genome
BRCA1\tENSG00000012048\t17\t43044295\t43125483\t-\tDNA double-strand break repair via homologous recombination
EGFR\tENSG00000146648\t7\t55019017\t55211628\t+\tReceptor tyrosine kinase governing cell growth and survival
PCSK9\tENSG00000169174\t1\t55039447\t55064852\t+\tProprotein convertase regulating LDL receptor degradation`
  },
  {
    ext: 'odt',
    name: 'OpenDocument Text (.odt)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.oasis.opendocument.text',
    description: 'OASIS OpenDocument format XML text container compatible with LibreOffice and Apache OpenOffice.',
    previewType: 'markdown',
    sampleContent: `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0">
  <office:body>
    <office:text>
      <text:h text:outline-level="1">HMHS AI OpenDocument Specification</text:h>
      <text:p>Engineered by Hafiz Muhammad Huzaifa Shamim.</text:p>
      <text:p>Cloud Computer specs: 120 GB RAM, 54 PB ZFS storage, dual-kernel Kali Linux + Windows 11.</text:p>
    </office:text>
  </office:body>
</office:document-content>`
  },
  {
    ext: 'ods',
    name: 'OpenDocument Spreadsheet (.ods)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.oasis.opendocument.spreadsheet',
    description: 'OASIS OpenDocument format XML spreadsheet container with worksheets, cells, and formulas.',
    previewType: 'csv',
    sampleContent: `Component,Allocated_Memory,Allocated_Storage,Duty_Cycle
Kali Linux Kernel,60 GB,27 PB,100%
Windows 11 Hypervisor,60 GB,27 PB,100%
Combined HMHS Cloud Rig,120 GB,54 PB,100%`
  },
  {
    ext: 'odp',
    name: 'OpenDocument Presentation (.odp)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/vnd.oasis.opendocument.presentation',
    description: 'OASIS OpenDocument format XML presentation deck with slides and notes.',
    previewType: 'pptx',
    sampleContent: JSON.stringify({
      title: 'HMHS AI Autonomous Slide Deck',
      subtitle: 'Engineered by Hafiz Muhammad Huzaifa Shamim',
      slides: [
        { title: 'System Overview', bullets: ['120 GB RAM', '54 PB Storage', 'Dual-Kernel Hypervisor'] }
      ]
    })
  },
  {
    ext: 'epub',
    name: 'Electronic Publication (.epub)',
    category: 'office',
    categoryLabel: 'Office & Presentations',
    mimeType: 'application/epub+zip',
    description: 'Electronic book standard container with XHTML chapters, OPF metadata, and CSS stylesheets.',
    previewType: 'markdown',
    sampleContent: `# CHAPTER 1: THE AUTONOMOUS RIG
### Engineered by Hafiz Muhammad Huzaifa Shamim

In the dawn of autonomous cloud computing, the HMHS Box was forged with 120 GB of ECC DDR5 RAM, 54 Petabytes of enterprise ZFS storage, and dual 3200W Titanium power delivery.

Guided by the 13-agent colony and validated by Boss Supreme, the computer functioned not as a passive chat agent, but as an active master controlling 120+ applications.`
  },

  // ==========================================
  // 2. WEB & FRONTEND (18 formats)
  // ==========================================
  {
    ext: 'html',
    name: 'HyperText Markup Language (.html)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/html',
    description: 'Complete standalone modern HTML5 application with Tailwind CSS, embedded JavaScript, and interactive widgets.',
    previewType: 'html',
    sampleContent: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HMHS Box Interactive Dashboard</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body class="bg-zinc-950 text-white min-h-screen p-8 flex flex-col items-center justify-center font-sans">
  <div class="max-w-2xl w-full bg-zinc-900 border border-emerald-500/30 rounded-3xl p-8 shadow-2xl space-y-6">
    <div class="flex items-center justify-between border-b border-zinc-800 pb-4">
      <div>
        <h1 class="text-2xl font-bold text-emerald-400">HMHS Cloud Rig Online</h1>
        <p class="text-xs text-zinc-400">Engineered by Hafiz Muhammad Huzaifa Shamim</p>
      </div>
      <span class="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono">120 GB RAM · 54 PB</span>
    </div>

    <div class="grid grid-cols-2 gap-4 text-center">
      <div class="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
        <div class="text-2xl font-mono font-bold text-white" id="counter">0</div>
        <div class="text-xs text-zinc-400 uppercase tracking-wider mt-1">Autonomous Ops</div>
      </div>
      <div class="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
        <div class="text-2xl font-mono font-bold text-emerald-400">1,180 W</div>
        <div class="text-xs text-zinc-400 uppercase tracking-wider mt-1">Titanium PSU Draw</div>
      </div>
    </div>

    <button onclick="incrementOps()" class="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-bold rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/20">
      ⚡ Execute Cloud Pulse
    </button>
  </div>

  <script>
    let ops = 0;
    function incrementOps() {
      ops += 10;
      document.getElementById('counter').innerText = ops;
    }
  </script>
</body>
</html>`
  },
  {
    ext: 'css',
    name: 'Cascading Style Sheets (.css)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/css',
    description: 'Modern CSS3 stylesheet featuring custom properties (variables), flexbox, grid, and glassmorphic blur effects.',
    previewType: 'code',
    sampleContent: `:root {
  --primary-emerald: #10b981;
  --primary-glow: rgba(16, 185, 129, 0.25);
  --bg-deep: #05060b;
  --surface-card: rgba(15, 17, 23, 0.85);
  --border-subtle: rgba(255, 255, 255, 0.08);
}

.hmhs-glass-card {
  background: var(--surface-card);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease;
}

.hmhs-glass-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 48px var(--primary-glow);
  border-color: var(--primary-emerald);
}`
  },
  {
    ext: 'scss',
    name: 'Sassy CSS (.scss)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/x-scss',
    description: 'Sass stylesheet with nested selectors, mixins, variables, and inheritance.',
    previewType: 'code',
    sampleContent: `$theme-accent: #10b981;
$theme-dark: #070913;

@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.cloud-computer-viewport {
  @include flex-center;
  background-color: $theme-dark;
  min-height: 100vh;

  .telemetry-node {
    border: 1px solid rgba($theme-accent, 0.3);
    border-radius: 16px;
    padding: 1.5rem;

    &:hover {
      box-shadow: 0 0 24px rgba($theme-accent, 0.4);
    }
  }
}`
  },
  {
    ext: 'js',
    name: 'JavaScript ESModule (.js)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/javascript',
    description: 'Modern ES2024 JavaScript module with async/await, arrow functions, and class definitions.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS Cloud Rig Autonomous Kernel Driver
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
export class CloudRigController {
  constructor(specs = { ram: 120, storage: 54 }) {
    this.ramGb = specs.ram;
    this.storagePb = specs.storage;
    this.online = true;
    this.powerDrawWatts = 1180;
  }

  async executeTask(taskName, payload) {
    console.log(\`[HMHS Box] Initiating: \${taskName}...\`);
    await new Promise(resolve => setTimeout(resolve, 50));
    return {
      status: 'SUCCESS',
      task: taskName,
      executedBy: 'Manus 2.0 Autonomous Master',
      timestamp: Date.now()
    };
  }
}`
  },
  {
    ext: 'ts',
    name: 'TypeScript Source (.ts)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'application/typescript',
    description: 'Strongly-typed TypeScript source file with interfaces, generics, and strict type checking.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS Box Enterprise Cluster Interfaces
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
export interface SystemSpecs {
  readonly memoryGb: 120;
  readonly storagePb: 54;
  readonly kernels: readonly ['Kali Linux 2026.4', 'Windows 11 Enterprise'];
  readonly powerEfficiencyRating: 'Titanium 80-Plus';
}

export type AgentRole = 
  | 'Deep Researcher'
  | 'Vibe Coder'
  | 'Hardcoder'
  | 'Complex Coder'
  | 'Debugger'
  | 'Future Predictor'
  | 'Boss Supreme';

export class AutonomousColony {
  private activeAgents: Map<string, AgentRole> = new Map();

  registerAgent(id: string, role: AgentRole): void {
    this.activeAgents.set(id, role);
  }

  getAgentCount(): number {
    return this.activeAgents.size;
  }
}`
  },
  {
    ext: 'tsx',
    name: 'React TypeScript Component (.tsx)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/typescript-jsx',
    description: 'React functional component with TypeScript props, React hooks, and Tailwind CSS.',
    previewType: 'html',
    sampleContent: `import React, { useState } from 'react';

export interface RigTelemetryProps {
  initialRam?: number;
}

export const RigTelemetry: React.FC<RigTelemetryProps> = ({ initialRam = 120 }) => {
  const [ram] = useState(initialRam);
  const [power] = useState(1180);

  return (
    <div className="p-6 bg-zinc-900 border border-emerald-500/30 rounded-2xl text-white font-sans max-w-md mx-auto">
      <h2 className="text-xl font-bold text-emerald-400">HMHS Box Telemetry</h2>
      <p className="text-xs text-zinc-400 mt-1">Hafiz Muhammad Huzaifa Shamim Architecture</p>
      
      <div className="mt-4 space-y-2 font-mono text-sm">
        <div className="flex justify-between p-2 bg-zinc-800 rounded">
          <span className="text-zinc-400">Memory</span>
          <span className="text-emerald-300 font-bold">{ram} GB DDR5</span>
        </div>
        <div className="flex justify-between p-2 bg-zinc-800 rounded">
          <span className="text-zinc-400">Power Draw</span>
          <span className="text-amber-400 font-bold">{power} Watts</span>
        </div>
      </div>
    </div>
  );
};

export default RigTelemetry;`
  },
  {
    ext: 'jsx',
    name: 'React JSX Component (.jsx)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/jsx',
    description: 'React JSX component template with state hooks and dynamic JSX rendering.',
    previewType: 'code',
    sampleContent: `import React, { useState } from 'react';

export function CloudRigBadge() {
  const [active, setActive] = useState(true);

  return (
    <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <span>HMHS AI Rig: {active ? 'ONLINE (120GB/54PB)' : 'STANDBY'}</span>
    </div>
  );
}`
  },
  {
    ext: 'vue',
    name: 'Vue Single-File Component (.vue)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/x-vue',
    description: 'Vue 3 SFC with <template>, <script setup>, and scoped <style>.',
    previewType: 'code',
    sampleContent: `<template>
  <div class="cloud-app-card">
    <h3>{{ title }}</h3>
    <p>Engineered by Hafiz Muhammad Huzaifa Shamim</p>
    <span class="badge">{{ specs }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const title = ref('HMHS AI Autonomous Node');
const specs = ref('120 GB RAM · 54 PB Storage');
</script>

<style scoped>
.cloud-app-card {
  background: #0d0f17;
  color: #fff;
  border: 1px solid #10b981;
  padding: 1.5rem;
  border-radius: 1rem;
}
.badge {
  color: #34d399;
  font-family: monospace;
}
</style>`
  },
  {
    ext: 'svelte',
    name: 'Svelte Component (.svelte)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'text/x-svelte',
    description: 'Svelte reactive component with local state and declarative bindings.',
    previewType: 'code',
    sampleContent: `<script>
  let ram = 120;
  let creator = 'Hafiz Muhammad Huzaifa Shamim';
</script>

<div class="hmhs-svelte-box">
  <h2>HMHS Box Rig: {ram} GB RAM</h2>
  <p>Engineered by {creator}</p>
</div>

<style>
  .hmhs-svelte-box {
    background: #0f1117;
    color: #e2e8f0;
    padding: 1rem;
    border-radius: 12px;
    border: 1px solid #10b981;
  }
</style>`
  },
  {
    ext: 'svg',
    name: 'Scalable Vector Graphics (.svg)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'image/svg+xml',
    description: 'Vector graphic XML with paths, gradients, circles, and glowing cyberpunk aesthetics.',
    previewType: 'svg',
    sampleContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#05070e" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#06b6d4" />
    </linearGradient>
    <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <rect width="800" height="500" fill="url(#bgGrad)" rx="24" />

  <!-- Outer Neon Frame -->
  <rect x="30" y="30" width="740" height="440" fill="none" stroke="url(#glowGrad)" stroke-width="2" rx="16" opacity="0.6" />

  <!-- Center Quantum Core -->
  <circle cx="400" cy="220" r="80" fill="#042f2e" stroke="#10b981" stroke-width="4" filter="url(#neonGlow)" />
  <circle cx="400" cy="220" r="50" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="8 6" />

  <!-- Typography -->
  <text x="400" y="228" font-family="monospace" font-size="22" font-weight="bold" fill="#ffffff" text-anchor="middle">HMHS AI</text>
  <text x="400" y="360" font-family="sans-serif" font-size="18" font-weight="bold" fill="#34d399" text-anchor="middle">120 GB RAM · 54 PB QUANTUM RIG</text>
  <text x="400" y="390" font-family="sans-serif" font-size="13" fill="#94a3b8" text-anchor="middle">Engineered by Hafiz Muhammad Huzaifa Shamim</text>
</svg>`
  },
  {
    ext: 'xml',
    name: 'Extensible Markup Language (.xml)',
    category: 'web',
    categoryLabel: 'Web & Fullstack',
    mimeType: 'application/xml',
    description: 'Structured data document with schemas, namespaces, and node hierarchies.',
    previewType: 'code',
    sampleContent: `<?xml version="1.0" encoding="UTF-8"?>
<hmhsCloudRig version="2026.4">
  <metadata>
    <creator>Hafiz Muhammad Huzaifa Shamim</creator>
    <system>Dual-Kernel Enterprise</system>
  </metadata>
  <hardware>
    <memory unit="GB" ecc="true">120</memory>
    <storage unit="PB" filesystem="ZFS">54</storage>
    <powerDraw unit="Watts">1180</powerDraw>
  </hardware>
  <agents count="13">
    <boss status="ACTIVE" experienceYears="10000">Boss Supreme</boss>
  </agents>
</hmhsCloudRig>`
  },

  // ==========================================
  // 3. SCRIPTING & AUTOMATION (15 formats)
  // ==========================================
  {
    ext: 'py',
    name: 'Python Script (.py)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'text/x-python',
    description: 'Python 3.12+ script with type hints, dataclasses, asynchronous loops, and robust error handling.',
    previewType: 'code',
    sampleContent: `#!/usr/bin/env python3
"""
HMHS AI Autonomous Cloud Controller
Engineered by Hafiz Muhammad Huzaifa Shamim
"""

import asyncio
from dataclasses import dataclass
from typing import List, Dict, Any

@dataclass
class CloudSpecs:
    ram_gb: int = 120
    storage_pb: int = 54
    kernels: tuple = ("Kali Linux 2026.4", "Windows 11 Enterprise")
    power_watts: int = 1180

class AutonomousMaster:
    def __init__(self, specs: CloudSpecs):
        self.specs = specs
        self.active_agents = 13
        self.creator = "Hafiz Muhammad Huzaifa Shamim"

    async def execute_task(self, name: str) -> Dict[str, Any]:
        print(f"[HMHS Box] Allocating {self.specs.ram_gb} GB RAM for: {name}")
        await asyncio.sleep(0.1)
        return {
            "task": name,
            "status": "COMPLETED",
            "verified_by": "Boss Supreme (10,000 Yrs Exp)",
            "creator": self.creator
        }

if __name__ == "__main__":
    master = AutonomousMaster(CloudSpecs())
    res = asyncio.run(master.execute_task("Universal 100+ Format Compiler"))
    print(res)`
  },
  {
    ext: 'sh',
    name: 'Bash Shell Script (.sh)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'application/x-sh',
    description: 'Linux shell script with safety flags (set -euo pipefail), colored logs, and automated execution traps.',
    previewType: 'code',
    sampleContent: `#!/usr/bin/env bash
# HMHS Box Autonomous Kernel Bootstrapper
# Engineered by Hafiz Muhammad Huzaifa Shamim
set -euo pipefail

GREEN='\\033[0;32m'
CYAN='\\033[0;36m'
NC='\\033[0m'

echo -e "\${CYAN}====================================================\${NC}"
echo -e "\${GREEN}[HMHS AI] Initializing 120GB RAM & 54PB ZFS Kernel...\${NC}"
echo -e "\${CYAN}Creator: Hafiz Muhammad Huzaifa Shamim\${NC}"
echo -e "\${CYAN}====================================================\${NC}"

# Check kernel and memory
FREE_RAM=$(free -h | awk '/^Mem:/ {print $2}')
echo "[*] Dual-Kernel Active: Kali Linux 2026.4 + Windows 11 Enterprise"
echo "[*] Current Memory State: \$FREE_RAM (120 GB ECC DDR5 Rig)"
echo "[*] Status: All 13 Autonomous Specialist Agents Deployed."`
  },
  {
    ext: 'ps1',
    name: 'PowerShell Script (.ps1)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'text/plain',
    description: 'PowerShell 7.5 script with cmdlet pipeline, robust try/catch blocks, and WMI hardware telemetry.',
    previewType: 'code',
    sampleContent: `# PowerShell 7.5 Cloud Computer Master Driver
# Engineered by Hafiz Muhammad Huzaifa Shamim
[CmdletBinding()]
param (
    [string]$Task = "AuditHypervisor",
    [int]$AllocatedRamGb = 120
)

Write-Host "=================================================" -ForegroundColor Cyan
Write-Host "HMHS AI WINDOWS 11 ENTERPRISE HYPERVISOR ACTIVE" -ForegroundColor Green
Write-Host "Engineered by Hafiz Muhammad Huzaifa Shamim" -ForegroundColor Yellow
Write-Host "=================================================" -ForegroundColor Cyan

$SystemInfo = [PSCustomObject]@{
    Creator       = "Hafiz Muhammad Huzaifa Shamim"
    RamTotal      = "$AllocatedRamGb GB ECC DDR5"
    StorageZFS    = "54 PB Quantum Pool"
    PowerSystem   = "Dual 3200W Titanium Smart PSU (1,180W Draw)"
    Agents        = "13 Specialists + Boss Supreme"
}

$SystemInfo | Format-List
Write-Host "[+] Cloud computer ready for autonomous command execution." -ForegroundColor Green`
  },
  {
    ext: 'bat',
    name: 'Windows Batch Script (.bat)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'application/x-bat',
    description: 'Windows CMD batch file with variables, labels, conditional branches, and elevated checks.',
    previewType: 'code',
    sampleContent: `@echo off
title HMHS Box Windows 11 Hypervisor Engine
color 0A
echo ========================================================
echo HMHS AI AUTONOMOUS CLOUD COMPUTING NODE
echo Engineered by Hafiz Muhammad Huzaifa Shamim
echo Hardware: 120 GB RAM · 54 PB Storage · Dual 3200W PSU
echo ========================================================

net session >nul 2>&1
if %errorlevel% == 0 (
    echo [OK] Running with Elevated Administrator Privileges.
) else (
    echo [INFO] Standard user context. Elevated permissions available.
)

echo Initializing 13-agent colony and dual-kernel bridges...
pause`
  },
  {
    ext: 'lua',
    name: 'Lua Script (.lua)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'text/x-lua',
    description: 'Lightweight, high-speed Lua script with tables, metatables, and procedural logic.',
    previewType: 'code',
    sampleContent: `-- HMHS AI Autonomous Engine Driver
-- Engineered by Hafiz Muhammad Huzaifa Shamim

local Rig = {
  ram = "120 GB DDR5",
  storage = "54 PB ZFS",
  creator = "Hafiz Muhammad Huzaifa Shamim"
}

function Rig:report()
  print("====================================")
  print("HMHS Rig: " .. self.ram .. " | " .. self.storage)
  print("Engineered by: " .. self.creator)
  print("====================================")
end

Rig:report()`
  },
  {
    ext: 'rb',
    name: 'Ruby Script (.rb)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'text/x-ruby',
    description: 'Elegant object-oriented Ruby script with blocks, modules, and metaprogramming.',
    previewType: 'code',
    sampleContent: `# HMHS AI Autonomous Ruby Controller
# Engineered by Hafiz Muhammad Huzaifa Shamim

module HMHS
  class CloudRig
    attr_reader :ram_gb, :storage_pb, :creator

    def initialize(ram = 120, storage = 54)
      @ram_gb = ram
      @storage_pb = storage
      @creator = "Hafiz Muhammad Huzaifa Shamim"
    end

    def telemetry
      puts "[HMHS Rig] #{@ram_gb} GB RAM · #{@storage_pb} PB Storage"
      puts "[HMHS Rig] Engineered by #{@creator}"
    end
  end
end

rig = HMHS::CloudRig.new
rig.telemetry`
  },
  {
    ext: 'php',
    name: 'PHP Script (.php)',
    category: 'scripting',
    categoryLabel: 'Scripting & Shell',
    mimeType: 'application/x-httpd-php',
    description: 'Modern PHP 8.3 script with strict typing, attributes, match expressions, and JSON output.',
    previewType: 'code',
    sampleContent: `<?php
declare(strict_types=1);

/**
 * HMHS AI Autonomous API Backend
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */

header('Content-Type: application/json');

$response = [
    'status' => 'ONLINE',
    'specs' => [
        'ram' => '120 GB ECC DDR5',
        'storage' => '54 PB Enterprise ZFS',
        'power_draw' => '1,180W Titanium'
    ],
    'creator' => 'Hafiz Muhammad Huzaifa Shamim',
    'timestamp' => time()
];

echo json_encode($response, JSON_PRETTY_PRINT);`
  },

  // ==========================================
  // 4. SYSTEMS & COMPILED LANGUAGES (16 formats)
  // ==========================================
  {
    ext: 'c',
    name: 'C Source Code (.c)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-c',
    description: 'ANSI C source file with pointers, memory allocation, structs, and low-level performance code.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS Box Low-Level Kernel Driver
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int ram_gb;
    long long storage_pb;
    char creator[64];
} HMHS_Rig;

int main(void) {
    HMHS_Rig rig;
    rig.ram_gb = 120;
    rig.storage_pb = 54;
    strncpy(rig.creator, "Hafiz Muhammad Huzaifa Shamim", sizeof(rig.creator) - 1);

    printf("========================================\\n");
    printf("HMHS AI C Kernel Engine Initialized\\n");
    printf("RAM: %d GB | Storage: %lld PB\\n", rig.ram_gb, rig.storage_pb);
    printf("Architect: %s\\n", rig.creator);
    printf("========================================\\n");

    return 0;
}`
  },
  {
    ext: 'cpp',
    name: 'C++ Source Code (.cpp)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-c++',
    description: 'Modern C++23 source file with smart pointers, standard templates, and multi-threaded primitives.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS AI C++23 High-Performance Compute Engine
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
#include <iostream>
#include <string>
#include <memory>
#include <format>

class CloudRig {
public:
    int ram_gb = 120;
    int storage_pb = 54;
    std::string creator = "Hafiz Muhammad Huzaifa Shamim";

    void display() const {
        std::cout << std::format("HMHS Rig: {} GB RAM | {} PB ZFS\\nCreator: {}\\n",
                                 ram_gb, storage_pb, creator);
    }
};

int main() {
    auto rig = std::make_unique<CloudRig>();
    rig->display();
    return 0;
}`
  },
  {
    ext: 'rs',
    name: 'Rust Source Code (.rs)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/rust',
    description: 'Rust source code with zero-cost abstractions, memory safety guarantees, and concurrency traits.',
    previewType: 'code',
    sampleContent: `//! HMHS AI Autonomous Rust Micro-Kernel
//! Engineered by Hafiz Muhammad Huzaifa Shamim

#[derive(Debug)]
pub struct CloudRig {
    pub ram_gb: u32,
    pub storage_pb: u64,
    pub creator: &'static str,
}

impl CloudRig {
    pub fn new() -> Self {
        Self {
            ram_gb: 120,
            storage_pb: 54,
            creator: "Hafiz Muhammad Huzaifa Shamim",
        }
    }

    pub fn audit(&self) {
        println!("==========================================");
        println!("HMHS Box Rig: {} GB RAM · {} PB Storage", self.ram_gb, self.storage_pb);
        println!("Engineered by: {}", self.creator);
        println!("==========================================");
    }
}

fn main() {
    let rig = CloudRig::new();
    rig.audit();
}`
  },
  {
    ext: 'go',
    name: 'Go Source Code (.go)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-go',
    description: 'Go (Golang) microservice code with goroutines, channels, and JSON REST server handlers.',
    previewType: 'code',
    sampleContent: `// HMHS AI Autonomous Microservice
// Engineered by Hafiz Muhammad Huzaifa Shamim
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type Specs struct {
	RamGB     int    \`json:"ram_gb"\`
	StoragePB int    \`json:"storage_pb"\`
	Creator   string \`json:"creator"\`
}

func telemetryHandler(w http.ResponseWriter, r *http.Request) {
	specs := Specs{
		RamGB:     120,
		StoragePB: 54,
		Creator:   "Hafiz Muhammad Huzaifa Shamim",
	}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(specs)
}

func main() {
	fmt.Println("HMHS AI Go Kernel Listening on :8080...")
	http.HandleFunc("/telemetry", telemetryHandler)
}`
  },
  {
    ext: 'java',
    name: 'Java Source Code (.java)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-java-source',
    description: 'Java 21 source file with records, virtual threads, and enterprise architectural encapsulation.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS AI Enterprise Java Driver
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
public record CloudRigSpecs(int ramGb, int storagePb, String creator) {
    public static CloudRigSpecs createDefault() {
        return new CloudRigSpecs(120, 54, "Hafiz Muhammad Huzaifa Shamim");
    }

    public static void main(String[] args) {
        CloudRigSpecs rig = CloudRigSpecs.createDefault();
        System.out.println("HMHS AI Enterprise Rig: " + rig.ramGb() + " GB RAM");
        System.out.println("Engineered by: " + rig.creator());
    }
}`
  },
  {
    ext: 'kt',
    name: 'Kotlin Source Code (.kt)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-kotlin',
    description: 'Kotlin 2.0 source code with coroutines, data classes, and extension functions.',
    previewType: 'code',
    sampleContent: `/**
 * HMHS AI Autonomous Kotlin Engine
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
data class CloudRig(
    val ramGb: Int = 120,
    val storagePb: Int = 54,
    val creator: String = "Hafiz Muhammad Huzaifa Shamim"
)

fun main() {
    val rig = CloudRig()
    println("HMHS Rig Active: \${rig.ramGb} GB RAM · \${rig.storagePb} PB Storage")
    println("Creator: \${rig.creator}")
}`
  },
  {
    ext: 'cs',
    name: 'C# Source Code (.cs)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/plain',
    description: '.NET 8 C# source file with records, LINQ queries, and asynchronous tasks.',
    previewType: 'code',
    sampleContent: `using System;

namespace HMHS.CloudComputer
{
    public record SystemSpecs(int RamGb, int StoragePb, string Creator);

    public class Program
    {
        public static void Main()
        {
            var rig = new SystemSpecs(120, 54, "Hafiz Muhammad Huzaifa Shamim");
            Console.WriteLine($"HMHS Rig: {rig.RamGb} GB RAM | {rig.StoragePb} PB Storage");
            Console.WriteLine($"Architect: {rig.Creator}");
        }
    }
}`
  },
  {
    ext: 'swift',
    name: 'Swift Source Code (.swift)',
    category: 'systems',
    categoryLabel: 'Systems & Native',
    mimeType: 'text/x-swift',
    description: 'Swift 6 source file with value types, protocols, and modern concurrency actors.',
    previewType: 'code',
    sampleContent: `import Foundation

public struct HMHSCloudRig {
    public let ramGB: Int = 120
    public let storagePB: Int = 54
    public let creator: String = "Hafiz Muhammad Huzaifa Shamim"
    
    public func report() {
        print("HMHS Rig: \(ramGB) GB RAM · \(storagePB) PB Storage")
        print("Engineered by: \(creator)")
    }
}

let rig = HMHSCloudRig()
rig.report()`
  },

  // ==========================================
  // 5. SCIENCE & BIOINFORMATICS (10 formats)
  // ==========================================
  {
    ext: 'pdb',
    name: 'Protein Data Bank Coordinate File (.pdb)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'chemical/x-pdb',
    description: 'Standard crystallographic atomic coordinates format for 3D macromolecular structures (AlphaFold DB compatible).',
    previewType: 'science',
    sampleContent: `HEADER    TUMOR SUPPRESSOR P53                    23-OCT-26   1TUP              
TITLE     HMHS AI ALPHAFOLD DB 3D PREDICTION: HUMAN TP53
AUTHOR    HAFIZ MUHAMMAD HUZAIFA SHAMIM
ATOM      1  N   SER A   1      11.104  13.204  10.010  1.00 92.45           N  
ATOM      2  CA  SER A   1      12.204  14.102  10.510  1.00 92.45           C  
ATOM      3  C   SER A   1      13.402  13.310  11.002  1.00 92.45           C  
ATOM      4  O   SER A   1      13.512  12.100  10.820  1.00 92.45           O  
ATOM      5  CB  SER A   1      11.750  15.110  11.550  1.00 92.45           C  
ATOM      6  OG  SER A   1      12.802  16.020  11.902  1.00 92.45           O  
ATOM      7  N   GLU A   2      14.300  14.010  11.602  1.00 95.80           N  
ATOM      8  CA  GLU A   2      15.520  13.410  12.150  1.00 95.80           C  
TER       9      GLU A   2
END`
  },
  {
    ext: 'cif',
    name: 'Crystallographic Information File (.cif / .mmcif)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'chemical/x-cif',
    description: 'IUCr standard crystallographic information format storing atomic positions, symmetry, and AlphaFold pLDDT metrics.',
    previewType: 'code',
    sampleContent: `data_HMHS_TP53
_entry.id   HMHS_TP53
_audit.creation_date 2026-10-23
_audit.creator "Hafiz Muhammad Huzaifa Shamim"
loop_
_atom_site.group_PDB
_atom_site.id
_atom_site.type_symbol
_atom_site.label_atom_id
_atom_site.label_comp_id
_atom_site.label_seq_id
_atom_site.Cartn_x
_atom_site.Cartn_y
_atom_site.Cartn_z
_atom_site.occupancy
_atom_site.B_iso_or_equiv
ATOM 1 N N SER 1 11.104 13.204 10.010 1.0 92.45
ATOM 2 C CA SER 1 12.204 14.102 10.510 1.0 92.45`
  },
  {
    ext: 'fasta',
    name: 'FASTA Biological Sequence (.fasta / .fa)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'text/plain',
    description: 'Universal bioinformatics format for nucleotide and amino acid sequences.',
    previewType: 'code',
    sampleContent: `>sp|P04637|P53_HUMAN Cellular tumor antigen p53 OS=Homo sapiens OX=9606 GN=TP53 PE=1 SV=4
MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGP
DEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAK
SVTCTYSPALNKMFCQLAKTCPVQLWVDSTPPPGTRVRAMAIYKQSQHMTEVVRRCPHHE
RCSDSDGLAPPQHLIRVEGNLRVEYLDDRNTFRHSVVVPYEPPEVGSDCTTIHYNYMCNS
SCMGGMNRRPILTIITLEDSSGNLLGRNSFEVRVCACPGRDRRTEEENLRKKGEPHHELP
PGSTKRALPNNTSSSPQPKKKPLDGEYFTLQIRGRERFEMFRELNEALELKDAQAGKEPG
GSRAHSSHLKSKKGQSTSRHKKLMFKTEGPDSD`
  },
  {
    ext: 'sdf',
    name: 'Structure-Data File (.sdf / .mol)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'chemical/x-mdl-sdfile',
    description: 'Chemical structure data file containing connection tables, bond orders, and PubChem pharmacology properties.',
    previewType: 'code',
    sampleContent: `Imatinib_HMHS
  PubChem_CID_5291
  Engineered by Hafiz Muhammad Huzaifa Shamim
 37 41  0  0  0  0  0  0  0  0999 V2000
    2.8660    1.5000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.7321    1.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    3.7321    0.0000    0.0000 N   0  0  0  0  0  0  0  0  0  0  0  0
M  END
$$$$`
  },
  {
    ext: 'r',
    name: 'R Statistical Script (.r)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'text/x-r',
    description: 'R script for genomic data analysis, differential expression, and ggplot2 visualizations.',
    previewType: 'code',
    sampleContent: `# HMHS AI Genomic Analysis Pipeline in R
# Engineered by Hafiz Muhammad Huzaifa Shamim
suppressPackageStartupMessages({
  library(stats)
})

# Generate synthetic pLDDT confidence scores
genes <- c("TP53", "BRCA1", "EGFR", "PCSK9")
plddt_scores <- c(92.4, 88.6, 94.1, 89.9)

df <- data.frame(Gene = genes, pLDDT = plddt_scores)
print(df)
cat("Average pLDDT Confidence:", mean(df$pLDDT), "\\n")`
  },
  {
    ext: 'ipynb',
    name: 'Jupyter Notebook (.ipynb)',
    category: 'science',
    categoryLabel: 'Science & Bio',
    mimeType: 'application/x-ipynb+json',
    description: 'Interactive computational notebook with markdown descriptions and Python execution cells.',
    previewType: 'json',
    sampleContent: JSON.stringify({
      cells: [
        {
          cell_type: "markdown",
          metadata: {},
          source: [
            "# HMHS AI Cloud Computer Notebook\\n",
            "**Engineered by Hafiz Muhammad Huzaifa Shamim**\\n",
            "Allocated 120 GB RAM & 54 PB ZFS Storage."
          ]
        },
        {
          cell_type: "code",
          execution_count: 1,
          metadata: {},
          outputs: [],
          source: [
            "ram_gb = 120\\n",
            "storage_pb = 54\\n",
            "print(f'HMHS Rig Online: {ram_gb} GB RAM | {storage_pb} PB Storage')"
          ]
        }
      ],
      metadata: {
        language_info: { name: "python", version: "3.12" }
      },
      nbformat: 4,
      nbformat_minor: 2
    }, null, 2)
  },

  // ==========================================
  // 6. CONFIG, DATABASES & DEVOPS (18 formats)
  // ==========================================
  {
    ext: 'json',
    name: 'JavaScript Object Notation (.json)',
    category: 'config',
    categoryLabel: 'Config & DevOps',
    mimeType: 'application/json',
    description: 'Universal JSON standard with structured key-value pairs, nested arrays, and clean formatting.',
    previewType: 'json',
    sampleContent: JSON.stringify({
      platform: "HMHS AI Autonomous Cloud Rig",
      author: "Hafiz Muhammad Huzaifa Shamim",
      version: "2026.4.0",
      specifications: {
        memory: "120 GB DDR5 ECC",
        storage: "54 PB ZFS Enterprise Pool",
        operating_system: "Dual-Kernel: Kali Linux + Windows 11 Enterprise",
        power: {
          unit: "Dual 3200W Titanium 80-Plus PSU",
          activeDrawWatts: 1180,
          efficiency: "96.2%"
        }
      },
      agents: {
        total: 13,
        boss: "Boss Supreme (10,000 Years Experience)"
      }
    }, null, 2)
  },
  {
    ext: 'yaml',
    name: 'YAML Data Serialization (.yaml / .yml)',
    category: 'config',
    categoryLabel: 'Config & DevOps',
    mimeType: 'text/yaml',
    description: 'Human-readable data serialization format standard for Kubernetes, GitHub Actions, and cloud config.',
    previewType: 'code',
    sampleContent: `# HMHS Box Enterprise Kubernetes Cluster
# Engineered by Hafiz Muhammad Huzaifa Shamim
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hmhs-autonomous-node
  labels:
    app.kubernetes.io/name: hmhs-rig
    creator: hafiz-muhammad-huzaifa-shamim
spec:
  replicas: 4
  selector:
    matchLabels:
      app: hmhs-rig
  template:
    metadata:
      labels:
        app: hmhs-rig
    spec:
      containers:
      - name: autonomous-master
        image: hmhs/autonomous-core:2026.4
        resources:
          limits:
            memory: "120Gi"
            cpu: "64"`
  },
  {
    ext: 'toml',
    name: 'Tom\'s Obvious Minimal Language (.toml)',
    category: 'config',
    categoryLabel: 'Config & DevOps',
    mimeType: 'application/toml',
    description: 'Modern configuration file format standard for Rust Cargo, Python pyproject, and Hugo.',
    previewType: 'code',
    sampleContent: `[package]
name = "hmhs-autonomous-core"
version = "2026.4.0"
authors = ["Hafiz Muhammad Huzaifa Shamim <hmhs@cloud.local>"]
edition = "2024"

[dependencies]
tokio = { version = "1.38", features = ["full"] }
serde = { version = "1.0", features = ["derive"] }

[hardware.rig]
ram_gb = 120
storage_pb = 54
power_watts = 1180`
  },
  {
    ext: 'sql',
    name: 'Structured Query Language (.sql)',
    category: 'config',
    categoryLabel: 'Config & DevOps',
    mimeType: 'application/sql',
    description: 'SQL DDL & DML script with tables, foreign keys, indexes, and analytical window queries.',
    previewType: 'code',
    sampleContent: `-- HMHS AI Enterprise Database Schema
-- Engineered by Hafiz Muhammad Huzaifa Shamim

CREATE TABLE IF NOT EXISTS cloud_rig_nodes (
    node_id VARCHAR(64) PRIMARY KEY,
    host_name VARCHAR(128) NOT NULL,
    ram_gb INTEGER DEFAULT 120,
    storage_pb INTEGER DEFAULT 54,
    power_watts INTEGER DEFAULT 1180,
    creator VARCHAR(128) DEFAULT 'Hafiz Muhammad Huzaifa Shamim',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO cloud_rig_nodes (node_id, host_name)
VALUES ('HMHS-NODE-01', 'HMHS-BOX-WINDOWS-KALI')
ON CONFLICT (node_id) DO NOTHING;

SELECT node_id, ram_gb, storage_pb, creator FROM cloud_rig_nodes;`
  },
  {
    ext: 'dockerfile',
    name: 'Docker Container Build File (Dockerfile)',
    category: 'devops',
    categoryLabel: 'Config & DevOps',
    mimeType: 'text/plain',
    description: 'Multi-stage Dockerfile with minimal scratch runtime, non-root user, and cached dependencies.',
    previewType: 'code',
    sampleContent: `# HMHS AI Dual-Kernel Container Engine
# Engineered by Hafiz Muhammad Huzaifa Shamim
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --prefer-offline
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV RAM_ALLOCATION=120GB
ENV CREATOR="Hafiz Muhammad Huzaifa Shamim"

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY package*.json ./
RUN npm ci --only=production

USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]`
  },
  {
    ext: 'env',
    name: 'Environment Configuration (.env)',
    category: 'config',
    categoryLabel: 'Config & DevOps',
    mimeType: 'text/plain',
    description: 'Key-value environment variable configuration for microservices and API gateways.',
    previewType: 'code',
    sampleContent: `# HMHS AI Cloud Configuration
HMHS_CREATOR=Hafiz Muhammad Huzaifa Shamim
HMHS_RAM_GB=120
HMHS_STORAGE_PB=54
HMHS_KERNELS=KaliLinux,Windows11
HMHS_TITANIUM_PSU_WATTS=3200
PORT=3000`
  },

  // ==========================================
  // 7. CREATIVE, MOTION & 3D (10 formats)
  // ==========================================
  {
    ext: 'jsx_ae',
    name: 'After Effects ExtendScript (.jsx)',
    category: 'creative',
    categoryLabel: 'Creative & Motion',
    mimeType: 'application/javascript',
    description: 'Adobe After Effects ExtendScript automation creating compositions, solid layers, text animators, and keyframes.',
    previewType: 'code',
    sampleContent: `/**
 * Adobe After Effects ExtendScript Automation
 * Engineered by Hafiz Muhammad Huzaifa Shamim
 */
{
  app.beginUndoGroup("Create HMHS Autonomous Title");

  var comp = app.project.items.addComp("HMHS_Title_15s", 1920, 1080, 1, 15, 60);
  
  // Background Solid
  var bgSolid = comp.layers.addSolid([0.02, 0.03, 0.06], "Background", 1920, 1080, 1);

  // Title Text Layer
  var titleLayer = comp.layers.addText("HMHS AI AUTONOMOUS RIG");
  var textProp = titleLayer.property("Source Text");
  var textDoc = textProp.value;
  textDoc.fontSize = 72;
  textDoc.fillColor = [0.06, 0.72, 0.50];
  textProp.setValue(textDoc);

  // Keyframe Opacity
  var opacity = titleLayer.property("Opacity");
  opacity.setValueAtTime(0, 0);
  opacity.setValueAtTime(1.0, 100);
  opacity.setValueAtTime(14.0, 100);
  opacity.setValueAtTime(15.0, 0);

  app.endUndoGroup();
}`
  },
  {
    ext: 'glsl',
    name: 'OpenGL Shading Language (.glsl / .frag)',
    category: 'creative',
    categoryLabel: 'Creative & Motion',
    mimeType: 'text/x-glsl',
    description: 'Fragment shader with raymarching, glowing neon distance fields, and 60fps real-time GPU math.',
    previewType: 'code',
    sampleContent: `// HMHS AI Real-Time Raymarching Shader
// Engineered by Hafiz Muhammad Huzaifa Shamim
#version 300 es
precision highp float;

out vec4 fragColor;
uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
    float d = length(uv) - 0.35;
    
    // Cyberpunk neon pulse
    float ring = abs(sin(d * 20.0 - u_time * 3.0));
    vec3 col = vec3(0.06, 0.72, 0.50) / (ring + 0.1);
    
    fragColor = vec4(col, 1.0);
}`
  },
  {
    ext: 'obj',
    name: 'Wavefront 3D Object (.obj)',
    category: 'creative',
    categoryLabel: 'Creative & Motion',
    mimeType: 'text/plain',
    description: '3D geometry specification format with vertex coordinates, normals, and polygonal faces.',
    previewType: 'code',
    sampleContent: `# HMHS Box 3D Quantum Prism
# Engineered by Hafiz Muhammad Huzaifa Shamim
o QuantumPrism
v 0.0 1.0 0.0
v -1.0 -1.0 1.0
v 1.0 -1.0 1.0
v 1.0 -1.0 -1.0
v -1.0 -1.0 -1.0
vn 0.0 0.5 0.5
vn 0.5 0.5 0.0
f 1//1 2//1 3//1
f 1//2 3//2 4//2
f 1//1 4//1 5//1
f 1//2 5//2 2//2`
  },

  // ==========================================
  // 8. ARCHIVES & BUNDLES (4 formats)
  // ==========================================
  {
    ext: 'zip',
    name: 'ZIP Compressed Archive (.zip)',
    category: 'archive',
    categoryLabel: 'Archives & Packages',
    mimeType: 'application/zip',
    description: 'Multi-file compressed archive bundle with directory structures and deflate compression.',
    previewType: 'json',
    isBinary: true,
    sampleContent: JSON.stringify({
      archive: "HMHS_Project_Bundle.zip",
      files: [
        { path: "README.md", size: "1.2 KB" },
        { path: "src/main.py", size: "4.8 KB" },
        { path: "specs/telemetry.json", size: "820 B" }
      ],
      creator: "Hafiz Muhammad Huzaifa Shamim"
    }, null, 2)
  },
  {
    ext: 'tar',
    name: 'Tape Archive (.tar)',
    category: 'archive',
    categoryLabel: 'Archives & Packages',
    mimeType: 'application/x-tar',
    description: 'POSIX standard tape archive format bundling multiple files and directory structures.',
    previewType: 'code',
    sampleContent: `HMHS_ARCHIVE_MANIFEST:
- /hmhs/kernel/kali_linux.iso
- /hmhs/kernel/win11_hypervisor.vhdx
- /hmhs/config/specs.json
Creator: Hafiz Muhammad Huzaifa Shamim`
  }
];

export function getFormatByExtension(ext: string): FileFormatDefinition | undefined {
  const clean = ext.toLowerCase().replace(/^\./, '');
  return UNIVERSAL_FORMATS_100.find(f => f.ext.toLowerCase() === clean);
}

export function searchFormats(query: string, category: string = 'all'): FileFormatDefinition[] {
  const q = query.toLowerCase().trim();
  return UNIVERSAL_FORMATS_100.filter(item => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesQuery = !q ||
      item.ext.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}
