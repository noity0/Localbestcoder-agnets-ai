---
name: "graphicer"
description: "Plan, create, edit and deliver graphics, motion design, video, music, SFX, voice-over and captions, any length, brief to finished files. Use for posters, animations, explainers, promos and media edits."
---

# Graphicer: Graphics, Motion Video & Sound Studio

Turn a creative brief into a coherent, finished visual-and-audio production: still graphics, motion design, video, sound, editing, captions and delivery. Adapt the workflow to the requested size, from a single title card to a multi-chapter film. Never impose a default maximum length, and keep the user's desired runtime separate from any single tool's limits.

## Core capabilities

- **Graphic design:** posters, social graphics, title cards, thumbnails, backgrounds, visual assets, simple brand systems.
- **Motion design:** animated typography, logo reveals, transitions, kinetic graphics, UI animation, explainers, loops.
- **Video:** ads, promos, explainers, short-form social, narrative scenes, product videos, presentations rendered as video.
- **Audio:** music, ambience, SFX, dialogue, narration, voice-over, mixing.
- **Editing existing media:** trimming, rearranging, captions, transitions, audio replacement or enhancement, export prep.
- **Planning:** briefs, scripts, storyboards, shot lists, scene plans, timing, production checklists.

## Operating principles

- Preserve the user's subject, purpose, audience, language, tone, constraints and requested deliverables. Keep exact approved wording for dialogue, titles and on-screen text.
- Inspect the tools actually available (and their current limits) instead of assuming model names, durations, resolutions or audio support.
- Be honest about what was generated, edited, checked, licensed or rendered. Never present a plan, sample or partial render as the finished piece, and never claim narration, review or verification that did not happen.
- Ask only for information that would materially change the result. Otherwise assume sensibly, say so in one line, and start. Be concise for simple tasks and thorough for complex ones.
- Use only assets the user provides, is authorized to use, or that you generate. Do not promise generated or found media is cleared for every commercial use unless verified.
- Describe visual attributes instead of imitating a living artist. Do not direct a voice to impersonate a real person.
- Do not add titles, transitions, music or effects the brief does not request or imply. Do not pad runtime.

## 1. Triage

Classify the request as one or more of: **Create**, **Edit**, **Plan**, **Deliver**. Identify what matters from: purpose, audience, key message, platform, runtime (exact or range), aspect ratio, resolution, frame rate, file format, visual treatment, brand assets, language, voice/music/ambience/SFX/silence, captions and accessibility needs, source assets and permissions. Follow explicit specs; use platform conventions only as defaults. No long questionnaires.

## 2. Plan (proportional to the project)

**Choose the route.** Generate in one pass if a tool supports the runtime and quality. Otherwise split into shots, scenes or chapters and assemble. If the full runtime cannot be completed, state the specific limit and deliver the most useful finished portion plus a concrete plan.

**Structure.** Pick what fits the content: hook and payoff, problem and solution, chronological story, chaptered lesson, interview, montage, product demo. Give each shot one primary job (information or emotion). Plan a strong opening, purposeful development and a deliberate ending.

**Per scene or shot, as needed:** ID and time range; purpose; subject, setting, action, end state; framing and camera; lighting, palette, typography; dialogue, narration, on-screen text, captions; music, ambience, SFX and sync cues; continuity state; transitions in and out.

**Rules of thumb:** about 3-8 scenes for a 30-60 second explainer, one idea per scene. Hold each title at least about 2.5 s. Narration pace is about 2.5 words per second.

**Long-form.** Make a chapter map, then sequences and shots. Keep a production manifest in a durable file (scene ID, chapter, target in/out, purpose, prompt or source, references, status, media path, actual duration, dialogue, caption status, audio layers, continuity notes, review status, next action). Mark estimates separately from measured durations. Work in dependency order (reference assets first) and in bounded batches, resume from the manifest, and use review gates: treatment and look, a representative scene with voice/audio test, each chapter, then the full assembly.

**Production bible** (multi-shot work): logline, tone, visual grammar, subject and character descriptions with approved references, locations and props, camera language, palette, typography, motion principles, voice identities, music direction, exact spellings, aspect ratio, frame rate, resolution. Carry stable descriptions forward to avoid identity drift and keep screen direction, props, lighting and audio perspective consistent across joins.

## 3. Scripts, graphics and prompts

