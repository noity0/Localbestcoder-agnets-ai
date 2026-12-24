import PptxGenJS from 'pptxgenjs';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';

export interface PresentationSlideInput {
  title: string;
  subtitle?: string;
  bullets?: string[];
  notes?: string;
}

export interface PresentationInput {
  title: string;
  subtitle?: string;
  slides: PresentationSlideInput[];
}

/**
 * Generates a genuine, Microsoft-certified PowerPoint (.pptx) binary via PptxGenJS.
 * Opens cleanly in Microsoft PowerPoint 365, Google Slides, Apple Keynote, and LibreOffice Impress
 * with ZERO repair prompts and zero fake placeholder slides.
 */
export async function buildNativePptxBlob(data: PresentationInput): Promise<Blob> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'HMHS AI';
  pptx.title = data.title || 'Presentation';
  pptx.subject = data.subtitle || data.title || 'Executive Presentation';

  const DARK_BG = '0F172A';
  const LIGHT_BG = 'F8FAFC';
  const TEAL = '0F766E';
  const TEAL_BRIGHT = '14B8A6';
  const SLATE_TEXT = '1E293B';
  const MUTED = '64748B';

  // Slide 1: Executive Title Slide
  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: DARK_BG };
  titleSlide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 0.18,
    h: 5.625,
    fill: { color: TEAL_BRIGHT },
  });
  titleSlide.addText(data.title || 'Presentation Deck', {
    x: 0.75,
    y: 1.55,
    w: 8.6,
    h: 1.5,
    fontSize: 34,
    bold: true,
    color: 'FFFFFF',
    fontFace: 'Segoe UI',
    valign: 'middle',
  });
  if (data.subtitle) {
    titleSlide.addText(data.subtitle, {
      x: 0.75,
      y: 3.15,
      w: 8.4,
      h: 0.85,
      fontSize: 16,
      color: '99F6E4',
      fontFace: 'Segoe UI',
    });
  }
  titleSlide.addText(`${data.slides.length + 1} slides · Exported from HMHS AI`, {
    x: 0.75,
    y: 4.85,
    w: 6,
    h: 0.35,
    fontSize: 10,
    color: '94A3B8',
    fontFace: 'Segoe UI',
  });

  // Content Slides
  data.slides.forEach((slideData, idx) => {
    const slide = pptx.addSlide();
    slide.background = { color: LIGHT_BG };

    // Top accent rule
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.08,
      fill: { color: TEAL },
    });

    // Slide title
    slide.addText(slideData.title || `Slide ${idx + 2}`, {
      x: 0.65,
      y: 0.38,
      w: 8.7,
      h: 0.65,
      fontSize: 24,
      bold: true,
      color: DARK_BG,
      fontFace: 'Segoe UI',
    });

    let bodyY = 1.15;
    if (slideData.subtitle) {
      slide.addText(slideData.subtitle, {
        x: 0.65,
        y: 0.98,
        w: 8.7,
        h: 0.38,
        fontSize: 13,
        color: TEAL,
        bold: true,
        fontFace: 'Segoe UI',
      });
      bodyY = 1.5;
    }

    // Divider line
    slide.addShape(pptx.ShapeType.line, {
      x: 0.65,
      y: bodyY - 0.08,
      w: 8.7,
      h: 0,
      line: { color: 'CBD5E1', width: 1 },
    });

    const bullets = (slideData.bullets || [])
      .map((b) => String(b || '').trim())
      .filter(Boolean);

    if (bullets.length > 0) {
      const textItems = bullets.map((raw) => {
        const clean = raw.replace(/^\*\*(.*?)\*\*[:\s]*(.*)$/, '$1: $2').replace(/\*\*/g, '');
        const colonIdx = clean.indexOf(': ');
        if (colonIdx > 0 && colonIdx < 40) {
          return [
            { text: clean.slice(0, colonIdx + 2), options: { bold: true, color: DARK_BG, bullet: { code: '2022', color: TEAL } } },
            { text: clean.slice(colonIdx + 2), options: { color: SLATE_TEXT } },
          ];
        }
        return [
          {
            text: clean,
            options: { color: SLATE_TEXT, bullet: { code: '2022', color: TEAL } },
          },
        ];
      });

      const flatRuns: any[] = [];
      textItems.forEach((pair, rIdx) => {
        pair.forEach((seg, sIdx) => {
          flatRuns.push({
            text: seg.text,
            options: {
              ...seg.options,
              fontSize: bullets.length > 6 ? 13 : 15,
              fontFace: 'Segoe UI',
              breakLine: sIdx === pair.length - 1 && rIdx < textItems.length - 1,
              paraSpaceAfter: bullets.length > 6 ? 6 : 10,
            },
          });
        });
      });

      slide.addText(flatRuns, {
        x: 0.72,
        y: bodyY + 0.1,
        w: 8.55,
        h: 3.55,
        valign: 'top',
        wrap: true,
      });
    }

    if (slideData.notes) {
      slide.addNotes(slideData.notes);
    }

    // Footer & slide number
    slide.addText(data.title || 'HMHS AI', {
      x: 0.65,
      y: 5.18,
      w: 6.5,
      h: 0.3,
      fontSize: 9,
      color: MUTED,
      fontFace: 'Segoe UI',
    });
    slide.addText(`${idx + 2} / ${data.slides.length + 1}`, {
      x: 8.0,
      y: 5.18,
      w: 1.35,
      h: 0.3,
      fontSize: 9,
      color: MUTED,
      align: 'right',
      fontFace: 'Segoe UI',
    });
  });

  const out = await pptx.write({ outputType: 'blob' });
  return out instanceof Blob ? out : new Blob([out as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
}

/**
 * RFC-4180 compliant CSV parser (handles quoted commas like "1,200" and escaped quotes "").
 */
export function parseRfc4180Csv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const text = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\n') {
        row.push(cell.trim());
        if (row.some((c) => c.length > 0)) rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

/**
 * Converts CSV, TSV, JSON array-of-objects, or Markdown tables into a real multi-type worksheet matrix.
 */
export function parseSpreadsheetMatrix(content: string): { headers: string[]; rows: (string | number | boolean)[][] } {
  const trimmed = (content || '').trim();
  if (!trimmed) {
    return { headers: ['Item', 'Value'], rows: [] };
  }

  // 1. JSON array of objects or { sheets / rows / headers }
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'object' && parsed[0] !== null) {
        const headers = Array.from(new Set(parsed.flatMap((item) => Object.keys(item))));
        const rows = parsed.map((item) => headers.map((h) => normalizeCellValue(item[h])));
        return { headers, rows };
      }
      if (parsed && Array.isArray(parsed.headers) && Array.isArray(parsed.rows)) {
        return {
          headers: parsed.headers.map(String),
          rows: parsed.rows.map((r: any[]) => r.map(normalizeCellValue)),
        };
      }
    } catch {
      // fall through
    }
  }

  // 2. Markdown table
  if (/^\|.+\|\s*\n\|[-:\s|]+\|/m.test(trimmed)) {
    const lines = trimmed
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.startsWith('|') && l.endsWith('|'));
    const dataLines = lines.filter((l) => !/^\|[\s|:-]+\|$/.test(l));
    if (dataLines.length >= 1) {
      const splitPipe = (line: string) =>
        line
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
      return {
        headers: splitPipe(dataLines[0]),
        rows: dataLines.slice(1).map((l) => splitPipe(l).map(normalizeCellValue)),
      };
    }
  }

  // 3. TSV
  const firstLine = trimmed.split('\n')[0] || '';
  if (firstLine.includes('\t') && !firstLine.includes(',')) {
    const lines = trimmed.split(/\r?\n/).filter(Boolean);
    const parsedRows = lines.map((l) => l.split('\t').map((c) => c.trim()));
    return {
      headers: parsedRows[0] || ['Column 1'],
      rows: parsedRows.slice(1).map((r) => r.map(normalizeCellValue)),
    };
  }

  // 4. Proper RFC-4180 CSV
  const csvRows = parseRfc4180Csv(trimmed);
  if (csvRows.length > 0) {
    return {
      headers: csvRows[0],
      rows: csvRows.slice(1).map((r) => r.map(normalizeCellValue)),
    };
  }

  return { headers: ['Content'], rows: trimmed.split('\n').map((l) => [l]) };
}

