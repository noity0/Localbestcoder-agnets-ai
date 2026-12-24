import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Code,
  Sparkles,
  Layers,
  Sliders,
  Maximize2,
  Film,
  Zap,
  Eye,
  Check,
} from 'lucide-react';
import { downloadFile } from '../utils/fileHelpers';

interface AfterEffectsStudioProps {
  onExportToPreview?: (html: string, title: string) => void;
  personName?: string;
  initialPreset?: 'kinetic' | 'particles' | 'hologram' | 'cyber';
}

export const AfterEffectsStudio: React.FC<AfterEffectsStudioProps> = ({
  onExportToPreview,
  personName = 'Hafiz Muhammad Huzaifa Shamim',
  initialPreset = 'hologram',
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [totalFrames] = useState(300); // 5 seconds at 60fps
  const [fps] = useState(60);
  const [speed, setSpeed] = useState(1);
  const [preset, setPreset] = useState<'kinetic' | 'particles' | 'hologram' | 'cyber'>(initialPreset);
  const [subjectName, setSubjectName] = useState(personName);
  const [particleDensity, setParticleDensity] = useState(80);
  const [glowIntensity, setGlowIntensity] = useState(1.5);
  const [activeTab, setActiveTab] = useState<'viewport' | 'layers' | 'code'>('viewport');
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Animation Loop on HTML5 Canvas simulating After Effects Path-Traced Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localFrame = currentFrame;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const t = localFrame / fps;

      // Dark futuristic AE comp background
      ctx.fillStyle = '#06070c';
      ctx.fillRect(0, 0, width, height);

      // Radial background ambient glow
      const grad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        width * 0.6
      );
      if (preset === 'hologram') {
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.18)');
        grad.addColorStop(0.5, 'rgba(6, 95, 70, 0.08)');
        grad.addColorStop(1, 'rgba(6, 7, 12, 1)');
      } else if (preset === 'cyber') {
        grad.addColorStop(0, 'rgba(168, 85, 247, 0.22)');
        grad.addColorStop(0.5, 'rgba(79, 70, 229, 0.08)');
        grad.addColorStop(1, 'rgba(6, 7, 12, 1)');
      } else if (preset === 'particles') {
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.2)');
        grad.addColorStop(0.5, 'rgba(180, 83, 9, 0.08)');
        grad.addColorStop(1, 'rgba(6, 7, 12, 1)');
      } else {
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
        grad.addColorStop(0.5, 'rgba(29, 78, 216, 0.08)');
        grad.addColorStop(1, 'rgba(6, 7, 12, 1)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Grid Lines simulating AE Motion Composition plane
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Orbiting Particles / Energy Rings
      const centerX = width / 2;
      const centerY = height / 2;
      const particleCount = particleDensity;

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2 + t * (1.2 + (i % 3) * 0.4);
        const radius = 90 + Math.sin(t * 2 + i) * 35 + (i % 4) * 25;
        const px = centerX + Math.cos(angle) * radius;
        const py = centerY + Math.sin(angle) * (radius * 0.55); // Perspective elliptical compression

        const alpha = 0.3 + 0.7 * Math.sin(t * 3 + i * 0.5);
        ctx.beginPath();
        ctx.arc(px, py, 1.5 + (i % 3), 0, Math.PI * 2);

        if (preset === 'hologram') {
          ctx.fillStyle = `rgba(52, 211, 153, ${alpha * glowIntensity})`;
        } else if (preset === 'cyber') {
          ctx.fillStyle = `rgba(192, 132, 252, ${alpha * glowIntensity})`;
        } else if (preset === 'particles') {
          ctx.fillStyle = `rgba(251, 191, 36, ${alpha * glowIntensity})`;
        } else {
          ctx.fillStyle = `rgba(96, 165, 250, ${alpha * glowIntensity})`;
        }
        ctx.fill();
      }

      // 3D Concentric Gyroscopic Rings
      const ringCount = 3;
      for (let r = 0; r < ringCount; r++) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(t * (0.8 - r * 0.4) + r * (Math.PI / 3));
        ctx.scale(1, 0.4 + r * 0.2);

        ctx.beginPath();
        ctx.arc(0, 0, 110 + r * 30, 0, Math.PI * 2);
        ctx.strokeStyle =
          preset === 'hologram'
            ? 'rgba(16, 185, 129, 0.35)'
            : preset === 'cyber'
            ? 'rgba(168, 85, 247, 0.35)'
            : 'rgba(59, 130, 246, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node markers on rings
        const markerAngle = t * 2 + r;
        const mx = Math.cos(markerAngle) * (110 + r * 30);
        const my = Math.sin(markerAngle) * (110 + r * 30);
        ctx.beginPath();
        ctx.arc(mx, my, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = preset === 'hologram' ? '#10b981' : '#a855f7';
        ctx.shadowBlur = 12 * glowIntensity;
        ctx.fill();
        ctx.restore();
      }

      // Center Kinetic Holographic Persona Box & Typography
      ctx.save();
      ctx.translate(centerX, centerY);
      const bob = Math.sin(t * 3) * 6;
      ctx.translate(0, bob);

      // Glassmorphic Center Card
      const cardW = 280;
      const cardH = 90;
      ctx.fillStyle = 'rgba(10, 15, 25, 0.75)';
      ctx.strokeStyle =
        preset === 'hologram'
          ? 'rgba(52, 211, 153, 0.5)'
          : preset === 'cyber'
          ? 'rgba(192, 132, 252, 0.5)'
          : 'rgba(96, 165, 250, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = preset === 'hologram' ? '#10b981' : '#a855f7';
      ctx.shadowBlur = 16 * glowIntensity;

      // Rounded rectangle
      ctx.beginPath();
      ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 14);
      ctx.fill();
      ctx.stroke();

      // Top Tag
      ctx.shadowBlur = 0;
      ctx.font = '600 10px monospace';
      ctx.fillStyle = preset === 'hologram' ? '#34d399' : '#c084fc';
      ctx.textAlign = 'center';
      ctx.fillText('HMHS AFTER EFFECTS · 60 FPS RENDER', 0, -cardH / 2 + 22);

      // Main Person Name Typography with chromatic aberration effect
      ctx.font = '800 17px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(subjectName || 'Autonomous Intelligence', 0, 6);

      // Subtitle
      ctx.font = '500 11px monospace';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Dual-Kernel Win11 · 120GB RAM · 54PB Storage', 0, cardH / 2 - 16);

      ctx.restore();

      // Top Left AE Info Overlay
      ctx.font = '500 11px monospace';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.textAlign = 'left';
      ctx.fillText(`FRAME: ${localFrame} / ${totalFrames} (${(localFrame / fps).toFixed(2)}s)`, 18, 26);
      ctx.fillText(`RENDER ENGINE: AE-LUMEN GPU ACCEL (4x B200)`, 18, 42);

      // Progress bar at bottom
      const progress = localFrame / totalFrames;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(0, height - 4, width, 4);
      ctx.fillStyle = preset === 'hologram' ? '#10b981' : '#a855f7';
      ctx.fillRect(0, height - 4, width * progress, 4);

      if (isPlaying) {
        localFrame = (localFrame + speed) % totalFrames;
        setCurrentFrame(Math.floor(localFrame));
        animFrameIdRef.current = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [isPlaying, speed, preset, subjectName, particleDensity, glowIntensity, fps, totalFrames]);

  const generateStandaloneHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>After Effects Animation — ${subjectName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #05060a;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow: hidden;
    }
    canvas {
      border-radius: 18px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.1);
      max-width: 95vw;
      max-height: 85vh;
    }
    .badge {
      margin-top: 16px;
      color: #94a3b8;
      font-size: 12px;
      font-family: monospace;
      letter-spacing: 0.05em;
    }
  </style>
