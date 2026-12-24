import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import JSZip from 'jszip';
import type { GoogleGenAI } from '@google/genai';

export const UPLOAD_DIR = '/tmp/hmhs_uploads';
export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024; // 100 MB
const FILE_TTL_MS = 60 * 60 * 1000; // 60 minutes
const MAX_EXTRACTED_TEXT_CHARS = 120_000;

export type AttachmentCategory =
  | 'image'
  | 'video'
  | 'audio'
  | 'pdf'
  | 'document'
  | 'code'
  | 'archive'
  | 'other';

export type VideoAnalysisPreset =
  | 'full_astra'
  | 'timestamps'
  | 'transcript'
  | 'ocr_ui'
  | 'critique'
  | 'qa';

export interface StoredAttachmentRecord {
  id: string;
  diskPath: string;
  originalName: string;
  mimeType: string;
  category: AttachmentCategory;
  size: number;
  createdAt: number;
  geminiFileUri?: string;
  geminiFileName?: string;
  extractedText?: string;
}

const storedAttachments = new Map<string, StoredAttachmentRecord>();

export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export function createSafeUploadId(): string {
  return `att_${Date.now()}_${crypto.randomBytes(6).toString('hex')}`;
}

export function getStoredAttachment(id: string): StoredAttachmentRecord | undefined {
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) return undefined;
  return storedAttachments.get(id);
}

export function registerStoredAttachment(record: StoredAttachmentRecord) {
  storedAttachments.set(record.id, record);
}

export async function removeStoredAttachment(id: string, ai?: GoogleGenAI): Promise<boolean> {
  const rec = getStoredAttachment(id);
  if (!rec) return false;
  storedAttachments.delete(id);
  try {
    if (rec.diskPath && fs.existsSync(rec.diskPath)) {
      fs.unlinkSync(rec.diskPath);
    }
  } catch {
    // ignore cleanup errors
  }
  if (ai && rec.geminiFileName) {
    try {
      await ai.files.delete({ name: rec.geminiFileName });
    } catch {
      // ignore upstream expiry/deletion errors
    }
  }
  return true;
}

export function startAttachmentCleanupLoop() {
  const interval = setInterval(() => {
    const now = Date.now();
    for (const [id, rec] of storedAttachments.entries()) {
      if (now - rec.createdAt > FILE_TTL_MS) {
        storedAttachments.delete(id);
        try {
          if (rec.diskPath && fs.existsSync(rec.diskPath)) {
            fs.unlinkSync(rec.diskPath);
          }
        } catch {
          // ignore
        }
      }
    }
  }, 10 * 60 * 1000);
  interval.unref?.();
}

const EXT_TO_MIME: Record<string, string> = {
  // Video
  mp4: 'video/mp4',
  m4v: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  mkv: 'video/x-matroska',
  avi: 'video/x-msvideo',
  ogv: 'video/ogg',
  '3gp': 'video/3gpp',
  wmv: 'video/x-ms-wmv',
  flv: 'video/x-flv',
  // Audio
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  ogg: 'audio/ogg',
  flac: 'audio/flac',
  aac: 'audio/aac',
  // Images
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
  svg: 'image/svg+xml',
  // Documents & Office
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  xls: 'application/vnd.ms-excel',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  zip: 'application/zip',
  // Text / Data / Code / Custom
  txt: 'text/plain',
  md: 'text/markdown',
  me: 'text/plain',
  csv: 'text/csv',
  tsv: 'text/tab-separated-values',
  json: 'application/json',
  xml: 'application/xml',
  yaml: 'text/yaml',
  yml: 'text/yaml',
  toml: 'text/plain',
  ini: 'text/plain',
  cfg: 'text/plain',
  conf: 'text/plain',
  env: 'text/plain',
  log: 'text/plain',
  sql: 'text/plain',
  html: 'text/html',
  htm: 'text/html',
  css: 'text/css',
  js: 'text/javascript',
  mjs: 'text/javascript',
  cjs: 'text/javascript',
  jsx: 'text/plain',
  ts: 'text/plain',
  tsx: 'text/plain',
  py: 'text/x-python',
  java: 'text/plain',
  c: 'text/plain',
  cpp: 'text/plain',
  h: 'text/plain',
  hpp: 'text/plain',
  cs: 'text/plain',
  go: 'text/plain',
  rs: 'text/plain',
  php: 'text/plain',
  rb: 'text/plain',
  swift: 'text/plain',
  kt: 'text/plain',
  sh: 'text/plain',
  bash: 'text/plain',
  ps1: 'text/plain',
  bat: 'text/plain',
  cmd: 'text/plain',
  r: 'text/plain',
  tex: 'text/plain',
  srt: 'text/plain',
  vtt: 'text/plain',
  ics: 'text/calendar',
  vcf: 'text/vcard',
};