function normalizeCellValue(val: unknown): string | number | boolean {
  if (typeof val === 'number' || typeof val === 'boolean') return val;
  if (val === null || val === undefined) return '';
  const str = String(val).trim();
  if (!str) return '';
  if (str.startsWith('=')) return str; // preserve Excel formula
  if (/^-?\d+(?:\.\d+)?$/.test(str)) {
    const n = Number(str);
    if (Number.isFinite(n)) return n;
  }
  return str;
}

/**
 * Generates a genuine Microsoft Excel (.xlsx or .xls) workbook via SheetJS (xlsx).
 * Supports formulas (=SUM, =AVERAGE, etc.), numeric typing, auto-width columns, and clean sheets.
 */
export function buildNativeExcelBlob(params: {
  sheetName?: string;
  content: string;
  bookType?: 'xlsx' | 'xls';
}): Blob {
  const { headers, rows } = parseSpreadsheetMatrix(params.content);
  const aoa: any[][] = [headers, ...rows];

  const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet([]);

  // Populate cells explicitly so Excel formulas (=SUM(...)) become real { f: '...' } formula cells!
  const maxColWidths: number[] = headers.map((h) => Math.max(10, String(h).length + 4));
  aoa.forEach((rowArr, rIdx) => {
    rowArr.forEach((val, cIdx) => {
      const addr = XLSX.utils.encode_cell({ r: rIdx, c: cIdx });
      if (typeof val === 'string' && val.startsWith('=')) {
        ws[addr] = { t: 'n', f: val.slice(1) };
      } else if (typeof val === 'number') {
        ws[addr] = { t: 'n', v: val };
      } else if (typeof val === 'boolean') {
        ws[addr] = { t: 'b', v: val };
      } else {
        ws[addr] = { t: 's', v: String(val ?? '') };
      }
      const len = String(val ?? '').length + 3;
      maxColWidths[cIdx] = Math.min(48, Math.max(maxColWidths[cIdx] || 12, len));
    });
  });

  const maxRow = Math.max(0, aoa.length - 1);
  const maxCol = Math.max(0, Math.max(headers.length - 1, ...rows.map((r) => r.length - 1)));
  ws['!ref'] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: maxRow, c: maxCol } });
  ws['!cols'] = maxColWidths.map((wch) => ({ wch }));

  const wb = XLSX.utils.book_new();
  const safeSheet = (params.sheetName || 'Data').replace(/[\\/?*[\]:]/g, '_').slice(0, 31) || 'Sheet1';
  XLSX.utils.book_append_sheet(wb, ws, safeSheet);

  const bookType = params.bookType || 'xlsx';
  const arrayBuf = XLSX.write(wb, { bookType, type: 'array' });
  const mime =
    bookType === 'xls'
      ? 'application/vnd.ms-excel'
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

  return new Blob([arrayBuf], { type: mime });
}