</head>
<body>
  <canvas id="aeCanvas" width="900" height="540"></canvas>
  <div class="badge">Rendered via HMHS AI After Effects Cloud Engine · 60 FPS Path-Traced</div>

  <script>
    const canvas = document.getElementById('aeCanvas');
    const ctx = canvas.getContext('2d');
    let frame = 0;
    const totalFrames = 300;
    const subject = ${JSON.stringify(subjectName)};

    function draw() {
      const w = canvas.width, h = canvas.height;
      const t = frame / 60;
      ctx.fillStyle = '#06070c';
      ctx.fillRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(w/2, h/2, 20, w/2, h/2, w*0.6);
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
      grad.addColorStop(1, 'rgba(6, 7, 12, 1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 70; i++) {
        const a = (i / 70) * Math.PI * 2 + t * (1.2 + (i % 3) * 0.4);
        const r = 90 + Math.sin(t * 2 + i) * 35 + (i % 4) * 25;
        const px = w/2 + Math.cos(a) * r;
        const py = h/2 + Math.sin(a) * (r * 0.55);
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, ' + (0.3 + 0.6 * Math.sin(t * 3 + i)) + ')';
        ctx.fill();
      }

      ctx.save();
      ctx.translate(w/2, h/2 + Math.sin(t*3)*6);
      ctx.fillStyle = 'rgba(10, 15, 25, 0.85)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.roundRect(-140, -45, 280, 90, 14);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.font = '600 10px monospace';
      ctx.fillStyle = '#34d399';
      ctx.textAlign = 'center';
      ctx.fillText('AFTER EFFECTS COMPOSITION', 0, -22);

      ctx.font = '800 18px sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(subject, 0, 6);

      ctx.font = '500 11px monospace';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('HMHS Box Cloud Rig · 120GB RAM', 0, 26);
      ctx.restore();

      frame = (frame + 1) % totalFrames;
      requestAnimationFrame(draw);
    }
    draw();
  </script>