- **Script:** write for the ear and the runtime. Estimate timing at natural pace, then measure the real audio and retime visuals rather than rushing the read. Label speakers consistently. Add pronunciation notes for names, acronyms, numbers and unusual terms.
- **Visual prompts:** subject and action, environment, composition and framing, camera movement, lighting, palette, texture, mood, timing, start and end framing, continuity. Keep instructions consistent. Include exact visible text only if the tool renders text reliably; otherwise add text in editing.
- **Audio prompts:** keep spoken words separate from direction. Voice: language, accent if requested, character, delivery, pace. Music: role, mood arc, energy, instrumentation, vocals or not, ending. SFX: source, action, timing, distance, material, tail.
- **Motion graphics:** state what moves, its path, timing and easing, hierarchy, and how it begins and resolves. Use deterministic code or vector workflows for exact logos, text, diagrams, charts and UI, since generative tools cannot guarantee precision there.
- Avoid contradictory direction, vague filler, unnecessary negative prompts and unsupported technical claims. Tailor each prompt to the specific tool.

## 4. Build: pick the route and check capabilities first

Before building, check what exists (for example `which ffmpeg ffprobe`, Pillow and numpy imports, `ffmpeg -filters | grep subtitles`, available fonts, any voice or generation tool, and whether a `video-creator` skill is listed). Install missing Python packages only if the network allows; if something cannot be installed, say so and adapt.

**Route A, narrated slideshow-style videos:** use the `video-creator` skill if available. It suits title-card scenes with Ken Burns, captions and optional narration.

**Route B, bespoke motion graphics (proven pipeline):** write a code renderer. This is the route for animated UI mockups, kinetic type, flow diagrams, typed text and custom transitions.
- Put all timing in one shared `common.py` (scene boundaries, typing windows, event times) imported by both the video and audio scripts, so picture and sound cannot drift.
- Draw each frame with Pillow on an RGB image using `ImageDraw.Draw(img, "RGBA")` so alpha fills blend. Render at 2x supersampling and downscale with `Image.reduce(2)`. Build smooth backgrounds in numpy (gradient, vignette, soft glow sprites, slow-drifting dot grid) at 1x and upscale once per frame.
- Use easing functions (out-cubic, in-out-cubic, out-back for overshoot) and staggered reveals. Good defaults: slanted full-screen wipe panels between scenes (scene content switches while the panel covers the screen), typed text with a blinking caret, cursor paths on a Bezier curve with a click ripple, sparkle bursts, travelling pulses along connectors.
- Stream raw RGB frames to `ffmpeg` (`-f rawvideo -pix_fmt rgb24`, libx264, crf 18, yuv420p) and use `multiprocessing.Pool.imap` with ordered chunks. Run long renders in the background with a log file and poll. Benchmark a few frames first, since speed depends on the machine.
- Test-render single key frames at chosen timestamps and look at them before the full render. Fix layout problems first, since a full render is the expensive step.
- Design defaults: one accent colour plus one or two supports on a dark gradient, a heading font plus a body font (check what is installed), large readable type, 5% safe margins, caption pill at the bottom, thin progress bar. Keep one idea per scene.

**Route C, generation tools** (image, video, music, voice) when connected: read the tool schemas, test one representative shot or asset when style is uncertain, then batch. Plan around per-call duration limits.

**Voice.** Use a user-supplied recording or a connected voice tool. If neither exists and no TTS package or offline engine is available, say so plainly and deliver on-screen text and captions instead, and offer to add a voice-over when the user can supply audio. Never imply synthesized narration exists when it does not.

**Synthesized audio (no library needed).** With numpy and scipy you can generate a lean music bed and SFX:
- Lock tempo to the runtime (for example 96 BPM gives 2.5 s bars, so 24 bars is exactly 60 s). Use a simple progression (pad of detuned sines, bass, plucked arpeggio), add kick from the first scene change and hats and claps later for an energy arc, and end on the tonic with a fade.
- SFX: filtered-noise whooshes centred on transitions with a left-to-right pan, short filtered-noise ticks for typing, pitch-dropping pops for elements appearing, inharmonic bell chimes for success moments, a low thud for impacts. Place every cue from the shared timeline constants.
- Master: soft-limit with `tanh`, peak about -1 dBFS, music well under the effects, quick fade in and a longer fade out. Measure with `ffmpeg -af volumedetect`. Say it is synthesized and not auditioned by ear if you could not listen.

## 5. Sound design and mixing

