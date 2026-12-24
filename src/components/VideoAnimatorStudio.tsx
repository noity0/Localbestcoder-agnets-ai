import React, { useState } from 'react';
import {
  Film,
  Upload,
  Play,
  Pause,
  Download,
  Sparkles,
  Maximize2,
  Ratio,
  Layers,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileVideo,
  RefreshCw,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

export const VideoAnimatorStudio: React.FC = () => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [motionPrompt, setMotionPrompt] = useState<string>(
    'Smooth cinematic push-in with fluid ambient lighting and realistic camera pan'
  );
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successNote, setSuccessNote] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setGeneratedVideoUrl(null);
      setErrorMsg(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnimateVideo = async () => {
    if (!imagePreview) {
      setErrorMsg('Please upload a photo first to animate into video.');
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);
    setSuccessNote(null);

    try {
      const res = await fetch('/api/animate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          prompt: motionPrompt,
          aspectRatio,
        }),
      });

      const data = await res.json();

      if (data.success && data.videoUrl) {
        setGeneratedVideoUrl(data.videoUrl);
        setSuccessNote('Video preview generated successfully!');

        // Save to Firebase Firestore if user is authenticated
        const user = auth.currentUser;
        if (user) {
          const videoId = `vid-${Date.now()}`;
          const videoRef = doc(db, 'users', user.uid, 'videos', videoId);
          try {
            await setDoc(videoRef, {
              videoId,
              userId: user.uid,
              prompt: motionPrompt,
              aspectRatio,
              videoUrl: data.videoUrl,
              sourceImageUrl: imagePreview.slice(0, 1000), // truncated reference
              model: 'motion-canvas',
              status: 'completed',
              createdAt: new Date().toISOString(),
            });
          } catch (dbErr) {
            console.warn('Firestore video log warning:', dbErr);
          }
        }
      } else {
        setErrorMsg(
          data.message ||
            data.error ||
            'External video model is disabled. This workspace uses only Coder (3.5) and Gemini Daily (3.1) with the Cognitive Support Brain.'
        );
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to communicate with Video Generation service.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#07090e] text-zinc-100 overflow-y-auto p-4 sm:p-6 font-sans">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-900/30">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Motion Video Studio</span>
              </h2>
              <p className="text-xs text-zinc-400">
                Preview photo motion framing and aspect ratios (external video model disabled)
              </p>
            </div>
          </div>
        </div>

        {/* Aspect Ratio Selector: 16:9 or 9:16 as mandated by requirements */}
        <div className="flex items-center space-x-1.5 p-1 rounded-xl bg-zinc-900/90 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setAspectRatio('16:9')}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition ${
              aspectRatio === '16:9'
                ? 'bg-purple-600 text-white font-bold shadow'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Ratio className="w-3.5 h-3.5" />
            <span>16:9 Landscape</span>
          </button>
          <button
            onClick={() => setAspectRatio('9:16')}
            className={`px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition ${
              aspectRatio === '9:16'
                ? 'bg-purple-600 text-white font-bold shadow'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Ratio className="w-3.5 h-3.5 rotate-90" />
            <span>9:16 Portrait</span>
          </button>
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6 flex-1">
        {/* Left Column: Upload & Motion Controls */}
        <div className="lg:col-span-5 space-y-4">
          {/* Upload Area */}
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-3">
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
              1. Source Photo
            </label>

            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden border border-purple-500/30 aspect-video bg-black flex items-center justify-center group">
                <img src={imagePreview} alt="Source upload" className="w-full h-full object-contain" />
                <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition backdrop-blur-xs text-xs font-medium text-white space-x-2">
                  <Upload className="w-4 h-4" />
                  <span>Change Photo</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            ) : (
              <label className="border-2 border-dashed border-zinc-700/80 hover:border-purple-500/60 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition bg-zinc-950/40 hover:bg-zinc-900/40 group">
                <div className="p-3 rounded-full bg-purple-500/10 text-purple-400 group-hover:scale-110 transition mb-2">
                  <Upload className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold text-zinc-200">Upload Photo to Animate</span>
                <span className="text-[11px] text-zinc-500 mt-1">PNG, JPG, or WEBP up to 20MB</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Motion Prompt Controls */}
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-3">
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
              2. Motion Prompt & Camera Direction
            </label>

            <textarea
              value={motionPrompt}
              onChange={(e) => setMotionPrompt(e.target.value)}
              rows={3}
              className="w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500 font-mono resize-none leading-relaxed"
              placeholder="Describe the desired camera movements, environmental motion, or physics..."
            />

            {/* Quick Motion Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                'Cinematic Zoom & Particle Glow',
                'Slow Orbital 360 Pan',
                'Water Ripple & Soft Wind',
                'Hyper-lapse Neon Light Trails',
              ].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setMotionPrompt(preset)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-[11px] font-mono border border-white/5 transition"
                >
                  {preset}
                </button>
              ))}
            </div>

            <button
              onClick={handleAnimateVideo}
              disabled={isGenerating || !imagePreview}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-teal-500 hover:from-purple-500 hover:to-teal-400 disabled:opacity-50 text-white font-bold text-xs tracking-wide uppercase transition shadow-lg shadow-purple-950/50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Checking Motion Preview...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Animate Photo into Video (16:9 / 9:16)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Video Playback & Render Viewport */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex-1 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-white/5 text-xs font-mono text-zinc-400">
              <span className="flex items-center space-x-1.5">
                <FileVideo className="w-4 h-4 text-purple-400" />
                <span>Rendered Video Canvas ({aspectRatio})</span>
              </span>
              {generatedVideoUrl && (
                <a
                  href={generatedVideoUrl}
                  download={`omni_video_${Date.now()}.mp4`}
                  className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-purple-600/80 hover:bg-purple-600 text-white text-[11px] font-medium transition"
                >
                  <Download className="w-3 h-3" />
                  <span>Download MP4</span>
                </a>
              )}
            </div>

            {/* Viewport Display */}
            <div className="flex-1 my-4 flex items-center justify-center bg-black/80 rounded-xl border border-white/5 overflow-hidden min-h-[300px]">
              {isGenerating ? (
                <div className="text-center p-6 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40 flex items-center justify-center mx-auto animate-pulse">
                    <Sparkles className="w-6 h-6 animate-spin" />
                  </div>
                  <div className="text-sm font-bold text-white">Preparing Motion Preview</div>
                  <p className="text-xs text-zinc-400 max-w-sm font-mono">
                    Checking motion synthesis availability...
                  </p>
                </div>
              ) : generatedVideoUrl ? (
                <video
                  src={generatedVideoUrl}
                  controls
                  autoPlay
                  loop
                  className={`max-h-[460px] rounded-lg shadow-2xl ${
                    aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-video'
                  }`}
                />
              ) : imagePreview ? (
                <div className="text-center p-6 text-zinc-400 space-y-2">
                  <div className="text-xs font-mono text-purple-300">Ready for preview</div>
                  <p className="text-xs">
                    Click &quot;Animate Photo into Video&quot; to check status.
                  </p>
                </div>
              ) : (
                <div className="text-center p-6 text-zinc-500 space-y-2">
                  <Film className="w-10 h-10 mx-auto text-zinc-600 stroke-[1.5]" />
                  <p className="text-xs font-mono">Upload a photo to see the animated video output here</p>
                </div>
              )}
            </div>

            {/* Status Notifications */}
            {errorMsg && (
              <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs font-mono flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="flex-1">{errorMsg}</span>
              </div>
            )}

            {successNote && (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{successNote}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