const TEXT_EXTENSIONS = new Set([
  'txt', 'md', 'me', 'csv', 'tsv', 'json', 'xml', 'yaml', 'yml', 'toml', 'ini', 'cfg', 'conf',
  'env', 'log', 'sql', 'html', 'htm', 'css', 'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'py',
  'java', 'c', 'cpp', 'h', 'hpp', 'cs', 'go', 'rs', 'php', 'rb', 'swift', 'kt', 'sh', 'bash',
  'ps1', 'bat', 'cmd', 'r', 'tex', 'srt', 'vtt', 'ics', 'vcf', 'svg', 'readme', 'license',
]);

const CODE_EXTENSIONS = new Set([
  'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'py', 'java', 'c', 'cpp', 'h', 'hpp', 'cs', 'go',
  'rs', 'php', 'rb', 'swift', 'kt', 'sh', 'bash', 'ps1', 'bat', 'cmd', 'sql', 'html', 'htm',
  'css', 'r', 'tex',
]);

const GEMINI_INLINE_VIDEO_MIMES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/x-msvideo',
  'video/x-flv',
  'video/mpeg',
  'video/3gpp',
  'video/x-ms-wmv',
  'video/ogg',
  'video/x-matroska',
]);

export function normalizeMimeType(filename: string, rawMime?: string): string {
  const ext = path.extname(filename || '').toLowerCase().replace(/^\./, '');
  const cleanRaw = (rawMime || '').split(';')[0].trim().toLowerCase();

  if (ext && EXT_TO_MIME[ext]) {
    if (!cleanRaw || cleanRaw === 'application/octet-stream' || cleanRaw === 'binary/octet-stream') {
      return EXT_TO_MIME[ext];
    }
    if (cleanRaw.startsWith('video/') || cleanRaw.startsWith('audio/') || cleanRaw.startsWith('image/')) {
      return cleanRaw;
    }
    return EXT_TO_MIME[ext];
  }
  return cleanRaw || 'application/octet-stream';
}

export function classifyCategory(filename: string, mimeType: string): AttachmentCategory {
  const ext = path.extname(filename || '').toLowerCase().replace(/^\./, '');
  if (mimeType.startsWith('image/') && ext !== 'svg') return 'image';
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('audio/')) return 'audio';
  if (mimeType === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (ext === 'zip' || mimeType === 'application/zip') return 'archive';
  if (CODE_EXTENSIONS.has(ext)) return 'code';
  if (['docx', 'xlsx', 'xls', 'pptx', 'csv', 'tsv', 'md', 'me', 'txt', 'json', 'yaml', 'yml', 'xml', 'log', 'rtf'].includes(ext)) {
    return 'document';
  }
  if (TEXT_EXTENSIONS.has(ext) || mimeType.startsWith('text/')) return 'document';
  return 'other';
}

export function isGeminiInlineSupported(mimeType: string): boolean {
  if (mimeType.startsWith('image/') && mimeType !== 'image/svg+xml') return true;
  if (mimeType.startsWith('audio/')) return true;
  if (GEMINI_INLINE_VIDEO_MIMES.has(mimeType)) return true;
  if (mimeType === 'application/pdf') return true;
  return false;
}