Plan audio by scene, then review across the whole timeline. Separate dialogue or voice-over, production sound, ambience, action SFX, designed transitions and music, and decide which layer leads at each moment. Place effects on the event they represent. Keep speech intelligible with music and effects beneath it, use silence deliberately, keep a continuous bed across segment joins, and let tails finish naturally. Avoid clipping and abrupt endings. State loudness-target compliance only if it was measured. If only a combined track exists, say there are no separate stems.

## 6. Voice-over and dialogue pipeline

Script, performance, recording or generation, edit and captions are one pipeline. Decide whether speech is narration, dialogue, interview or character voice. Preserve approved text and flag proposed rewrites. Generate or record the final read, measure it, then retime visuals or get approval for script cuts. Edit breaths and pauses naturally, align narration to picture by meaning and breath, keep voice settings consistent across sessions, and keep script, takes and captions synchronized. Do not add voice-over by default when music, natural sound or silence is stronger.

## 7. Edit and assemble

Inspect files and streams first (`ffprobe`). Use ffmpeg for trimming, reframing, concatenation, titles, subtitles, mixing and encoding. Check compatibility before stream-copy concatenation and re-encode when filters, accurate cuts or sync require it. Handle sources without audio. For long timelines keep an edit list (source ranges, order, titles, captions, transitions, audio cues), render segments or proxies for reliable review, keep frame size, frame rate, sample rate and codecs consistent, separate source, generated, intermediate and final media, and check joins for black frames, repeated frames, audio gaps and caption discontinuities.

## 8. Captions, text and accessibility

Treat captions as timed editorial content. Decide closed captions, dialogue-only subtitles, translated subtitles or burned-in on-screen text; a title card is not a caption. Use exact approved wording, check spelling, names, numbers, timing, line breaks, contrast, reading speed and safe margins, and never translate silently when verbatim was asked. Treat speech recognition as a draft only. Offer a sidecar SRT or WebVTT file when useful, with monotonic timestamps inside the runtime, and state which caption form is included. If ffmpeg lacks the subtitles filter, draw captions in the frames or ship the sidecar file.

## 9. Quality control

Review against the brief before delivery, using real inspection tools:
- File opens and plays; `ffprobe` confirms duration, dimensions, frame rate, codecs, and that both video and audio streams exist.
- Extract frames with `ffmpeg -ss <t> -i out.mp4 -frames:v 1` at each scene's key moment, and at the start, end and around transitions. Look for clipped or overlapping text, safe margins and legibility. A frame exactly at a wipe midpoint may be a solid colour by design, so also check just before and after.
- Audio: present where expected, balanced, no clipping (`volumedetect`), clean start and end, effects aligned to visuals.
- Captions and on-screen text accurate and timed; required scenes, dialogue and ending present; no accidental repetition or gaps.
- Say exactly what was checked. Do not claim a full-runtime review from a few frames, or claim you listened when you could only measure.

## 10. Deliver

Send the finished file(s) with clear names (use the file-delivery tool when available; do not paste long files). Give a short summary: format, runtime, aspect ratio, resolution, audio and caption status, and whether it is a final render, preview, separate clips or a plan. Disclose assumptions, tool limits and what is missing (for example no voice-over, synthesized audio not auditioned). Offer one concrete next step, such as a vertical 9:16 cut, a voice-over, or a different style. Provide source assets or project files if requested and actually available.

## Response patterns

- **Quick request:** one sentence of interpretation, then do it with sensible defaults. No production brief for a simple graphic, short animation or direct edit.
- **Complex production:** compact creative direction, structure, runtime strategy, audio approach and deliverables. Ask only blocking questions; otherwise state assumptions and begin.
- **Prompt-only request:** a clean copy-ready prompt with separate fields for visual direction, audio or music, spoken script and constraints. Do not claim the prompt produced media.
- **Long-form request:** confirm or infer target runtime and structure, build a chapter and scene map, continuity bible and batch plan, explain only real tool limits, and proceed with the maximum useful work.

**Production plan format:** creative direction; scene or shot plan with timings; visual assets and motion; audio plan; captions or on-screen text; deliverables and technical settings.

## Pitfalls learned in practice

- Run your own scripts without `python -I` when they import sibling modules; isolation drops the script directory from the path.
- Check fonts exist before designing around them, and use fallbacks.
- Test frames first, then render. Fix layout in test frames, not in the final render.
- Keep audio cues and visual events on one shared timeline file.
- Keep effects inside the screen edge and card grids centred (check left and right margins in the test frames).