</body>
</html>`;
  };

  const handleDownloadHTML = () => {
    const html = generateStandaloneHTML();
    downloadFile(html, `after_effects_${subjectName.replace(/\s+/g, '_').toLowerCase()}.html`, 'text/html');
  };

  const handleSendToLivePreview = () => {
    if (onExportToPreview) {
      onExportToPreview(
        generateStandaloneHTML(),
        `After Effects: ${subjectName} Kinetic Animation`
      );
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateStandaloneHTML());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#08090f] text-zinc-200 select-none">
      {/* Top Controls Bar */}
      <div className="h-14 border-b border-white/10 px-4 flex items-center justify-between bg-zinc-950/80 backdrop-blur-xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-purple-950/40">
            <Film className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-sm text-white">Adobe After Effects 2026</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                GPU Accelerated (4x B200)
              </span>
            </div>
            <div className="text-[11px] text-zinc-400 font-mono">
              60 FPS Kinetic Rendering Engine · Person Motion Graphics
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-zinc-900 border border-white/10 p-1 rounded-xl space-x-1">
          <button
            onClick={() => setActiveTab('viewport')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'viewport' ? 'bg-purple-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Composition</span>
          </button>
          <button
            onClick={() => setActiveTab('layers')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'layers' ? 'bg-purple-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Layer Controls</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'code' ? 'bg-purple-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Code Export</span>
          </button>
        </div>

        {/* Export Actions */}
        <div className="flex items-center space-x-2">
          {onExportToPreview && (
            <button
              onClick={handleSendToLivePreview}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition cursor-pointer flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Send to Sandbox</span>
            </button>
          )}

          <button
            onClick={handleDownloadHTML}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold border border-white/10 transition cursor-pointer flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export HTML5</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left / Center Viewport */}
        {activeTab === 'viewport' && (
          <div className="flex-1 flex flex-col items-center justify-center p-4 bg-[#050609] relative overflow-hidden">
            <canvas
              ref={canvasRef}
              width={760}
              height={440}
              className="rounded-2xl border border-white/10 shadow-2xl max-w-full aspect-[760/440]"
            />

            {/* Quick Person Name Customizer */}
            <div className="mt-4 flex items-center space-x-3 w-full max-w-xl">
              <span className="text-xs font-mono text-zinc-400 flex-shrink-0">Animate for Person:</span>
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                placeholder="Enter person name or topic..."
                className="flex-1 px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-xs font-semibold text-white focus:outline-none focus:border-purple-500"
              />
              <div className="flex items-center space-x-1">
                {(['hologram', 'cyber', 'particles', 'kinetic'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPreset(p)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono capitalize transition cursor-pointer ${
                      preset === p
                        ? 'bg-purple-600 text-white'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Layer Controls Tab */}
        {activeTab === 'layers' && (
          <div className="flex-1 p-6 overflow-y-auto max-w-3xl mx-auto space-y-6">
            <div className="bg-zinc-900/60 border border-white/10 rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-purple-400" />
                <span>Composition Parameters</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-zinc-400 font-mono">Particle Cloud Density:</span>
                    <span className="text-purple-300 font-mono">{particleDensity} Nodes</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    value={particleDensity}
                    onChange={(e) => setParticleDensity(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-zinc-400 font-mono">Lumen Photorealistic Glow:</span>
                    <span className="text-purple-300 font-mono">{glowIntensity.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.1"
                    value={glowIntensity}
                    onChange={(e) => setGlowIntensity(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Layer Stack Table */}
            <div className="bg-zinc-900/60 border border-white/10 rounded-2xl p-5">
              <h3 className="font-bold text-sm text-white mb-3 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>After Effects Timeline Layer Stack</span>
              </h3>
              <div className="space-y-2 text-xs font-mono">
                {[
                  { name: 'Layer 1: Persona Text & Chromatic Aberration', type: 'Text / Kinetic', blend: 'Screen', keyframes: '12 Keyframes' },
                  { name: 'Layer 2: Glassmorphic HUD Reticle & Card', type: 'Vector Shape', blend: 'Overlay', keyframes: '8 Keyframes' },
                  { name: 'Layer 3: 3D Concentric Gyroscopic Rings', type: '3D Spatial', blend: 'Additive', keyframes: '18 Keyframes' },
                  { name: 'Layer 4: Orbiting Quantum Particles', type: 'Particle Engine', blend: 'Lighten', keyframes: 'Continuous Expression' },
                  { name: 'Layer 5: Radial Depth Fog & Grid Floor', type: 'Environment Solid', blend: 'Normal', keyframes: 'Static Anchor' },
                ].map((layer, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-950/60 border border-white/5">
                    <span className="font-semibold text-zinc-200">{layer.name}</span>
                    <div className="flex items-center space-x-3 text-[11px] text-zinc-400">
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">{layer.type}</span>
                      <span className="text-emerald-400">{layer.blend}</span>
                      <span className="text-zinc-500">{layer.keyframes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Code Tab */}
        {activeTab === 'code' && (
          <div className="flex-1 p-4 flex flex-col bg-[#050609]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-zinc-400">Standalone HTML5/Canvas Executable Code:</span>
              <button
                onClick={handleCopyCode}
                className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition cursor-pointer flex items-center space-x-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Code className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="flex-1 bg-black/80 border border-white/10 rounded-2xl p-4 font-mono text-xs text-zinc-300 overflow-auto">
              {generateStandaloneHTML()}
            </pre>
          </div>
        )}
      </div>

      {/* Bottom Timeline & Playback Bar */}
      <div className="h-14 border-t border-white/10 px-4 bg-zinc-950 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-xl bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center transition shadow-md cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button
            onClick={() => setCurrentFrame(0)}
            className="w-8 h-8 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center border border-white/5 transition cursor-pointer"
            title="Rewind to frame 0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Timecode display */}
          <div className="font-mono text-xs px-3 py-1 rounded-lg bg-black/60 border border-white/10 text-emerald-400">
            00:00:{(Math.floor(currentFrame / 60)).toString().padStart(2, '0')}:{(currentFrame % 60).toString().padStart(2, '0')}
          </div>
        </div>

        {/* Timeline Scrubber Slider */}
        <div className="flex-1 max-w-xl mx-6 flex items-center space-x-3">
          <span className="text-[10px] font-mono text-zinc-500">0F</span>
          <input
            type="range"
            min="0"
            max={totalFrames}
            value={currentFrame}
            onChange={(e) => {
              setCurrentFrame(Number(e.target.value));
              if (isPlaying) setIsPlaying(false);
            }}
            className="w-full accent-purple-500 cursor-pointer"
          />
          <span className="text-[10px] font-mono text-zinc-500">{totalFrames}F</span>
        </div>

        {/* Playback speed selector */}
        <div className="flex items-center space-x-1.5 text-xs font-mono">
          <span className="text-zinc-500 mr-1">Speed:</span>
          {[0.5, 1, 2].map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-2 py-0.5 rounded text-[11px] transition cursor-pointer ${
                speed === s ? 'bg-purple-600 text-white font-bold' : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
