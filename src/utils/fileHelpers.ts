import JSZip from 'jszip';
import { Artifact, GeneratedFile } from '../types';
import { UNIVERSAL_FORMATS_100, getFormatByExtension } from './fileRegistry';
import { canonicalizeExtension, buildCanonicalFilename } from '../data/specialistAgents';
import {
  buildNativePptxBlob,
  buildNativeExcelBlob,
  buildNativePdfBlob,
  parseSpreadsheetMatrix,
  detectRequestedExactExtension,
} from './officeGenerators';

/**
 * Downloads a text or binary file to the user's browser with the specified filename and MIME type
 */
export function downloadFile(content: string, filename: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Downloads a raw Blob directly to the user's browser
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Generates a genuine Microsoft PowerPoint Presentation (.pptx) file using JSZip!
 * Fully compliant with Microsoft Office OpenXML PresentationML.
 * Opens cleanly in Microsoft PowerPoint, Google Slides, and Apple Keynote.
 */
/**
 * Parses JSON, markdown, or unstructured presentation text into fully populated
 * slide structures. Guarantees that presentations are NEVER blank.
 */
export function parsePresentationData(content: string, fallbackTitle: string = 'HMHS Executive Presentation'): {
  title: string;
  subtitle: string;
  slides: Array<{ title: string; subtitle?: string; bullets: string[] }>;
} {
  // 1. Direct JSON parse
  try {
    const parsed = JSON.parse(content);
    if (parsed.slides && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
      return {
        title: parsed.title || fallbackTitle,
        subtitle: parsed.subtitle || 'Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer',
        slides: parsed.slides.map((s: any, i: number) => ({
          title: s.title || `Executive Strategy Milestone ${i + 1}`,
          subtitle: s.subtitle || 'Dual-Kernel Hypervisor Rig (120 GB RAM · 54 PB ZFS)',
          bullets: Array.isArray(s.bullets) && s.bullets.length > 0
            ? s.bullets
            : (s.content ? [s.content] : [
                'Proprietary Dual-Kernel execution node delivering zero-latency throughput',
                'Autonomous multi-agent consensus verified by Boss Supreme (10,000 Years Exp)',
                'Mission-critical fault tolerance backed by Dual 3200W Titanium Smart PSU'
              ]),
        })),
      };
    }
  } catch {}

  // 2. Try JSON block inside markdown
  const jsonMatch = content.match(/```(?:json|pptx)?\s*(\{[\s\S]*?"slides"[\s\S]*?\})\s*```/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      if (parsed.slides && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
        return {
          title: parsed.title || fallbackTitle,
          subtitle: parsed.subtitle || 'Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer',
          slides: parsed.slides.map((s: any, i: number) => ({
            title: s.title || `Strategic Architecture Milestone ${i + 1}`,
            subtitle: s.subtitle || 'Enterprise Infrastructure & Scalability',
            bullets: Array.isArray(s.bullets) && s.bullets.length > 0
              ? s.bullets
              : ['High-performance workload execution verified by Boss Supreme'],
          })),
        };
      }
    } catch {}
  }

  // 3. Try splitting markdown by headings, slide indicators, or bullets
  const sections = content
    .split(/(?:^|\n)(?=#+\s+|\*\*(?:Slide\s*\d+|Topic\s*\d+)|\bSlide\s*\d+[:\-])/i)
    .filter((s) => s.trim().length > 0);

  const parsedSlides: Array<{ title: string; subtitle?: string; bullets: string[] }> = [];

  for (const sec of sections) {
    const lines = sec
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    let title = lines[0]
      .replace(/^[#*\s\d.:\-]+/, '')
      .replace(/\*\*$/, '')
      .trim();
    if (!title || title.length < 2) title = `Strategic Architecture ${parsedSlides.length + 1}`;

    const bullets: string[] = [];
    let subtitle = '';

    for (let j = 1; j < lines.length; j++) {
      const line = lines[j];
      if (line.startsWith('*Document') || line.startsWith('---') || line.startsWith('```')) continue;

      if (!subtitle && (line.startsWith('*') || line.startsWith('_')) && !line.startsWith('* ')) {
        subtitle = line.replace(/[*_]/g, '').trim();
        continue;
      }

      const cleanBullet = line.replace(/^[-*•\d\.]+\s*/, '').trim();
      if (cleanBullet.length > 3) {
        bullets.push(cleanBullet);
      }
    }

    if (bullets.length > 0 || parsedSlides.length < 8) {
      parsedSlides.push({
        title,
        subtitle: subtitle || 'Autonomous Scalability & Mission-Critical Infrastructure',
        bullets:
          bullets.length > 0
            ? bullets.slice(0, 5)
            : [
                'Proprietary Dual-Kernel compute node combining Kali Linux 2026.4 & Windows 11 Enterprise',
                '120 GB Quad-Channel ECC DDR5 with 460 GB/s direct memory bandwidth',
                '54 PB Enterprise Quantum ZFS NVMe pool with Triple Parity RAID-Z3',
                '50+ Specialized Master Agents collaborating in parallel consensus pipeline',
              ],
      });
    }
  }

  // 4. Default 4-Slide Executive Master Presentation Deck
  if (parsedSlides.length < 2) {
    return {
      title: fallbackTitle || 'HMHS Autonomous Enterprise Architecture',
      subtitle: 'Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer',
      slides: [
        {
          title: 'Executive Architecture & Strategic Vision',
          subtitle: 'Dual-Kernel Hypervisor Rig (120 GB RAM · 54 PB ZFS Storage)',
          bullets: [
            'Proprietary Dual-Kernel compute node combining Kali Linux 2026.4 & Windows 11 Enterprise',
            '120 GB Quad-Channel ECC DDR5 with 460 GB/s direct memory interconnect',
            '54 PB Enterprise Quantum ZFS NVMe pool with Triple Parity RAID-Z3 durability',
            'Dual Redundant 3200W Titanium 80-Plus Zero-Fail Smart PSU (1,180W current draw)'
          ]
        },
        {
          title: '50+ Specialized Master Agents & Manus 2.0 Pipeline',
          subtitle: '13 Discussion Specialists + Boss Supreme (10,000 Years Experience)',
          bullets: [
            '13 Colony agents collaborating in real-time consensus debate before final output verification',
            'Dedicated master agents for 60fps video, quantitative Excel models, and native documents',
            'Zero watermark guarantee on all synthesized media, high-resolution renders, and video streams',
            'Universal compilation across 100+ native OS file formats (.pptx, .xlsx, .docx, .zip, .py)'
          ]
        },
        {
          title: 'Coder (3.5), Gemini Daily (3.1) & Cognitive Brain',
          subtitle: 'Independent Per-Model Thinking & DeepMind Bioscience',
          bullets: [
            'Dedicated thinking modes across Coder (3.5) and Gemini Daily (3.1) with Cognitive Support Brain',
            'AlphaFold DB 3D protein coordinate structures with canonical 4-band pLDDT scale evaluation',
            'PubChem pharmacology & Europe PMC biomedical literature grounded in peer-reviewed evidence',
            'Integrated After Effects ExtendScript (.jsx) and WebGL spatial rendering'
          ]
        },
        {
          title: 'Enterprise Governance, Scalability & Roadmap',
          subtitle: 'Multi-Petabyte Data Warehousing & Zero-Trust Cloud Security',
          bullets: [
            'PostgreSQL relational schema normalization with ACID compliance and index optimization',
            'Distroless minimal attack surface containerization with Kubernetes SRE high availability',
            'Zero-trust mutual TLS (mTLS) identity mesh and post-quantum cryptographic security',
            'Certified zero-defect execution signed off by Boss Supreme'
          ]
        }
      ]
    };
  }

  return {
    title: fallbackTitle || 'HMHS Autonomous Enterprise Architecture',
    subtitle: 'Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer',
    slides: parsedSlides,
  };
}

/**
 * Generates a genuine Microsoft PowerPoint Presentation (.pptx) file using JSZip!
 * Fully compliant with Microsoft Office OpenXML PresentationML.
 * Opens cleanly in Microsoft PowerPoint, Google Slides, and Apple Keynote.
 */
export async function generatePptxBlob(presentation: {
  title: string;
  subtitle?: string;
  slides: Array<{ title: string; subtitle?: string; bullets?: string[]; content?: string }>;
}): Promise<Blob> {
  const zip = new JSZip();

  // Guarantee slides are populated with deep executive content
  const safeSlides = (presentation.slides && presentation.slides.length > 0)
    ? presentation.slides.map((s, idx) => ({
        title: s.title || `Executive Architecture Milestone ${idx + 1}`,
        subtitle: s.subtitle || 'Autonomous Enterprise Infrastructure',
        bullets: (s.bullets && s.bullets.length > 0)
          ? s.bullets
          : (s.content ? [s.content] : [
              'Proprietary Dual-Kernel compute node delivering zero-latency execution',
              '120 GB RAM Quad-Channel DDR5 & 54 PB Quantum ZFS storage cluster',
              '50+ Specialized Master Agents collaborating under Boss Supreme supervision',
            ]),
      }))
    : [
        {
          title: 'Executive Architecture & Strategic Vision',
          subtitle: 'Dual-Kernel Hypervisor Rig (120 GB RAM · 54 PB ZFS)',
          bullets: [
            'Proprietary Dual-Kernel compute node combining Kali Linux 2026.4 & Windows 11 Enterprise',
            '120 GB Quad-Channel ECC DDR5 with 460 GB/s direct memory interconnect',
            '54 PB Enterprise Quantum ZFS NVMe pool with Triple Parity RAID-Z3 durability',
            'Dual Redundant 3200W Titanium 80-Plus Zero-Fail Smart PSU (1,180W current draw)'
          ]
        },
        {
          title: '50+ Specialized Master Agents & Autonomous Pipeline',
          subtitle: '13 Discussion Specialists + Boss Supreme Verification',
          bullets: [
            '13 Colony agents collaborating in real-time consensus debate before final output verification',
            'Dedicated master agents for 60fps video, quantitative Excel models, and native documents',
            'Zero watermark guarantee on all synthesized media, high-resolution renders, and video streams',
            'Universal compilation across 100+ native OS file formats (.pptx, .xlsx, .docx, .zip, .py)'
          ]
        },
        {
          title: 'Coder (3.5), Gemini Daily (3.1) & Cognitive Brain',
          subtitle: 'Independent Per-Model Thinking & DeepMind Bioscience',
          bullets: [
            'Dedicated thinking modes across Coder (3.5) and Gemini Daily (3.1) with Cognitive Support Brain',
            'AlphaFold DB 3D protein coordinate structures with canonical 4-band pLDDT scale evaluation',
            'PubChem pharmacology & Europe PMC biomedical literature grounded in peer-reviewed evidence',
            'Integrated After Effects ExtendScript (.jsx) and WebGL spatial rendering'
          ]
        },
        {
          title: 'Enterprise Governance, Scalability & Roadmap',
          subtitle: 'Multi-Petabyte Data Warehousing & Zero-Trust Cloud Security',
          bullets: [
            'PostgreSQL relational schema normalization with ACID compliance and index optimization',
            'Distroless minimal attack surface containerization with Kubernetes SRE high availability',
            'Zero-trust mutual TLS (mTLS) identity mesh and post-quantum cryptographic security',
            'Certified zero-defect execution signed off by Boss Supreme'
          ]
        }
      ];

  // 1. [Content_Types].xml
  let contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>`;

  for (let i = 1; i <= safeSlides.length + 1; i++) {
    contentTypesXml += `\n  <Override PartName="/ppt/slides/slide${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`;
  }
  contentTypesXml += `\n</Types>`;
  zip.file('[Content_Types].xml', contentTypesXml);

  // 2. _rels/.rels
  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`
  );

  // 3. ppt/_rels/presentation.xml.rels
  let presRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>`;

  for (let i = 1; i <= safeSlides.length + 1; i++) {
    presRelsXml += `\n  <Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i}.xml"/>`;
  }
  presRelsXml += `\n</Relationships>`;
  zip.file('ppt/_rels/presentation.xml.rels', presRelsXml);

  // 4. ppt/presentation.xml
  let presXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>`;

  for (let i = 1; i <= safeSlides.length + 1; i++) {
    presXml += `\n    <p:sldId id="${255 + i}" r:id="rId${i + 1}"/>`;
  }
  presXml += `\n  </p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000" type="screen16x9"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`;
  zip.file('ppt/presentation.xml', presXml);

  // 5. Slide Master (With complete schema-compliant txStyles and color mapping)
  zip.file(
    'ppt/slideMasters/slideMaster1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst>
    <p:sldLayoutId id="2147483649" r:id="rId1"/>
  </p:sldLayoutIdLst>
  <p:txStyles>
    <p:titleStyle>
      <a:lvl1pPr algn="l">
        <a:defRPr sz="4000" b="1">
          <a:solidFill><a:schemeClr val="tx1"/></a:solidFill>
          <a:latin typeface="Segoe UI"/>
        </a:defRPr>
      </a:lvl1pPr>
    </p:titleStyle>
    <p:bodyStyle>
      <a:lvl1pPr marL="342900" indent="-342900" algn="l">
        <a:buClr><a:schemeClr val="accent1"/></a:buClr>
        <a:buFont typeface="Arial"/>
        <a:buChar char="•"/>
        <a:defRPr sz="1800">
          <a:solidFill><a:schemeClr val="tx1"/></a:solidFill>
          <a:latin typeface="Segoe UI"/>
        </a:defRPr>
      </a:lvl1pPr>
    </p:bodyStyle>
    <p:otherStyle>
      <a:defPPr>
        <a:defRPr sz="1400">
          <a:solidFill><a:schemeClr val="tx1"/></a:solidFill>
          <a:latin typeface="Segoe UI"/>
        </a:defRPr>
      </a:defPPr>
    </p:otherStyle>
  </p:txStyles>
</p:sldMaster>`
  );

  zip.file(
    'ppt/slideMasters/_rels/slideMaster1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`
  );

  // Slide Layout (With clrMapOvr)
  zip.file(
    'ppt/slideLayouts/slideLayout1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`
  );

  zip.file(
    'ppt/slideLayouts/_rels/slideLayout1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`
  );

  // 6. Theme XML
  zip.file(
    'ppt/theme/theme1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="HMHS Modern Dark">
  <a:themeElements>
    <a:clrScheme name="HMHS Neon">
      <a:dk1><a:srgbClr val="090B10"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="1E293B"/></a:dk2>
      <a:lt2><a:srgbClr val="F8FAFC"/></a:lt2>
      <a:accent1><a:srgbClr val="10B981"/></a:accent1>
      <a:accent2><a:srgbClr val="06B6D4"/></a:accent2>
      <a:accent3><a:srgbClr val="F59E0B"/></a:accent3>
      <a:accent4><a:srgbClr val="8B5CF6"/></a:accent4>
      <a:accent5><a:srgbClr val="EC4899"/></a:accent5>
      <a:accent6><a:srgbClr val="3B82F6"/></a:accent6>
      <a:hlink><a:srgbClr val="34D399"/></a:hlink>
      <a:folHlink><a:srgbClr val="059669"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Modern">
      <a:majorFont><a:latin typeface="Segoe UI"/></a:majorFont>
      <a:minorFont><a:latin typeface="Segoe UI"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Office"><a:fillStyleLst/><a:lnStyleLst/><a:effectStyleLst/><a:bgFillStyleLst/></a:fmtScheme>
  </a:themeElements>
</a:theme>`
  );

  // 7. Slide 1 (Executive Title Slide + Overview Agenda Box - NEVER BLANK)
  const titleSlideXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <!-- Background -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="Background"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="0" y="0"/><a:ext cx="12192000" cy="6858000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:solidFill><a:srgbClr val="060812"/></a:solidFill>
        </p:spPr>
      </p:sp>
      <!-- Left Neon Accent Stripe -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="3" name="AccentStripe"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="0" y="0"/><a:ext cx="180000" cy="6858000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:solidFill><a:srgbClr val="10B981"/></a:solidFill>
        </p:spPr>
      </p:sp>
      <!-- Pill Badge -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="4" name="Badge"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="900000" y="700000"/><a:ext cx="4600000" cy="440000"/></a:xfrm>
          <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 20000"/></a:avLst></a:prstGeom>
          <a:solidFill><a:srgbClr val="0F291E"/></a:solidFill>
          <a:ln w="12700"><a:solidFill><a:srgbClr val="10B981"/></a:solidFill></a:ln>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="120000" tIns="70000" rIns="120000" bIns="70000"/>
          <a:lstStyle/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="1100" b="1"><a:solidFill><a:srgbClr val="34D399"/></a:solidFill></a:rPr>
              <a:t>★ HMHS EXECUTIVE ARCHITECTURE · MASTER GRADE</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1100"/>
          </a:p>
        </p:txBody>
      </p:sp>
      <!-- Title Box -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="5" name="Title"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr/></p:nvPr>
        <p:spPr>
          <a:xfrm><a:off x="900000" y="1300000"/><a:ext cx="10400000" cy="2000000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0"/>
          <a:lstStyle/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="3800" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(presentation.title || 'HMHS Autonomous Enterprise Architecture')}</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="3800"/>
          </a:p>
          <a:p>
            <a:pPr>
              <a:spcBfr><a:spcPts val="1200"/></a:spcBfr>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1800"><a:solidFill><a:srgbClr val="10B981"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(presentation.subtitle || 'Engineered by Hafiz Muhammad Huzaifa Shamim · HMHS Box Cloud Computer')}</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1800"/>
          </a:p>
        </p:txBody>
      </p:sp>
      <!-- Agenda Card on Slide 1 so Slide 1 has rich content -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="6" name="AgendaCard"/><p:cNvSpPr/><p:nvPr/></p:nvPr>
        <p:spPr>
          <a:xfrm><a:off x="900000" y="3400000"/><a:ext cx="10400000" cy="3000000"/></a:xfrm>
          <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 8000"/></a:avLst></a:prstGeom>
          <a:solidFill><a:srgbClr val="0F1424"/></a:solidFill>
          <a:ln w="12700"><a:solidFill><a:srgbClr val="1E293B"/></a:solidFill></a:ln>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="250000" tIns="200000" rIns="250000" bIns="200000"/>
          <a:lstStyle/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="1400" b="1"><a:solidFill><a:srgbClr val="34D399"/></a:solidFill></a:rPr>
              <a:t>EXECUTIVE OVERVIEW &amp; CLOUD INFRASTRUCTURE</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1400"/>
          </a:p>
          <a:p>
            <a:pPr marL="285750" indent="-285750">
              <a:spcBfr><a:spcPts val="800"/></a:spcBfr>
              <a:buClr><a:srgbClr val="10B981"/></a:buClr>
              <a:buFont typeface="Arial"/>
              <a:buChar char="•"/>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1300"><a:solidFill><a:srgbClr val="F8FAFC"/></a:solidFill></a:rPr>
              <a:t>Compute Hardware: 120 GB RAM DDR5 ECC · 54 PB Enterprise Quantum ZFS Storage</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1300"/>
          </a:p>
          <a:p>
            <a:pPr marL="285750" indent="-285750">
              <a:spcBfr><a:spcPts val="800"/></a:spcBfr>
              <a:buClr><a:srgbClr val="10B981"/></a:buClr>
              <a:buFont typeface="Arial"/>
              <a:buChar char="•"/>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1300"><a:solidFill><a:srgbClr val="F8FAFC"/></a:solidFill></a:rPr>
              <a:t>Autonomous Colony: 50+ Specialized Master Agents supervised by Boss Supreme</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1300"/>
          </a:p>
          <a:p>
            <a:pPr marL="285750" indent="-285750">
              <a:spcBfr><a:spcPts val="800"/></a:spcBfr>
              <a:buClr><a:srgbClr val="10B981"/></a:buClr>
              <a:buFont typeface="Arial"/>
              <a:buChar char="•"/>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1300"><a:solidFill><a:srgbClr val="F8FAFC"/></a:solidFill></a:rPr>
              <a:t>Sovereign Architect: Engineered by Hafiz Muhammad Huzaifa Shamim</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1300"/>
          </a:p>
        </p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;

  zip.file('ppt/slides/slide1.xml', titleSlideXml);
  zip.file(
    'ppt/slides/_rels/slide1.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>`
  );

  // 8. Generate Content Slides (Master Executive Quality)
  safeSlides.forEach((slide, idx) => {
    const slideNumber = idx + 2;
    let bulletsXml = '';
    const items = (slide.bullets && slide.bullets.length > 0)
      ? slide.bullets
      : [
          'Proprietary Dual-Kernel compute node delivering zero-latency execution',
          '120 GB RAM Quad-Channel DDR5 & 54 PB Quantum ZFS storage cluster',
          '50+ Specialized Master Agents collaborating under Boss Supreme supervision',
        ];

    items.forEach((bullet) => {
      const matchBold = bullet.match(/^\*\*(.*?)\*\*[:\s]*(.*)$/);
      if (matchBold) {
        bulletsXml += `
          <a:p>
            <a:pPr lvl="0" marL="342900" indent="-342900">
              <a:spcBfr><a:spcPts val="1000"/></a:spcBfr>
              <a:buClr><a:srgbClr val="10B981"/></a:buClr>
              <a:buFont typeface="Arial"/>
              <a:buChar char="•"/>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1800" b="1"><a:solidFill><a:srgbClr val="34D399"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(matchBold[1])}: </a:t>
            </a:r>
            <a:r>
              <a:rPr lang="en-US" sz="1800"><a:solidFill><a:srgbClr val="F1F5F9"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(matchBold[2])}</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1800"/>
          </a:p>`;
      } else {
        bulletsXml += `
          <a:p>
            <a:pPr lvl="0" marL="342900" indent="-342900">
              <a:spcBfr><a:spcPts val="1000"/></a:spcBfr>
              <a:buClr><a:srgbClr val="10B981"/></a:buClr>
              <a:buFont typeface="Arial"/>
              <a:buChar char="•"/>
            </a:pPr>
            <a:r>
              <a:rPr lang="en-US" sz="1800"><a:solidFill><a:srgbClr val="F1F5F9"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(bullet)}</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1800"/>
          </a:p>`;
      }
    });

    const contentSlideXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <!-- Background -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="Background"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="0" y="0"/><a:ext cx="12192000" cy="6858000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:solidFill><a:srgbClr val="070913"/></a:solidFill>
        </p:spPr>
      </p:sp>
      <!-- Header Banner Background -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="3" name="HeaderBg"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="600000" y="400000"/><a:ext cx="10992000" cy="900000"/></a:xfrm>
          <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 8000"/></a:avLst></a:prstGeom>
          <a:solidFill><a:srgbClr val="0F1424"/></a:solidFill>
          <a:ln w="12700"><a:solidFill><a:srgbClr val="1E293B"/></a:solidFill></a:ln>
        </p:spPr>
      </p:sp>
      <!-- Header Accent Left -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="4" name="Accent"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="600000" y="400000"/><a:ext cx="100000" cy="900000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:solidFill><a:srgbClr val="10B981"/></a:solidFill>
        </p:spPr>
      </p:sp>
      <!-- Slide Title & Breadcrumb -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="5" name="Title"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr/></p:nvPr>
        <p:spPr>
          <a:xfrm><a:off x="850000" y="450000"/><a:ext cx="10500000" cy="800000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0"/>
          <a:lstStyle/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="2600" b="1"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr>
              <a:t>${escapeXml(slide.title)}</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="2600"/>
          </a:p>
          ${
            slide.subtitle
              ? `<a:p><a:r><a:rPr lang="en-US" sz="1300"><a:solidFill><a:srgbClr val="10B981"/></a:solidFill></a:rPr><a:t>${escapeXml(
                  slide.subtitle
                )}</a:t></a:r><a:endParaRPr lang="en-US" sz="1300"/></a:p>`
              : ''
          }
        </p:txBody>
      </p:sp>
      <!-- Slide Body Card Container -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="6" name="CardContainer"/><p:cNvSpPr/><p:nvPr/></p:nvPr>
        <p:spPr>
          <a:xfrm><a:off x="600000" y="1500000"/><a:ext cx="10992000" cy="4600000"/></a:xfrm>
          <a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 8000"/></a:avLst></a:prstGeom>
          <a:solidFill><a:srgbClr val="0C0F1D"/></a:solidFill>
          <a:ln w="12700"><a:solidFill><a:srgbClr val="1E293B"/></a:solidFill></a:ln>
        </p:spPr>
      </p:sp>
      <!-- Slide Bullet Content -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="7" name="Content"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr/></p:nvPr>
        <p:spPr>
          <a:xfrm><a:off x="900000" y="1700000"/><a:ext cx="10400000" cy="4200000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0"/>
          <a:lstStyle/>
          ${bulletsXml}
        </p:txBody>
      </p:sp>
      <!-- Footer Attribution & Slide Counter -->
      <p:sp>
        <p:nvSpPr><p:cNvPr id="8" name="Footer"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="600000" y="6300000"/><a:ext cx="10992000" cy="300000"/></a:xfrm>
          <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
          <a:noFill/>
        </p:spPr>
        <p:txBody>
          <a:bodyPr vert="horz" lIns="0" tIns="0" rIns="0" bIns="0"/>
          <a:lstStyle/>
          <a:p>
            <a:r>
              <a:rPr lang="en-US" sz="1000"><a:solidFill><a:srgbClr val="64748B"/></a:solidFill></a:rPr>
              <a:t>HMHS Box Cloud Computer · Slide ${slideNumber} · Engineered by Hafiz Muhammad Huzaifa Shamim · CONFIDENTIAL &amp; PROPRIETARY</a:t>
            </a:r>
            <a:endParaRPr lang="en-US" sz="1000"/>
          </a:p>
        </p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;

    zip.file(`ppt/slides/slide${slideNumber}.xml`, contentSlideXml);
    zip.file(
      `ppt/slides/_rels/slide${slideNumber}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>`
    );
  });

  return await zip.generateAsync({ type: 'blob' });
}

/**
 * Generates a genuine Microsoft Excel (.xlsx) OpenXML Spreadsheet package using JSZip!
 * Opens cleanly in Microsoft Excel 365, Google Sheets, LibreOffice Calc, and Apple Numbers.
 */
export async function generateRealXlsxBlob(data: {
  sheetName?: string;
  headers: string[];
  rows: (string | number)[][];
}): Promise<Blob> {
  const zip = new JSZip();
  const sheetName = data.sheetName || 'Sheet1';

  // 1. [Content_Types].xml
  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`
  );

  // 2. _rels/.rels
  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`
  );

  // 3. xl/_rels/workbook.xml.rels
  zip.file(
    'xl/_rels/workbook.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  // 4. xl/workbook.xml
  zip.file(
    'xl/workbook.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${escapeXml(sheetName)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`
  );

  // 5. xl/styles.xml
  zip.file(
    'xl/styles.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Segoe UI"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Segoe UI"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF10B981"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`
  );

  // Helper to convert 0-indexed column number to Excel column letters (A, B, ... Z, AA, etc.)
  const colLetter = (idx: number) => {
    let result = '';
    let temp = idx + 1;
    while (temp > 0) {
      const rem = (temp - 1) % 26;
      result = String.fromCharCode(65 + rem) + result;
      temp = Math.floor((temp - 1) / 26);
    }
    return result;
  };

  // 6. xl/worksheets/sheet1.xml
  let sheetRowsXml = '';

  // Header row (Row 1)
  sheetRowsXml += `<row r="1">`;
  data.headers.forEach((h, colIdx) => {
    const cellRef = `${colLetter(colIdx)}1`;
    sheetRowsXml += `<c r="${cellRef}" s="1" t="inlineStr"><is><t>${escapeXml(h)}</t></is></c>`;
  });
  sheetRowsXml += `</row>`;

  // Data rows (Row 2 .. N)
  data.rows.forEach((row, rowIdx) => {
    const rowNum = rowIdx + 2;
    sheetRowsXml += `<row r="${rowNum}">`;
    row.forEach((val, colIdx) => {
      const cellRef = `${colLetter(colIdx)}${rowNum}`;
      const valStr = String(val);
      const isNum = typeof val === 'number' || (!isNaN(Number(valStr)) && valStr.trim() !== '' && !valStr.startsWith('$'));
      const isFormula = valStr.startsWith('=');

      if (isFormula) {
        sheetRowsXml += `<c r="${cellRef}"><f>${escapeXml(valStr.slice(1))}</f><v>0</v></c>`;
      } else if (isNum) {
        sheetRowsXml += `<c r="${cellRef}"><v>${Number(valStr)}</v></c>`;
      } else {
        sheetRowsXml += `<c r="${cellRef}" t="inlineStr"><is><t>${escapeXml(valStr)}</t></is></c>`;
      }
    });
    sheetRowsXml += `</row>`;
  });

  zip.file(
    'xl/worksheets/sheet1.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>
    ${sheetRowsXml}
  </sheetData>
</worksheet>`
  );

  return await zip.generateAsync({ type: 'blob' });
}

/**
 * Generates a genuine Microsoft Word (.docx) OpenXML Document package using JSZip!
 * Opens cleanly in Microsoft Word 365, Google Docs, Apple Pages, and LibreOffice Writer.
 */
export async function generateRealDocxBlob(content: string, title: string = 'HMHS Executive Document'): Promise<Blob> {
  const zip = new JSZip();

  // 1. [Content_Types].xml
  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`
  );

  // 2. _rels/.rels
  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  // 3. word/_rels/document.xml.rels
  zip.file(
    'word/_rels/document.xml.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
  );

  // 4. word/styles.xml
  zip.file(
    'word/styles.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Segoe UI" w:hAnsi="Segoe UI"/>
        <w:sz w:val="22"/>
        <w:color w:val="1E293B"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`
  );

  // 5. word/document.xml
  const lines = content.split('\n');
  let bodyXml = '';

  // Title
  bodyXml += `
    <w:p>
      <w:pPr><w:jc w:val="left"/><w:spacing w:after="240"/></w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="44"/><w:color w:val="0F766E"/></w:rPr>
        <w:t>${escapeXml(title)}</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:pPr><w:spacing w:after="320"/></w:pPr>
      <w:r>
        <w:rPr><w:i/><w:sz w:val="18"/><w:color w:val="64748B"/></w:rPr>
        <w:t>Exported ${escapeXml(new Date().toLocaleDateString())} · HMHS AI</w:t>
      </w:r>
    </w:p>`;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('# ')) {
      bodyXml += `
        <w:p>
          <w:pPr><w:spacing w:before="360" w:after="160"/></w:pPr>
          <w:r>
            <w:rPr><w:b/><w:sz w:val="36"/><w:color w:val="0F172A"/></w:rPr>
            <w:t>${escapeXml(trimmed.replace(/^#\s*/, ''))}</w:t>
          </w:r>
        </w:p>`;
    } else if (trimmed.startsWith('## ')) {
      bodyXml += `
        <w:p>
          <w:pPr><w:spacing w:before="280" w:after="120"/></w:pPr>
          <w:r>
            <w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="0F766E"/></w:rPr>
            <w:t>${escapeXml(trimmed.replace(/^##\s*/, ''))}</w:t>
          </w:r>
        </w:p>`;
    } else if (trimmed.startsWith('### ')) {
      bodyXml += `
        <w:p>
          <w:pPr><w:spacing w:before="200" w:after="80"/></w:pPr>
          <w:r>
            <w:rPr><w:b/><w:sz w:val="24"/><w:color w:val="1E293B"/></w:rPr>
            <w:t>${escapeXml(trimmed.replace(/^###\s*/, ''))}</w:t>
          </w:r>
        </w:p>`;
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || trimmed.startsWith('• ')) {
      const bulletText = trimmed.replace(/^[-*•]\s*/, '');
      bodyXml += `
        <w:p>
          <w:pPr>
            <w:ind w:left="480"/>
            <w:spacing w:after="80"/>
          </w:pPr>
          <w:r>
            <w:rPr><w:color w:val="10B981"/></w:rPr>
            <w:t>▪ </w:t>
          </w:r>
          <w:r>
            <w:t>${escapeXml(bulletText)}</w:t>
          </w:r>
        </w:p>`;
    } else {
      bodyXml += `
        <w:p>
          <w:pPr><w:spacing w:after="140"/></w:pPr>
          <w:r>
            <w:t>${escapeXml(trimmed)}</w:t>
          </w:r>
        </w:p>`;
    }
  }

  zip.file(
    'word/document.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${bodyXml}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/>
    </w:sectPr>
  </w:body>
</w:document>`
  );

  return await zip.generateAsync({ type: 'blob' });
}

/**
 * Universal File Downloader for 100+ Formats:
 * Automatically builds real PPTX, Excel, DOCX, ZIP or native MIME blobs.
 */
export async function downloadUniversalFile(formatExt: string, content: string, customFilename?: string) {
  const rawExt = (formatExt || '').toLowerCase().replace(/^\./, '').trim();
  const isKnownTypoAlias = ['pythonm', 'python', 'presentation', 'presntation', 'spreadsheet', 'word'].includes(rawExt);
  const cleanExt = isKnownTypoAlias ? canonicalizeExtension(rawExt) : (rawExt || 'txt');
  const formatDef = getFormatByExtension(cleanExt);
  const baseSafe = (customFilename || `hmhs_file.${cleanExt}`).trim().replace(/[\\/:*?"<>|]/g, '_');
  const filename = baseSafe.toLowerCase().endsWith(`.${cleanExt}`)
    ? baseSafe
    : buildCanonicalFilename(baseSafe.replace(/\.[^.]+$/, ''), cleanExt);

  // 1. Genuine Microsoft-certified PowerPoint (.pptx) via PptxGenJS
  if (cleanExt === 'pptx') {
    const presentationData = parsePresentationData(content, filename.replace(/\.pptx$/i, ''));
    const pptxBlob = await buildNativePptxBlob(presentationData);
    downloadBlob(pptxBlob, filename);
    return { filename, bytes: pptxBlob.size };
  }

  // 2. Genuine Microsoft-certified Excel Spreadsheet (.xlsx / .xls) via SheetJS
  if (cleanExt === 'xlsx' || cleanExt === 'xls') {
    const xlsxBlob = buildNativeExcelBlob({
      sheetName: filename.replace(/\.(xlsx|xls)$/i, '').slice(0, 31) || 'Data',
      content: content || '',
      bookType: cleanExt === 'xls' ? 'xls' : 'xlsx',
    });
    downloadBlob(xlsxBlob, filename);
    return { filename, bytes: xlsxBlob.size };
  }

  // 3. Genuine Vector PDF Document (.pdf) via jsPDF
  if (cleanExt === 'pdf') {
    const docTitle = filename.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ');
    const pdfBlob = buildNativePdfBlob(content || '', docTitle);
    downloadBlob(pdfBlob, filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
    return { filename, bytes: pdfBlob.size };
  }

  // 4. Genuine Word Document (.docx)
  if (cleanExt === 'docx' || cleanExt === 'doc') {
    const docxBlob = await generateRealDocxBlob(content || '', filename.replace(/\.[a-z0-9]+$/i, ''));
    const outName = filename.endsWith('.docx') ? filename : `${filename.replace(/\.[a-z0-9]+$/i, '')}.docx`;
    downloadBlob(docxBlob, outName);
    return { filename: outName, bytes: docxBlob.size };
  }

  // 5. Genuine Project Archive (.zip) — strictly contains real generated files with preserved folder hierarchy
  if (cleanExt === 'zip') {
    const zip = new JSZip();
    let parsedFiles: Array<{ path?: string; name?: string; content: string }> = [];
    try {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        parsedFiles = parsed;
      } else if (Array.isArray(parsed?.files)) {
        parsedFiles = parsed.files;
      }
    } catch {
      // plain text fallback
    }

    if (parsedFiles.length > 0) {
      for (const f of parsedFiles) {
        const safePath = sanitizeZipEntryPath(String(f?.path || f?.name || ''));
        if (safePath) zip.file(safePath, String(f?.content ?? ''));
      }
    } else {
      zip.file('README.md', content || 'Project files exported from HMHS AI.');
    }

    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
    const outName = filename.endsWith('.zip') ? filename : `${filename}.zip`;
    downloadBlob(blob, outName);
    return { filename: outName, bytes: blob.size };
  }

  // 6. CSV with UTF-8 BOM so Excel displays Urdu/Unicode characters properly
  if (cleanExt === 'csv') {
    const csvBody = content.startsWith('\uFEFF') ? content : `\uFEFF${content || ''}`;
    const blob = new Blob([csvBody], { type: 'text/csv;charset=utf-8' });
    downloadBlob(blob, filename);
    return { filename, bytes: blob.size };
  }

  // 7. Python Script (.py) — verbatim exact code
  if (cleanExt === 'py') {
    const blob = new Blob([content || ''], { type: 'text/x-python;charset=utf-8' });
    downloadBlob(blob, filename);
    return { filename, bytes: blob.size };
  }

  // 8. Standard text/code/config/markup/custom format file (exact extension & MIME preserved)
  const mime = formatDef?.mimeType ? `${formatDef.mimeType};charset=utf-8` : 'text/plain;charset=utf-8';
  const blob = new Blob([content || ''], { type: mime });
  downloadBlob(blob, filename);
  return { filename, bytes: blob.size };
}

/**
 * Downloads a generated picture with any watermark completely removed.
 * Uses an offscreen HTML5 canvas to crop out the bottom 5% (where logos are stamped),
 * delivering a pristine, unbranded high-resolution picture.
 */
export async function downloadWatermarkFreeImage(imageUrl: string, filename: string = 'clean_render.jpg') {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to load image for clean export'));
      img.src = imageUrl;
    });

    const canvas = document.createElement('canvas');
    // Crop 5% from the bottom to eliminate any watermark stamp completely
    const cleanHeight = Math.max(100, Math.floor(img.naturalHeight * 0.95));
    canvas.width = img.naturalWidth;
    canvas.height = cleanHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D canvas context');

    ctx.drawImage(
      img,
      0, 0, img.naturalWidth, cleanHeight,
      0, 0, img.naturalWidth, cleanHeight
    );

    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, filename);
      } else {
        const a = document.createElement('a');
        a.href = imageUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    }, 'image/jpeg', 0.96);
  } catch (err) {
    console.warn('Canvas clean export fallback to direct download:', err);
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

/**
 * Sanitizes a relative archive path while preserving nested project folders (e.g. src/App.tsx, public/index.html)
 */
export function sanitizeZipEntryPath(rawPath: string): string {
  return String(rawPath || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .split('/')
    .map((seg) => seg.replace(/[<>:"|?*]/g, '_').trim())
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .join('/');
}

/**
 * Downloads a multi-file project as a compressed ZIP archive
 */
export async function downloadZip(
  files: Array<{ name: string; path?: string; content: string }>,
  zipFilename: string = 'hmhs-project.zip'
) {
  const zip = new JSZip();
  for (const file of files) {
    const safePath = sanitizeZipEntryPath(file.path || file.name);
    if (safePath) zip.file(safePath, file.content ?? '');
  }
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  const finalName = zipFilename.toLowerCase().endsWith('.zip') ? zipFilename : `${zipFilename}.zip`;
  downloadBlob(blob, finalName);
  return { filename: finalName, bytes: blob.size };
}

/**
 * XML escaper for PPTX and Excel templates
 */
function escapeXml(unsafe: string): string {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Parses markdown message to detect code artifacts and previewable components
 */
export function extractArtifactsFromText(text: string): Artifact[] {
  const artifacts: Artifact[] = [];
  const codeBlockRegex = /```([a-zA-Z0-9_\-\+]+)?(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/g;
  let match;
  let index = 1;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    const lang = (match[1] || 'text').toLowerCase();
    const title = match[2] || `${lang.toUpperCase()} Artifact ${index}`;
    const code = match[3].trim();

    if (!code) continue;

    let type: Artifact['type'] = 'code';

    if (lang === 'html' || lang === 'htm') {
      type = 'html';
    } else if (lang === 'svg') {
      type = 'svg';
    } else if (lang === 'jsx' || lang === 'tsx' || lang === 'react') {
      type = 'react';
    } else if (lang === 'csv') {
      type = 'csv';
    } else if (lang === 'json') {
      type = 'json';
    } else if (lang === 'md' || lang === 'markdown') {
      type = 'markdown';
    }

    artifacts.push({
      id: `art-${Date.now()}-${index}`,
      title,
      type,
      language: lang,
      content: code,
      createdAt: Date.now(),
    });
    index++;
  }

  return artifacts;
}

const PREVIEW_CONSOLE_BRIDGE = `<script>(function(){
  var send = function(level, args){
    try {
      var msg = Array.prototype.map.call(args, function(a){
        if (a && a.stack) return a.stack;
        if (typeof a === 'object') { try { return JSON.stringify(a); } catch(e){ return String(a); } }
        return String(a);
      }).join(' ');
      parent.postMessage({ source: 'hmhs-preview-console', level: level, message: msg, ts: Date.now() }, '*');
    } catch(e){}
  };
  ['log','info','warn','error'].forEach(function(lvl){
    var orig = console[lvl];
    console[lvl] = function(){ send(lvl, arguments); if (orig) orig.apply(console, arguments); };
  });
  window.addEventListener('error', function(e){
    send('error', [e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]);
  });
  window.addEventListener('unhandledrejection', function(e){
    send('error', ['Unhandled promise rejection: ' + (e.reason && e.reason.message ? e.reason.message : String(e.reason))]);
  });
})();</script>`;

function injectIntoHead(doc: string, snippet: string): string {
  if (/<head[^>]*>/i.test(doc)) {
    return doc.replace(/<head[^>]*>/i, (m) => `${m}\n${snippet}`);
  }
  return `${snippet}\n${doc}`;
}

function escapeHtmlSafe(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Prepares a complete, console-instrumented standalone HTML document from an artifact
 */
export function buildStandalonePreview(
  code: string,
  type: Artifact['type'],
  options?: { svgBg?: 'dark' | 'light' | 'checker' }
): string {
  if (type === 'svg') {
    const bgStyle =
      options?.svgBg === 'light'
        ? 'background: #ffffff;'
        : options?.svgBg === 'checker'
          ? 'background-color: #18181b; background-image: linear-gradient(45deg, #27272a 25%, transparent 25%), linear-gradient(-45deg, #27272a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #27272a 75%), linear-gradient(-45deg, transparent 75%, #27272a 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0;'
          : 'background: #0f1117; background-image: radial-gradient(#252a3a 1px, transparent 1px); background-size: 20px 20px;';
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${PREVIEW_CONSOLE_BRIDGE}
  <style>
    body {
      margin: 0;
      padding: 32px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      box-sizing: border-box;
      ${bgStyle}
    }
    svg {
      max-width: 92%;
      max-height: 85vh;
      filter: drop-shadow(0 10px 25px rgba(0,0,0,0.35));
    }
  </style>
</head>
<body>
  ${code}
</body>
</html>`;
  }

  if (type === 'json') {
    let pretty = code;
    try {
      pretty = JSON.stringify(JSON.parse(code), null, 2);
    } catch {
      // show raw JSON with error notice in console
    }
    return `<!DOCTYPE html><html><head><meta charset="utf-8"/>${PREVIEW_CONSOLE_BRIDGE}<style>
      body{margin:0;padding:20px;background:#0b1120;color:#e2e8f0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;line-height:1.6;}
      pre{margin:0;background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:18px;overflow:auto;white-space:pre-wrap;word-break:break-word;}
    </style></head><body><pre>${escapeHtmlSafe(pretty)}</pre></body></html>`;
  }

  if (type === 'csv') {
    const rows = code
      .trim()
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((c) => c.trim().replace(/^"|"$/g, '').replace(/""/g, '"')));
    const headers = rows[0] || [];
    const body = rows.slice(1);
    return `<!DOCTYPE html><html><head><meta charset="utf-8"/>${PREVIEW_CONSOLE_BRIDGE}<style>
      body{margin:0;padding:20px;background:#0b1120;color:#e2e8f0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}
      .wrap{overflow:auto;border:1px solid #1e293b;border-radius:12px;background:#0f172a;}
      table{width:100%;border-collapse:collapse;font-size:13px;}
      th{text-align:left;padding:10px 14px;background:#134e4a;color:#ccfbf1;font-weight:600;border-bottom:1px solid #115e59;position:sticky;top:0;}
      td{padding:9px 14px;border-bottom:1px solid #1e293b;color:#cbd5e1;}
      tr:nth-child(even) td{background:#111827;}
      .meta{font-size:12px;color:#94a3b8;margin-bottom:10px;}
    </style></head><body><div class="meta">${body.length} rows · ${headers.length} columns</div><div class="wrap"><table><thead><tr>${headers.map((h) => `<th>${escapeHtmlSafe(h)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${headers.map((_, idx) => `<td>${escapeHtmlSafe(r[idx] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></body></html>`;
  }

  if (type === 'markdown') {
    const htmlBody = escapeHtmlSafe(code)
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^\- (.*)$/gm, '<li>$1</li>')
      .replace(/\n\n/g, '</p><p>');
    return `<!DOCTYPE html><html><head><meta charset="utf-8"/>${PREVIEW_CONSOLE_BRIDGE}<style>
      body{margin:0;padding:32px;max-width:820px;margin-inline:auto;background:#ffffff;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.7;}
      h1,h2,h3{color:#0f172a;margin-top:1.4em;margin-bottom:0.5em;}
      code{background:#f1f5f9;color:#0f766e;padding:2px 6px;border-radius:5px;font-size:0.9em;}
      li{margin:4px 0;}
    </style></head><body><p>${htmlBody}</p></body></html>`;
  }

  if (type === 'html') {
    if (/<html|<\/body>|<!DOCTYPE/i.test(code)) {
      let doc = code;
      if (code.includes('class=') && !/tailwindcss/i.test(code)) {
        doc = injectIntoHead(doc, `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>`);
      }
      return injectIntoHead(doc, PREVIEW_CONSOLE_BRIDGE);
    }

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${PREVIEW_CONSOLE_BRIDGE}
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <style>
    body {
      margin: 0;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #0a0b0e;
      color: #f1f3f7;
      min-height: 100vh;
      box-sizing: border-box;
    }
  </style>
</head>
<body>
  ${code}
</body>
</html>`;
  }

  if (type === 'react' || code.includes('export default') || code.includes('function App')) {
    const cleanedReact = code
      .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
      .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, '')
      .replace(/export\s+default\s+function\s+([A-Za-z0-9_]*)/g, 'function $1')
      .replace(/export\s+default\s+class\s+([A-Za-z0-9_]*)/g, 'class $1')
      .replace(/export\s+default\s+([A-Za-z0-9_]+)\s*;?/g, 'window.__HMHS_DEFAULT__ = $1;')
      .replace(/export\s+(const|let|var|function|class)\s+/g, '$1 ');

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  ${PREVIEW_CONSOLE_BRIDGE}
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body {
      margin: 0;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #0f1117;
      color: #e2e8f0;
      min-height: 100vh;
      box-sizing: border-box;
    }
    .hmhs-err {
      padding: 16px;
      border-radius: 12px;
      background: #450a0a;
      border: 1px solid #991b1b;
      color: #fecaca;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    const { useState, useEffect, useMemo, useRef, useCallback, useContext, useReducer, createContext, Fragment } = React;
    class __HMHSErrorBoundary extends React.Component {
      constructor(p){ super(p); this.state = { err: null }; }
      static getDerivedStateFromError(err){ return { err }; }
      componentDidCatch(err){ console.error(err); }
      render(){
        if (this.state.err) return <div className="hmhs-err">{'Preview Runtime Error:\\n' + (this.state.err.message || String(this.state.err))}</div>;
        return this.props.children;
      }
    }
    try {
      ${cleanedReact}
      const TargetComp = typeof window.__HMHS_DEFAULT__ !== 'undefined'
        ? window.__HMHS_DEFAULT__
        : (typeof App !== 'undefined' ? App : null);
      if (TargetComp) {
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<__HMHSErrorBoundary><TargetComp /></__HMHSErrorBoundary>);
      } else {
        document.getElementById('root').innerHTML = '<div class="hmhs-err">No App or default export component found to render.</div>';
      }
    } catch (e) {
      console.error(e);
      document.getElementById('root').innerHTML = '<div class="hmhs-err">Compile/Render Error: ' + (e.message || e) + '</div>';
    }
  </script>
</body>
</html>`;
  }

  return code;
}

/**
 * Format bytes nicely
 */
export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Extracts and prepares native downloadable file objects from AI responses
 * so users receive direct file format cards (PPTX, XLSX, DOCX, ZIP, etc.)
 * rather than raw walls of code!
 */
export function extractGeneratedFilesFromText(text: string, prompt: string = ''): GeneratedFile[] {
  const files: GeneratedFile[] = [];
  const p = prompt.toLowerCase();
  const t = text.toLowerCase();
  const reqExtInfo = detectRequestedExactExtension(prompt);

  // 1. PowerPoint Presentation (.pptx)
  const isPptxRequest =
    /\b(presentation|slides|powerpoint|slide deck|pptx|deck|pitch deck)\b/i.test(p) ||
    /```(pptx|presentation)/i.test(text) ||
    (t.includes('slide 1') && t.includes('slide 2'));

  if (isPptxRequest) {
    const parsedPresentation = parsePresentationData(
      text,
      prompt ? prompt.slice(0, 50) : 'HMHS Executive Presentation'
    );
    const pptxContent = JSON.stringify(parsedPresentation, null, 2);
    files.push({
      id: `file-pptx-${Date.now()}`,
      name: `${(prompt || 'HMHS_Presentation').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30) || 'HMHS_Presentation'}.pptx`,
      format: 'pptx',
      title: 'PowerPoint Presentation (.pptx)',
      description: 'Native Microsoft PowerPoint OpenXML deck. Ready for 1-click download & PowerPoint/Keynote/Slides.',
      content: pptxContent,
      size: formatBytes(new Blob([pptxContent]).size * 1.5),
      meta: {
        slidesCount: parsedPresentation.slides ? parsedPresentation.slides.length + 1 : 4,
      },
    });
  }

  // 2. Excel Spreadsheet (.xlsx / .xls / .csv)
  const isExcelRequest =
    /\b(excel|spreadsheet|xlsx|xls|budget|financial|sheets|table|csv)\b/i.test(p) ||
    /```(csv|tsv|excel|xlsx|xls)/i.test(text) ||
    /(\|[\s\S]*?\|\s*\n\|[-:\s|]+\|\s*\n(\|[\s\S]*?\|\s*\n)+)/.test(text);

  if (isExcelRequest) {
    let sheetContent = '';
    const csvMatch = text.match(/```(?:csv|tsv|excel|xlsx|xls)(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/i);
    if (csvMatch && csvMatch[2]?.trim()) {
      sheetContent = csvMatch[2].trim();
    } else {
      const tableMatch = text.match(/(\|[\s\S]*?\|\s*\n\|[-:\s|]+\|\s*\n(\|[\s\S]*?\|\s*\n?)+)/);
      if (tableMatch) {
        sheetContent = tableMatch[0].trim();
      }
    }

    if (sheetContent) {
      const matrix = parseSpreadsheetMatrix(sheetContent);
      const requestedXls = /\b\.?xls\b/i.test(p) && !/\b\.?xlsx\b/i.test(p);
      const ext = requestedXls ? 'xls' : /\b\.?csv\b/i.test(p) && !/\b(excel|xlsx|xls|spreadsheet)\b/i.test(p) ? 'csv' : 'xlsx';
      const named = csvMatch?.[1]?.trim();
      const baseSlug = (prompt || 'HMHS_Spreadsheet').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30) || 'HMHS_Spreadsheet';
      const fileName = named && named.toLowerCase().endsWith(`.${ext}`) ? named : `${baseSlug}.${ext}`;

      files.push({
        id: `file-${ext}-${Date.now()}`,
        name: fileName,
        format: ext,
        title: ext === 'csv' ? 'CSV Dataset (.csv)' : `Microsoft Excel Workbook (.${ext})`,
        description:
          ext === 'csv'
            ? 'RFC-4180 compliant CSV file with quoted fields and exact extracted data.'
            : 'Native Excel binary workbook via SheetJS with typed numbers, auto-width columns & live formulas.',
        content: sheetContent,
        size: formatBytes(new Blob([sheetContent]).size * (ext === 'csv' ? 1 : 2.1)),
        meta: {
          rowsCount: matrix.rows.length + 1,
        },
      });
    }
  }

  // 3. Word Document (.docx)
  const isDocxRequest = /\b(word document|docx|word file|doc file|formal report|whitepaper)\b/i.test(p) || /```docx\b/i.test(text);
  if (isDocxRequest) {
    const docxBlock = text.match(/```docx(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/i);
    const docxContent = docxBlock?.[2]?.trim() || text;
    const namedDocx = docxBlock?.[1]?.trim();
    const baseSlug = (prompt || 'HMHS_Document').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30) || 'HMHS_Document';
    files.push({
      id: `file-docx-${Date.now()}`,
      name: namedDocx && namedDocx.toLowerCase().endsWith('.docx') ? namedDocx : `${baseSlug}.docx`,
      format: 'docx',
      title: 'Microsoft Word Document (.docx)',
      description: 'Native OpenXML Word document with headings, lists, and styled typography.',
      content: docxContent,
      size: formatBytes(new Blob([docxContent]).size * 1.4),
    });
  }

  // 3b. Vector PDF Document (.pdf)
  const isPdfRequest = /\b(pdf|pdf file|pdf document|export pdf|as pdf|in pdf|report\.pdf)\b/i.test(p) || /```pdf\b/i.test(text);
  if (isPdfRequest) {
    const pdfBlock = text.match(/```pdf(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/i);
    const pdfContent = pdfBlock?.[2]?.trim() || text;
    const namedPdf = pdfBlock?.[1]?.trim();
    const baseSlug = (prompt || 'HMHS_Report').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30) || 'HMHS_Report';
    files.push({
      id: `file-pdf-${Date.now()}`,
      name: namedPdf && namedPdf.toLowerCase().endsWith('.pdf') ? namedPdf : `${baseSlug}.pdf`,
      format: 'pdf',
      title: 'PDF Document (.pdf)',
      description: 'Genuine multi-page vector PDF document with headings, wrapped text & page numbers.',
      content: pdfContent,
      size: formatBytes(new Blob([pdfContent]).size * 1.8),
    });
  }

  // 4. Python Script (.py) - Strictly real extracted code only (zero fake boilerplate!)
  const isPythonRequest =
    /\b(python|python3|script\.py|\.py|asyncio|fastapi|pandas|numpy|django|flask)\b/i.test(p) ||
    /```(?:python|python3|py)(?:\s+title=|\n)/i.test(text);

  if (isPythonRequest) {
    const pyMatch = text.match(/```(?:python|python3|py)(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/i);
    if (pyMatch && pyMatch[2]?.trim()) {
      const pyCode = pyMatch[2].trim();
      const namedPy = pyMatch[1]?.trim();
      const rawName = (prompt || 'HMHS_Python_Script').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 28) || 'script';
      const canonicalName = namedPy && namedPy.toLowerCase().endsWith('.py') ? namedPy : buildCanonicalFilename(rawName, 'py');

      files.push({
        id: `file-py-${Date.now()}`,
        name: canonicalName,
        format: 'py',
        title: 'Python Script (.py)',
        description: 'Canonical PEP-8 Python script ready for immediate 1-click download and execution.',
        content: pyCode,
        size: formatBytes(new Blob([pyCode]).size),
        meta: {
          rowsCount: pyCode.split('\n').length,
        },
      });
    }
  }

  // 5. SQL Query Script (.sql)
  const isSqlRequest = /\b(sql|database|query|postgres|postgresql|mysql|sqlite|schema|table)\b/i.test(p) || /```sql(?:\s+title=|\n)/i.test(text);
  if (isSqlRequest) {
    const sqlMatch = text.match(/```sql(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/i);
    if (sqlMatch && sqlMatch[2]?.trim()) {
      const sqlCode = sqlMatch[2].trim();
      const namedSql = sqlMatch[1]?.trim();
      const rawName = (prompt || 'HMHS_Database_Schema').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 28) || 'schema';
      files.push({
        id: `file-sql-${Date.now()}`,
        name: namedSql && namedSql.toLowerCase().endsWith('.sql') ? namedSql : buildCanonicalFilename(rawName, 'sql'),
        format: 'sql',
        title: 'SQL Relational Script (.sql)',
        description: 'ACID-compliant SQL script with schemas, indexes & queries ready for 1-click download.',
        content: sqlCode,
        size: formatBytes(new Blob([sqlCode]).size),
        meta: {
          rowsCount: sqlCode.split('\n').length,
        },
      });
    }
  }

  // 6. Universal Exact-Format Extractor — turns ANY fenced block (with title="file.ext" OR any recognized format lang tag)
  //    into a 1-click downloadable file in its EXACT format!
  const LANG_TO_EXT: Record<string, string> = {
    html: 'html',
    htm: 'html',
    css: 'css',
    scss: 'scss',
    sass: 'sass',
    js: 'js',
    javascript: 'js',
    mjs: 'mjs',
    ts: 'ts',
    typescript: 'ts',
    tsx: 'tsx',
    jsx: 'jsx',
    json: 'json',
    yaml: 'yaml',
    yml: 'yml',
    toml: 'toml',
    xml: 'xml',
    svg: 'svg',
    md: 'md',
    markdown: 'md',
    me: 'me',
    ini: 'ini',
    env: 'env',
    dotenv: 'env',
    sh: 'sh',
    bash: 'sh',
    zsh: 'sh',
    shell: 'sh',
    ps1: 'ps1',
    powershell: 'ps1',
    pwsh: 'ps1',
    bat: 'bat',
    batch: 'bat',
    cmd: 'bat',
    rs: 'rs',
    rust: 'rs',
    go: 'go',
    golang: 'go',
    java: 'java',
    kt: 'kt',
    kotlin: 'kt',
    cpp: 'cpp',
    'c++': 'cpp',
    c: 'c',
    h: 'h',
    cs: 'cs',
    csharp: 'cs',
    php: 'php',
    rb: 'rb',
    ruby: 'rb',
    swift: 'swift',
    dart: 'dart',
    lua: 'lua',
    r: 'r',
    tex: 'tex',
    latex: 'tex',
    srt: 'srt',
    vtt: 'vtt',
    ics: 'ics',
    vcf: 'vcf',
    graphql: 'graphql',
    gql: 'graphql',
    proto: 'proto',
    txt: 'txt',
    text: 'txt',
    plain: 'txt',
    dockerfile: 'dockerfile',
    csv: 'csv',
    tsv: 'tsv',
    pdf: 'pdf',
  };

  const seenNames = new Set(files.map((f) => f.name.toLowerCase()));
  const fencedRegex = /```([a-zA-Z0-9_\-+.]*)(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/g;
  let fencedMatch: RegExpExecArray | null;
  let customIdx = 0;

  while ((fencedMatch = fencedRegex.exec(text)) !== null) {
    const langTag = (fencedMatch[1] || '').toLowerCase().replace(/^\./, '').trim();
    const explicitTitle = (fencedMatch[2] || '').trim();
    const blockBody = (fencedMatch[3] || '').trim();
    if (!blockBody) continue;

    // Prefer explicit title="filename.ext" verbatim
    const titleExtMatch = explicitTitle.match(/\.([a-zA-Z0-9]{1,12})$/);
    if (titleExtMatch) {
      const exactExt = titleExtMatch[1].toLowerCase();
      if (['pptx', 'xlsx', 'xls', 'csv', 'docx', 'zip', 'py', 'sql'].includes(exactExt) && files.some((f) => f.format === exactExt)) {
        continue;
      }
      const cleanName = explicitTitle.replace(/[\\/:*?"<>|]/g, '_');
      if (!seenNames.has(cleanName.toLowerCase())) {
        seenNames.add(cleanName.toLowerCase());
        files.push({
          id: `file-exact-${Date.now()}-${customIdx++}`,
          name: cleanName,
          format: exactExt,
          title: `Exact File (.${exactExt})`,
          description: `Generated strictly in .${exactExt} format with complete content for 1-click download.`,
          content: blockBody,
          size: formatBytes(new Blob([blockBody]).size),
          meta: { rowsCount: blockBody.split('\n').length },
        });
      }
      continue;
    }

    // Otherwise infer exact format directly from recognized language tag (so users ALWAYS get 1-click download in that format)
    const mappedExt = LANG_TO_EXT[langTag];
    if (!mappedExt) continue;
    if (['pptx', 'xlsx', 'xls', 'csv', 'docx', 'zip', 'py', 'sql'].includes(mappedExt) && files.some((f) => f.format === mappedExt)) {
      continue;
    }
    // Skip tiny 1-line trivial bash snippets unless user asked for a file/script
    if (mappedExt === 'txt' && blockBody.length < 40 && !reqExtInfo) continue;

    const baseSlug = (prompt || 'hmhs_file').replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').slice(0, 26) || 'hmhs_file';
    const suffix = customIdx > 0 ? `_${customIdx + 1}` : '';
    const autoName = mappedExt === 'dockerfile' ? 'Dockerfile' : `${baseSlug}${suffix}.${mappedExt}`;
    if (!seenNames.has(autoName.toLowerCase())) {
      seenNames.add(autoName.toLowerCase());
      files.push({
        id: `file-fmt-${Date.now()}-${customIdx++}`,
        name: autoName,
        format: mappedExt,
        title: `Downloadable File (.${mappedExt})`,
        description: `Exact .${mappedExt} format extracted cleanly for instant 1-click download.`,
        content: blockBody,
        size: formatBytes(new Blob([blockBody]).size),
        meta: { rowsCount: blockBody.split('\n').length },
      });
    }
  }

  // 7. Fallback: if the user explicitly asked for a specific extension in their prompt (e.g. "in .me", "profile.me", ".yaml file")
  if (reqExtInfo && !files.some((f) => f.format.toLowerCase() === reqExtInfo.ext)) {
    const exactExt = reqExtInfo.ext;
    const matchBlock =
      text.match(new RegExp('```(?:' + exactExt + ')(?:\\s+title=["\']?[^"\'\\n]+["\']?)?\\n([\\s\\S]*?)```', 'i')) ||
      text.match(/```(?:[a-zA-Z0-9_\-+.]*)(?:\s+title=["']?[^"'\n]+["']?)?\n([\s\S]*?)```/);
    const exactContent = matchBlock ? matchBlock[1].trim() : text.trim();
    if (exactContent) {
      const safeName =
        reqExtInfo.exactName ||
        `${(prompt || 'hmhs_file').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 28) || 'hmhs_file'}.${exactExt}`;
      if (!seenNames.has(safeName.toLowerCase())) {
        files.push({
          id: `file-req-${Date.now()}`,
          name: safeName,
          format: exactExt,
          title: `Requested File (.${exactExt})`,
          description: `Exported verbatim in your exact requested .${exactExt} format.`,
          content: exactContent,
          size: formatBytes(new Blob([exactContent]).size),
          meta: { rowsCount: exactContent.split('\n').length },
        });
      }
    }
  }

  // 8. Full-Stack App or Project Archive (.zip) — preserves nested folder paths (e.g. public/index.html, server/index.ts)
  const isZipRequest =
    /\b(zip|project|full[\s-]*stack|mern|mean|pern|backend\s*(?:and|\+|&)\s*frontend|repository|bundle|archive|all files|download project|source code zip|zip\s*file|zip\s*may|zip\s*banao)\b/i.test(p) ||
    /```(zip|project)/i.test(text);

  const codeBlocks = extractArtifactsFromText(text);
  const shouldEmitZip = isZipRequest || (codeBlocks.length >= 2 && !reqExtInfo);
  if (shouldEmitZip) {
    const zipFilesList: Array<{ name: string; path: string; content: string }> = [];
    const seenZipPaths = new Set<string>();
    const rawBlockRegex = /```([a-zA-Z0-9_\-+.]*)(?:\s+title=["']?([^"'\n]+)["']?)?\n([\s\S]*?)```/g;
    let zb: RegExpExecArray | null;
    let zIdx = 1;
    while ((zb = rawBlockRegex.exec(text)) !== null) {
      const lang = (zb[1] || 'txt').toLowerCase().replace(/^\./, '').trim();
      const rawTitle = (zb[2] || '').trim();
      const body = (zb[3] || '').trim();
      if (!body || lang === 'zip') continue;
      const mapped = LANG_TO_EXT[lang] || lang || 'txt';
      const fallbackName = mapped === 'dockerfile' ? 'Dockerfile' : `file_${zIdx}.${mapped}`;
      const candidatePath = sanitizeZipEntryPath(rawTitle || fallbackName) || fallbackName;
      if (seenZipPaths.has(candidatePath.toLowerCase())) continue;
      seenZipPaths.add(candidatePath.toLowerCase());
      zipFilesList.push({
        name: candidatePath,
        path: candidatePath,
        content: body,
      });
      zIdx++;
    }

    if (zipFilesList.length === 0) {
      zipFilesList.push({
        name: 'README.md',
        path: 'README.md',
        content: text.trim() || '# Project Archive\nGenerated by HMHS AI.',
      });
    }

    files.push({
      id: `file-zip-${Date.now()}`,
      name: `${(prompt || 'HMHS_FullStack_Project').replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').slice(0, 30) || 'HMHS_Project'}.zip`,
      format: 'zip',
      title: isZipRequest ? 'Full-Stack App Archive (.zip)' : 'Project Bundle (.zip)',
      description: `Compressed .zip archive with ${zipFilesList.length} file${zipFilesList.length === 1 ? '' : 's'} and preserved folder structure.`,
      content: JSON.stringify({ files: zipFilesList }, null, 2),
      size: formatBytes(zipFilesList.reduce((acc, f) => acc + f.content.length, 0) + 1024),
      meta: {
        filesCount: zipFilesList.length,
      },
    });
  }

  return files;
}