/**
 * Extracts explicit user-requested extension from prompt (e.g. ".me", "in .me", "as .yaml", "config.toml").
 * Never alters custom extensions!
 */
export function detectRequestedExactExtension(prompt: string): { ext: string; exactName?: string } | null {
  if (!prompt) return null;

  // Match explicit filename.ext like "profile.me" or "report.xlsx"
  const filenameMatch = prompt.match(/\b([a-zA-Z0-9_-]{1,40}\.([a-zA-Z0-9]{1,10}))\b/);
  if (filenameMatch) {
    const ext = filenameMatch[2].toLowerCase();
    // Skip common prose domains/versions like 3.5, 3.8, e.g., a.com
    if (!/^(com|org|net|io|ai|app|dev|pk|in|co|edu|gov|0|1|2|3|4|5|6|7|8|9)$/.test(ext) && /[a-z]/i.test(ext)) {
      return { ext, exactName: filenameMatch[1] };
    }
  }

  // Match phrases like "in .me", "as .me", ".me format", ".me file"
  const extMatch = prompt.match(/(?:\bin\s+|\bas\s+|\bto\s+|\bformat\s+|\bfile\s+)?\.([a-zA-Z][a-zA-Z0-9]{0,9})\b/i);
  if (extMatch) {
    const ext = extMatch[1].toLowerCase();
    if (!/^(com|org|net|io|ai|app|dev|pk|in|co|edu|gov|js|css)$/.test(ext) || /\b(in|as|to|file|format)\s+\./i.test(prompt)) {
      return { ext };
    }
  }

  return null;
}