export async function extractReadableTextFromDisk(
  diskPath: string,
  originalName: string,
  mimeType: string
): Promise<string | undefined> {
  const ext = path.extname(originalName || '').toLowerCase().replace(/^\./, '');

  // Office OpenXML & ZIP extraction via JSZip
  if (['docx', 'pptx', 'xlsx', 'zip'].includes(ext)) {
    try {
      const buf = fs.readFileSync(diskPath);
      const zip = await JSZip.loadAsync(buf);
      const stripXml = (xml: string) =>
        xml
          .replace(/<w:p[^>]*>/gi, '\n')
          .replace(/<a:p[^>]*>/gi, '\n')
          .replace(/<row[^>]*>/gi, '\n')
          .replace(/<c[^>]*>/gi, ' | ')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .replace(/[ \t]+/g, ' ')
          .replace(/\n\s*\n+/g, '\n')
          .trim();

      if (ext === 'docx') {
        const docXml = await zip.file('word/document.xml')?.async('string');
        return docXml ? stripXml(docXml).slice(0, MAX_EXTRACTED_TEXT_CHARS) : undefined;
      }

      if (ext === 'pptx') {
        const slideFiles = Object.keys(zip.files)
          .filter((f) => /^ppt\/slides\/slide\d+\.xml$/i.test(f))
          .sort((a, b) => {
            const na = parseInt(a.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
            const nb = parseInt(b.match(/slide(\d+)\.xml/i)?.[1] || '0', 10);
            return na - nb;
          });
        const chunks: string[] = [];
        for (const sf of slideFiles.slice(0, 40)) {
          const xml = await zip.file(sf)?.async('string');
          if (xml) {
            const idx = sf.match(/slide(\d+)\.xml/i)?.[1] || '?';
            chunks.push(`--- Slide ${idx} ---\n${stripXml(xml)}`);
          }
        }
        return chunks.join('\n\n').slice(0, MAX_EXTRACTED_TEXT_CHARS) || undefined;
      }

      if (ext === 'xlsx') {
        const sharedXml = await zip.file('xl/sharedStrings.xml')?.async('string');
        const sharedStrings: string[] = [];
        if (sharedXml) {
          const matches = sharedXml.matchAll(/<si[^>]*>([\s\S]*?)<\/si>/gi);
          for (const m of matches) {
            const txt = m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
            sharedStrings.push(txt);
          }
        }
        const sheetFiles = Object.keys(zip.files)
          .filter((f) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(f))
          .sort();
        const chunks: string[] = [];
        for (const sf of sheetFiles.slice(0, 10)) {
          const xml = await zip.file(sf)?.async('string');
          if (!xml) continue;
          const rows: string[] = [];
          const rowMatches = xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/gi);
          let rowCount = 0;
          for (const rm of rowMatches) {
            if (rowCount++ > 250) {
              rows.push('... (truncated after 250 rows)');
              break;
            }
            const cells: string[] = [];
            const cellMatches = rm[1].matchAll(/<c\b([^>]*)>([\s\S]*?)<\/c>/gi);
            for (const cm of cellMatches) {
              const attrs = cm[1] || '';
              const body = cm[2] || '';
              const tAttr = attrs.match(/\bt="([^"]+)"/i)?.[1];
              if (tAttr === 's') {
                const idx = parseInt(body.match(/<v>(\d+)<\/v>/i)?.[1] || '-1', 10);
                cells.push(sharedStrings[idx] ?? '');
              } else if (tAttr === 'inlineStr') {
                cells.push(body.replace(/<[^>]+>/g, ''));
              } else {
                cells.push(body.match(/<v>([^<]*)<\/v>/i)?.[1] || '');
              }
            }
            if (cells.some((c) => c.trim())) rows.push(cells.join(' | '));
          }
          chunks.push(`--- Sheet (${path.basename(sf)}) ---\n${rows.join('\n')}`);
        }
        return chunks.join('\n\n').slice(0, MAX_EXTRACTED_TEXT_CHARS) || undefined;
      }

      if (ext === 'zip') {
        const entries = Object.keys(zip.files).filter((k) => !zip.files[k].dir);
        const lines: string[] = [`ZIP Archive Contents (${entries.length} files):`];
        for (const entry of entries.slice(0, 80)) {
          lines.push(`- ${entry}`);
        }
        let previewBudget = 20_000;
        for (const entry of entries.slice(0, 10)) {
          const entryExt = path.extname(entry).toLowerCase().replace(/^\./, '');
          if (TEXT_EXTENSIONS.has(entryExt) && previewBudget > 500) {
            const txt = await zip.file(entry)?.async('string');
            if (txt) {
              const slice = txt.slice(0, Math.min(4000, previewBudget));
              previewBudget -= slice.length;
              lines.push(`\n=== ${entry} ===\n${slice}`);
            }
          }
        }
        return lines.join('\n').slice(0, MAX_EXTRACTED_TEXT_CHARS);
      }
    } catch {
      return undefined;
    }
  }

  // Plain text / code / CSV / JSON / Markdown / custom extension (e.g. .me)
  if (TEXT_EXTENSIONS.has(ext) || mimeType.startsWith('text/') || mimeType === 'application/json' || mimeType === 'application/xml') {
    try {
      const content = fs.readFileSync(diskPath, 'utf8');
      if (content.includes('\u0000')) return undefined; // binary guard
      return content.slice(0, MAX_EXTRACTED_TEXT_CHARS);
    } catch {
      return undefined;
    }
  }

  // Unknown custom extension? Check first 2KB to see if UTF-8 readable text
  try {
    const fd = fs.openSync(diskPath, 'r');
    const sample = Buffer.alloc(2048);
    const bytesRead = fs.readSync(fd, sample, 0, 2048, 0);
    fs.closeSync(fd);
    const hasNull = sample.subarray(0, bytesRead).includes(0);
    if (!hasNull && bytesRead > 0) {
      return fs.readFileSync(diskPath, 'utf8').slice(0, MAX_EXTRACTED_TEXT_CHARS);
    }
  } catch {
    // ignore binary files
  }

  return undefined;
}

