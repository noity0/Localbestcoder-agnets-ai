// Auto-generated from https://github.com/HKUSTDial/Supervisor-Skills (12 PhD research & supervisor skills)
// Combined into HMHS AI always-on runtime system across Coder (3.5), Gemini Daily (3.1), Brain, and all 59 agents.

import type { ExtendedSystemSkill } from "./extraSkillsCatalog.ts";

export const SUPERVISOR_SKILLS_TOTAL = 12;

export const SUPERVISOR_SKILLS_SOURCE = "https://github.com/HKUSTDial/Supervisor-Skills";

export const SUPERVISOR_SKILLS_CATALOG: ExtendedSystemSkill[] = [
  {
    "id": "drawio-reconstruction",
    "name": "Draw.io Reconstruction",
    "source": "supervisor-skills",
    "domain": "ui-ux-design",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": "Reconstructs reference images into high-fidelity, editable Draw.io files with rendered previews: native Draw.io elements carry text and structure, SVG covers simple icons that match the reference, and cropped or transparent PNGs preserve complex visuals. Use w",
    "triggers": [
      "drawio",
      "draw.io",
      "diagram reconstruction",
      "flowchart xml",
      "mxgraph",
      "editable diagram"
    ],
    "relatedSkills": [],
    "workflow": [
      "Treat the request as batch reconstruction when it names a folder, multiple image files, a glob/pattern, or any target that resolves to 2 or more…",
      "Create and review the manifest before detailed per-image work begins.",
      "When sub-agent tooling is available and useful, use a bounded worker pool no larger than the available concurrency and the number of pending ima…",
      "When sub-agent tooling is unavailable, disabled, capacity-limited, or unnecessary for a small batch, process entries serially in manifest order.…",
      "Tell the user about scheduling limitations only when they materially affect timing or delivery. Do not block a valid batch solely because parall…"
    ],
    "mustDo": [
      "If it is text or structure, use Draw.io native elements.",
      "If it is a visual element with distinctive reference style, dense detail, gradients, shadows, multi-object composition, or scene/…",
      "If it is a simple clean icon, use SVG/native only when the SVG can match the reference's shape, stroke, proportions, fill, and vi…",
      "If an SVG would be semantically correct but visually generic, do not use it. Crop the reference or create a closer shape-level SV…",
      "If a crop is blurry, contaminated, or has a visible rectangle, first fix the crop/background. Switch to SVG only if the visual is…"
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "rebuttal-guidance",
    "name": "Rebuttal Guidance",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Provides actionable peer-review rebuttal guidance (not full rebuttal prose) using conditional persuasion P(Z|X,Y): match reviewer mindset X, recommend strategy Y, optionally ground in manuscript evidence and similar successful historical (review, rebuttal) ",
    "triggers": [
      "rebuttal",
      "peer review",
      "reviewer response",
      "meta-review",
      "camera ready",
      "icml",
      "neurips",
      "iclr",
      "review"
    ],
    "relatedSkills": [],
    "workflow": [
      "X: reviewer mindset (behavior cluster inferred from review text)",
      "Y: rebuttal strategy vector (which tactics to emphasize)",
      "Z: success (score increase or paper accepted)",
      "User pastes Weaknesses / Questions from ICLR, NeurIPS, ICML, EMNLP, etc."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "benchmark-paper-template",
    "name": "Benchmark Paper Template",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": "Structures Benchmark and Evaluation papers using the five-pillar framework (Research Gap, Construction Pipeline, Evaluation Framework, Empirical Findings, optional Companion Method). Returns a completeness audit, a six-part Introduction logic chain, a Section ",
    "triggers": [
      "benchmark paper",
      "evaluation paper",
      "dataset paper",
      "leaderboard",
      "benchmark design",
      "benchmark",
      "evaluation",
      "research",
      "method",
      "introduction"
    ],
    "relatedSkills": [],
    "workflow": [
      "Five-pillar completeness audit: is the Research Gap articulated? Is the Construction Pipeline principled? Is the Evaluation Framework fine-…",
      "Introduction six-part logic chain: Background + Running Example, Existing-Benchmark Limitations (no more than three), Research Questions, D…",
      "Section skeleton for §2 to §7: the Proposed Benchmark (design goals and task scope, construction pipeline, benchmark characteristics), Opti…",
      "Pre-submission self-check: four-category reviewer checklist (Introduction, Benchmark section, Experiments, Overall) with Critical, Major, M…"
    ],
    "mustDo": [
      "Research Gap: which dimension of evaluation does existing work miss?",
      "Construction Pipeline: how is the data built at scale without losing quality?",
      "Evaluation Framework: what is the fine-grained taxonomy?",
      "Empirical Findings: what capability boundary does this reveal?",
      "Companion Method (optional): a specialized model tuned for this benchmark."
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "deep-research",
    "name": "Deep Research",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Runs a deep, survey-grade literature investigation on a research topic: freezes research questions, searches from multiple adversarial perspectives, verifies every citation, synthesizes evidence into a MECE taxonomy with in-sentence cross-comparison, and an",
    "triggers": [
      "deep research",
      "literature review",
      "systematic review",
      "research report",
      "citation",
      "evidence synthesis",
      "state of the art",
      "survey",
      "research"
    ],
    "relatedSkills": [],
    "workflow": [
      "\"Survey this direction for me.\" \"What is the state of X?\"",
      "\"What are the key works, debates, and open problems in this area?\"",
      "\"I need a literature review before committing to this topic.\"",
      "Judging whether one specific idea is worth pursuing: idea-evaluator."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "figure-designer",
    "name": "Figure Designer",
    "source": "supervisor-skills",
    "domain": "ui-ux-design",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Advises on the design of the three core figures in a technical paper: the Motivated Example (Figure 1), the Solution Overview (Methodology), and the Experimental Results figures. Recommends the right design paradigm, layout, labelling, and tool for each fig",
    "triggers": [
      "scientific figure",
      "paper figure",
      "architecture diagram",
      "experimental plot",
      "solution overview",
      "motivated example",
      "matplotlib",
      "paper",
      "figure"
    ],
    "relatedSkills": [],
    "workflow": [
      "Before drawing any figure in a paper.",
      "The user asks to 'design a figure', 'draw Figure 1', 'plot",
      "The user has drawn a figure and wants a design audit.",
      "The user is unsure which figure type or paradigm to choose."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "idea-evaluator",
    "name": "Idea Evaluator",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Evaluates a preliminary research idea against a five-dimension framework (Higher, Faster, Stronger, Cheaper, Broader) plus idea-lifecycle and student-capability matching, paradigm-shift probing, and a fatal-flaws audit. Returns a reviewer-style verdict; non",
    "triggers": [
      "evaluate idea",
      "research idea",
      "novelty",
      "fatal flaw",
      "idea evaluation",
      "proposal critique",
      "feasibility",
      "research",
      "idea"
    ],
    "relatedSkills": [],
    "workflow": [
      "The user has a draft idea and asks whether it is worth pursuing.",
      "The user asks for novelty check, feasibility assessment, or scoring.",
      "Before the user commits to a paper scope or starts implementation.",
      "The user is comparing two or three candidate ideas and needs a"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "intro-drafter",
    "name": "Introduction Drafter",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Drafts the Introduction prose for a technical paper, guided internally by a six-paragraph flowchart: background and running example, existing limitations, problem essence and goal, key challenges, solution overview, contributions. Positions the paper as Tec",
    "triggers": [
      "intro drafter",
      "introduction",
      "paper"
    ],
    "relatedSkills": [],
    "workflow": [
      "\"Write the Introduction.\" \"Draft the Intro from this idea.\"",
      "The user has a paragraph of research thinking and wants finished prose,",
      "The user has Goal and Key Idea settled but no Introduction text yet.",
      "The user pastes references and asks for them woven into the Introduction."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "paper-polish",
    "name": "Paper Polish",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Polishes existing academic prose while preserving the author's meaning: grammar and flow repair, tone calibration against evidence strength, AI-tone removal, and Chinese-to-English rewriting at submission quality. Never fabricates data, citations, or claims",
    "triggers": [
      "paper polish"
    ],
    "relatedSkills": [],
    "workflow": [
      "The user has written sentences, paragraphs, or a full draft and wants the",
      "The user asks to \"polish this\", \"fix the wording\", \"make this sound less",
      "No prose exists yet and the user wants a section written from an idea. Use",
      "The user wants the paper's logic skeleton planned. Use tech-paper-template."
    ],
    "mustDo": [],
    "mustNotDo": [
      "no data, numbers, thresholds, or parameters;",
      "no equations (if the original has none, do not \"helpfully add one\");",
      "no experimental results or comparisons;"
    ],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "paper-writer",
    "name": "Paper Writer",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Drafts publishable paper prose from the author's own materials, from a single paragraph to a full manuscript, across STEM and non-STEM fields. Every factual claim traces to user input, verified retrieval, or field common knowledge; citations pass an indepen",
    "triggers": [
      "paper writer",
      "paper"
    ],
    "relatedSkills": [],
    "workflow": [
      "Granularity: full paper (produce working files: Evidence Map, chapter",
      "Paradigm, judged by research method, not by discipline name:",
      "Mode: Draft (default; structural placeholders allowed in tables only)",
      "Inventory the user's materials. When they live in workspace files, read",
      "Build the literature pool with two or three retrieval rounds under"
    ],
    "mustDo": [
      "Every factual claim has one of three origins: the user's materials, this",
      "Delivered prose contains zero bracketed placeholder tags of any kind. A",
      "Concrete details the user did not provide are not written: no invented",
      "Claim strength never exceeds evidence strength.",
      "Real results and planned or expected results are phrased differently and"
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "pre-submission-reviewer",
    "name": "Pre-Submission Reviewer",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Runs a pre-submission review of a technical paper across five",
    "triggers": [
      "pre submission reviewer",
      "review",
      "paper"
    ],
    "relatedSkills": [],
    "workflow": [
      "Three to five days before a submission deadline.",
      "The user asks to 'review this paper', 'audit before submission',",
      "After a camera-ready revision, before sending the final version.",
      "After any major rewrite (rebuttal responses, Section 3 overhaul)."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "tech-paper-template",
    "name": "Tech Paper Template",
    "source": "supervisor-skills",
    "domain": "research-academic",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Structures a technical paper's full logical skeleton using a thinking-template table (research background, limitations, key idea or goal, challenges, methodology modules, contributions), positions the paper as Technique or New Problem/Setting, and runs a fo",
    "triggers": [
      "tech paper template",
      "paper",
      "research",
      "idea"
    ],
    "relatedSkills": [],
    "workflow": [
      "Early brainstorming of a paper project.",
      "Weekly progress meeting with an advisor or collaborator.",
      "Pre-drafting planning after idea-evaluator returns Strong Accept.",
      "The paper's logic chain feels incoherent and needs an audit."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  },
  {
    "id": "vibe-research-workflow",
    "name": "Vibe Research Workflow",
    "source": "supervisor-skills",
    "domain": "ui-ux-design",
    "role": "research-supervisor",
    "scope": "research-and-execution",
    "outputFormat": "structured",
    "description": ">- Guides AI-assisted research across three sub-flows, Vibe Coding, Vibe Figure, and Vibe Writing, with behavioural rules that keep the user in charge of academic judgment while delegating mechanical work to AI. Recommends the right tool (Cursor, Claude Code, ",
    "triggers": [
      "vibe research workflow",
      "research",
      "figure",
      "writing"
    ],
    "relatedSkills": [],
    "workflow": [
      "Starting a new AI-assisted work block (a morning of coding, a",
      "The user asks 'how to use AI for research', 'Vibe Coding tips',",
      "The user is choosing between Cursor, Claude Code, Codex, Figma,",
      "The user wants a workflow plan for a multi-day project",
      "The user suspects AI output has drifted into unacceptable"
    ],
    "mustDo": [
      "AI-assisted work is permitted for literature search and",
      "Research ideas, problems, designs, technical paths,",
      "Every AI-generated or AI-assisted passage is verified by the",
      "No fabricated citations; references come from the user's own",
      "No academic misconduct, including fabricated data,"
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/HKUSTDial/Supervisor-Skills"
  }
];