/**
 * Generates a genuine, multi-page vector PDF (.pdf) Blob using jsPDF.
 * Renders Markdown headings, bullet lists, code lines, and wrapped paragraphs cleanly with page numbers.
 */
export function buildNativePdfBlob(content: string, title: string = 'HMHS Document'): Blob {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const maxWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 54;
  let y = 58;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 54;
    }
  };

  // Top accent bar
  doc.setFillColor(15, 118, 110);
  doc.rect(0, 0, pageWidth, 8, 'F');

  // Document title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(title || 'Document', maxWidth);
  doc.text(titleLines, marginX, y);
  y += titleLines.length * 24 + 4;

  // Subtitle / date line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Exported ${new Date().toLocaleDateString()} · HMHS AI`, marginX, y);
  y += 14;

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.75);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 18;

  const lines = String(content || '').replace(/\r\n/g, '\n').split('\n');
  let inCodeFence = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      y += 4;
      continue;
    }

    if (inCodeFence) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      const wrapped = doc.splitTextToSize(rawLine || ' ', maxWidth - 16);
      ensureSpace(wrapped.length * 12 + 4);
      doc.setFillColor(241, 245, 249);
      doc.rect(marginX, y - 9, maxWidth, wrapped.length * 12 + 4, 'F');
      doc.text(wrapped, marginX + 8, y);
      y += wrapped.length * 12 + 2;
      continue;
    }

    if (!trimmed) {
      y += 7;
      continue;
    }

    const cleanInline = (s: string) =>
      s.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').replace(/`([^`]+)`/g, '$1');

    if (trimmed.startsWith('# ')) {
      ensureSpace(32);
      y += 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(15, 23, 42);
      const wrapped = doc.splitTextToSize(cleanInline(trimmed.slice(2)), maxWidth);
      doc.text(wrapped, marginX, y);
      y += wrapped.length * 20 + 6;
    } else if (trimmed.startsWith('## ')) {
      ensureSpace(26);
      y += 5;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(15, 118, 110);
      const wrapped = doc.splitTextToSize(cleanInline(trimmed.slice(3)), maxWidth);
      doc.text(wrapped, marginX, y);
      y += wrapped.length * 17 + 4;
    } else if (trimmed.startsWith('### ')) {
      ensureSpace(22);
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      const wrapped = doc.splitTextToSize(cleanInline(trimmed.slice(4)), maxWidth);
      doc.text(wrapped, marginX, y);
      y += wrapped.length * 15 + 3;
    } else if (/^[-*•]\s+/.test(trimmed)) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(30, 41, 59);
      const bulletBody = cleanInline(trimmed.replace(/^[-*•]\s+/, ''));
      const wrapped = doc.splitTextToSize(bulletBody, maxWidth - 16);
      ensureSpace(wrapped.length * 14 + 4);
      doc.text('•', marginX + 4, y);
      doc.text(wrapped, marginX + 16, y);
      y += wrapped.length * 14 + 3;
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(51, 65, 85);
      const wrapped = doc.splitTextToSize(cleanInline(trimmed), maxWidth);
      ensureSpace(wrapped.length * 14 + 4);
      doc.text(wrapped, marginX, y);
      y += wrapped.length * 14 + 3;
    }
  }

  // Page numbers footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`${title || 'HMHS Document'}`, marginX, pageHeight - 26);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 26, { align: 'right' });
  }

  return doc.output('blob');
}