export async function uploadToGeminiFilesAndWait(
  ai: GoogleGenAI,
  diskPath: string,
  mimeType: string,
  displayName: string,
  maxWaitMs = 90_000
): Promise<{ uri: string; name: string }> {
  const uploaded = await ai.files.upload({
    file: diskPath,
    config: {
      mimeType,
      displayName: displayName.slice(0, 120),
    },
  });

  if (!uploaded?.name) {
    throw new Error('Gemini Files API did not return a file identifier.');
  }

  const start = Date.now();
  let current: any = uploaded;
  while (current.state === 'PROCESSING') {
    if (Date.now() - start > maxWaitMs) {
      throw new Error('Video processing timed out on Gemini Files API. Please retry with a shorter clip.');
    }
    await new Promise((r) => setTimeout(r, 2000));
    current = await ai.files.get({ name: uploaded.name });
  }

  if (current.state === 'FAILED') {
    throw new Error(current?.error?.message || 'Gemini Files API failed to process this video/media file.');
  }

  if (!current.uri) {
    throw new Error('Gemini Files API did not return a playable file URI.');
  }

  return { uri: current.uri, name: current.name };
}

export function buildAstraVideoAnalysisPrompt(
  userQuestion: string,
  preset: VideoAnalysisPreset = 'full_astra',
  fileName?: string,
  durationHint?: number
): string {
  const metaLine = [
    fileName ? `File: ${fileName}` : '',
    durationHint ? `Duration: ${formatSeconds(durationHint)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const header = `[MULTIMODAL VIDEO ANALYSIS MODE — GPT-6.3 ASTRA STYLE DEEP INSPECTION${metaLine ? ` · ${metaLine}` : ''}]`;

  const presetInstructions: Record<VideoAnalysisPreset, string> = {
    full_astra: `Deliver a razor-sharp, structured deep video analysis covering EVERY observable detail directly from the video frames and audio (zero invented facts):
1. **Executive Overview** — Subject, setting, core narrative/purpose, tone, pacing, and key takeaway in 2–4 crisp lines.
2. **Timestamped Scene-by-Scene Timeline** — Markdown table with columns \`Timestamp\`, \`Visual Action & Camera\`, \`Audio / Dialogue\`, \`On-Screen Text / UI\`. Log every significant cut, motion event, and scene change (\`[MM:SS – MM:SS]\`).
3. **Spoken Audio, Dialogue & Sound Design** — Accurate timestamped transcript or summary of speech, music mood, SFX, and pacing cues (state explicitly if the video has no audible speech).
4. **On-Screen Text, OCR & Key Elements** — Exact visible captions, UI labels, numbers, code, logos, or objects observed.
5. **Cinematography, Motion & Quality Critique** — Framing, lighting, color balance, camera stability, hook strength (first 3 seconds), edit rhythm, and clear retention/quality recommendations.
6. **Direct Answer & Next Steps** — Directly answer the user's question with concrete actionable improvements.`,
    timestamps: `Focus primarily on a detailed **Timestamped Scene-by-Scene Timeline** (\`[MM:SS – MM:SS]\` markdown table): every cut, event, object interaction, movement, camera shift, transition, and key moment.`,
    transcript: `Focus primarily on **Audio & Spoken Transcript Extraction**: transcribe/translate speech faithfully with \`[MM:SS]\` speaker/segment markers, note background music/SFX/silence cues, and summarize key points cleanly. State clearly if the clip is silent or has no dialogue.`,
    ocr_ui: `Focus primarily on **Frame OCR, On-Screen Text & UI/Code Inspection**: list every visible text block, caption, label, button, number, brand, chart value, or code snippet with exact \`[MM:SS]\` timestamps and note any typos, readability issues, or UI bugs.`,
    critique: `Focus primarily on **Director-Level Visual, Editing & Retention Critique**: evaluate opening 3s hook, lighting, framing, composition, stabilization, pacing, transitions, audio mix, caption legibility, and give prioritized edits by timestamp.`,
    qa: `Answer the user's specific question about the video directly and accurately using exact \`[MM:SS]\` visual/audio evidence observed in the video. Never invent events not visible or audible.`,
  };

  const directive = presetInstructions[preset] || presetInstructions.full_astra;
  const userQuery = userQuestion?.trim()
    ? `User Request:\n${userQuestion.trim()}`
    : 'User Request:\nAnalyze this entire video thoroughly with exact timestamps, audio, text, and insights.';

  return `${header}\n\n${directive}\n\nStrict grounding rules:\n- Report ONLY what is genuinely visible or audible in the attached video.\n- Match the user's language mix naturally (e.g. Roman Urdu/English blend if requested).\n\n${userQuery}`;
}

export function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
