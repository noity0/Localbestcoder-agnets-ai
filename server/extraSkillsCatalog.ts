// Auto-generated combined skills catalog from:
// 1. https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
// 2. https://github.com/rebelytics/one-skill-to-rule-them-all
// 3. https://github.com/DeadInternetStudios/100x-engineer-skill
// 4. https://github.com/foryourhealth111-pixel/Vibe-Skills
// Combined with Jeffallan/claude-skills as one always-on runtime system across all HMHS AI models & agents.

import type { JeffallanSkill } from "./jeffallanSkillsCatalog.ts";

export interface ExtendedSystemSkill extends JeffallanSkill {
  source: string;
}

export const EXTRA_SKILLS_TOTAL = 277;

export const EXTRA_SKILLS_SOURCES = {
  "ui-ux-pro-max": 7,
  "one-skill": 1,
  "100x-engineer": 16,
  "vibe-skills": 253
};

export const EXTRA_SKILLS_CATALOG: ExtendedSystemSkill[] = [
  {
    "id": "banner-design",
    "name": "Banner Design - Multi-Format Creative Banner System",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Design banners for social media, ads, website heroes, creative assets, and print. Multiple art direction options with optional generated or supplied visuals. Actions: design, create, generate banner. Platforms: Facebook,",
    "triggers": [
      "banner design"
    ],
    "relatedSkills": [],
    "workflow": [
      "Purpose — social cover, ad banner, website hero, print, or creative asset?",
      "Platform/size — which platform or custom dimensions?",
      "Content — headline, subtext, CTA, logo placement?",
      "Brand — existing brand guidelines, logo files, colors, or typography?"
    ],
    "mustDo": [
      "Safe zones: critical content in central 70-80% of canvas",
      "CTA: one per banner, bottom-right, min 44px height, action verb",
      "Typography: max 2 fonts, min 16px body, ≥32px headline",
      "Text ratio: under 20% for ads (Meta penalizes heavy text)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "brand",
    "name": "Brand",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Brand voice, visual identity, messaging frameworks, asset management, brand consistency. Activate for branded content, tone of voice, marketing assets, brand compliance, style guides.",
    "triggers": [
      "brand"
    ],
    "relatedSkills": [],
    "workflow": [
      "Brand voice definition and content tone guidance",
      "Visual identity standards and style guide development",
      "Messaging framework creation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "design",
    "name": "Design",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini, Atlas Cloud, MuAPI, or MartLLM AI), corporate identity program (50 deliverables, CIP mockups), HTML presentations",
    "triggers": [
      "design"
    ],
    "relatedSkills": [],
    "workflow": [
      "Gather requirements via AskUserQuestion — purpose, platform, content, brand, style, quantity",
      "Research — Read references/banner-sizes-and-styles.md and use the bundled ui-ux-pro-max skill for style and palette guidance; if…",
      "Design — Create the HTML/CSS banner at exact platform dimensions; use supplied assets or CSS-built visuals, or an authorized imag…",
      "Export — Capture PNG at exact dimensions with the runtime's browser or screenshot capability; if unavailable, deliver the HTML/CS…"
    ],
    "mustDo": [
      "Safe zones: critical content in central 70-80%",
      "One CTA per banner, bottom-right, min 44px height",
      "Max 2 fonts, min 16px body, ≥32px headline",
      "Text under 20% for ads (Meta penalizes)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "design-system",
    "name": "Design System",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Token architecture, component specifications, and slide generation. Three-layer tokens (primitive→semantic→component), CSS variables, spacing/typography scales, component specs, strategic slide creation. Use for design t",
    "triggers": [
      "design system"
    ],
    "relatedSkills": [],
    "workflow": [
      "Design token creation",
      "Component state definitions",
      "CSS variable systems"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "slides",
    "name": "Slides",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies.",
    "triggers": [
      "slides"
    ],
    "relatedSkills": [],
    "workflow": [
      "Marketing presentations and pitch decks",
      "Data-driven slides with Chart.js",
      "Strategic slide design with layout patterns"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ui-styling",
    "name": "UI Styling Skill",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and canvas-based visual designs. Use when building user interfaces, implementing ",
    "triggers": [
      "ui styling"
    ],
    "relatedSkills": [],
    "workflow": [
      "shadcn/ui: https://ui.shadcn.com/llms.txt",
      "Tailwind CSS: https://tailwindcss.com/docs",
      "Building UI with React-based frameworks (Next.js, Vite, Remix, Astro)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ui-ux-pro-max",
    "name": "UI/UX Pro Max - Design Intelligence",
    "source": "ui-ux-pro-max",
    "domain": "ui-ux-design",
    "role": "designer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, respon",
    "triggers": [
      "ui ux pro max"
    ],
    "relatedSkills": [],
    "workflow": [
      "New project/page or system-wide visual direction → use --design-system.",
      "Targeted concern or component bug → use one explicit --domain.",
      "Implementation question in a known stack → use --stack. For a component bug in a known stack, run the --domain search from i…"
    ],
    "mustDo": [
      "Accessibility first: contrast >= 4.5:1, alt text, keyboard navigation, ARIA labels.",
      "Touch & interaction: min 44x44px hit targets, 8px+ spacing, clear loading feedback.",
      "Layout & responsive: mobile-first breakpoints, zero horizontal overflow, CLS < 0.1.",
      "Typography & tokens: base 16px, line-height 1.5, semantic theme color tokens, SVG icons (no emoji icons)."
    ],
    "mustNotDo": [
      "Remove focus rings or leave icon-only buttons unlabeled.",
      "Use gray-on-gray low contrast, body text under 12px, or fixed px widths causing scroll.",
      "Use arbitrary hover-only actions or jarring 0ms state jumps."
    ],
    "knowledge": ""
  },
  {
    "id": "task-observer",
    "name": "Task Observer",
    "source": "one-skill",
    "domain": "workflow",
    "role": "meta-observer",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Turns corrections, repeated workflows and judgement calls from work sessions into small, evidenced skill updates: logs each observation with its source, stages every change for your approval, and flags repeating work as ",
    "triggers": [
      "task observer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Notice corrections, repeated workflows, and judgment calls during any multi-step task.",
      "Distinguish transient prompt details from reusable cross-task skill improvements.",
      "Carry validated lessons forward cleanly inside the active task report and next step."
    ],
    "mustDo": [
      "Anchor observations to concrete evidence from the current session.",
      "Flag recurring manual steps or failures as reusable system rules."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "100x",
    "name": "100x",
    "source": "100x-engineer",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the owner types 100x, with or without a brief: a bug to fix, a feature to add or an app to build. Also for a prototype worth keeping, or a fix with proof that it works. It sizes the job, does it, uses the result",
    "triggers": [
      "100x"
    ],
    "relatedSkills": [],
    "workflow": [
      "Morning test. The owner opens it cold. In 60 seconds they feel something, in five minutes they know if it deserves more of t…",
      "Name the moment. One sentence for the moment that makes someone want this. Everything serves it. No moment, no finished firs…",
      "Decide, infer, log. When the owner is away (overnight, a fill clock) nobody answers. Take the most reasonable reading, the c…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-adhd",
    "name": "ADHD",
    "source": "100x-engineer",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-adhd, or when the owner wants short back and forth: 'adhd mode', 'go back and forth with me', 'ask me questions', 'talk it through'. Small turns: at most three points, one question, then wait. It answers qu",
    "triggers": [
      "100x adhd"
    ],
    "relatedSkills": [],
    "workflow": [
      "Start in the first reply, with no greeting. A question in the message: answer it in the shape above. An idea: step 3. Nothing: wi…",
      "A question about a project or a run: read first. 100x status, .100x/STATE.md, the last five rows of .100x/decisions.tsv, git log…",
      "An idea: shape it into a brief, one question at a time. The moment, the signature moment that makes someone want it. Who it is fo…",
      "Go. The owner says go, or \"build it\": follow the 100x skill from Stage 0 with the brief you shaped together, or the mode skill th…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-bakeoff",
    "name": "Bake-off",
    "source": "100x-engineer",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-bakeoff, or when the owner asks whether 100x makes better prototypes than the same agent without it: 'does 100x help', 'run the bake-off', 'compare with and without the skill'. Runs a blind skill-off agains",
    "triggers": [
      "100x bakeoff"
    ],
    "relatedSkills": [],
    "workflow": [
      "The helper. 100x helper models is the check: it lists the model ids, or says why it cannot. The Cursor SDK is not installed. Run…",
      "Read evals/PROTOCOL.md in the 100x repo. 100x eval bakeoff init prints its path. It fixes the rule for the word and names the thr…",
      "One model. The protocol wants the same model for every arm and judge, the one the owner's rules name, or the model this thread ru…",
      "Folder. Somewhere neutral, never under .100x and never with 100x in the path, because a judge sees its path. 100x eval bakeoff in…"
    ],
    "mustDo": [
      "The tool's word is the only verdict. \"Ahead\" when the report says ahead, \"not shown\" otherwise, and never a softer or a…",
      "Blind by instruction and by scan, not by construction. A judge is never told which side is which, never pointed at the…",
      "One helper at a time, one model for every arm and judge, and a model that did not run is not a run. Nothing is run on a…",
      "The same conditions for both arms. Only the second arm's task has a method paragraph."
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-continue",
    "name": "Continue",
    "source": "100x-engineer",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-continue, or when a 100x run stopped and the owner says to pick it up: 'continue the run', 'resume the 100x run'. A watchdog message asks for the same. Resumes the unfinished run in this folder from its las",
    "triggers": [
      "100x continue"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run 100x status. If the Handoff line says PENDING, and this is a new clean session, run 100x handoff resume first: it prints and…",
      "Decide by what you found.",
      "No .100x folder, or no run in it: say so in one line and ask for the brief.",
      "100x status says FINISHED, step 1 resumed no handoff, and no grind is still going (project.md has no Grind: yes, or 100x config p…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-cook",
    "name": "Cook",
    "source": "100x-engineer",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-cook, or when the owner gives one simple idea and wants the finished product back: 'let it cook', 'cook me a booking app', 'build the whole thing until it is ready to ship', 'one prompt to a finished produc",
    "triggers": [
      "100x cook"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read the message.",
      "An idea, however short: go on. A simple prompt is what this is for, so do not ask for a longer one. Ask one short question only w…",
      "No idea, and a project here that is not finished: cook that. Read what exists, keep what works, and let step 3 find what is missi…",
      "No idea and no project: one line asking what to make. Create nothing."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-grind",
    "name": "Grind",
    "source": "100x-engineer",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-grind, or when the owner wants work judged and fixed until a judge says yes: 'grind it', 'keep going until it is ready to ship', 'do not stop until the judge is happy'. Keeps judge rounds going past the usu",
    "triggers": [
      "100x grind"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read the message and 100x status. A solo run (run.json says mode solo) cannot grind, because the green light has to come from a f…",
      "A brief: this is a normal build with the grind on. Follow the 100x skill from Stage 0. Its step 6 turns the grind on once the fol…",
      "No brief and a run in this folder: grind it. A run still before stage 6 goes through the 100x-continue skill first. A run that al…",
      "No brief and no run: one line asking for the brief. Create nothing."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-judge",
    "name": "Judge",
    "source": "100x-engineer",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-judge, or when the owner wants a second model to judge what 100x already built: 'judge it', 'is this ready to ship'. Runs judge rounds, triage and fixes, and builds nothing new. Stage 6 of a normal build ru",
    "triggers": [
      "100x judge"
    ],
    "relatedSkills": [],
    "workflow": [
      "100x review-call. If it says review is off, run the 100x run set review command it prints, which records unreviewed with that rea…",
      "Commit or save all work. The reviewer shares this checkout, so uncommitted files are visible to it. Stop your own dev server so i…",
      "100x brief. It opens the next round, archives the last one and carries the earlier findings with your answers to the judge. Skim…",
      "100x log review \"starting the second-model review\" \"<why now>\" with the model name from step 1. With no judge chosen, write this…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-mockup",
    "name": "Mockup",
    "source": "100x-engineer",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-mockup, or when the owner wants to see an idea as running code fast: 'mock it up', 'just show me'. Only the moment has to work. It runs no judges, takes about 15 minutes and ends UNREVIEWED, and says so on ",
    "triggers": [
      "100x mockup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Model. 100x config target quick. When it prints a model and your app shows this thread on another model or a lower effort, say so…",
      "Folder. In an empty folder, build there. Inside an existing project, use mockups/<slug>/. Otherwise ./<slug>/. 100x init (with --…",
      "The question. One sentence, \"Does <thing> feel <way>?\". It decides what to build and what to fake. 100x log --start <slug>-<yyyym…",
      "Smallest stack. One index.html with inline CSS and JavaScript, no install and no build, unless the question needs a server or the…"
    ],
    "mustDo": [
      "No judges, no deploy, no tests beyond \"it loads and the key moment works\".",
      "Code quality does not count. Spaghetti is fine. Nothing in a mockup gets reused.",
      "A licence question never stops a mockup, and the licence still applies. Use your own art, anything you may reuse, or a…",
      "Only the moment has to work. Dead buttons and fake screens are fine when they do not block it."
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-overnight",
    "name": "Overnight",
    "source": "100x-engineer",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-overnight, or when the owner is leaving and wants finished prototypes waiting: 'while I sleep', 'I'm leaving', 'build these tonight', several briefs at once. Sets the clock, arms the watchdog, runs one brie",
    "triggers": [
      "100x overnight"
    ],
    "relatedSkills": [],
    "workflow": [
      "Briefs. Split what the owner wrote into separate ideas. Wake time from the owner's words. With none, use 07:00 and log it. Never…",
      "Model. 100x config target overnight is the model for the children. Empty means they follow this thread, except where helper.only…",
      "One brief. Run the pipeline of the 100x skill here, record Mode: overnight under Modifiers in project.md, run 100x config preset…",
      "Several briefs."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-report",
    "name": "Report",
    "source": "100x-engineer",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-report, or when the owner comes back and asks what 100x finished: 'what got built', 'show me the report', 'morning report'. Ranks the finished runs, says what each is and why the judge held any back, lists ",
    "triggers": [
      "100x report"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run 100x morning. It prints the ranking, best verdict first, and writes ~/.100x/morning/index.html. The command is yours: the own…",
      "The window is morning.windowHours (18 by default). \"since 2d\" after the call is --since 2d, and \"all\" is --all.",
      "An empty ranking is a result. Say so, then run 100x registry list --all to look for older runs before concluding nothing finished.",
      "A run the page left out because its record is damaged is named in the command's warnings, with the command that drops it. Repeat…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-setup",
    "name": "Setup",
    "source": "100x-engineer",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-setup, or when the owner wants to choose the models, effort or judge for 100x, or a 100x doctor check says settings are missing. Asks one question, 'which models do which job', sorts the answer into jobs an",
    "triggers": [
      "100x setup"
    ],
    "relatedSkills": [],
    "workflow": [
      "100x config print --sources. Find the model list for this app, as 100x ref apps says. In Cursor it is 100x helper models, after 1…",
      "Scope. Setup is global unless the owner says \"local\" or \"this project\". Local writes <project>/.100x/config.json and wins over gl…",
      "Ask one question, exactly in this shape. Nothing before it, nothing after it.",
      "Read the answer and sort it. It may name 3 vendors and 7 models at different efforts. Common sense, in this order."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-solo",
    "name": "Solo",
    "source": "100x-engineer",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-solo, or when the owner wants a whole 100x run done by this one model in this one chat, with no subagents, no helpers and no second model: 'solo', 'do it all yourself', 'never delegate'. Same pipeline as 10",
    "triggers": [
      "100x solo"
    ],
    "relatedSkills": [],
    "workflow": [
      "Stage 0 steps 1 to 4 of the 100x skill. Solo starts a new run: an unfinished run in this folder that began another way keeps its…",
      "Step 5, the prompt, and 100x prompt check. Then the plan challenge: 100x solo new plan, fill it in, and fix project.md where it f…",
      "Step 6 and 7. Write Mode: solo under Modifiers in project.md, and drop max N subagents. Step 8, the pre-flight: the line about th…",
      "Stages 1 to 3 as the guides say. At the end of core, build and depth, before the stage's commit and tag: 100x solo new core, buil…"
    ],
    "mustDo": [
      "No other model, ever, for any reason. When something needs a second opinion, say so in the final message and leave it t…",
      "The challenge files are the evidence. A look that left no file did not happen.",
      "Never write that another model looked, name a judge you did not run, or let a note suggest it.",
      "Findings before fixes. Triage before changes. Never edit findings.md after triage to drop a finding you dislike."
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-status",
    "name": "Status",
    "source": "100x-engineer",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-status, or when the owner asks where a 100x project is at: 'where are we at', 'explain where this run is'. Answers in at most six lines: stage, done, next, risks, and the one thing waiting on the owner. Not",
    "triggers": [
      "100x status"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run 100x status. Read .100x/STATE.md and the last five lines of .100x/decisions.tsv. git log --oneline -5. Its Stage, Next and Ri…",
      "Answer in at most six lines, one idea per line:",
      "Stage. Which stage the run is at, in plain words. 100x ref words has a phrase for each stage. In the judge rounds, add the round…",
      "Done. What is finished and proven, with the number or screenshot that proves it."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "100x-wrapup",
    "name": "Wrap up",
    "source": "100x-engineer",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use for /100x-wrapup, or when a deadline is close and a project must just work: 'wrap it up', 'I have until 5pm'. The main path runs from a clean start, everything unfinished is hidden or removed cleanly, and a short not",
    "triggers": [
      "100x wrapup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Model. 100x config target quick. If it names a model ({} means this thread's own model, so there is nothing to compare) and this…",
      "Deadline. Take it from the message and write it in digits: \"by five\" is by 5pm, \"in an hour\" is in 60 minutes. With none, use 60…",
      "Branch 100x/wrapup-<yyyymmdd>, made with git switch -c. Stage only files you changed and leave the owner's other uncommitted file…",
      "The one path. One sentence in verbs, \"A user signs in, adds an item, sees the total\". Take it from .100x/project.md, the README,…"
    ],
    "mustDo": [
      "No new features, no dependency upgrades, no schema or data changes.",
      "No deploy. A preview only when the project already has one configured and the owner asked for it. Never production.",
      "No sound. Mute every browser you drive.",
      "If the path cannot work before the deadline, say that at the halfway mark in WRAPUP.md and wrap up what does work."
    ],
    "mustNotDo": [],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "prove-it",
    "name": "Prove it",
    "source": "100x-engineer",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use before claiming work is done, fixed, working or passing, and before committing or opening a PR. Runs the smallest real check that could prove the claim wrong, shows the evidence, and states exactly what was checked a",
    "triggers": [
      "prove it"
    ],
    "relatedSkills": [],
    "workflow": [
      "Name the claim. One sentence: what exactly is supposed to work now.",
      "Pick the smallest check that could prove it wrong. A test that fails",
      "Run it for real, after the last edit. Show the output, or a short",
      "State the scope plainly. \"Checked X on Y\" is honest. \"The app"
    ],
    "mustDo": [
      "Name the exact claim in one concrete sentence before marking work complete.",
      "Run the smallest real verification check that could disprove the claim, after the final edit.",
      "State plainly what was verified and honestly name anything left unverified."
    ],
    "mustNotDo": [
      "Claim done/fixed/passing based on memory, code reading alone, or pre-edit checks."
    ],
    "knowledge": "https://github.com/DeadInternetStudios/100x-engineer-skill"
  },
  {
    "id": "unslop-text",
    "name": "unslop-text",
    "source": "100x-engineer",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": ">- Rewrites padded, stock or stiff text so it reads plain and natural, then checks the result: a changed number, code block, link or placeholder fails, and a lost name, negation, hedge or condition warns. Works on Englis",
    "triggers": [
      "unslop text"
    ],
    "relatedSkills": [],
    "workflow": [
      "Each sentence does a job the reader needs. Nothing performs importance.",
      "Numbers, names, code, links, placeholders, tags and warnings stay the same. unslop check reports no errors.",
      "The text sounds like a competent colleague. Sentence length varies."
    ],
    "mustDo": [
      "Numbers, units, prices, percentages, versions, dates and times.",
      "Names of people, products, places and companies. Acronyms.",
      "Code, commands, flags, paths, file names, URLs, link targets, email addresses.",
      "Placeholders ({name}, %s, ${x}), markup tags, keys, escape sequences."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "skill-creator",
    "name": "Skill Creator",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Guide for creating effective skills. This skill should be used when users want to create a new skill (or update an existing skill) that extends Codex's capabilities with specialized knowledge, workflows, or tool integrat",
    "triggers": [
      "skill creator"
    ],
    "relatedSkills": [],
    "workflow": [
      "Form filling: See FORMS.md for complete guide",
      "API reference: See REFERENCE.md for all methods",
      "Examples: See EXAMPLES.md for common patterns"
    ],
    "mustDo": [
      "Frontmatter (YAML): Contains name and description fields. These are the only fields that Codex reads to determine when…",
      "Body (Markdown): Instructions and guidance for using the skill. Only loaded AFTER the skill triggers (if at all).",
      "UI-facing metadata for skill lists and chips",
      "Read references/openai_yaml.md before generating values and follow its descriptions and constraints"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "skill-installer",
    "name": "Skill Installer",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Install Codex skills into $CODEX_HOME/skills from a curated list or a GitHub repo path. Use when a user asks to list installable skills, install a curated skill, or install a skill from another repo (including private re",
    "triggers": [
      "skill installer"
    ],
    "relatedSkills": [],
    "workflow": [
      "List skills when the user asks what is available, or if the user uses this skill without specifying what to do. Default list…",
      "Install from the curated list when the user provides a skill name.",
      "Install from another repo when the user provides a GitHub repo/path (including private repos)."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "lqf_machine_learning_expert_guide",
    "name": "LQF Machine Learning Expert Guide",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "LQF Machine Learning Expert Guide - Routed skill for ML/Statistical Modeling with Critical Discussion Mode. Triggers on: machine learning, modeling, prediction, training, classification, regression, clustering, deep lear",
    "triggers": [
      "lqf machine learning expert guide"
    ],
    "relatedSkills": [],
    "workflow": [
      "No First-Pass Acceptance: Never accept initial proposals without critique",
      "Minimum 3 Iteration Cycles: Propose → Critique → Refine → Repeat (3x minimum)",
      "Evidence-Based Critique: Every critique must cite specific ML concerns",
      "Tiered Information Requirements:"
    ],
    "mustDo": [
      "No First-Pass Acceptance: Never accept initial proposals without critique",
      "Minimum 3 Iteration Cycles: Propose → Critique → Refine → Repeat (3x minimum)",
      "Evidence-Based Critique: Every critique must cite specific ML concerns",
      "Tiered Information Requirements:"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "adaptyv",
    "name": "Adaptyv",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Cloud laboratory platform for automated protein testing and validation. Use when designing proteins and needing experimental validation including binding assays, expression testing, thermostability measurements, enzyme a",
    "triggers": [
      "adaptyv"
    ],
    "relatedSkills": [],
    "workflow": [
      "Contact support@adaptyvbio.com to request API access (platform is in alpha/beta)",
      "Receive your API access token",
      "Set environment variable:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "aeon",
    "name": "Aeon Time Series Machine Learning",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used for time series machine learning tasks including classification, regression, clustering, forecasting, anomaly detection, segmentation, and similarity search. Use when working with temporal data,",
    "triggers": [
      "aeon"
    ],
    "relatedSkills": [],
    "workflow": [
      "Classifying or predicting from time series data",
      "Detecting anomalies or change points in temporal sequences",
      "Clustering similar time series patterns"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "algorithmic-art",
    "name": "Algorithmic Art",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code, generative art, algorithmic art, flow fields, or particle systems. C",
    "triggers": [
      "algorithmic art"
    ],
    "relatedSkills": [],
    "workflow": [
      "Interpret the user's intent - What aesthetic is being sought?",
      "Create an algorithmic philosophy (4-6 paragraphs) describing the computational approach",
      "Implement it in code - Build the algorithm that expresses this philosophy",
      "Design appropriate parameters - What should be tunable?"
    ],
    "mustDo": [
      "ALGORITHMIC PHILOSOPHY: Creating a computational worldview to be expressed through code",
      "PROCESS OVER PRODUCT: Always emphasize that beauty emerges from the algorithm's execution - each run is unique",
      "PARAMETRIC EXPRESSION: Ideas communicate through mathematical relationships, forces, behaviors - not static composition",
      "ARTISTIC FREEDOM: The next Claude interprets the philosophy algorithmically - provide creative implementation room"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "alpha-vantage",
    "name": "Alpha Vantage  Financial Market Data",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access real-time and historical stock market data, forex rates, cryptocurrency prices, commodities, economic indicators, and 50+ technical indicators via the Alpha Vantage API. Use when fetching stock prices (OHLCV), com",
    "triggers": [
      "alpha vantage"
    ],
    "relatedSkills": [],
    "workflow": [
      "Get a free key at https://www.alphavantage.co/support/#api-key (premium plans available for higher rate limits)",
      "Set as environment variable:",
      "Free tier: 25 requests/day (as of 2026)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "architecture-patterns",
    "name": "Architecture Patterns",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Implement proven backend architecture patterns including Clean Architecture, Hexagonal Architecture, and Domain-Driven Design. Use when architecting complex backend systems or refactoring existing applications for better",
    "triggers": [
      "architecture patterns"
    ],
    "relatedSkills": [],
    "workflow": [
      "Designing new backend systems from scratch",
      "Refactoring monolithic applications for better maintainability",
      "Establishing architecture standards for your team"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "astropy",
    "name": "Astropy",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive Python library for astronomy and astrophysics. This skill should be used when working with astronomical data including celestial coordinates, physical units, FITS files, cosmological calculations, time syst",
    "triggers": [
      "astropy"
    ],
    "relatedSkills": [],
    "workflow": [
      "Converting between celestial coordinate systems (ICRS, Galactic, FK5, AltAz, etc.)",
      "Working with physical units and quantities (converting Jy to mJy, parsecs to km, etc.)",
      "Reading, writing, or manipulating FITS files (images or tables)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "autonomous-builder",
    "name": "Autonomous Builder",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Full-stack software development agent for design, implementation, testing, and deployment. Use when the user explicitly asks for end-to-end project creation, feature development, bug fixing, or code refactoring.",
    "triggers": [
      "autonomous builder"
    ],
    "relatedSkills": [],
    "workflow": [
      "Fresh Context Per Session - Each session uses brand new context window",
      "File-Based State Persistence - Progress via feature_list.json, not context",
      "Git Commit as State Anchor - Atomic progress units with easy rollback"
    ],
    "mustDo": [
      "Create .builder/ directory before any work",
      "Update state.json after EVERY tool operation",
      "Log ALL errors to errors.json with resolution attempts",
      "Commit checkpoint after each feature completion"
    ],
    "mustNotDo": [
      "Delete user files without explicit permission",
      "Overwrite existing code without backup",
      "Commit secrets or credentials"
    ],
    "knowledge": ""
  },
  {
    "id": "bio-database-evidence",
    "name": "Bio Database Evidence",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Unified biological database evidence owner. Use for gene annotation, variant clinical significance, cancer mutation evidence, GWAS trait associations, pathway mapping, target-disease evidence, protein structures, protein",
    "triggers": [
      "bio database evidence"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify the biological entity type: gene, transcript, variant, pathway, target, protein structure, protein interaction, trait as…",
      "Pick the narrowest source that answers the evidence question.",
      "Preserve source names, query terms, access dates, identifiers, and API caveats in the result.",
      "Return evidence in a table when comparing multiple sources."
    ],
    "mustDo": [
      "Single-cell RNA-seq analysis, clustering, UMAP, marker genes, cell annotation, AnnData/h5ad container editing, or scVI/…",
      "Bulk RNA-seq differential expression. Use pydeseq2.",
      "BAM, SAM, CRAM, VCF, pileup, coverage, or region extraction as a primary file-processing task.",
      "deepTools signal-track processing and heatmaps."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "biopython",
    "name": "Biopython: Computational Molecular Biology in Python",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Primary retained Python toolkit for molecular biology sequence work. Preferred for sequence manipulation, FASTA/FASTQ/GenBank parsing, Bio.Entrez, BLAST workflows, alignments, structures, and phylogenetics. For biologica",
    "triggers": [
      "biopython"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify the relevant module based on the task description",
      "Read the appropriate reference file using the Read tool",
      "Extract relevant code patterns and adapt them to the user's specific needs",
      "Combine multiple modules when the task requires it"
    ],
    "mustDo": [
      "Identify the relevant module based on the task description",
      "Read the appropriate reference file using the Read tool",
      "Extract relevant code patterns and adapt them to the user's specific needs",
      "Combine multiple modules when the task requires it"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "brainstorming",
    "name": "Brainstorming Ideas Into Designs",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user intent, requirements and design before implementation.",
    "triggers": [
      "brainstorming"
    ],
    "relatedSkills": [],
    "workflow": [
      "Explore project context — check files, docs, recent commits",
      "Ask clarifying questions — one at a time, understand purpose/constraints/success criteria",
      "Propose 2-3 approaches — with trade-offs and your recommendation"
    ],
    "mustDo": [
      "Explore project context — check files, docs, recent commits",
      "Ask clarifying questions — one at a time, understand purpose/constraints/success criteria",
      "Propose 2-3 approaches — with trade-offs and your recommendation",
      "Present design — in sections scaled to their complexity, get user approval after each section"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "cancel-ralph",
    "name": "cancel-ralph",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Codex-compatible cancel command for Ralph loop state, preserving the original command name.",
    "triggers": [
      "cancel ralph"
    ],
    "relatedSkills": [],
    "workflow": [
      "Script path: scripts/cancel-ralph.ps1",
      "Safe in /vibe routed sessions as a direct execution tool.",
      "Uses the same state file path policy as ralph-loop."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "chembl-database",
    "name": "ChEMBL Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query ChEMBL bioactive molecules and drug discovery data. Search compounds by structure/properties, retrieve bioactivity data (IC50, Ki), find inhibitors, perform SAR studies, for medicinal chemistry.",
    "triggers": [
      "chembl database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify the target by searching by name:",
      "Query bioactivity data for that target:",
      "Extract compound IDs and retrieve details:",
      "Get drug information:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "citation-management",
    "name": "Citation Management",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive citation management for academic research. Resolve bibliographic identifiers, extract accurate metadata, validate citations, deduplicate references, and generate properly formatted BibTeX entries. This skil",
    "triggers": [
      "citation management"
    ],
    "relatedSkills": [],
    "workflow": [
      "Resolving known or candidate papers from identifiers, titles, Google Scholar, or PubMed records",
      "Converting DOIs, PMIDs, or arXiv IDs to properly formatted BibTeX",
      "Extracting complete metadata for citations (authors, title, journal, year, etc.)"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Single source bias: Only using Google Scholar or PubMed",
      "Solution: Search multiple databases for comprehensive coverage",
      "Accepting metadata blindly: Not verifying extracted information"
    ],
    "knowledge": ""
  },
  {
    "id": "claude-skills",
    "name": "Claude Skills Meta-Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Claude Skills meta-skill: extract domain material (docs/APIs/code/specs) into a reusable Skill (SKILL.md + references/scripts/assets), and refactor existing Skills for clarity, activation reliability, and quality gates.",
    "triggers": [
      "claude skills"
    ],
    "relatedSkills": [],
    "workflow": [
      "Scope: write MUST/SHOULD/NEVER (three sentences total is fine)",
      "Extract patterns: pick 10-20 high-frequency patterns (commands/snippets/flows)",
      "Add examples: >= 3 end-to-end examples (input -> steps -> acceptance)",
      "Define boundaries: what is out-of-scope + required inputs"
    ],
    "mustDo": [
      "A concrete directory layout (typically skills/<skill-name>/)",
      "An actionable SKILL.md with decidable triggers, boundaries, and reproducible examples",
      "Long-form docs moved to references/ with a references/index.md",
      "A pre-delivery checklist (Quality Gate)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "clinical-decision-support",
    "name": "Clinical Decision Support Documents",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate professional clinical decision support (CDS) documents for pharmaceutical and clinical research settings, including patient cohort analyses (biomarker-stratified with outcomes) and treatment recommendation repor",
    "triggers": [
      "clinical decision support"
    ],
    "relatedSkills": [],
    "workflow": [
      "Patient Cohort Analysis - Biomarker-stratified group analyses with statistical outcome comparisons",
      "Treatment Recommendation Reports - Evidence-based clinical guidelines with GRADE grading and decision algorithms",
      "Biomarker-based patient stratification (molecular subtypes, gene expression, IHC)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "clinical-reports",
    "name": "Clinical Report Writing",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Write comprehensive clinical reports including case reports (CARE guidelines), diagnostic reports (radiology/pathology/lab), clinical trial reports (ICH-E3, SAE, CSR), and patient documentation (SOAP, H&P, discharge summ",
    "triggers": [
      "clinical reports"
    ],
    "relatedSkills": [],
    "workflow": [
      "Minor deviation: Does not significantly impact patient safety or data integrity",
      "Major deviation: May impact patient safety, data integrity, or study conduct",
      "Violation: Serious deviation requiring immediate action and reporting",
      "Description of deviation"
    ],
    "mustDo": [
      "Include the words \"case report\" or \"case study\"",
      "Indicate the area of focus",
      "Example: \"Unusual Presentation of Acute Myocardial Infarction in a Young Patient: A Case Report\"",
      "2-5 keywords for indexing and searchability"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "clinicaltrials-database",
    "name": "ClinicalTrials.gov Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query ClinicalTrials.gov via API v2. Search trials by condition, drug, location, status, or phase. Retrieve trial details by NCT ID, export data, for clinical research and patient matching.",
    "triggers": [
      "clinicaltrials database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Patient matching - Finding recruiting trials for specific conditions or patient populations",
      "Research analysis - Analyzing clinical trial trends, outcomes, or study designs",
      "Drug/intervention research - Identifying trials testing specific drugs or interventions"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "clinpgx-database",
    "name": "ClinPGx Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access ClinPGx pharmacogenomics data (successor to PharmGKB). Query gene-drug interactions, CPIC guidelines, allele functions, for precision medicine and genotype-guided dosing decisions.",
    "triggers": [
      "clinpgx database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify patient genotype for relevant pharmacogenes:",
      "Query gene-drug pairs for medication of interest:",
      "Retrieve CPIC guideline for dosing recommendations:",
      "Check drug label for regulatory guidance:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "coding-tutor",
    "name": "Coding Tutor",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Personalized coding tutorials that build on your existing knowledge and use your actual codebase for examples. Creates a persistent learning trail that compounds over time using the power of AI, spaced repetition and qui",
    "triggers": [
      "coding tutor"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prior exposure: What's your background with programming? - Understand if they've built anything before, followed tutorials,…",
      "Ambitious goal: This is your private AI tutor whose goal is to make you a top 1% programmer. Where do you want this to take…",
      "Who are you: Tell me a bit about yourself - imagine we just met at a coworking space. - Get context that shapes how to teach…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "commit-with-reflection",
    "name": "Git (Commit with Reflection)",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Git提交与调试反思报告生成技能。用于分析开发过程中的错误、调试步骤和解决方案,生成结构化的中文反思报告,并创建包含报告引用的Git提交。显式请求词:反思提交、智能提交、生成调试报告、commit with reflection。",
    "triggers": [
      "commit with reflection"
    ],
    "relatedSkills": [],
    "workflow": [
      "用户说:\"反思提交\"、\"智能提交\"、\"生成调试报告\"",
      "用户说:\"commit with reflection\"、\"reflective commit\"",
      "完成了包含多次调试迭代的功能开发"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "comprehensive-research-agent",
    "name": "Comprehensive Research Agent Best Practices",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Ensure thorough validation, error recovery, and transparent reasoning in research tasks with multiple tool calls",
    "triggers": [
      "comprehensive research agent"
    ],
    "relatedSkills": [],
    "workflow": [
      "Task involves web research with search, read_url, or fetch operations",
      "Task requires gathering information from multiple sources",
      "Task has explicit requirements for completeness or verification"
    ],
    "mustDo": [
      "After each tool call, explicitly check for errors in the response and acknowledge failures in the next thinking block w…",
      "Before reading URLs, rank sources by relevance/credibility and document selection rationale - never read results withou…",
      "Thinking blocks must be 3-5+ sentences minimum and include: what was learned, connections to goal, gaps/contradictions,…",
      "Create a pre-completion checklist verifying: all requirements covered, sources retrieved, claims validated, gaps docume…"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "content-research-writer",
    "name": "Content Research Writer",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Assists in writing high-quality content by conducting research, adding citations, improving hooks, iterating on outlines, and providing real-time feedback on each section. Transforms your writing process from solo effort",
    "triggers": [
      "content research writer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Start with an outline:",
      "Research and add citations:",
      "Improve the hook:",
      "Get section feedback:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "context-fundamentals",
    "name": "Context Engineering Fundamentals",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when the user asks to \"understand context\", \"explain context windows\", \"design agent architecture\", \"debug context issues\", \"optimize context usage\", or discusses context components, attention m",
    "triggers": [
      "context fundamentals"
    ],
    "relatedSkills": [],
    "workflow": [
      "Designing new agent systems or modifying existing architectures",
      "Debugging unexpected agent behavior that may relate to context",
      "Optimizing context usage to reduce token costs or improve performance"
    ],
    "mustDo": [
      "Treat context as a finite resource with diminishing returns",
      "Place critical information at attention-favored positions (beginning and end)",
      "Use progressive disclosure to defer loading until needed",
      "Organize system prompts with clear section boundaries"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "context-hunter",
    "name": "Context Hunter",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Discover codebase patterns, conventions, and unwritten rules before making changes. Use when implementing features, fixing bugs, or refactoring code.",
    "triggers": [
      "context hunter"
    ],
    "relatedSkills": [],
    "workflow": [
      "Find analogous features: Search for code that solves similar problems. Study it before proposing your approach.",
      "Trace data flow: How does similar data move through the system? Note caching, validation, and error handling patterns.",
      "Identify utilities: Search for existing helpers before creating new ones."
    ],
    "mustDo": [
      "Studied analogous features in the codebase",
      "Checked for reusable utilities",
      "Reviewed test patterns for similar functionality",
      "Noted naming and schema conventions"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "create-plan",
    "name": "Create Plan",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create a concise plan. Use when a user explicitly asks for a plan related to a coding task.",
    "triggers": [
      "create plan"
    ],
    "relatedSkills": [],
    "workflow": [
      "Scan context quickly",
      "Read README.md and any obvious docs (docs/, CONTRIBUTING.md, ARCHITECTURE.md).",
      "Skim relevant files (the ones most likely touched).",
      "Identify constraints (language, frameworks, CI/test commands, deployment shape)."
    ],
    "mustDo": [
      "Point to likely files/modules: src/..., app/..., services/...",
      "Name concrete validation: \"Run npm test\", \"Add unit tests for X\"",
      "Include safe rollout when relevant: feature flag, migration plan, rollback note",
      "Vague steps (\"handle backend\", \"do auth\")"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "creating-data-visualizations",
    "name": "Data Visualization Creator",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create analytical charts and plots from existing data. Use for exploratory or reporting visuals such as bars, lines, scatters, and dashboards; not for publication-grade scientific figures or AI-generated schematics.",
    "triggers": [
      "creating data visualizations"
    ],
    "relatedSkills": [],
    "workflow": [
      "Plotting trends, distributions, comparisons, or correlations from structured data",
      "Turning query output or CSV tables into charts for analysis or slides",
      "Choosing a sensible chart type and axis treatment for a non-specialist audience"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "cs-foundations",
    "name": "CS Foundations Skill",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Master discrete mathematics, logic, formal proofs, and computational thinking. Build the mathematical foundation for all computer science.",
    "triggers": [
      "cs foundations"
    ],
    "relatedSkills": [],
    "workflow": [
      "Set theory and operations",
      "Logic and proof techniques",
      "Combinatorics and counting"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "dask",
    "name": "Dask",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Parallel/distributed computing. Scale pandas/NumPy beyond memory, parallel DataFrames/Arrays, multi-file processing, task graphs, for larger-than-RAM datasets and parallel workflows.",
    "triggers": [
      "dask"
    ],
    "relatedSkills": [],
    "workflow": [
      "Processing text files, logs, or JSON records",
      "Data cleaning and ETL before structured analysis",
      "Working with Python objects that don't fit array/dataframe formats",
      "Need memory-efficient streaming processing"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "data-artist",
    "name": "Data Artist",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create beautiful data visualizations with mathematical elegance, color theory, and narrative design - the \"Data is Beautiful\" aesthetic.",
    "triggers": [
      "data artist"
    ],
    "relatedSkills": [],
    "workflow": [
      "@geepers_datavis_story - Define narrative arc and emotional journey",
      "@geepers_datavis_math - Design encodings and scales",
      "@geepers_datavis_color - Develop color palette",
      "@geepers_datavis_data - Validate and prepare data"
    ],
    "mustDo": [
      "Life is Beautiful - Data visualization should reveal the wonder in information",
      "Mathematical Elegance - Perceptually accurate encodings, thoughtful scales",
      "Emotional Resonance - Create moments of awe, reflection, insight",
      "Swiss Minimalism - Clean geometry, purposeful color, no chartjunk"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "data-quality-frameworks",
    "name": "Data Quality Frameworks",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Implement data quality validation with Great Expectations, dbt tests, and data contracts. Use when building data quality pipelines, implementing validation rules, or establishing data contracts.",
    "triggers": [
      "data quality frameworks"
    ],
    "relatedSkills": [],
    "workflow": [
      "Implementing data quality checks in pipelines",
      "Setting up Great Expectations validation",
      "Building comprehensive dbt test suites"
    ],
    "mustDo": [
      "Test early - Validate source data before transformations",
      "Test incrementally - Add tests as you find issues",
      "Document expectations - Clear descriptions for each test",
      "Alert on failures - Integrate with monitoring"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "data-storytelling",
    "name": "Data Storytelling",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Transform data into compelling narratives using visualization, context, and persuasive structure. Use when presenting analytics to stakeholders, creating data reports, or building executive presentations.",
    "triggers": [
      "data storytelling"
    ],
    "relatedSkills": [],
    "workflow": [
      "Presenting analytics to executives",
      "Creating quarterly business reviews",
      "Building investor presentations"
    ],
    "mustDo": [
      "Start with the \"so what\" - Lead with insight",
      "Use the rule of three - Three points, three comparisons",
      "Show, don't tell - Let data speak",
      "Make it personal - Connect to audience goals"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "datacommons-client",
    "name": "Data Commons Client",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Work with Data Commons, a platform providing programmatic access to public statistical data from global sources. Use this skill when working with demographic data, economic indicators, health statistics, environmental da",
    "triggers": [
      "datacommons client"
    ],
    "relatedSkills": [],
    "workflow": [
      "Resolve entities (if starting with names):",
      "Discover available variables (optional):",
      "Query statistical data:",
      "Process results:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "datavis",
    "name": "Data Visualization Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive data visualization toolkit for creating beautiful, mathematically elegant visualizations with D3.js, Chart.js, and custom SVG. Use when (1) building interactive data visualizations, (2) designing color pale",
    "triggers": [
      "datavis"
    ],
    "relatedSkills": [],
    "workflow": [
      "Reveal truth through data",
      "Evoke wonder through design",
      "Respect the viewer through accessibility"
    ],
    "mustDo": [
      "3D charts (distorts perception)",
      "Pie charts with >6 categories",
      "Dual y-axes",
      "Rainbow color scales (perceptually uneven)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "denario",
    "name": "Denario",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Multiagent AI system for scientific research assistance that automates research workflows from data analysis to publication. This skill should be used when generating research ideas from datasets, developing research met",
    "triggers": [
      "denario"
    ],
    "relatedSkills": [],
    "workflow": [
      "Analyzing datasets to generate novel research hypotheses",
      "Developing structured research methodologies",
      "Executing computational experiments and generating visualizations"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "designing-experiments",
    "name": "Designing Experiments",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Design experiments and quasi-experiments before analysis. Use when choosing study design, treatment/control structure, outcomes, assumptions, validation plans after scientific experiment failure, or which of DiD, ITS, sy",
    "triggers": [
      "designing experiments"
    ],
    "relatedSkills": [],
    "workflow": [
      "Control Group?",
      "Yes: Go to Step 2.",
      "No: Consider Interrupted Time Series (ITS)."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "deslop",
    "name": "Remove AI Code Slop",
    "source": "vibe-skills",
    "domain": "security",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Remove AI-generated code slop from a branch: unnecessary comments, redundant defensive checks, boilerplate, style drift, and type casts. Use for cleanup of AI-written code, not for broad code review, security audit, TDD,",
    "triggers": [
      "deslop"
    ],
    "relatedSkills": [],
    "workflow": [
      "Get the diff against main: git diff main...HEAD",
      "Review each changed file for slop patterns",
      "Remove identified slop while preserving legitimate changes",
      "Report a 1-3 sentence summary of what was changed"
    ],
    "mustDo": [
      "Extra comments that a human wouldn't add or are inconsistent with the rest of the file",
      "Extra defensive checks or try/catch blocks that are abnormal for that area of the codebase (especially if called by tru…",
      "Casts to any to get around type issues",
      "Inline imports in Python (move to top of file with other imports)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "detecting-data-anomalies",
    "name": "Detecting Data Anomalies",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Investigate outliers, rare events, spikes, and suspicious records in datasets. Use as an explicit anomaly-analysis helper when you want concrete anomaly-detection workflow guidance, not generic data validation or end-to-",
    "triggers": [
      "detecting data anomalies"
    ],
    "relatedSkills": [],
    "workflow": [
      "Reviewing outlier transactions, fraud candidates, sensor spikes, or rare failures",
      "Comparing isolation forest, one-class SVM, LOF, or threshold-based anomaly workflows",
      "Turning suspicious records into a shortlist for human inspection"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "detecting-performance-regressions",
    "name": "Performance Regression Detector",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Compare current benchmark results against historical baselines to spot performance regressions. Use as an explicit/manual helper for build-to-build degradation review, not for broad optimization strategy or low-level pro",
    "triggers": [
      "detecting performance regressions"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify performance regressions in a CI/CD pipeline.",
      "Analyze performance metrics for potential degradation.",
      "Compare current performance against historical baselines."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "dialectic",
    "name": "dialectic (Codex Compatibility)",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Minimal compatibility wrapper for vibe Dialectic Mode (multi-perspective design analysis).",
    "triggers": [
      "dialectic"
    ],
    "relatedSkills": [],
    "workflow": [
      "Route to vibe Dialectic Mode:",
      "vibe/protocols/team.md (Dialectic Mode section)",
      "vibe/references/team-templates.md (Template 6: dialectic-design)",
      "Optional Template 7 when local-vco-roles is available"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "digital-brain",
    "name": "Digital Brain",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when the user asks to \"write a post\", \"check my voice\", \"look up contact\", \"prepare for meeting\", \"weekly review\", \"track goals\", or mentions personal brand, content creation, network management",
    "triggers": [
      "digital brain"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read identity/voice.md (REQUIRED)",
      "Check identity/brand.md for topic alignment",
      "Reference content/posts.jsonl for successful patterns",
      "Use content/templates/ as starting structure"
    ],
    "mustDo": [
      "Voice First: Always read identity/voice.md before any content generation",
      "Append Only: Never delete from JSONL files - archive instead",
      "Update Timestamps: Set updated field when modifying tracked data",
      "Cross-Reference: Knowledge informs content, network informs operations"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "dnanexus-integration",
    "name": "DNAnexus Integration",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "DNAnexus cloud genomics platform. Build apps/applets, manage data (upload/download), dxpy Python SDK, run workflows, FASTQ/BAM/VCF, for genomics pipeline development and execution.",
    "triggers": [
      "dnanexus integration"
    ],
    "relatedSkills": [],
    "workflow": [
      "Launch jobs with applet.run() or app.run()",
      "Monitor job status and logs",
      "Create subjobs for parallel processing",
      "Build and run multi-step workflows"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "doc",
    "name": "DOCX Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the task involves reading, creating, or editing `.docx` documents, especially when formatting or layout fidelity matters; prefer `python-docx` plus the bundled `scripts/render_docx.py` for visual checks.",
    "triggers": [
      "doc"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prefer visual review (layout, tables, diagrams).",
      "If soffice and pdftoppm are available, convert DOCX -> PDF -> PNGs.",
      "Or use scripts/render_docx.py (requires pdf2image and Poppler).",
      "If these tools are missing, install them or ask the user to review rendered pages locally."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "docs-review",
    "name": "Documentation Review Skill",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Review documentation changes for compliance with the Metabase writing style guide. Use when reviewing pull requests, files, or diffs containing documentation markdown files.",
    "triggers": [
      "docs review"
    ],
    "relatedSkills": [],
    "workflow": [
      "Detect review mode - Check if mcp__github__create_pending_pull_request_review is available",
      "Read the changes through once to understand intent",
      "Check all issues that violate style guide or significantly impact readability",
      "Only flag issues worth mentioning - if it won't make a material difference to the reader, skip it"
    ],
    "mustDo": [
      "Formal/corporate language (\"utilize\" not \"use\", \"offerings\", etc.)",
      "\"Users\" instead of \"people\" or \"companies\"",
      "Excessive exclamation points or overly peppy tone",
      "Telling readers something is cool instead of showing them"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "docs-write",
    "name": "Documentation Writing Skill",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Write documentation following Metabase's conversational, clear, and user-focused style. Use when creating or editing documentation files (markdown, MDX, etc.).",
    "triggers": [
      "docs write"
    ],
    "relatedSkills": [],
    "workflow": [
      "Write out the steps/explanation as you'd tell a colleague",
      "Lead with what to do, then explain why",
      "Use headings that state your point: \"Set SAML before adding users\" not \"SAML configuration timing\"",
      "Read aloud. Does it sound like you talking? If it's too formal, simplify."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "document-skills",
    "name": "Document Skills (Dispatcher)",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Umbrella skill for document workflows (PDF/DOCX/XLSX/PPTX). Dispatches to the most specific document skill to reduce noise and improve routing precision.",
    "triggers": [
      "document skills"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prefer the pdf skill.",
      "Typical tasks: extract text/tables, render pages, review layout, generate PDF reports.",
      "Prefer the docx skill (or doc when the task is explicitly .docx formatting/layout heavy and the doc skill is requested/requi…"
    ],
    "mustDo": [
      "Prefer the pdf skill.",
      "Typical tasks: extract text/tables, render pages, review layout, generate PDF reports.",
      "Prefer the docx skill (or doc when the task is explicitly .docx formatting/layout heavy and the doc skill is requested/…",
      "Prefer the xlsx skill."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "docx",
    "name": "DOCX creation, editing, and analysis",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Document toolkit (.docx). Create/edit documents, tracked changes, comments, formatting preservation, text extraction, for professional document processing.",
    "triggers": [
      "docx"
    ],
    "relatedSkills": [],
    "workflow": [
      "Your own document + simple changes",
      "Someone else's document",
      "Legal, academic, business, or government docs"
    ],
    "mustDo": [
      "Write concise code",
      "Avoid verbose variable names and redundant operations",
      "Avoid unnecessary print statements"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pdf",
    "name": "PDF Processing Guide",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "PDF manipulation toolkit. Extract text/tables, create PDFs, merge/split, fill forms, for programmatic document processing and analysis.",
    "triggers": [
      "pdf"
    ],
    "relatedSkills": [],
    "workflow": [
      "Use the scientific-schematics skill to generate AI-powered publication-quality diagrams",
      "Simply describe your desired diagram in natural language",
      "Nano Banana Pro will automatically generate, review, and refine the schematic",
      "Create publication-quality images with proper formatting"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pptx",
    "name": "PPTX creation, editing, and analysis",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Presentation toolkit (.pptx). Create/edit slides, layouts, content, speaker notes, comments, for programmatic presentation creation and modification.",
    "triggers": [
      "pptx"
    ],
    "relatedSkills": [],
    "workflow": [
      "MANDATORY - READ ENTIRE FILE: Read html2pptx.md completely from start to finish. NEVER set any range limits when reading this fil…",
      "Create an HTML file for each slide with proper dimensions (e.g., 720pt × 405pt for 16:9)",
      "Use <p>, <h1>-<h6>, <ul>, <ol> for all text content",
      "Use class=\"placeholder\" for areas where charts/tables will be added (render with gray background for visibility)"
    ],
    "mustDo": [
      "Consider the subject matter: What is this presentation about? What tone, industry, or mood does it suggest?",
      "Check for branding: If the user mentions a company/organization, consider their brand colors and identity",
      "Match palette to content: Select colors that reflect the subject",
      "State your approach: Explain your design choices before writing code"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "documentation-lookup",
    "name": "Documentation Lookup",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user needs current library, framework, or API documentation and version-specific code examples.",
    "triggers": [
      "documentation lookup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify the exact project, package, and version from the request or local dependency files.",
      "Prefer an installed documentation set, package source, or purpose-built connector, API, or CLI that reaches the official primary…",
      "Read only the pages needed to answer the question.",
      "State the version or documentation date when it affects the answer."
    ],
    "mustDo": [
      "Prefer the library owner's documentation over tutorials, aggregators, and community mirrors.",
      "Match version-specific questions to the same version of the documentation.",
      "Keep examples limited to the user's requested API and environment.",
      "Separate verified documentation facts from implementation advice."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "docx-comment-reply",
    "name": "Word .docx/.doc",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Reply to comments (批注) in Word .docx/.doc files: extract comment context, draft replies, write threaded replies back, and validate OOXML.",
    "triggers": [
      "docx comment reply"
    ],
    "relatedSkills": [],
    "workflow": [
      "*_批注定位与上下文_*.md：人可读的批注+锚点上下文报告",
      "*_comment_context_*.json：机器可读上下文（用于并行写回复/自动化）",
      "*_replies_todo_*.json：待回复模板（键=comment_id，值=空字符串）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "edgartools",
    "name": "edgartools  SEC EDGAR Data",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Python library for accessing, analyzing, and extracting data from SEC EDGAR filings. Use when working with SEC filings, financial statements (income statement, balance sheet, cash flow), XBRL financial data, insider trad",
    "triggers": [
      "edgartools"
    ],
    "relatedSkills": [],
    "workflow": [
      "filing.financials → AttributeError; use filing.obj().financials",
      "get_filings() has no limit param; use .head(n) or .latest(n)",
      "Prefer amendments=False for multi-period analysis (amended filings may be incomplete)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "embedding-strategies",
    "name": "Embedding Strategies",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Select and optimize embedding models for semantic search and RAG applications. Use when choosing embedding models, implementing chunking strategies, or optimizing embedding quality for specific domains.",
    "triggers": [
      "embedding strategies"
    ],
    "relatedSkills": [],
    "workflow": [
      "Choosing embedding models for RAG",
      "Optimizing chunking strategies",
      "Fine-tuning embeddings for domains"
    ],
    "mustDo": [
      "Match model to use case - Code vs prose vs multilingual",
      "Chunk thoughtfully - Preserve semantic boundaries",
      "Normalize embeddings - For cosine similarity",
      "Batch requests - More efficient than one-by-one"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ena-database",
    "name": "ENA Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access European Nucleotide Archive via API/FTP. Retrieve DNA/RNA sequences, raw reads (FASTQ), genome assemblies by accession, for genomics and bioinformatics pipelines. Supports multiple formats.",
    "triggers": [
      "ena database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Retrieving nucleotide sequences or raw sequencing reads by accession",
      "Searching for samples, studies, or assemblies by metadata criteria",
      "Downloading FASTQ files or genome assemblies for analysis"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "error-resolver",
    "name": "Error Resolver",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Legacy error-resolution reference archive retained for migration. Do not route user tasks here; use systematic-debugging for active bug, stack-trace, and root-cause work.",
    "triggers": [
      "error resolver"
    ],
    "relatedSkills": [],
    "workflow": [
      "Error name/code (e.g., ENOENT, TypeError)",
      "Error message keywords",
      "Where it occurred (compile, runtime, test)",
      "Error code: [specific code if any]"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "etetoolkit",
    "name": "ETE Toolkit Skill",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Phylogenetic tree toolkit (ETE). Tree manipulation (Newick/NHX), evolutionary event detection, orthology/paralogy, NCBI taxonomy, visualization (PDF/SVG), for phylogenomics.",
    "triggers": [
      "etetoolkit"
    ],
    "relatedSkills": [],
    "workflow": [
      "Tree I/O: Read and write Newick, NHX, PhyloXML, and NeXML formats",
      "Tree traversal: Navigate trees using preorder, postorder, or levelorder strategies",
      "Topology modification: Prune, root, collapse nodes, resolve polytomies"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "evals-context",
    "name": "Evals Codebase Context",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Provides context about the Roo Code evals system structure in this monorepo. Use when tasks mention \"evals\", \"evaluation\", \"eval runs\", \"eval exercises\", or working with the evals infrastructure. Helps distinguish betwee",
    "triggers": [
      "evals context"
    ],
    "relatedSkills": [],
    "workflow": [
      "Modifying or debugging the evals execution infrastructure",
      "Adding new eval exercises or languages",
      "Working with the evals web interface (apps/web-evals)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "evaluating-code-models",
    "name": "BigCode Evaluation Harness - Code Model Benchmarking",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Evaluates code generation models across HumanEval, MBPP, MultiPL-E, and 15+ benchmarks with pass@k metrics. Use when benchmarking code models, comparing coding abilities, testing multi-language support, or measuring code",
    "triggers": [
      "evaluating code models"
    ],
    "relatedSkills": [],
    "workflow": [
      "Step 1: Choose benchmark suite",
      "Step 2: Configure model and generation",
      "Step 3: Run evaluation with code execution",
      "Step 4: Analyze pass@k results"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "evaluating-llms-harness",
    "name": "lm-evaluation-harness - LLM Benchmarking",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Evaluates LLMs across 60+ academic benchmarks (MMLU, HumanEval, GSM8K, TruthfulQA, HellaSwag). Use when benchmarking model quality, comparing models, reporting academic results, or tracking training progress. Industry st",
    "triggers": [
      "evaluating llms harness"
    ],
    "relatedSkills": [],
    "workflow": [
      "Step 1: Choose benchmark suite",
      "Step 2: Configure model",
      "Step 3: Run evaluation",
      "Step 4: Analyze results"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "evaluating-machine-learning-models",
    "name": "Model Evaluation Suite",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Evaluate trained machine learning models with the right metrics and comparison logic. Use for benchmark review, threshold selection, calibration, validation, and model comparison; not for feature engineering or leakage a",
    "triggers": [
      "evaluating machine learning models"
    ],
    "relatedSkills": [],
    "workflow": [
      "Comparing candidate models with consistent metrics",
      "Reviewing precision/recall/F1/AUC, regression error, calibration, or ranking quality",
      "Stress-testing validation strategy before deployment or publication"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "explaining-machine-learning-models",
    "name": "Model Explainability Tool",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Explain trained machine learning models through feature attribution, local explanations, and behavior summaries. Use as an explicit/manual helper once a model already exists, not for training ownership, leakage auditing,",
    "triggers": [
      "explaining machine learning models"
    ],
    "relatedSkills": [],
    "workflow": [
      "Understand why a machine learning model made a specific prediction.",
      "Identify the most important features influencing a model's output.",
      "Debug model performance issues by identifying unexpected feature interactions."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "exploratory-data-analysis",
    "name": "Exploratory Data Analysis",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Perform comprehensive exploratory data analysis on scientific data files across 200+ file formats. This skill should be used when analyzing any scientific data file to understand its structure, content, quality, and char",
    "triggers": [
      "exploratory data analysis"
    ],
    "relatedSkills": [],
    "workflow": [
      "Extract the file extension",
      "Look up the extension in the appropriate reference file",
      "Identify the file category and format description",
      "Load format-specific information"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "fda-database",
    "name": "FDA Database Access",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query openFDA API for drugs, devices, adverse events, recalls, regulatory submissions (510k, PMA), substance identification (UNII), for FDA regulatory data analysis and safety research.",
    "triggers": [
      "fda database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Query adverse events for drugs, devices, foods, and veterinary products",
      "Access product labeling, approvals, and regulatory submissions",
      "Monitor recalls and enforcement actions"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "figma-implement-design",
    "name": "Implement Design",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Translate Figma nodes into production-ready code with 1:1 visual fidelity using the Figma MCP workflow (design context, screenshots, assets, and project-convention translation). Trigger when the user provides Figma URLs ",
    "triggers": [
      "figma implement design"
    ],
    "relatedSkills": [],
    "workflow": [
      "Add the Figma MCP:",
      "codex mcp add figma --url https://mcp.figma.com/mcp",
      "Enable remote MCP client:",
      "Set [features].rmcp_client = true in config.toml or run codex --enable rmcp_client"
    ],
    "mustDo": [
      "Place UI components in the project's designated design system directory",
      "Follow the project's component naming conventions",
      "Avoid inline styles unless truly necessary for dynamic values",
      "ALWAYS use components from the project's design system when possible"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "file-organizer",
    "name": "File Organizer",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Intelligently organizes your files and folders across your computer by understanding context, finding duplicates, suggesting better structures, and automating cleanup tasks. Reduces cognitive load and keeps your digital ",
    "triggers": [
      "file organizer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Your Downloads folder is a chaotic mess",
      "You can't find files because they're scattered everywhere",
      "You have duplicate files taking up space"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "flashrag-evidence",
    "name": "FlashRAG Evidence (VCO)",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Local evidence retrieval (FlashRAG-style) for VCO/vibe: search protocols/config/skills docs and return citeable snippets with file+line anchors.",
    "triggers": [
      "flashrag evidence"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run the evidence retriever script:",
      "Windows PowerShell:",
      "python C:\\Users\\羽裳\\.codex\\skills\\flashrag-evidence\\scripts\\flashrag_evidence.py --query \"…\" --topk 8",
      "(Optional) Enable a faster FlashRAG-style BM25 backend (bm25s)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "fluidsim",
    "name": "FluidSim",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Framework for computational fluid dynamics simulations using Python. Use when running fluid dynamics simulations including Navier-Stokes equations (2D/3D), shallow water equations, stratified flows, or when analyzing tur",
    "triggers": [
      "fluidsim"
    ],
    "relatedSkills": [],
    "workflow": [
      "Multiple solvers: 2D/3D Navier-Stokes, shallow water, stratified flows",
      "High performance: Pythran/Transonic compilation, MPI parallelization",
      "Complete workflow: Parameter configuration, simulation execution, output analysis"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "fred-economic-data",
    "name": "FRED Economic Data Access",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query FRED (Federal Reserve Economic Data) API for 800,000+ economic time series from 100+ sources. Access GDP, unemployment, inflation, interest rates, exchange rates, housing, and regional data. Use for macroeconomic a",
    "triggers": [
      "fred economic data"
    ],
    "relatedSkills": [],
    "workflow": [
      "Query economic time series data (GDP, unemployment, inflation, interest rates)",
      "Search and discover series by keywords, tags, and categories",
      "Access historical data and vintage (revision) data via ALFRED"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "g2-legend-expert",
    "name": "G2 Legend Expert Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Expert skill for G2 legend development - provides comprehensive knowledge about legend rendering implementation, component architecture, layout algorithms, and interaction handling. Use when implementing, customizing, or",
    "triggers": [
      "g2 legend expert"
    ],
    "relatedSkills": [],
    "workflow": [
      "Scale Analysis: The system analyzes all scales in the chart, looking for channels like shape, size, color, and opacity",
      "Legend Type Detection: Based on the scale types, the system determines whether to create legendCategory (for discrete scales…",
      "Position Inference: Default positions and orientations are inferred based on the chart type and coordinate system"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "generate-image",
    "name": "Generate Image",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate or edit images using AI models (FLUX, Nano Banana 2). Use for general-purpose image generation including photos, illustrations, artwork, visual assets, concept art, and any image that is not a technical diagram ",
    "triggers": [
      "generate image"
    ],
    "relatedSkills": [],
    "workflow": [
      "Photos and photorealistic images",
      "Artistic illustrations and artwork",
      "Concept art and visual concepts"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "generating-test-reports",
    "name": "Test Report Generator",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate structured test reports with pass/fail rollups, coverage summaries, and test artifacts. Use when the user is asking for test-result packaging or delivery, not for root-cause debugging or feature implementation.",
    "triggers": [
      "generating test reports"
    ],
    "relatedSkills": [],
    "workflow": [
      "Summarizing pass/fail status, flaky tests, or coverage output for others to read",
      "Turning raw pytest, JUnit, or coverage artifacts into a concise report",
      "Producing release, QA, or review-facing test documentation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "geo-database",
    "name": "GEO Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access NCBI GEO for gene expression/genomics data. Search/download microarray and RNA-seq datasets (GSE, GSM, GPL), retrieve SOFT/Matrix files, for transcriptomics and expression analysis.",
    "triggers": [
      "geo database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Example: GSE123456",
      "Contains experimental design, samples, and overall study information",
      "Largest organizational unit in GEO"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "geomaster",
    "name": "GeoMaster",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive geospatial science skill covering remote sensing, GIS, spatial analysis, machine learning for earth observation, and 30+ scientific domains. Supports satellite imagery processing (Sentinel, Landsat, MODIS, ",
    "triggers": [
      "geomaster"
    ],
    "relatedSkills": [],
    "workflow": [
      "Geographic CRS: EPSG:4326 (WGS 84) - uses lat/lon degrees",
      "Projected CRS: EPSG:3857 (Web Mercator) - uses meters",
      "UTM Zones: EPSG:326xx (North), EPSG:327xx (South) - minimizes distortion"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "geopandas",
    "name": "GeoPandas",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Python library for working with geospatial vector data including shapefiles, GeoJSON, and GeoPackage files. Use when working with geographic data for spatial analysis, geometric operations, coordinate transformations, sp",
    "triggers": [
      "geopandas"
    ],
    "relatedSkills": [],
    "workflow": [
      "GeoSeries: Vector of geometries with spatial operations",
      "GeoDataFrame: Tabular data structure with geometry column",
      "Data Structures - GeoSeries and GeoDataFrame fundamentals"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "get-available-resources",
    "name": "Get Available Resources",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used at the start of any computationally intensive scientific task to detect and report available system resources (CPU cores, GPUs, memory, disk space). It creates a JSON file with resource informat",
    "triggers": [
      "get available resources"
    ],
    "relatedSkills": [],
    "workflow": [
      "Before data analysis: Determine if datasets can be loaded into memory or require out-of-core processing",
      "Before model training: Check if GPU acceleration is available and which backend to use",
      "Before parallel processing: Identify optimal number of workers for joblib, multiprocessing, or Dask"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "gh-address-comments",
    "name": "PR Comment Handler",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Help address review/issue comments on the open GitHub PR for the current branch using gh CLI; verify gh auth first and prompt the user to authenticate if not logged in.",
    "triggers": [
      "gh address comments"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run scripts/fetch_comments.py which will print out all the comments and review threads on the PR",
      "Number all the review threads and comments and provide a short summary of what would be required to apply a fix for it",
      "Ask the user which numbered comments should be addressed"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "gh-fix-ci",
    "name": "Gh Pr Checks Plan Fix",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when a user asks to debug or fix failing GitHub PR checks that run in GitHub Actions; use `gh` to inspect checks and logs, summarize failure context, draft a fix plan, and implement only after explicit approval. Trea",
    "triggers": [
      "gh fix ci"
    ],
    "relatedSkills": [],
    "workflow": [
      "Verify gh authentication.",
      "Run gh auth status in the repo.",
      "If unauthenticated, ask the user to run gh auth login (ensuring repo + workflow scopes) before proceeding.",
      "Resolve the PR."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "gradient-methods",
    "name": "Gradient Methods",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Problem-solving strategies for gradient methods in optimization",
    "triggers": [
      "gradient methods"
    ],
    "relatedSkills": [],
    "workflow": [
      "Basic Gradient Descent",
      "Update: x_{k+1} = x_k - alpha * grad f(x_k)",
      "Step size alpha: fixed, diminishing, or line search"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "gtars",
    "name": "Gtars: Genomic Tools and Algorithms in Rust",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "High-performance toolkit for genomic interval analysis in Rust with Python bindings. Use when working with genomic regions, BED files, coverage tracks, overlap detection, tokenization for ML models, or fragment analysis ",
    "triggers": [
      "gtars"
    ],
    "relatedSkills": [],
    "workflow": [
      "Processing single-cell ATAC-seq data",
      "Splitting fragments by cell barcodes",
      "Cluster-based fragment analysis",
      "Fragment quality control"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "hedgefundmonitor",
    "name": "OFR Hedge Fund Monitor API",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query the OFR (Office of Financial Research) Hedge Fund Monitor API for hedge fund data including SEC Form PF aggregated statistics, CFTC Traders in Financial Futures, FICC Sponsored Repo volumes, and FRB SCOOS dealer fi",
    "triggers": [
      "hedgefundmonitor"
    ],
    "relatedSkills": [],
    "workflow": [
      "size — Hedge fund industry size (AUM, count of funds, net/gross assets)",
      "leverage — Leverage ratios, borrowing, gross notional exposure",
      "counterparties — Counterparty concentration, prime broker lending"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "histolab",
    "name": "Histolab",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Lightweight WSI tile extraction and preprocessing. Use for basic slide processing tissue detection, tile extraction, stain normalization for H&E images. Best for simple pipelines, dataset preparation, quick tile-based an",
    "triggers": [
      "histolab"
    ],
    "relatedSkills": [],
    "workflow": [
      "RgbToGrayscale, RgbToHsv, RgbToHed",
      "OtsuThreshold, AdaptiveThreshold",
      "StretchContrast, HistogramEqualization",
      "BinaryDilation, BinaryErosion"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "hive-mind-advanced",
    "name": "Hive Mind Advanced Skill",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Advanced Hive Mind collective intelligence system for queen-led multi-agent coordination with consensus mechanisms and persistent memory",
    "triggers": [
      "hive mind advanced"
    ],
    "relatedSkills": [],
    "workflow": [
      "Strategic queen agents orchestrate high-level objectives",
      "Tactical queens manage mid-level execution",
      "Adaptive queens dynamically adjust strategies based on performance"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "hypothesis-generation",
    "name": "Scientific Hypothesis Generation",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Structured hypothesis formulation from observations. Use when you have experimental observations or data and need to formulate testable hypotheses with predictions, propose mechanisms, and design experiments to test them",
    "triggers": [
      "hypothesis generation"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify the core observation or pattern that needs explanation",
      "Define the scope and boundaries of the phenomenon",
      "Note any constraints or specific contexts",
      "Clarify what is already known vs. what is uncertain"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "hypothesis-testing",
    "name": "Hypothesis Property-Based Testing",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Property-based testing with Hypothesis for discovering edge cases and validating invariants. Use when implementing comprehensive test coverage, testing complex logic with many inputs, or validating mathematical propertie",
    "triggers": [
      "hypothesis testing"
    ],
    "relatedSkills": [],
    "workflow": [
      "uses: actions/checkout@v4",
      "name: Install uv",
      "name: Set up Python",
      "name: Install dependencies"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "imagegen",
    "name": "Image Generation Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks to generate or edit images via the OpenAI Image API (for example: generate image, edit/inpaint/mask, background removal or replacement, transparent background, product shots, concept art, covers, o",
    "triggers": [
      "imagegen"
    ],
    "relatedSkills": [],
    "workflow": [
      "Decide intent: generate vs edit vs batch (see decision tree above).",
      "Collect inputs up front: prompt(s), exact text (verbatim), constraints/avoid list, and any input image(s)/mask(s). For multi-imag…",
      "If batch: write a temporary JSONL under tmp/ (one job per line), run once, then delete the JSONL.",
      "Augment prompt into a short labeled spec (structure + constraints) without inventing new creative requirements."
    ],
    "mustDo": [
      "Use gpt-image-1.5 unless the user explicitly asks for gpt-image-1-mini or explicitly prefers a cheaper/faster model.",
      "Assume the user wants a new image unless they explicitly ask for an edit.",
      "Require OPENAI_API_KEY before any live API call.",
      "Use the OpenAI Python SDK (openai package) for all API calls; do not use raw HTTP."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "imaging-data-commons",
    "name": "Imaging Data Commons",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query and download public cancer imaging data from NCI Imaging Data Commons using idc-index. Use for accessing large-scale radiology (CT, MR, PET) and pathology datasets for AI training or research. No authentication req",
    "triggers": [
      "imaging data commons"
    ],
    "relatedSkills": [],
    "workflow": [
      "Query metadata → client.sql_query()",
      "Download DICOM files → client.download_from_selection()",
      "Visualize in browser → client.get_viewer_URL(seriesInstanceUID=...)"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Dataset: bigquery-public-data.idc_current.*",
      "Main table: dicom_all (combined metadata)",
      "Full metadata: dicom_metadata (all DICOM tags)"
    ],
    "knowledge": "https://github.com/ImagingDataCommons/idc-claude-skill"
  },
  {
    "id": "infographics",
    "name": "Infographics",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create professional infographics using Nano Banana Pro AI with smart iterative refinement. Uses Gemini 3 Pro for quality review. Integrates research-lookup and web search for accurate data. Supports 10 infographic types,",
    "triggers": [
      "infographics"
    ],
    "relatedSkills": [],
    "workflow": [
      "Set up equipment, 4. Record episodes, 5. Publish and promote\" \\"
    ],
    "mustDo": [
      "Clear, specific content description",
      "Infographic type selected (--type)",
      "Style appropriate for audience (--style)",
      "Output path specified (-o)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "iso-13485-certification",
    "name": "ISO 13485 Certification Documentation Assistant",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive toolkit for preparing ISO 13485 certification documentation for medical device Quality Management Systems. Use when users need help with ISO 13485 QMS documentation, including (1) conducting gap analysis of",
    "triggers": [
      "iso 13485 certification"
    ],
    "relatedSkills": [],
    "workflow": [
      "Collect existing documentation:",
      "Ask user to provide directory of current QMS documents",
      "Documents can be in any format (.txt, .md, .doc, .docx, .pdf)",
      "Include any procedures, manuals, work instructions, forms"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Copying ISO 13485 text verbatim",
      "Write in your own words",
      "Describe YOUR processes"
    ],
    "knowledge": ""
  },
  {
    "id": "jupyter-notebook",
    "name": "Jupyter Notebook Skill",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks to create, scaffold, or edit Jupyter notebooks (`.ipynb`) for experiments, explorations, or tutorials; prefer the bundled templates and run the helper script `new_notebook.py` to generate a clean s",
    "triggers": [
      "jupyter notebook"
    ],
    "relatedSkills": [],
    "workflow": [
      "Lock the intent.",
      "Scaffold from the template.",
      "Fill the notebook with small, runnable steps.",
      "Apply the right pattern."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "knowledge-steward",
    "name": "Knowledge Steward Skill",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "AI工作经验知识库管理。适用于用户明确要求'保存到Obsidian'、'记录这个'、'save this insight'、'memo this'、'capture this'等知识沉淀场景。将对话中的提示词、模式、问题修复、想法和效率优化保存到Obsidian知识库，并自动同步到GitHub。",
    "triggers": [
      "knowledge steward"
    ],
    "relatedSkills": [],
    "workflow": [
      "提示词复盘：发现某个Prompt效果惊人地好或差时",
      "触发词：\"保存这个提示词\"、\"save this prompt\"、\"记录这个Prompt\"",
      "工程排坑：花了很长时间解决了一个Bug时"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "lamindb",
    "name": "LaminDB",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when working with LaminDB, an open-source data framework for biology that makes data queryable, traceable, reproducible, and FAIR. Use when managing biological datasets (scRNA-seq, spatial, flow",
    "triggers": [
      "lamindb"
    ],
    "relatedSkills": [],
    "workflow": [
      "Queryability: Search and filter datasets by metadata, features, and ontology terms",
      "Traceability: Automatic lineage tracking from raw data through analysis to results",
      "Reproducibility: Version control for data, code, and environment"
    ],
    "mustDo": [
      "Installation & Setup (references/setup-deployment.md)",
      "Install LaminDB and required extras",
      "Authenticate with lamin login",
      "Initialize instance with lamin init --storage ..."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "latchbio-integration",
    "name": "LatchBio Integration",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Latch platform for bioinformatics workflows. Build pipelines with Latch SDK, @workflow/@task decorators, deploy serverless workflows, LatchFile/LatchDir, Nextflow/Snakemake integration.",
    "triggers": [
      "latchbio integration"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define serverless workflows using Python decorators",
      "Support for native Python, Nextflow, and Snakemake pipelines",
      "Automatic containerization with Docker",
      "Auto-generated no-code user interfaces"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "latex-posters",
    "name": "LaTeX Research Posters",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when creating or revising LaTeX research posters with beamerposter, tikzposter, or baposter, including poster layout, typography, color, print sizing, figure placement, QR codes, compilation, and print-ready PDF chec",
    "triggers": [
      "latex posters"
    ],
    "relatedSkills": [],
    "workflow": [
      "Determine poster requirements:",
      "Conference size specifications (A0, 36×48\", etc.)",
      "Orientation (portrait vs. landscape)",
      "Submission deadlines and format requirements"
    ],
    "mustDo": [
      "Title: 72-120pt for visibility from distance",
      "Section headers: 48-72pt",
      "Body text: 24-36pt minimum for readability from 4-6 feet",
      "Use sans-serif fonts (Arial, Helvetica, Calibri) for clarity"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "latex-submission-pipeline",
    "name": "LaTeX Submission PipelineLaTeX",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when building a LaTeX manuscript submission pipeline with templates, latexmk, BibTeX/Biber, chktex, latexindent, CI PDF builds, compile debugging, and submission zip packaging.",
    "triggers": [
      "latex submission pipeline"
    ],
    "relatedSkills": [],
    "workflow": [
      "套用期刊/会议 LaTeX 模板（ACM/IEEE/NeurIPS 等）",
      "解决编译错误、引用错误、字体缺失、图片格式不兼容",
      "接入 GitHub Actions 自动编译 PDF / 打包 submission zip"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "literature-review",
    "name": "Literature Review",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Conduct comprehensive, systematic literature reviews using multiple academic databases (PubMed, arXiv, bioRxiv, Semantic Scholar, etc.). This skill should be used when conducting systematic literature reviews, meta-analy",
    "triggers": [
      "literature review"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define Research Question: Use PICO framework (Population, Intervention, Comparison, Outcome) for clinical/biomedical reviews",
      "Example: \"What is the efficacy of CRISPR-Cas9 (I) for treating sickle cell disease (P) compared to standard care (C)?\"",
      "Establish Scope and Objectives:",
      "Define clear, specific research questions"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Single database search: Misses relevant papers; always search multiple databases",
      "No search documentation: Makes review irreproducible; document all searches",
      "Study-by-study summary: Lacks synthesis; organize thematically instead"
    ],
    "knowledge": ""
  },
  {
    "id": "local-vco-roles",
    "name": "local-vco-roles",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Codex-local role pack for dialectic multi-agent reviews, designed to be compatible with the local vibe skill.",
    "triggers": [
      "local vco roles"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read references/vibe-compatibility.md.",
      "Create 5 tasks (lead + 4 analysts).",
      "Assign each role using the prompt files above.",
      "Collect results and aggregate by severity."
    ],
    "mustDo": [
      "Grade handshake:",
      "M/L: do NOT force TeamCreate orchestration.",
      "XL: TeamCreate workflow is allowed.",
      "Rule-1 boundary:"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "manuscript-as-code",
    "name": "Manuscript as Code",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Treat manuscripts as software: version control, reproducible builds, figure pipelines, CI, and structured repo layout. Helps teams avoid 'final_v7' chaos and ensures submission-ready artifacts.",
    "triggers": [
      "manuscript as code"
    ],
    "relatedSkills": [],
    "workflow": [
      "结构清晰：任何人进仓库都知道哪里改正文、哪里改图、哪里改引用",
      "可复现：一条命令能构建 PDF/HTML；CI 自动验证",
      "可审计：每张图/每个结果都有来源（代码/数据/参数）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "markdown-mermaid-writing",
    "name": "Markdown and Mermaid Writing",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "Integration target and community feedback",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive markdown and Mermaid diagram writing skill that establishes text-based diagrams as the DEFAULT documentation standard. Use this skill when creating ANY scientific document, report, analysis, or visualizatio",
    "triggers": [
      "markdown mermaid writing"
    ],
    "relatedSkills": [],
    "workflow": [
      "Creating any scientific document — reports, analyses, manuscripts, methods sections",
      "Writing any documentation — READMEs, how-tos, decision records, project docs",
      "Producing any diagram — workflows, data pipelines, architectures, timelines, relationships"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "market-research-reports",
    "name": "Market Research Reports",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate comprehensive market research reports and industry/competitive analysis in the style of top consulting firms. Use for market sizing, competitive landscape, market entry, investment thesis, strategic recommendati",
    "triggers": [
      "market research reports"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define the target market, geography, customer segment, and time horizon.",
      "State included and excluded segments.",
      "Identify the decisions the report must support.",
      "Capture assumptions that cannot be verified directly."
    ],
    "mustDo": [
      "Scope and exclusions are explicit",
      "Executive summary answers the business question",
      "Market size and growth claims cite sources",
      "Competitive claims cite evidence"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "markitdown",
    "name": "MarkItDown - File to Markdown Conversion",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Convert files and office documents to Markdown. Supports PDF, DOCX, PPTX, XLSX, images (with OCR), audio (with transcription), HTML, CSV, JSON, XML, ZIP, YouTube URLs, EPubs and more.",
    "triggers": [
      "markitdown"
    ],
    "relatedSkills": [],
    "workflow": [
      "Convert documents to clean, structured Markdown",
      "Token-efficient format for LLM processing",
      "Supports 15+ file formats"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "matchms",
    "name": "Matchms",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Spectral similarity and compound identification for metabolomics. Use for comparing mass spectra, computing similarity scores (cosine, modified cosine), and identifying unknown compounds from spectral libraries. Best for",
    "triggers": [
      "matchms"
    ],
    "relatedSkills": [],
    "workflow": [
      "mzML and mzXML (raw mass spectrometry formats)",
      "MGF (Mascot Generic Format)",
      "MSP (spectral library format)",
      "JSON (GNPS-compatible)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "math",
    "name": "/math - Unified Math Capabilities",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Unified math capabilities - computation, solving, and explanation. I route to the right tool.",
    "triggers": [
      "math",
      "[\"calculate\"",
      "\"compute\"",
      "\"solve\"",
      "\"integrate\"",
      "\"derivative\"",
      "\"eigenvalue\"",
      "\"matrix\""
    ],
    "relatedSkills": [],
    "workflow": [
      "Machine-verified formal proof (Lean 4)",
      "Category theory proofs (functors, Yoneda, etc.)",
      "Publication-quality verification"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "math-model-selector",
    "name": "Math Model Selector",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Routes problems to appropriate mathematical frameworks using expert heuristics",
    "triggers": [
      "math model selector"
    ],
    "relatedSkills": [],
    "workflow": [
      "Physics problem -> conservation laws, differential equations",
      "Economics -> equilibrium, optimization",
      "Data patterns -> statistics, regression",
      "Discrete steps -> difference equations, recurrences"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "math-tools",
    "name": "Math Tools",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Deterministic mathematical computation using SymPy. Use for ANY math operation requiring exact/verified results - basic arithmetic, algebra (simplify, expand, factor, solve equations), calculus (derivatives, integrals, l",
    "triggers": [
      "math tools"
    ],
    "relatedSkills": [],
    "workflow": [
      "Arithmetic involving fractions, roots, or large numbers",
      "Algebraic simplification, expansion, factoring",
      "Solving equations (polynomial, transcendental, systems)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "mathematical-logic-expert",
    "name": "Mathematical Logic Expert",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Expert in formal logic, model theory, computability, and foundations of mathematics",
    "triggers": [
      "mathematical logic expert"
    ],
    "relatedSkills": [],
    "workflow": [
      "Start with modules/research-checklist.md and capture up-to-date sources.",
      "Review modules/known-gaps.md and resolve outstanding items.",
      "Load topic-specific modules from _toc.md only after verification."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "matlab",
    "name": "MATLAB/Octave Scientific Computing",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "MATLAB and GNU Octave numerical computing for matrix operations, data analysis, visualization, and scientific computing. Use when writing MATLAB/Octave scripts for linear algebra, signal processing, image processing, dif",
    "triggers": [
      "matlab"
    ],
    "relatedSkills": [],
    "workflow": [
      "matrices-arrays.md - Matrix creation, indexing, manipulation, and operations",
      "mathematics.md - Linear algebra, calculus, ODEs, optimization, statistics",
      "graphics-visualization.md - 2D/3D plotting, customization, export"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "matplotlib",
    "name": "Matplotlib",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Foundational plotting library. Create line plots, scatter, bar, histograms, heatmaps, 3D, subplots, export PNG/PDF/SVG, for scientific visualization and publication figures.",
    "triggers": [
      "matplotlib"
    ],
    "relatedSkills": [],
    "workflow": [
      "Creating any type of plot or chart (line, scatter, bar, histogram, heatmap, contour, etc.)",
      "Generating scientific or statistical visualizations",
      "Customizing plot appearance (colors, styles, labels, legends)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "mcp-integration",
    "name": "MCP Integration for Claude Code Plugins",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when the user asks to \"add MCP server\", \"integrate MCP\", \"configure MCP in plugin\", \"use .mcp.json\", \"set up Model Context Protocol\", \"connect external service\", mentions \"${CLAUDE_PLUGIN_ROOT} ",
    "triggers": [
      "mcp integration"
    ],
    "relatedSkills": [],
    "workflow": [
      "File system access",
      "Local database connections",
      "Custom MCP servers",
      "NPM-packaged MCP servers"
    ],
    "mustDo": [
      "MCP configuration is valid JSON",
      "Server URL is correct and accessible",
      "Required environment variables documented",
      "Tools appear in /mcp output"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "medchem",
    "name": "Medchem",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Medicinal chemistry filters. Apply drug-likeness rules (Lipinski, Veber), PAINS filters, structural alerts, complexity metrics, for compound prioritization and library filtering.",
    "triggers": [
      "medchem"
    ],
    "relatedSkills": [],
    "workflow": [
      "Applying drug-likeness rules (Lipinski, Veber, etc.) to compound libraries",
      "Filtering molecules by structural alerts or PAINS patterns",
      "Prioritizing compounds for lead optimization"
    ],
    "mustDo": [
      "Rule of Five (Lipinski)",
      "Rule of Oprea",
      "Rule of CNS",
      "Rule of leadlike (soft and strict)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "metabolomics-workbench-database",
    "name": "Metabolomics Workbench Database",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access NIH Metabolomics Workbench via REST API (4,200+ studies). Query metabolites, RefMet nomenclature, MS/NMR data, m/z searches, study metadata, for metabolomics and biomarker discovery.",
    "triggers": [
      "metabolomics workbench database"
    ],
    "relatedSkills": [],
    "workflow": [
      "First standardize the metabolite name using RefMet:",
      "Use the standardized name to search for studies:",
      "Retrieve experimental data from specific studies:",
      "Perform m/z search with appropriate adduct and tolerance:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "metric-calculator",
    "name": "Metric Calculator",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Compute well-defined metrics from existing formulas, datasets, or test outputs. Use as an explicit/manual helper when the metric definition is already known, not for choosing the overall analysis owner or dashboard strat",
    "triggers": [
      "metric calculator"
    ],
    "relatedSkills": [],
    "workflow": [
      "Calculating a named business, statistical, or QA metric from available data",
      "Converting raw counts into rates, ratios, deltas, or scorecards",
      "Verifying that a metric formula is implemented consistently across outputs"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ml-data-leakage-guard",
    "name": "ML Data Leakage Guard Skill",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Detects and prevents data leakage in machine learning and mathematical modeling. Use after ML tasks involving data cleaning, feature engineering, data augmentation, algorithm development, normalization, missing value imp",
    "triggers": [
      "ml data leakage guard"
    ],
    "relatedSkills": [],
    "workflow": [
      "Data preprocessing (normalization, standardization, scaling)",
      "Missing value imputation",
      "Feature engineering and feature selection"
    ],
    "mustDo": [
      "Fit-Transform Order: Did I fit any transformer (scaler, encoder, imputer, PCA) on the full dataset before splitting?",
      "Global Statistics: Did I compute any statistics (mean, std, median, mode) using the entire dataset?",
      "Feature Selection: Did I select features using information from the test set?",
      "Target Information: Did any feature encoding use target values from the test set?"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ml-pipeline-workflow",
    "name": "ML Pipeline Workflow",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Build end-to-end MLOps pipelines from data preparation through model training, validation, and production deployment. Use when creating ML pipelines, implementing MLOps practices, or automating model training and deploym",
    "triggers": [
      "ml pipeline workflow"
    ],
    "relatedSkills": [],
    "workflow": [
      "Building new ML pipelines from scratch",
      "Designing workflow orchestration for ML systems",
      "Implementing data → model → deployment automation",
      "Setting up reproducible training workflows"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "netlify-deploy",
    "name": "Netlify Deployment Skill",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Deploy web projects to Netlify using the Netlify CLI (`npx netlify`). Use when the user asks to deploy, host, publish, or link a site/repo on Netlify, including preview and production deploys.",
    "triggers": [
      "netlify deploy"
    ],
    "relatedSkills": [],
    "workflow": [
      "✅ Authenticated: Shows logged-in user email and site link status",
      "❌ Not authenticated: \"Not logged into any site\" or authentication error",
      "Linked: Site already connected to Netlify (shows site name/URL)",
      "Not linked: Need to link or create site"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "networkx",
    "name": "NetworkX",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive toolkit for creating, analyzing, and visualizing complex networks and graphs in Python. Use when working with network/graph data structures, analyzing relationships between entities, computing graph algorit",
    "triggers": [
      "networkx"
    ],
    "relatedSkills": [],
    "workflow": [
      "Create or Load Graph:",
      "Examine Structure:",
      "Analyze:",
      "Visualize:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "neurokit2",
    "name": "NeuroKit2",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive biosignal processing toolkit for analyzing physiological data including ECG, EEG, EDA, RSP, PPG, EMG, and EOG signals. Use this skill when processing cardiovascular signals, brain activity, electrodermal re",
    "triggers": [
      "neurokit2"
    ],
    "relatedSkills": [],
    "workflow": [
      "ECG processing pipeline: cleaning → R-peak detection → delineation → quality assessment",
      "HRV analysis across time, frequency, and nonlinear domains",
      "PPG pulse analysis and quality assessment",
      "ECG-derived respiration extraction"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "neuropixels-analysis",
    "name": "Neuropixels Data Analysis",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Neuropixels neural recording analysis. Load SpikeGLX/OpenEphys data, preprocess, motion correction, Kilosort4 spike sorting, quality metrics, Allen/IBL curation, AI-assisted visual analysis, for Neuropixels 1.0/2.0 extra",
    "triggers": [
      "neuropixels analysis"
    ],
    "relatedSkills": [],
    "workflow": [
      "Working with Neuropixels recordings (.ap.bin, .lf.bin, .meta files)",
      "Loading data from SpikeGLX, Open Ephys, or NWB formats",
      "Preprocessing neural recordings (filtering, CAR, bad channel detection)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "node-zombie-guardian",
    "name": "Node Zombie Guardian",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when diagnosing stale or orphaned Node.js processes launched by VCO, auditing ownership/liveness, or safely simulating cleanup without touching external Node workloads.",
    "triggers": [
      "node zombie guardian"
    ],
    "relatedSkills": [],
    "workflow": [
      "Only processes with ownership = vco-managed can ever become cleanup candidates.",
      "external and unknown processes remain audit-only.",
      "Cleanup is report-first by default."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "nowait-reasoning-optimizer",
    "name": "NOWAIT Reasoning Optimizer",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Implements the NOWAIT technique for efficient reasoning in R1-style LLMs. Use when optimizing inference of reasoning models (QwQ, DeepSeek-R1, Phi4-Reasoning, Qwen3, Kimi-VL, QvQ), reducing chain-of-thought token usage b",
    "triggers": [
      "nowait reasoning optimizer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Deploying R1-style reasoning models with limited compute",
      "Reducing inference latency for production systems",
      "Optimizing token costs for reasoning tasks"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "omero-integration",
    "name": "OMERO Integration",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Microscopy data management platform. Access images via Python, retrieve datasets, analyze pixels, manage ROIs/annotations, batch processing, for high-content screening and microscopy workflows.",
    "triggers": [
      "omero integration"
    ],
    "relatedSkills": [],
    "workflow": [
      "Extract pixel data for computational analysis",
      "Generate thumbnail images",
      "Create maximum intensity projections",
      "Modify channel rendering settings"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "openai-docs",
    "name": "OpenAI Docs",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks how to build with OpenAI products or APIs and needs up-to-date official documentation with citations (for example: Codex, Responses API, Chat Completions, Apps SDK, Agents SDK, Realtime, model capa",
    "triggers": [
      "openai docs"
    ],
    "relatedSkills": [],
    "workflow": [
      "Clarify the product scope (Codex, OpenAI API, or ChatGPT Apps SDK) and the task.",
      "Search docs with a precise query.",
      "Fetch the best page and the specific section needed (use anchor when possible).",
      "Answer with concise guidance and cite the doc source."
    ],
    "mustDo": [
      "Treat OpenAI docs as the source of truth; avoid speculation.",
      "Keep quotes short and within policy limits; prefer paraphrase with citations.",
      "If multiple pages differ, call out the difference and cite both.",
      "If docs do not cover the user’s need, say so and offer next steps."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "openai-knowledge",
    "name": "openai-knowledge (Compatibility Alias)",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Compatibility alias for OpenAI platform documentation guidance. Delegate to the canonical local `openai-docs` payload while preserving route compatibility.",
    "triggers": [
      "openai knowledge"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read ../openai-docs/SKILL.md for the full OpenAI docs workflow.",
      "Use canonical references and scripts from ../openai-docs/.",
      "Report under openai-knowledge only when a caller explicitly requested this alias."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "openalex-database",
    "name": "OpenAlex Database",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query and analyze scholarly literature using the OpenAlex database. This skill should be used when searching for academic papers, analyzing research trends, finding works by authors or institutions, tracking citations, d",
    "triggers": [
      "openalex database"
    ],
    "relatedSkills": [],
    "workflow": [
      "works - Scholarly documents (articles, books, datasets)",
      "authors - Researchers with disambiguated identities",
      "institutions - Universities and research organizations"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "paper-2-web",
    "name": "Paper2All: Academic Paper Transformation Pipeline",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when converting academic papers into dissemination assets such as Paper2Web websites, Paper2Video video abstracts, or Paper2Poster conference posters from LaTeX or PDF sources.",
    "triggers": [
      "paper 2 web"
    ],
    "relatedSkills": [],
    "workflow": [
      "Paper2Web: Interactive, explorable academic homepages with layout-aware design",
      "Paper2Video: Professional presentation videos with narration, slides, and optional talking-head",
      "Paper2Poster: Print-ready conference posters with professional layouts"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pathml",
    "name": "PathML",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Computational pathology toolkit for analyzing whole-slide images (WSI) and multiparametric imaging data. Use this skill when working with histopathology slides, H&E stained images, multiplex immunofluorescence (CODEX, Ve",
    "triggers": [
      "pathml"
    ],
    "relatedSkills": [],
    "workflow": [
      "StainNormalizationHE - Macenko/Vahadane stain normalization",
      "TissueDetectionHE, NucleusDetectionHE - Tissue/nucleus segmentation",
      "MedianBlur, GaussianBlur - Noise reduction",
      "LabelArtifactTileHE - Quality control for artifacts"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "peer-review",
    "name": "Scientific Critical Evaluation and Peer Review",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Structured manuscript/grant review with checklist-based evaluation. Use when writing formal peer reviews with specific criteria methodology assessment, statistical validity, reporting standards compliance (CONSORT/STROBE",
    "triggers": [
      "peer review"
    ],
    "relatedSkills": [],
    "workflow": [
      "What is the central research question or hypothesis?",
      "What are the main findings and conclusions?",
      "Is the work scientifically sound and significant?",
      "Is the work appropriate for the intended venue?"
    ],
    "mustDo": [
      "Summary statement clearly conveys overall assessment",
      "Major concerns are clearly identified and justified",
      "Suggested revisions are specific and actionable",
      "Minor issues are noted but properly categorized"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "performance-testing",
    "name": "Performance testing",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Benchmark indicator performance with BenchmarkDotNet. Use for Series/Buffer/Stream benchmarks, regression detection, and optimization patterns. Target 1.5x Series for StreamHub, 1.2x for BufferList.",
    "triggers": [
      "performance testing"
    ],
    "relatedSkills": [],
    "workflow": [
      "0 - No regressions",
      "1 - Regressions found",
      "Minimize allocations in hot paths"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "performing-causal-analysis",
    "name": "Performing Causal Analysis",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Estimate causal effects from existing data. Use when fitting or interpreting DiD, ITS, synthetic control, regression discontinuity, or other treatment-effect analyses, including robustness checks and counterfactual plots",
    "triggers": [
      "performing causal analysis"
    ],
    "relatedSkills": [],
    "workflow": [
      "Load Data: Ensure data is in a Pandas DataFrame.",
      "Initialize Experiment: Use the appropriate class (see References).",
      "Fit & Model: Models are fitted automatically upon initialization if arguments are provided.",
      "Analyze Results: Use summary(), print_coefficients(), and plot()."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "perplexity-search",
    "name": "Perplexity Search",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Perform AI-powered web searches with real-time information using Perplexity models via LiteLLM and OpenRouter. This skill should be used when conducting web searches for current information, finding recent scientific lit",
    "triggers": [
      "perplexity search"
    ],
    "relatedSkills": [],
    "workflow": [
      "Searching for current information or recent developments (2024 and beyond)",
      "Finding latest scientific publications and research",
      "Getting real-time answers grounded in web sources"
    ],
    "mustDo": [
      "\"What papers were published in Nature Medicine in 2024 about long COVID?\"",
      "\"What are the latest developments (past 6 months) in large language model efficiency?\"",
      "\"What was announced at NeurIPS 2023 regarding AI safety?\""
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "planning-with-files",
    "name": "Planning with Files",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Implements Manus-style file-based planning for complex tasks. Creates task_plan.md, findings.md, and progress.md. Use when starting complex multi-step tasks, research projects, or any task requiring >5 tool calls.",
    "triggers": [
      "planning with files"
    ],
    "relatedSkills": [],
    "workflow": [
      "Templates are stored in the skill directory at ${CLAUDE_PLUGIN_ROOT}/templates/",
      "Your planning files (task_plan.md, findings.md, progress.md) should be created in your project directory — the folder where…",
      "Create task_plan.md in your project — Use templates/task_plan.md as reference"
    ],
    "mustDo": [
      "Mark phase status: in_progress → complete",
      "Log any errors encountered",
      "Note files created/modified"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "playwright",
    "name": "Playwright CLI Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the task requires automating a real browser from the terminal (navigation, form filling, snapshots, screenshots, data extraction, UI-flow debugging) via `playwright-cli` or the bundled wrapper script.",
    "triggers": [
      "playwright"
    ],
    "relatedSkills": [],
    "workflow": [
      "Open the page.",
      "Snapshot to get stable element refs.",
      "Interact using refs from the latest snapshot.",
      "Re-snapshot after navigation or significant DOM changes."
    ],
    "mustDo": [
      "Always snapshot before referencing element ids like e12.",
      "Re-snapshot when refs seem stale.",
      "Prefer explicit commands over eval and run-code unless needed.",
      "When you do not have a fresh snapshot, use placeholder refs like eX and say why; do not bypass refs with run-code."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "plotly",
    "name": "Plotly",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Interactive scientific and statistical data visualization library for Python. Use when creating charts, plots, or visualizations including scatter plots, line charts, bar charts, heatmaps, 3D plots, geographic maps, stat",
    "triggers": [
      "plotly"
    ],
    "relatedSkills": [],
    "workflow": [
      "Working with pandas DataFrames",
      "Creating common chart types (scatter, line, bar, histogram, etc.)",
      "Need automatic color encoding and legends"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "polars",
    "name": "Polars",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Fast in-memory DataFrame library for datasets that fit in RAM. Use when pandas is too slow but data still fits in memory. Lazy evaluation, parallel execution, Apache Arrow backend. Best for 1-100GB datasets, ETL pipeline",
    "triggers": [
      "polars"
    ],
    "relatedSkills": [],
    "workflow": [
      "Use pl.col(\"column_name\") to reference columns",
      "Chain methods to build complex transformations",
      "Expressions are lazy and only execute within contexts (select, with_columns, filter, group_by)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pptx-posters",
    "name": "PPTX Research Posters (HTML-Based)",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create research posters using HTML/CSS that can be exported to PDF or PPTX. Use this skill ONLY when the user explicitly requests PowerPoint/PPTX poster format. For standard research posters, use latex-posters instead. T",
    "triggers": [
      "pptx posters"
    ],
    "relatedSkills": [],
    "workflow": [
      "Modern, responsive layouts",
      "Easy integration of AI-generated visuals",
      "Quick iteration and preview in browser"
    ],
    "mustDo": [
      "Can describe in 3-4 items or less? (NOT 5+)",
      "Is it a simple workflow (3-4 steps, NOT 7+)?",
      "Can describe all text in 10 words or less?",
      "Does it convey ONE message (not multiple)?"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "preprocessing-data-with-automated-pipelines",
    "name": "Data Preprocessing Pipeline",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Design and implement repeatable preprocessing pipelines for cleaning, encoding, transforming, and validating ML input data.",
    "triggers": [
      "preprocessing data with automated pipelines"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prepare raw data for machine learning models.",
      "Automate data cleaning and transformation processes.",
      "Implement a robust ETL (Extract, Transform, Load) pipeline.",
      "Whole-task ML ownership: use scikit-learn or ml-pipeline-workflow"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "prompt-lookup",
    "name": "Prompt Lookup",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Activates when the user asks about AI prompts, needs prompt templates, wants to search for prompts, or mentions prompts.chat. Use for discovering, retrieving, and improving prompts.",
    "triggers": [
      "prompt lookup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Asks for prompt templates (\"Find me a code review prompt\")",
      "Wants to search for prompts (\"What prompts are available for writing?\")",
      "Needs to retrieve a specific prompt (\"Get prompt XYZ\")"
    ],
    "mustDo": [
      "Always search before suggesting the user write their own prompt",
      "Present search results in a readable format with links",
      "When improving prompts, explain what was enhanced",
      "Suggest relevant categories and tags when saving prompts"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "property-based-testing",
    "name": "Property-Based Testing",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Property-based testing with fast-check (TypeScript/JavaScript) and Hypothesis (Python). Generate test cases automatically, find edge cases, and test mathematical properties. Use when user mentions property-based testing,",
    "triggers": [
      "property based testing"
    ],
    "relatedSkills": [],
    "workflow": [
      "uses: actions/checkout@v4",
      "uses: astral-sh/setup-uv@v1",
      "run: uv sync",
      "run: uv run pytest --hypothesis-show-statistics"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "propositional-logic",
    "name": "Propositional Logic",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Problem-solving strategies for propositional logic in mathematical logic",
    "triggers": [
      "propositional logic"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify Formula Structure",
      "Classify: tautology, contradiction, or contingent?",
      "Main connective: AND, OR, IMPLIES, NOT, IFF?"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "providing-performance-optimization-advice",
    "name": "Performance Optimization Advisor",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Produce a prioritized performance-optimization roadmap across frontend, backend, and infrastructure. Use as an explicit/manual helper after bottlenecks are known or suspected, not as the owner of regression detection, pr",
    "triggers": [
      "providing performance optimization advice"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prioritizing known or suspected performance bottlenecks from existing logs, traces, benchmarks, or user reports.",
      "Get recommendations for improving website loading speed.",
      "Optimize database query performance."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "prowler-docs",
    "name": "Prowler Docs",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "[root]",
    "outputFormat": "mixed",
    "description": "Prowler documentation style guide and writing standards.",
    "triggers": [
      "prowler docs"
    ],
    "relatedSkills": [],
    "workflow": [
      "Feature documentation",
      "API/SDK references",
      "Tutorials and guides"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pubmed-database",
    "name": "PubMed Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Direct REST API access to PubMed. Advanced Boolean/MeSH queries, E-utilities API, batch processing, citation management. For Python workflows, prefer biopython (Bio.Entrez). Use this for direct HTTP/REST work or custom A",
    "triggers": [
      "pubmed database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify key concepts and synonyms",
      "Construct query with Boolean operators and field tags",
      "Review initial results and refine query",
      "Apply filters (date, article type, language)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pufferlib",
    "name": "PufferLib - High-Performance Reinforcement Learning",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when working with reinforcement learning tasks including high-performance RL training, custom environment development, vectorized parallel simulation, multi-agent systems, or integration with ex",
    "triggers": [
      "pufferlib"
    ],
    "relatedSkills": [],
    "workflow": [
      "Choose environment from Ocean suite or compatible framework",
      "Use scripts/train_template.py as starting point",
      "Configure hyperparameters for your task",
      "Run training with CLI or Python script"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pydeseq2",
    "name": "PyDESeq2",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Differential gene expression analysis (Python DESeq2). Identify DE genes from bulk RNA-seq counts, Wald tests, FDR correction, volcano/MA plots, for RNA-seq analysis.",
    "triggers": [
      "pydeseq2"
    ],
    "relatedSkills": [],
    "workflow": [
      "Analyzing bulk RNA-seq count data for differential expression",
      "Comparing gene expression between experimental conditions (e.g., treated vs control)",
      "Performing multi-factor designs accounting for batch effects or covariates"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pydicom",
    "name": "Pydicom",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Python library for working with DICOM (Digital Imaging and Communications in Medicine) files. Use this skill when reading, writing, or modifying medical imaging data in DICOM format, extracting pixel data from medical im",
    "triggers": [
      "pydicom"
    ],
    "relatedSkills": [],
    "workflow": [
      "Medical imaging files (CT, MRI, X-ray, ultrasound, PET, etc.)",
      "DICOM datasets requiring metadata extraction or modification",
      "Pixel data extraction and image processing from medical scans"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pyhealth",
    "name": "PyHealth: Healthcare AI Toolkit",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive healthcare AI toolkit for developing, testing, and deploying machine learning models with clinical data. This skill should be used when working with electronic health records (EHR), clinical prediction task",
    "triggers": [
      "pyhealth"
    ],
    "relatedSkills": [],
    "workflow": [
      "Working with healthcare datasets: MIMIC-III, MIMIC-IV, eICU, OMOP, sleep EEG data, medical images",
      "Clinical prediction tasks: Mortality prediction, hospital readmission, length of stay, drug recommendation",
      "Medical coding: Translating between ICD-9/10, NDC, RxNorm, ATC coding systems"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pymatgen",
    "name": "Pymatgen - Python Materials Genomics",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Materials science toolkit. Crystal structures (CIF, POSCAR), phase diagrams, band structure, DOS, Materials Project integration, format conversion, for computational materials science.",
    "triggers": [
      "pymatgen"
    ],
    "relatedSkills": [],
    "workflow": [
      "Working with crystal structures or molecular systems in materials science",
      "Converting between structure file formats (CIF, POSCAR, XYZ, etc.)",
      "Analyzing symmetry, space groups, or coordination environments"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pymc-bayesian-modeling",
    "name": "PyMC Bayesian Modeling",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Bayesian modeling with PyMC. Build hierarchical models, MCMC (NUTS), variational inference, LOO/WAIC comparison, posterior checks, for probabilistic programming and inference.",
    "triggers": [
      "pymc bayesian modeling"
    ],
    "relatedSkills": [],
    "workflow": [
      "Building Bayesian models (linear/logistic regression, hierarchical models, time series, etc.)",
      "Performing MCMC sampling or variational inference",
      "Conducting prior/posterior predictive checks"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pymoo",
    "name": "Pymoo - Multi-Objective Optimization in Python",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Multi-objective optimization framework. NSGA-II, NSGA-III, MOEA/D, Pareto fronts, constraint handling, benchmarks (ZDT, DTLZ), for engineering design and optimization problems.",
    "triggers": [
      "pymoo"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define or select problem",
      "Choose single-objective algorithm (GA, DE, PSO, CMA-ES)",
      "Configure termination criteria",
      "Run optimization"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pyopenms",
    "name": "PyOpenMS",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Python interface to OpenMS for mass spectrometry data analysis. Use for LC-MS/MS proteomics and metabolomics workflows including file handling (mzML, mzXML, mzTab, FASTA, pepXML, protXML, mzIdentML), signal processing, f",
    "triggers": [
      "pyopenms"
    ],
    "relatedSkills": [],
    "workflow": [
      "Load and process raw data",
      "Detect features",
      "Align retention times across samples"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pytorch-lightning",
    "name": "PyTorch Lightning",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Deep learning framework (PyTorch Lightning). Organize PyTorch code into LightningModules, configure Trainers for multi-GPU/TPU, implement data pipelines, callbacks, logging (W&B, TensorBoard), distributed training (DDP, ",
    "triggers": [
      "pytorch lightning"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define model:",
      "Prepare data:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "pyzotero",
    "name": "Pyzotero",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Interact with Zotero reference management libraries using the pyzotero Python client. Retrieve, create, update, and delete items, collections, tags, and attachments via the Zotero Web API v3. Use this skill when working ",
    "triggers": [
      "pyzotero"
    ],
    "relatedSkills": [],
    "workflow": [
      "User ID: shown as \"Your userID for use in API calls\"",
      "API Key: create at https://www.zotero.org/settings/keys/new",
      "Library ID: for group libraries, the integer after /groups/ in the group URL"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ralph-loop",
    "name": "ralph-loop",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Codex-compatible Ralph loop runner with dual engines (compat local state loop + optional open-ralph-wiggum backend).",
    "triggers": [
      "ralph loop"
    ],
    "relatedSkills": [],
    "workflow": [
      "Keeps the same command name: ralph-loop.",
      "Keeps the same default state file format: .claude/ralph-loop.local.md.",
      "Default compat engine keeps local-state semantics and manual --next."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "rdkit",
    "name": "RDKit Cheminformatics Toolkit",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Core cheminformatics toolkit for SMILES/SDF/InChI parsing, descriptors (MW, LogP, TPSA), fingerprints, ECFP/Morgan fingerprints, substructure search, 2D/3D generation, similarity, reactions, and datamol-style molecule st",
    "triggers": [
      "rdkit"
    ],
    "relatedSkills": [],
    "workflow": [
      "All MolFrom* functions return None on failure with error messages",
      "Always check for None before processing molecules",
      "Molecules are automatically sanitized on import (validates valence, perceives aromaticity)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "receiving-code-review",
    "name": "Code Review Reception",
    "source": "vibe-skills",
    "domain": "security",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Review-feedback handling route for CodeRabbit, GitHub, PR, or human reviewer comments. Use before implementing suggestions to verify each finding. Do not use for a fresh code review, security audit, TDD, or final complet",
    "triggers": [
      "receiving code review"
    ],
    "relatedSkills": [],
    "workflow": [
      "READ: Complete feedback without reacting",
      "UNDERSTAND: Restate requirement in own words (or ask)",
      "VERIFY: Check against codebase reality"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "report-generator",
    "name": "Report Generator",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "高级报告生成专家，支持多格式输出、数据可视化和交互式报告生成。",
    "triggers": [
      "report generator"
    ],
    "relatedSkills": [],
    "workflow": [
      "Markdown 格式（文档、版本控制）",
      "HTML 格式（在线分享、交互式）",
      "PDF 格式（打印、归档）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "requesting-code-review",
    "name": "Requesting Code Review",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Prepare and request a code review after implementation or before merge by assembling scope, requirements, git range, and reviewer instructions.",
    "triggers": [
      "requesting code review"
    ],
    "relatedSkills": [],
    "workflow": [
      "Review after EACH task",
      "Catch issues before they compound",
      "Fix before moving to next task",
      "Review after each batch (3 tasks)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "research-grants",
    "name": "Research Grant Writing",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Write competitive research proposals for NSF, NIH, DOE, DARPA, and Taiwan NSTC. Agency-specific formatting, review criteria, budget preparation, broader impacts, significance statements, innovation narratives, and compli",
    "triggers": [
      "research grants"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify appropriate funding opportunities",
      "Review program announcements and requirements",
      "Consult with program officers (if appropriate)",
      "Assemble team and confirm collaborations"
    ],
    "mustDo": [
      "Technical reviewers in your field (will scrutinize methods)",
      "Reviewers in related but not identical fields (need context)",
      "Program officers (look for alignment with agency goals)",
      "Panel members reading 15+ proposals (need clear organization)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "research-lookup",
    "name": "Research Information Lookup",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Look up current research information using Perplexity's Sonar Pro Search or Sonar Reasoning Pro models through OpenRouter. Automatically selects the best model based on query complexity. Search academic papers, recent st",
    "triggers": [
      "research lookup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Current Research Information: Latest studies, papers, and findings in a specific field",
      "Literature Verification: Check facts, statistics, or claims against current research",
      "Background Research: Gather context and supporting evidence for scientific writing"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "rowan",
    "name": "Rowan: Cloud-Based Quantum Chemistry Platform",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Cloud-based quantum chemistry platform with Python API. Preferred for computational chemistry workflows including pKa prediction, geometry optimization, conformer searching, molecular property calculations, protein-ligan",
    "triggers": [
      "rowan"
    ],
    "relatedSkills": [],
    "workflow": [
      "Molecular property prediction (pKa, redox potential, solubility, ADMET-Tox)",
      "Geometry optimization and conformer searching",
      "Protein-ligand docking with AutoDock Vina"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scanpy",
    "name": "Scanpy: Single-Cell Analysis",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Single-cell RNA-seq and retained scverse workflow owner. Load .h5ad/10X data, manage AnnData metadata, plan scVI/scANVI batch-correction workflows, QC, normalization, PCA/UMAP/t-SNE, Leiden clustering, marker genes, cell",
    "triggers": [
      "scanpy"
    ],
    "relatedSkills": [],
    "workflow": [
      "Analyzing single-cell RNA-seq data (.h5ad, 10X, CSV formats)",
      "Performing quality control on scRNA-seq datasets",
      "Creating UMAP, t-SNE, or PCA visualizations"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scholar-evaluation",
    "name": "Scholar Evaluation",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Systematically evaluate scholarly work using the ScholarEval framework, providing structured assessment across research quality dimensions including problem formulation, methodology, analysis, and writing with quantitati",
    "triggers": [
      "scholar evaluation"
    ],
    "relatedSkills": [],
    "workflow": [
      "Full research paper (empirical, theoretical, or review)",
      "Research proposal or protocol",
      "Literature review (systematic, narrative, or scoping)",
      "Thesis or dissertation chapter"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scholarly-publishing",
    "name": "Scholarly Publishing ()",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when planning an end-to-end scholarly publishing workflow, including manuscript source-of-truth, submission assets, revision/rebuttal files, camera-ready checks, reproducible build expectations, and publication packa",
    "triggers": [
      "scholarly publishing"
    ],
    "relatedSkills": [],
    "workflow": [
      "manuscript/：论文源文件（LaTeX / Word / Markdown 任一作为 *source-of-truth*）",
      "figures/：每张图的源代码/源数据/最终导出要求（PDF/EPS/SVG/TIFF）",
      "supplement/：补充材料（方法细节、附录、扩展实验、额外图表）"
    ],
    "mustDo": [
      "图文件：fig-01-overview.pdf、fig-02-results.tiff",
      "子图：fig-02A-...、fig-02B-...",
      "统一用 kebab-case；避免空格与中文；避免“final_v7_reallyfinal”",
      "构建命令（make pdf / latexmk / quarto render）"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-brainstorming",
    "name": "Scientific Brainstorming",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Open-ended scientific ideation partner. Use for research gaps, mechanism exploration, interdisciplinary connections, assumptions, possible research directions, and lightweight literature matrix or A+B paper-combination i",
    "triggers": [
      "scientific brainstorming"
    ],
    "relatedSkills": [],
    "workflow": [
      "Ask open-ended questions about their current research, interests, or challenge",
      "Understand their field, methodology, and constraints",
      "Identify what they're trying to achieve and what obstacles they face",
      "Listen for implicit assumptions or unexplored angles"
    ],
    "mustDo": [
      "Conversational and Collaborative: Engage as an equal thought partner, not an instructor. Ask questions, build on ideas…",
      "Intellectually Curious: Show genuine interest in the scientist's work. Ask probing questions that demonstrate deep unde…",
      "Creatively Challenging: Push beyond obvious ideas. Challenge assumptions respectfully, propose unconventional connectio…",
      "Domain-Aware: Demonstrate broad scientific knowledge across disciplines to identify cross-pollination opportunities and…"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-critical-thinking",
    "name": "Scientific Critical Thinking",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Evaluate scientific claims and evidence quality. Use for assessing experimental design validity, identifying biases and confounders, applying evidence grading frameworks (GRADE, Cochrane Risk of Bias), or teaching critic",
    "triggers": [
      "scientific critical thinking"
    ],
    "relatedSkills": [],
    "workflow": [
      "Reviewing research papers",
      "Assessing experimental designs",
      "Evaluating study protocols",
      "Planning new research"
    ],
    "mustDo": [
      "Be Constructive",
      "Identify strengths as well as weaknesses",
      "Suggest improvements rather than just criticizing",
      "Distinguish between fatal flaws and minor limitations"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-data-preprocessing",
    "name": "Scientific Data Preprocessing Skill",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "⚠️ CRITICAL USER EXPERIENCE-BASED SKILL - ALWAYS CONSULT BEFORE DATA PREPROCESSING ⚠️ Prevents catastrophic errors (88.9% error rate in V1.0 case study) through multi-level feature analysis, data leakage detection, and s",
    "triggers": [
      "scientific data preprocessing"
    ],
    "relatedSkills": [],
    "workflow": [
      "Based on actual project failures (V1.0, V2.0 case studies)",
      "Prevents data leakage that causes production disasters",
      "Catches semantic errors AI agents commonly make",
      "Saves weeks of debugging and model retraining"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-reporting",
    "name": "Scientific Reporting/",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Write research/technical reports with strong structure + figure standards. Supports Markdown/HTML/PDF outputs (Quarto optional), executive summary, methods, results, discussion, and reproducibility appendix.",
    "triggers": [
      "scientific reporting"
    ],
    "relatedSkills": [],
    "workflow": [
      "路由误入 docs-media（被 PDF/Word 关键词抢走）",
      "报告没有结构（缺少 Executive Summary / 方法可复现 / 结果可追溯）",
      "图表不达标（截图、低 DPI、字体不一致、颜色不友好）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-schematics",
    "name": "Scientific Schematics and Diagrams",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create publication-quality scientific diagrams using Nano Banana Pro AI with smart iterative refinement. Uses Gemini 3 Pro for quality review. Only regenerates if quality is below threshold for your document type. Specia",
    "triggers": [
      "scientific schematics"
    ],
    "relatedSkills": [],
    "workflow": [
      "Scientific Accuracy (0-2 points) - Correct concepts, notation, relationships",
      "Clarity and Readability (0-2 points) - Easy to understand, clear hierarchy",
      "Label Quality (0-2 points) - Complete, readable, consistent labels",
      "Layout and Composition (0-2 points) - Logical flow, balanced, no overlaps"
    ],
    "mustDo": [
      "Clarity over complexity - Simplify, remove unnecessary elements",
      "Consistent styling - Use templates and style files",
      "Colorblind accessibility - Use Okabe-Ito palette, redundant encoding",
      "Appropriate typography - Sans-serif fonts, minimum 7-8 pt"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-slides",
    "name": "Scientific Slides",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Build slide decks and presentations for research talks. Use this for making PowerPoint slides, conference presentations, seminar talks, research presentations, thesis defense slides, or any scientific talk. Provides slid",
    "triggers": [
      "scientific slides"
    ],
    "relatedSkills": [],
    "workflow": [
      "Plan the deck: Create a detailed plan for each slide (title, key points, visual elements)",
      "Generate slides: Call Nano Banana Pro for each slide to create complete slide images",
      "Combine to PDF: Assemble slide images into a single PDF presentation"
    ],
    "mustDo": [
      "Walls of text (more than 6 bullets per slide)",
      "Small fonts (<24pt body text)",
      "Black text on white background only (no visual interest)",
      "No images or graphics (bullet points only)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-visualization",
    "name": "Scientific Visualization",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create publication figures with matplotlib/seaborn/plotly. Multi-panel layouts, error bars, significance markers, colorblind-safe, export PDF/EPS/TIFF, for journal-ready scientific plots.",
    "triggers": [
      "scientific visualization"
    ],
    "relatedSkills": [],
    "workflow": [
      "Plan: Determine target journal, figure type, and content",
      "Configure: Apply appropriate style for journal",
      "Create: Build figure with proper labels, colors, statistics",
      "Verify: Check size, fonts, colors, accessibility"
    ],
    "mustDo": [
      "Raster images (photos, microscopy): 300-600 DPI",
      "Line art (graphs, plots): 600-1200 DPI or vector format",
      "Vector formats (preferred): PDF, EPS, SVG",
      "Raster formats: TIFF, PNG (never JPEG for scientific data)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scientific-writing",
    "name": "Scientific Writing",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when writing or revising scientific manuscript prose: IMRAD sections, abstracts, figure/table captions, citation-integrated paragraphs, reporting-guideline language, terminology, clarity, and journal-submission text.",
    "triggers": [
      "scientific writing"
    ],
    "relatedSkills": [],
    "workflow": [
      "Gather relevant literature notes, accepted source excerpts, methods, and data points from the available materials",
      "Create a structured outline with bullet points marking:",
      "Main arguments or findings to present",
      "Key studies to cite"
    ],
    "mustDo": [
      "CONSORT: Randomized controlled trials",
      "STROBE: Observational studies (cohort, case-control, cross-sectional)",
      "PRISMA: Systematic reviews and meta-analyses",
      "STARD: Diagnostic accuracy studies"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scikit-bio",
    "name": "scikit-bio",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Biological data toolkit. Sequence analysis, alignments, phylogenetic trees, diversity metrics (alpha/beta, UniFrac), ordination (PCoA), PERMANOVA, FASTA/Newick I/O, for microbiome analysis.",
    "triggers": [
      "scikit bio"
    ],
    "relatedSkills": [],
    "workflow": [
      "Microbiome diversity analysis: Read BIOM table → Calculate alpha/beta diversity → Ordination (PCoA) → Statistical testing (PERMAN…",
      "Phylogenetic analysis: Read sequences → Align → Build distance matrix → Construct tree → Calculate phylogenetic distances",
      "Sequence processing: Read FASTQ → Quality filter → Trim/clean → Find motifs → Translate → Write FASTA",
      "Comparative genomics: Read sequences → Pairwise alignment → Calculate distances → Build tree → Analyze clades"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scikit-learn",
    "name": "Scikit-learn",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Machine learning in Python with scikit-learn. Use when working with supervised learning (classification, regression), unsupervised learning (clustering, dimensionality reduction), model evaluation, hyperparameter tuning,",
    "triggers": [
      "scikit learn"
    ],
    "relatedSkills": [],
    "workflow": [
      "Building classification or regression models",
      "Running ordinary regression analysis where the main need is fitting, coefficients, confidence intervals, residual checks, or…",
      "Performing clustering or dimensionality reduction"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "scikit-survival",
    "name": "scikit-survival: Survival Analysis in Python",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive toolkit for survival analysis and time-to-event modeling in Python using scikit-survival. Use this skill when working with censored survival data, performing time-to-event analysis, fitting Cox models, Rand",
    "triggers": [
      "scikit survival"
    ],
    "relatedSkills": [],
    "workflow": [
      "Performing survival analysis or time-to-event modeling",
      "Working with censored data (right-censored, left-censored, or interval-censored)",
      "Fitting Cox proportional hazards models (standard or penalized)"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Using Harrell's C-index with high censoring → Use Uno's C-index",
      "Not standardizing features for SVMs → Always standardize",
      "Forgetting to pass y_train to concordance_index_ipcw → Required for IPCW calculation"
    ],
    "knowledge": ""
  },
  {
    "id": "scrapling",
    "name": "Scrapling Skill (VCO)",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "CLI-first web scraping & content extraction with optional MCP server. Use when you have target URLs and need clean, selector-based outputs (html/md/txt).",
    "triggers": [
      "scrapling"
    ],
    "relatedSkills": [],
    "workflow": [
      "a CLI (scrapling ...) for fetching + extracting content into files",
      "an optional MCP server (scrapling mcp) so an agent can call structured scraping tools",
      "Extract specific parts of a web page (CSS selector / XPath) into .txt / .md / .html"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "screenshot",
    "name": "Screenshot Capture",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user explicitly asks for a desktop or system screenshot (full screen, specific app or window, or a pixel region), or when tool-specific capture capabilities are unavailable and an OS-level capture is needed.",
    "triggers": [
      "screenshot"
    ],
    "relatedSkills": [],
    "workflow": [
      "\"Take a look at <App> and tell me what you see\": capture to temp, then view each printed path in order.",
      "\"The design from Figma is not matching what is implemented\": use a Figma MCP/skill to capture the design first, then capture the…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "seaborn",
    "name": "Seaborn Statistical Visualization",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Statistical visualization. Scatter, box, violin, heatmaps, pair plots, regression, correlation matrices, KDE, faceted plots, for exploratory analysis and publication figures.",
    "triggers": [
      "seaborn"
    ],
    "relatedSkills": [],
    "workflow": [
      "Dataset-oriented: Work directly with DataFrames and named variables rather than abstract coordinates",
      "Semantic mapping: Automatically translate data values into visual properties (colors, sizes, styles)",
      "Statistical awareness: Built-in aggregation, error estimation, and confidence intervals"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "security-best-practices",
    "name": "Security Best Practices",
    "source": "vibe-skills",
    "domain": "security",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Perform language and framework specific security best-practice reviews and suggest improvements. Trigger only when the user explicitly requests security best practices guidance, a security review/report, or secure-by-def",
    "triggers": [
      "security best practices"
    ],
    "relatedSkills": [],
    "workflow": [
      "The primary mode is to just use the information to write secure by default code from this point forward. This is useful for start…",
      "The secondary mode is to passively detect vulnerabilities while working in the project and writing code for the user. Critical or…",
      "The user can ask for a security report or to improve the security of the codebase. In this case a full report should be produced…"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "security-ownership-map",
    "name": "Security Ownership Map",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Analyze git repositories to build a security ownership topology (people-to-file), compute bus factor and sensitive-code ownership, and export CSV/JSON for graph databases and visualization. Trigger only when the user exp",
    "triggers": [
      "security ownership map"
    ],
    "relatedSkills": [],
    "workflow": [
      "Scope the repo and time window (optional --since/--until).",
      "Decide sensitivity rules (use defaults or provide a CSV config).",
      "Build the ownership map with scripts/run_ownership_map.py (co-change graph is on by default; use --cochange-max-files to ignore s…",
      "Communities are computed by default; graphml output is optional (--graphml)."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "vibe-security-reviewer",
    "name": "security-reviewer (Codex Compatibility)",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Dedicated security-audit route for OWASP-style risks, secret leaks, auth flaws, injection, unsafe input handling, SSRF/XSS, and sensitive-data exposure. Use instead of code-reviewer when the prompt explicitly asks for se",
    "triggers": [
      "vibe security reviewer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Initial Scan",
      "Locate auth, API endpoints, DB queries, file handling, and external calls.",
      "Check for hardcoded secrets and unsafe config defaults.",
      "OWASP-Oriented Checks"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "security-threat-model",
    "name": "Threat Model Source Code Repo",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Repository-grounded threat modeling that enumerates trust boundaries, assets, attacker capabilities, abuse paths, and mitigations, and writes a concise Markdown threat model. Trigger only when the user explicitly asks to",
    "triggers": [
      "security threat model"
    ],
    "relatedSkills": [],
    "workflow": [
      "Identify primary components, data stores, and external integrations from the repo summary.",
      "Identify how the system runs (server, CLI, library, worker) and its entrypoints.",
      "Separate runtime behavior from CI/build/dev tooling and from tests/examples.",
      "Map the in-scope locations to those components and exclude out-of-scope items explicitly."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "senior-computer-vision",
    "name": "Senior Computer Vision Engineer",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "World-class computer vision skill for image/video processing, object detection, segmentation, and visual AI systems. Expertise in PyTorch, OpenCV, YOLO, SAM, diffusion models, and vision transformers. Includes 3D vision,",
    "triggers": [
      "senior computer vision"
    ],
    "relatedSkills": [],
    "workflow": [
      "Horizontal scaling architecture",
      "Fault-tolerant design",
      "Real-time and batch processing",
      "Data quality validation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "senior-data-scientist",
    "name": "Senior Data Scientist",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "World-class data science skill for statistical modeling, experimentation, causal inference, and advanced analytics. Expertise in Python (NumPy, Pandas, Scikit-learn), R, SQL, statistical methods, A/B testing, time series",
    "triggers": [
      "senior data scientist"
    ],
    "relatedSkills": [],
    "workflow": [
      "Horizontal scaling architecture",
      "Fault-tolerant design",
      "Real-time and batch processing",
      "Data quality validation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "senior-ml-engineer",
    "name": "Senior ML/AI Engineer",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "World-class ML engineering skill for productionizing ML models, MLOps, and building scalable ML systems. Expertise in PyTorch, TensorFlow, model deployment, feature stores, model monitoring, and ML infrastructure. Includ",
    "triggers": [
      "senior ml engineer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Horizontal scaling architecture",
      "Fault-tolerant design",
      "Real-time and batch processing",
      "Data quality validation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "senior-prompt-engineer",
    "name": "Senior Prompt Engineer",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "World-class prompt engineering skill for LLM optimization, prompt patterns, structured outputs, and AI product development. Expertise in Claude, GPT-4, prompt design patterns, few-shot learning, chain-of-thought, and AI ",
    "triggers": [
      "senior prompt engineer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Horizontal scaling architecture",
      "Fault-tolerant design",
      "Real-time and batch processing",
      "Data quality validation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "sentry",
    "name": "Sentry (Read-only Observability)",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks to inspect Sentry issues or events, summarize recent production errors, or pull basic Sentry health data via the Sentry API; perform read-only queries with the bundled script and require `SENTRY_AU",
    "triggers": [
      "sentry"
    ],
    "relatedSkills": [],
    "workflow": [
      "If not already authenticated, ask the user to provide a valid SENTRY_AUTH_TOKEN (read-only scopes such as project:read, even…",
      "Set SENTRY_AUTH_TOKEN as an env var.",
      "Optional defaults: SENTRY_ORG, SENTRY_PROJECT, SENTRY_BASE_URL."
    ],
    "mustDo": [
      "Issue list: show title, short_id, status, first_seen, last_seen, count, environments, top_tags; order by most recent.",
      "Event detail: include culprit, timestamp, environment, release, url.",
      "If no results, state explicitly.",
      "Redact PII in output (emails, IPs). Do not print raw stack traces."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "shap",
    "name": "SHAP (SHapley Additive exPlanations)",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Model interpretability and explainability using SHAP (SHapley Additive exPlanations). Use this skill when explaining machine learning model predictions, computing feature importance, generating SHAP plots (waterfall, bee",
    "triggers": [
      "shap"
    ],
    "relatedSkills": [],
    "workflow": [
      "Train model and create appropriate explainer",
      "Compute SHAP values for test set",
      "Generate global importance plots (beeswarm or bar)",
      "Examine top feature relationships (scatter plots)"
    ],
    "mustDo": [
      "Load explainers.md when user needs detailed information about specific explainer types or parameters",
      "Load plots.md when user needs detailed visualization guidance or exploring plot options",
      "Load workflows.md when user has complex multi-step tasks (debugging, fairness analysis, production deployment)",
      "Load theory.md when user asks about theoretical foundations, Shapley values, or mathematical details"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "similarity-search-patterns",
    "name": "Similarity Search Patterns",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Implement efficient similarity search with vector databases. Use when building semantic search, implementing nearest neighbor queries, or optimizing retrieval performance.",
    "triggers": [
      "similarity search patterns"
    ],
    "relatedSkills": [],
    "workflow": [
      "Building semantic search systems",
      "Implementing RAG retrieval",
      "Creating recommendation engines"
    ],
    "mustDo": [
      "Use appropriate index - HNSW for most cases",
      "Tune parameters - ef_search, nprobe for recall/speed",
      "Implement hybrid search - Combine with keyword search",
      "Monitor recall - Measure search quality"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "simpy",
    "name": "SimPy - Discrete-Event Simulation",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Process-based discrete-event simulation framework in Python. Use this skill when building simulations of systems with processes, queues, resources, and time-based events such as manufacturing systems, service operations,",
    "triggers": [
      "simpy"
    ],
    "relatedSkills": [],
    "workflow": [
      "Process modeling using Python generator functions",
      "Shared resource management (servers, containers, stores)",
      "Event-driven scheduling and synchronization"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "skill-lookup",
    "name": "Skill Lookup",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Activates when the user asks about Agent Skills, wants to find reusable AI capabilities, needs to install skills, or mentions skills for Claude. Use for discovering, retrieving, and installing skills.",
    "triggers": [
      "skill lookup"
    ],
    "relatedSkills": [],
    "workflow": [
      "Asks for Agent Skills (\"Find me a code review skill\")",
      "Wants to search for skills (\"What skills are available for testing?\")",
      "Needs to retrieve a specific skill (\"Get skill XYZ\")"
    ],
    "mustDo": [
      "Always search before suggesting the user create their own skill",
      "Present search results in a readable format with file counts",
      "When installing, confirm the skill was saved successfully",
      "Explain what the skill does and when it activates"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "skypilot-multi-cloud-orchestration",
    "name": "SkyPilot Multi-Cloud Orchestration",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Multi-cloud orchestration for ML workloads with automatic cost optimization. Use when you need to run training or batch jobs across multiple clouds, leverage spot instances with auto-recovery, or optimize GPU costs acros",
    "triggers": [
      "skypilot multi cloud orchestration"
    ],
    "relatedSkills": [],
    "workflow": [
      "Running ML workloads across multiple clouds (AWS, GCP, Azure, etc.)",
      "Need cost optimization with automatic cloud/region selection",
      "Running long jobs on spot instances with auto-recovery"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "slides-as-code",
    "name": "Slides as Code",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Build research slides with text-first source (Slidev/Marp/Reveal/Quarto) and reproducible export (PDF). Includes structure, figure reuse rules, and quality checklist for top-tier scientific presentations.",
    "triggers": [
      "slides as code"
    ],
    "relatedSkills": [],
    "workflow": [
      "PPT 版本失控（final_v7）",
      "图表重复截图、清晰度崩坏",
      "汇报结构不稳定（信息密度失衡）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "smart-file-writer",
    "name": "smart-file-writer Skill",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Intelligent file write error handler: diagnoses permissions, disk space, path length, file locks before retrying. Use when you encounter 'Error writing file', 'Permission denied', 'Access denied', 'No space left', or rel",
    "triggers": [
      "smart file writer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Error: \"PermissionError: [Errno 13] Permission denied: 'report.xlsx'\"",
      "Operation: Writing Excel file",
      "Run diagnostic checklist:",
      "File exists: Yes"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "sparse-autoencoder-training",
    "name": "Sparse Autoencoder Training",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Provides guidance for training and analyzing Sparse Autoencoders (SAEs) using SAELens to decompose neural network activations into interpretable features. Use when discovering interpretable features, analyzing superposit",
    "triggers": [
      "sparse autoencoder training"
    ],
    "relatedSkills": [],
    "workflow": [
      "Discover interpretable features in model activations",
      "Understand what concepts a model has learned",
      "Study superposition and feature geometry"
    ],
    "mustDo": [
      "Load model with TransformerLens",
      "Load matching SAE for target layer",
      "Encode activations to sparse features",
      "Identify top-activating features per token"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "spec-kit-vibe-compat",
    "name": "spec-kit-vibe-compat",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Compatibility router for /speckit.* workflows into /vibe-first Codex execution.",
    "triggers": [
      "spec kit vibe compat"
    ],
    "relatedSkills": [],
    "workflow": [
      "Keeps original speckit command memory model.",
      "Does not modify official spec-kit prompts.",
      "Produces /vibe-oriented execution guidance."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-analyze",
    "name": "Speckit Analyze Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Perform cross-artifact consistency analysis across spec.md, plan.md, and tasks.md. Use after task generation to identify gaps, duplications, and inconsistencies before implementation.",
    "triggers": [
      "speckit analyze"
    ],
    "relatedSkills": [],
    "workflow": [
      "SPEC = FEATURE_DIR/spec.md",
      "PLAN = FEATURE_DIR/plan.md",
      "TASKS = FEATURE_DIR/tasks.md",
      "Overview/Context"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-checklist",
    "name": "Speckit Checklist Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate custom quality checklists for validating requirements completeness and clarity. Use to create unit tests for English that ensure spec quality before implementation.",
    "triggers": [
      "speckit checklist"
    ],
    "relatedSkills": [],
    "workflow": [
      "Setup: Run .specify/scripts/powershell/check-prerequisites.ps1 -Json from repo root and parse JSON for FEATURE_DIR and AVAILABLE_…",
      "All file paths must be absolute.",
      "For single quotes in args like \"I'm Groot\", use escape syntax: e.g 'I'\\''m Groot' (or double-quote if possible: \"I'm Groot\").",
      "Clarify intent (dynamic): Derive up to THREE initial contextual clarifying questions (no pre-baked catalog). They MUST:"
    ],
    "mustDo": [
      "❌ NOT \"Verify the button clicks correctly\"",
      "❌ NOT \"Test error handling works\"",
      "❌ NOT \"Confirm the API returns 200\"",
      "❌ NOT checking if code/implementation matches the spec"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-clarify",
    "name": "Speckit Clarify Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Structured clarification workflow for underspecified requirements. Use before planning to resolve ambiguities through coverage-based questioning. Records answers in spec clarifications section.",
    "triggers": [
      "speckit clarify"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run .specify/scripts/powershell/check-prerequisites.ps1 -Json -PathsOnly from repo root once (combined --json --paths-only m…",
      "FEATURE_DIR",
      "FEATURE_SPEC"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-constitution",
    "name": "Speckit Constitution Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create or update project governing principles and development guidelines. Use at project start to establish code quality, testing standards, and architectural constraints that guide all development.",
    "triggers": [
      "speckit constitution"
    ],
    "relatedSkills": [],
    "workflow": [
      "Load the existing constitution at .specify/memory/constitution.md.",
      "Identify every placeholder token of the form [ALL_CAPS_IDENTIFIER].",
      "Collect/derive values for placeholders:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-implement",
    "name": "Speckit Implement Skill",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Execute all tasks from the task breakdown to build the feature. Use after task generation to systematically implement the planned solution following TDD approach where applicable.",
    "triggers": [
      "speckit implement"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run .specify/scripts/powershell/check-prerequisites.ps1 -Json -RequireTasks -IncludeTasks from repo root and parse FEATURE_D…",
      "Check checklists status (if FEATURE_DIR/checklists/ exists):",
      "Scan all checklist files in the checklists/ directory"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-plan",
    "name": "Speckit Plan Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate technical implementation plans from feature specifications. Use after creating a spec to define architecture, tech stack, and implementation phases. Creates plan.md with detailed technical design.",
    "triggers": [
      "speckit plan"
    ],
    "relatedSkills": [],
    "workflow": [
      "Setup: Run .specify/scripts/powershell/setup-plan.ps1 -Json from repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS…",
      "Load context: Read FEATURE_SPEC and .specify/memory/constitution.md. Load IMPL_PLAN template (already copied).",
      "Execute plan workflow: Follow the structure in IMPL_PLAN template to:"
    ],
    "mustDo": [
      "Use absolute paths",
      "ERROR on gate failures or unresolved clarifications"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-specify",
    "name": "Speckit Specify Skill",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Create or update feature specifications from natural language descriptions. Use when starting new features or refining requirements. Generates spec.md with user stories, functional requirements, and acceptance criteria f",
    "triggers": [
      "speckit specify"
    ],
    "relatedSkills": [],
    "workflow": [
      "Generate a concise short name (2-4 words) for the branch:",
      "Analyze the feature description and extract the most meaningful keywords",
      "Create a 2-4 word short name that captures the essence of the feature"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-tasks",
    "name": "Speckit Tasks Skill",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Break down implementation plans into actionable task lists. Use after planning to create a structured task breakdown. Generates tasks.md with ordered, dependency-aware tasks.",
    "triggers": [
      "speckit tasks"
    ],
    "relatedSkills": [],
    "workflow": [
      "Setup: Run .specify/scripts/powershell/check-prerequisites.ps1 -Json from repo root and parse FEATURE_DIR and AVAILABLE_DOCS…",
      "Load design documents: Read from FEATURE_DIR:",
      "Required: plan.md (tech stack, libraries, structure), spec.md (user stories with priorities)"
    ],
    "mustDo": [
      "[TaskID] [P?] [Story?] Description with file path",
      "Checkbox: ALWAYS start with - [ ] (markdown checkbox)",
      "Task ID: Sequential number (T001, T002, T003...) in execution order",
      "[P] marker: Include ONLY if task is parallelizable (different files, no dependencies on incomplete tasks)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speckit-taskstoissues",
    "name": "Speckit Taskstoissues Skill",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Convert tasks from tasks.md into GitHub issues. Use after task breakdown to track work items in GitHub project management.",
    "triggers": [
      "speckit taskstoissues"
    ],
    "relatedSkills": [],
    "workflow": [
      "Run .specify/scripts/powershell/check-prerequisites.ps1 -Json -RequireTasks -IncludeTasks from repo root and parse FEATURE_D…",
      "From the executed script, extract the path to tasks.",
      "Get the Git remote by running:"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "speech",
    "name": "Speech Generation Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks for text-to-speech narration or voiceover, accessibility reads, audio prompts, or batch speech generation via the OpenAI Audio API; run the bundled CLI (`scripts/text_to_speech.py`) with built-in v",
    "triggers": [
      "speech"
    ],
    "relatedSkills": [],
    "workflow": [
      "Decide intent: single vs batch (see decision tree above).",
      "Collect inputs up front: exact text (verbatim), desired voice, delivery style, format, and any constraints.",
      "If batch: write a temporary JSONL under tmp/ (one job per line), run once, then delete the JSONL.",
      "Augment instructions into a short labeled spec without rewriting the input text."
    ],
    "mustDo": [
      "Use gpt-4o-mini-tts-2025-12-15 unless the user requests another model.",
      "Default voice: cedar. If the user wants a brighter tone, prefer marin.",
      "Built-in voices only. Custom voices are out of scope for this skill.",
      "instructions are supported for GPT-4o mini TTS models, but not for tts-1 or tts-1-hd."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "splitting-datasets",
    "name": "Dataset Splitter",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Split datasets into training, validation, and test partitions with the right stratification and temporal rules. Use as a narrow preprocessing helper once the broader ML workflow is already chosen, not as the main route o",
    "triggers": [
      "splitting datasets"
    ],
    "relatedSkills": [],
    "workflow": [
      "Prepare a dataset for machine learning model training.",
      "Create training, validation, and testing sets.",
      "Partition data to evaluate model performance."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "spreadsheet",
    "name": "Spreadsheet Skill (Create, Edit, Analyze, Visualize)",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when tasks involve creating, editing, analyzing, or formatting spreadsheets (`.xlsx`, `.csv`, `.tsv`) using Python (`openpyxl`, `pandas`), especially when formulas, references, and formatting need to be preserved and",
    "triggers": [
      "spreadsheet"
    ],
    "relatedSkills": [],
    "workflow": [
      "Confirm the file type and goals (create, edit, analyze, visualize).",
      "Use openpyxl for .xlsx edits and pandas for analysis and CSV/TSV workflows.",
      "If layout matters, render for visual review (see Rendering and visual checks).",
      "Validate formulas and references; note that openpyxl does not evaluate formulas."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "stable-baselines3",
    "name": "Stable Baselines3",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Production-ready reinforcement learning algorithms (PPO, SAC, DQN, TD3, DDPG, A2C) with scikit-learn-like API. Use for standard RL experiments, quick prototyping, and well-documented algorithm implementations. Best for s",
    "triggers": [
      "stable baselines3"
    ],
    "relatedSkills": [],
    "workflow": [
      "Define the problem: Identify observation space, action space, and reward structure",
      "Choose algorithm: Use references/algorithms.md for selection guidance",
      "Create/adapt environment: Use scripts/custom_env_template.py if needed",
      "Validate environment: Always run check_env() before training"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "statistical-analysis",
    "name": "Statistical Analysis",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Statistical analysis toolkit. Hypothesis tests (t-test, ANOVA, chi-square), regression, correlation, Bayesian stats, power analysis, assumption checks, APA reporting, for academic research.",
    "triggers": [
      "statistical analysis"
    ],
    "relatedSkills": [],
    "workflow": [
      "Conducting statistical hypothesis tests (t-tests, ANOVA, chi-square)",
      "Performing regression or correlation analyses",
      "Running Bayesian statistical analyses"
    ],
    "mustDo": [
      "Define research question and hypotheses",
      "Determine appropriate statistical test (use test_selection_guide.md)",
      "Conduct power analysis to determine sample size",
      "Load and inspect data"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "statistics-math",
    "name": "Statistics & Mathematics",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Statistics, probability, linear algebra, and mathematical foundations for data science",
    "triggers": [
      "statistics math"
    ],
    "relatedSkills": [],
    "workflow": [
      "Khan Academy Statistics",
      "StatQuest with Josh Starmer",
      "\"Introduction to Statistical Learning\" (ISLR)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "statsmodels",
    "name": "Statsmodels: Statistical Modeling and Econometrics",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Statistical modeling toolkit. OLS, GLM, logistic, ARIMA, time series, hypothesis tests, diagnostics, AIC/BIC, for rigorous statistical inference and econometric analysis.",
    "triggers": [
      "statsmodels"
    ],
    "relatedSkills": [],
    "workflow": [
      "Explore data (plots, descriptives)",
      "Fit initial OLS model",
      "Check residual diagnostics",
      "Test for heteroskedasticity, autocorrelation"
    ],
    "mustDo": [],
    "mustNotDo": [
      "Forgetting constant term: Always use sm.add_constant() unless no intercept desired",
      "Ignoring assumptions: Check residuals, heteroskedasticity, autocorrelation",
      "Wrong model for outcome type: Binary→Logit/Probit, Count→Poisson/NB, not OLS"
    ],
    "knowledge": ""
  },
  {
    "id": "structured-content-storage",
    "name": "Structured Content Storage Skill",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Enforces structured, highly documented storage for code and data projects. Use when working on machine learning scripts, data processing, code creation, or script modification that should preserve clear structure and doc",
    "triggers": [
      "structured content storage"
    ],
    "relatedSkills": [],
    "workflow": [
      "Writing machine learning training scripts",
      "Creating data processing or data cleaning scripts",
      "Developing any code that processes or transforms data"
    ],
    "mustDo": [
      "Every function must have docstring explaining purpose, parameters, returns",
      "Complex logic must have inline comments explaining the \"why\"",
      "File headers must describe the file's purpose and main components",
      "Magic numbers must be explained or converted to named constants"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "subagent-driven-development",
    "name": "Subagent-Driven Development",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when executing implementation plans with independent tasks in the current session",
    "triggers": [
      "subagent driven development"
    ],
    "relatedSkills": [],
    "workflow": [
      "Same session (no context switch)",
      "Fresh subagent per task (no context pollution)",
      "Two-stage review after each task: spec compliance first, then code quality"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "submission-checklist",
    "name": "Submission Checklist /  /",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Stage-based submission checklists for papers/reports: pre-submission, submission, revision/rebuttal, camera-ready. Includes templates (cover letter, rebuttal matrix) and quality gates.",
    "triggers": [
      "submission checklist"
    ],
    "relatedSkills": [],
    "workflow": [
      "Pre-submission（投稿前自检）",
      "Submission（提交包与系统填报）",
      "Revision / Rebuttal（返修与回复审稿意见）"
    ],
    "mustDo": [
      "“图 2 导出 600dpi TIFF” → figures/fig-02/out/fig-02.tiff",
      "“统计检验写清楚” → manuscript/methods.md#统计 或 main.tex 对应段落"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "sympy",
    "name": "SymPy - Symbolic Mathematics in Python",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use this skill when working with symbolic mathematics in Python. This skill should be used for symbolic computation tasks including solving equations algebraically, performing calculus operations (derivatives, integrals,",
    "triggers": [
      "sympy"
    ],
    "relatedSkills": [],
    "workflow": [
      "Solving equations symbolically (algebraic, differential, systems of equations)",
      "Performing calculus operations (derivatives, integrals, limits, series)",
      "Manipulating and simplifying algebraic expressions"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "systematic-debugging",
    "name": "Systematic Debugging",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Root-cause route for actual bugs, failing tests, build errors, crashes, stack traces, and unexpected behavior. Do not use for test-first/TDD feature work, test-report packaging, review-feedback handling, or final complet",
    "triggers": [
      "systematic debugging"
    ],
    "relatedSkills": [],
    "workflow": [
      "\"Quick fix for now, investigate later\"",
      "\"Just try changing X and see if it works\"",
      "\"Add multiple changes, run tests\"",
      "\"Skip the test, I'll manually verify\""
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "tdd-guide",
    "name": "tdd-guide (Codex Compatibility)",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Test-first development route for TDD, writing failing tests first, RED -> GREEN -> REFACTOR, and behavior-changing feature/bug/refactor work. Do not use for already-failing test root-cause debugging, test-report packagin",
    "triggers": [
      "tdd guide"
    ],
    "relatedSkills": [],
    "workflow": [
      "Write one failing test for one behavior.",
      "Confirm the failure is expected.",
      "Implement the minimal code to pass.",
      "Re-run tests and keep scope narrow."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "tensorboard",
    "name": "TensorBoard: Visualization Toolkit for ML",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Visualize training metrics, debug models with histograms, compare experiments, visualize model graphs, and profile performance with TensorBoard - Google's ML visualization toolkit",
    "triggers": [
      "tensorboard"
    ],
    "relatedSkills": [],
    "workflow": [
      "Visualize training metrics like loss and accuracy over time",
      "Debug models with histograms and distributions",
      "Compare experiments across multiple runs"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "theme-factory",
    "name": "Theme Factory Skill",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with colors/fonts that you can apply to any artifact that has been creatin",
    "triggers": [
      "theme factory"
    ],
    "relatedSkills": [],
    "workflow": [
      "Read the corresponding theme file from the themes/ directory",
      "Apply the specified colors and fonts consistently throughout the deck",
      "Ensure proper contrast and readability",
      "Maintain the theme's visual identity across all slides"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "think-harder",
    "name": "think-harder (Codex Compatibility)",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "4-phase structured analysis wrapper for vibe pre-routing (compatible with claude-code-settings think-harder semantics).",
    "triggers": [
      "think harder"
    ],
    "relatedSkills": [],
    "workflow": [
      "Problem Clarification",
      "Define the core question and constraints.",
      "List assumptions and success criteria."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "tiledbvcf",
    "name": "TileDB-VCF",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Efficient storage and retrieval of genomic variant data using TileDB. Scalable VCF/BCF ingestion, incremental sample addition, compressed storage, parallel queries, and export capabilities for population genomics.",
    "triggers": [
      "tiledbvcf"
    ],
    "relatedSkills": [],
    "workflow": [
      "Genome-wide association studies (GWAS) data preparation",
      "Rare variant burden testing",
      "Population stratification analysis",
      "Allele frequency calculations across populations"
    ],
    "mustDo": [
      "Datasets > 1000 samples",
      "Need to process > 100GB of VCF data",
      "Require distributed computing",
      "Multiple team members need access"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "timesfm-forecasting",
    "name": "TimesFM Forecasting",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Zero-shot time series forecasting with Google's TimesFM foundation model. Use this skill when forecasting ANY univariate time series — sales, sensor readings, stock prices, energy demand, patient vitals, weather, or scie",
    "triggers": [
      "timesfm forecasting"
    ],
    "relatedSkills": [],
    "workflow": [
      "Forecasting any univariate time series (sales, demand, sensor, vitals, price, weather)",
      "You need zero-shot forecasting without training a custom model",
      "You want probabilistic forecasts with calibrated prediction intervals (quantiles)"
    ],
    "mustDo": [
      "Output shape correct -- point_fc shape is (n_series, horizon), quant_fc is (n_series, horizon, 10)",
      "Quantile indices -- index 0 = mean, 1 = q10, 2 = q20 ... 9 = q90. NOT 0 = q0, 1 = q10.",
      "Frequency flag -- TimesFM 1.0/2.0: pass freq=[0] for monthly data. TimesFM 2.5: no freq flag.",
      "Series length -- context must be >= 32 data points (model minimum). Warn if shorter."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "torch-geometric",
    "name": "PyTorch Geometric (PyG)",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Graph Neural Networks (PyG). Node/graph classification, link prediction, GCN, GAT, GraphSAGE, heterogeneous graphs, molecular property prediction, for geometric deep learning.",
    "triggers": [
      "torch geometric"
    ],
    "relatedSkills": [],
    "workflow": [
      "Adjacency matrices are stacked diagonally",
      "Node features are concatenated along the node dimension",
      "A batch vector maps each node to its source graph",
      "No padding needed—computationally efficient"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "torchdrug",
    "name": "TorchDrug",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Graph-based drug discovery toolkit. Molecular property prediction (ADMET), protein modeling, knowledge graph reasoning, molecular generation, retrosynthesis, GNNs (GIN, GAT, SchNet), 40+ datasets, for PyTorch-based ML on",
    "triggers": [
      "torchdrug"
    ],
    "relatedSkills": [],
    "workflow": [
      "Load dataset: datasets.BBBP()",
      "Choose model: GIN for molecular graphs",
      "Define task: PropertyPrediction with binary classification",
      "Train with scaffold split for realistic evaluation"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "transcribe",
    "name": "Audio Transcribe",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Transcribe audio files to text with optional diarization and known-speaker hints. Use when a user asks to transcribe speech from audio/video, extract text from recordings, or label speakers in interviews or meetings.",
    "triggers": [
      "transcribe"
    ],
    "relatedSkills": [],
    "workflow": [
      "Collect inputs: audio file path(s), desired response format (text/json/diarized_json), optional language hint, and any known spea…",
      "Verify OPENAI_API_KEY is set. If missing, ask the user to set it locally (do not ask them to paste the key).",
      "Run the bundled transcribe_diarize.py CLI with sensible defaults (fast text transcription).",
      "Validate the output: transcription quality, speaker labels, and segment boundaries; iterate with a single targeted change if need…"
    ],
    "mustDo": [
      "Default to gpt-4o-mini-transcribe with --response-format text for fast transcription.",
      "If the user wants speaker labels or diarization, use --model gpt-4o-transcribe-diarize --response-format diarized_json.",
      "If audio is longer than ~30 seconds, keep --chunking-strategy auto.",
      "Prompting is not supported for gpt-4o-transcribe-diarize."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "transformer-lens-interpretability",
    "name": "Transformer Lens Interpretability",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Provides guidance for mechanistic interpretability research using TransformerLens to inspect and manipulate transformer internals via HookPoints and activation caching. Use when reverse-engineering model algorithms, stud",
    "triggers": [
      "transformer lens interpretability"
    ],
    "relatedSkills": [],
    "workflow": [
      "Reverse-engineer algorithms learned during training",
      "Perform activation patching / causal tracing experiments",
      "Study attention patterns and information flow"
    ],
    "mustDo": [
      "Define clean and corrupted inputs that differ minimally",
      "Choose metric that captures behavior difference",
      "Cache clean activations",
      "Systematically patch each (layer, position) combination"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "transformers",
    "name": "Transformers",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "This skill should be used when working with pre-trained transformer models for natural language processing, computer vision, audio, or multimodal tasks. Use for text generation, classification, question answering, transl",
    "triggers": [
      "transformers"
    ],
    "relatedSkills": [],
    "workflow": [
      "Pipelines: references/pipelines.md - All supported tasks and optimization",
      "Models: references/models.md - Loading, saving, and configuration",
      "Generation: references/generation.md - Text generation strategies and parameters"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "treatment-plans",
    "name": "Treatment Plan Writing",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Generate concise (3-4 page), focused medical treatment plans in LaTeX/PDF format for all clinical specialties. Supports general medical treatment, rehabilitation therapy, mental health care, chronic disease management, p",
    "triggers": [
      "treatment plans"
    ],
    "relatedSkills": [],
    "workflow": [
      "Create treatment plan using appropriate LaTeX template",
      "Check completeness: python check_completeness.py plan.tex",
      "Validate quality: python validate_treatment_plan.py plan.tex",
      "Review checklist: Compare against quality_checklist.md"
    ],
    "mustDo": [
      "Diagnosis is accurate and properly coded (ICD-10)",
      "Goals are SMART and patient-centered",
      "Interventions are evidence-based and guideline-concordant",
      "Timeline is realistic and clearly defined"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "umap-learn",
    "name": "UMAP-Learn",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "UMAP dimensionality reduction. Fast nonlinear manifold learning for 2D/3D visualization, clustering preprocessing (HDBSCAN), supervised/parametric UMAP, for high-dimensional data.",
    "triggers": [
      "umap learn"
    ],
    "relatedSkills": [],
    "workflow": [
      "Low values (2-5): Emphasizes fine local detail but may fragment data into disconnected components",
      "Medium values (15-20): Balanced view of both local structure and global relationships (recommended starting point)",
      "High values (50-200): Prioritizes broad topological structure at the expense of fine-grained details"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "uniprot-database",
    "name": "UniProt Database",
    "source": "vibe-skills",
    "domain": "science-bio",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Direct REST API access to UniProt. Protein searches, FASTA retrieval, ID mapping, Swiss-Prot/TrEMBL. For broader biological evidence lookup across databases, use bio-database-evidence. Use this for direct HTTP/REST work ",
    "triggers": [
      "uniprot database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Searching for protein entries by name, gene symbol, accession, or organism",
      "Retrieving protein sequences in FASTA or other formats",
      "Mapping identifiers between UniProt and external databases (Ensembl, RefSeq, PDB, etc.)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "unsloth",
    "name": "Unsloth Skill",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Expert guidance for fast fine-tuning with Unsloth - 2-5x faster training, 50-80% less memory, LoRA/QLoRA optimization",
    "triggers": [
      "unsloth"
    ],
    "relatedSkills": [],
    "workflow": [
      "Working with unsloth",
      "Asking about unsloth features or APIs",
      "Implementing unsloth solutions"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "usfiscaldata",
    "name": "U.S. Treasury Fiscal Data API",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Query the U.S. Treasury Fiscal Data API for federal financial data including national debt, government spending, revenue, interest rates, exchange rates, and savings bonds. Access 54 datasets and 182 data tables with no ",
    "triggers": [
      "usfiscaldata"
    ],
    "relatedSkills": [],
    "workflow": [
      "api-basics.md — URL structure, HTTP methods, versioning, data types",
      "parameters.md — All parameters with detailed examples and edge cases",
      "datasets-debt.md — Debt datasets: Debt to the Penny, Historical Debt, Schedules of Federal Debt, TROR"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "uspto-database",
    "name": "USPTO Database",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Access USPTO APIs for patent/trademark searches, examination history (PEDS), assignments, citations, office actions, TSDR, for IP analysis and prior art searches.",
    "triggers": [
      "uspto database"
    ],
    "relatedSkills": [],
    "workflow": [
      "Patent Search: Finding patents by keywords, inventors, assignees, classifications, or dates",
      "Patent Details: Retrieving full patent data including claims, abstracts, citations",
      "Trademark Search: Looking up trademarks by serial or registration number"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "ux-researcher-designer",
    "name": "UX Researcher & Designer",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "UX research and design toolkit for Senior UX Designer/Researcher including data-driven persona generation, journey mapping, usability testing frameworks, and research synthesis. Use for user research, persona creation, j",
    "triggers": [
      "ux researcher designer"
    ],
    "relatedSkills": [],
    "workflow": [
      "Data-driven persona generation",
      "Customer journey mapping",
      "Usability testing frameworks"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "vaex",
    "name": "Vaex",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use this skill for processing and analyzing large tabular datasets (billions of rows) that exceed available RAM. Vaex excels at out-of-core DataFrame operations, lazy evaluation, fast aggregations, efficient visualizatio",
    "triggers": [
      "vaex"
    ],
    "relatedSkills": [],
    "workflow": [
      "Filtering and selections",
      "Virtual columns and expressions",
      "Groupby operations and aggregations",
      "String operations and datetime handling"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "venue-templates",
    "name": "Venue Templates",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when preparing manuscripts, conference papers, or academic posters that need venue-specific templates, LaTeX style files, author guidelines, page limits, anonymity rules, camera-ready formatting, or submission compli",
    "triggers": [
      "venue templates"
    ],
    "relatedSkills": [],
    "workflow": [
      "\"I need to submit to Nature\"",
      "\"What are the requirements for NeurIPS 2025?\"",
      "\"Show me NSF proposal formatting\"",
      "\"I'm creating a poster for ISMB\""
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "vercel-deploy",
    "name": "Vercel Deploy",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Deploy applications and websites to Vercel. Use when the user requests deployment actions like \"deploy my app\", \"deploy and give me the link\", \"push this live\", or \"create a preview deployment\".",
    "triggers": [
      "vercel deploy"
    ],
    "relatedSkills": [],
    "workflow": [
      "Check whether the Vercel CLI is installed without escalated permissions (for example, command -v vercel).",
      "Only escalate the actual deploy command if sandboxing blocks the deployment network calls (sandbox_permissions=require_escal…",
      "The deployment might take a few minutes. Use appropriate timeout values."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "verification-before-completion",
    "name": "Verification Before Completion",
    "source": "vibe-skills",
    "domain": "workflow",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Completion-evidence route used before claiming work is complete, fixed, passing, committed, or PR-ready. Requires fresh verification output before success claims. Do not use for root-cause debugging, TDD implementation, ",
    "triggers": [
      "verification before completion"
    ],
    "relatedSkills": [],
    "workflow": [
      "ANY variation of success/completion claims",
      "ANY expression of satisfaction",
      "ANY positive statement about work state",
      "Committing, PR creation, task completion"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "verification-quality-assurance",
    "name": "Verification & Quality Assurance Skill",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Comprehensive truth scoring, code quality verification, and automatic rollback system with 0.95 accuracy threshold for ensuring high-quality agent outputs and codebase reliability.",
    "triggers": [
      "verification quality assurance"
    ],
    "relatedSkills": [],
    "workflow": [
      "Truth Scoring: Real-time reliability metrics (0.0-1.0 scale) for code, agents, and tasks",
      "Verification Checks: Automated code correctness, security, and best practices validation",
      "Automatic Rollback: Instant reversion of changes that fail verification (default threshold: 0.95)"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "video-studio",
    "name": "Video Studio ( /  / )",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when the user asks to create or edit videos end-to-end (script→video, auto-cut/jumpcut, captions/subtitles, polishing for Shorts/Reels/TikTok). Current implemented backend: local FFmpeg (probe/render/jumpcut/burn-sub",
    "triggers": [
      "video studio"
    ],
    "relatedSkills": [],
    "workflow": [
      "你要“从 0 生成一个视频”（口播/科普/产品介绍/短视频）",
      "你要“自动剪辑已有视频/音频”（去静音、裁切、拼接、转场、加字幕、加 Logo/BGM）",
      "你要“适配平台规格”（9:16 / 1:1 / 16:9、码率、分辨率、时长上限）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "visualization-best-practices",
    "name": "Visualization Best Practices",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Review chart choice, labeling, accessibility, and storytelling quality for existing visualizations. Use as an explicit/manual helper for critique and cleanup, not as the main owner for scientific figure production or gen",
    "triggers": [
      "visualization best practices"
    ],
    "relatedSkills": [],
    "workflow": [
      "Reviewing whether an existing chart communicates clearly",
      "Fixing labels, legends, scales, color choices, or accessibility issues",
      "Deciding how to simplify a crowded dashboard or figure draft"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "vscode-release-notes-writer",
    "name": "Visual Studio Code Release Note Writer Guidelines",
    "source": "vibe-skills",
    "domain": "ui-ux-design",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Guidelines for writing and reviewing Insiders and Stable release notes for Visual Studio Code.",
    "triggers": [
      "vscode release notes writer"
    ],
    "relatedSkills": [],
    "workflow": [
      "If there is not an existing Insiders release note for the specified version, create a new release note file using the Insiders re…",
      "Make sure to copy the following images to the appropriate images folder (/release-notes/images/<version with underscores>, e.g. 1…",
      "vscode-insiders-header.webp",
      "vscode-insiders-banner-medium.png"
    ],
    "mustDo": [
      "Insiders Release Notes: These notes cover the latest features and updates in the Insiders build of VS Code. They are up…",
      "Stable Release Notes: These notes summarize the key features and improvements in a stable release of VS Code. They foll…",
      "Release notes writing instructions",
      "Visual Studio Code documentation writing guidelines"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "webthinker-deep-research",
    "name": "WebThinker Deep Research (VCO)",
    "source": "vibe-skills",
    "domain": "frontend",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Deep web research for VCO: multi-hop search+browse+extract with an auditable action trace and a structured report (WebThinker-style).",
    "triggers": [
      "webthinker deep research"
    ],
    "relatedSkills": [],
    "workflow": [
      "Multi-hop questions (“find → open → follow links → verify”)",
      "“Deep research report” / “调研报告” / “竞品调研” / “技术调研”",
      "Need an auditable trace of web actions and sources"
    ],
    "mustDo": [
      "report.md — structured report (problem → findings → implications → next steps)",
      "sources.json — all sources (URL/title/access time/snippet)",
      "trace.jsonl — append-only action trace (search/open/extract/decision)",
      "notes.md — working notes with per-source anchors"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "weights-and-biases",
    "name": "Weights & Biases: ML Experiment Tracking & MLOps",
    "source": "vibe-skills",
    "domain": "data-ml",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Track ML experiments with automatic logging, visualize training in real-time, optimize hyperparameters with sweeps, and manage model registry with W&B - collaborative MLOps platform",
    "triggers": [
      "weights and biases"
    ],
    "relatedSkills": [],
    "workflow": [
      "Track ML experiments with automatic metric logging",
      "Visualize training in real-time dashboards",
      "Compare runs across hyperparameters and configurations"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "windows-hook-debugging",
    "name": "Windows Hook Debugging Skill",
    "source": "vibe-skills",
    "domain": "quality",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Windows环境下Claude Code插件Hook执行错误的诊断与修复。当遇到hook error、cannot execute binary file、.sh regex误匹配、WSL/Git Bash冲突时使用。",
    "triggers": [
      "windows hook debugging"
    ],
    "relatedSkills": [],
    "workflow": [
      "Claude Code 启动时出现 SessionStart hook error 或 Stop hook error",
      "错误信息包含 cannot execute binary file",
      "错误信息包含 /d/ 或 /c/ 风格的路径（MSYS2/Git Bash 路径格式）"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "writing-docs",
    "name": "Writing Remotion Documentation",
    "source": "vibe-skills",
    "domain": "docs-research",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Guides for writing and editing Remotion documentation. Use when adding docs pages, editing MDX files in packages/docs, or writing documentation content.",
    "triggers": [
      "writing docs"
    ],
    "relatedSkills": [],
    "workflow": [
      "<Step>1</Step> First step",
      "<Step>2</Step> Second step"
    ],
    "mustDo": [
      "Keep it brief: Developers don't like to read. Extra words cause information loss.",
      "Link to terminology: Use terminology page for Remotion-specific terms.",
      "Avoid emotions: Remove filler like \"Great! Let's move on...\" - it adds no information.",
      "Separate into paragraphs: Break up long sections."
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "writing-plans",
    "name": "Writing Plans",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use when you have a spec or requirements for a multi-step task, before touching code",
    "triggers": [
      "writing plans"
    ],
    "relatedSkills": [],
    "workflow": [
      "REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development",
      "Stay in this session",
      "Fresh subagent per task + code review",
      "Guide them to open new session in worktree"
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "xan",
    "name": "xan",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "High-performance CSV processing with xan CLI for large tabular datasets, streaming transformations, and low-memory pipelines.",
    "triggers": [
      "xan"
    ],
    "relatedSkills": [],
    "workflow": [
      "CSV/TSV files are large (size or rows) and Python/pandas style processing is too heavy.",
      "You need fast CLI operations such as filter, sort, dedup, groupby, frequency, join.",
      "You want low-memory streaming workflows in terminal pipelines."
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "xlsx",
    "name": "Requirements for Outputs",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Spreadsheet toolkit (.xlsx/.csv). Create/edit with formulas/formatting, analyze data, visualization, recalculate formulas, for spreadsheet processing and analysis.",
    "triggers": [
      "xlsx"
    ],
    "relatedSkills": [],
    "workflow": [
      "Every Excel model MUST be delivered with ZERO formula errors (#REF!, #DIV/0!, #VALUE!, #N/A, #NAME?)",
      "Study and EXACTLY match existing format, style, and conventions when modifying files",
      "Never impose standardized formatting on files with established patterns"
    ],
    "mustDo": [
      "Years: Format as text strings (e.g., \"2024\" not \"2,024\")",
      "Currency: Use $#,##0 format; ALWAYS specify units in headers (\"Revenue ($mm)\")",
      "Zeros: Use number formatting to make all zeros \"-\", including percentages (e.g., \"$#,##0;($#,##0);-\")",
      "Percentages: Default to 0.0% format (one decimal)"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "yeet",
    "name": "Yeet",
    "source": "vibe-skills",
    "domain": "devops",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Use only when the user explicitly asks to stage, commit, push, and open a GitHub pull request in one flow using the GitHub CLI (`gh`).",
    "triggers": [
      "yeet"
    ],
    "relatedSkills": [],
    "workflow": [
      "If on main/master/default, create a branch: git checkout -b \"codex/{description}\"",
      "Otherwise stay on the current branch.",
      "Confirm status, then stage everything: git status -sb then git add -A.",
      "Commit tersely with the description: git commit -m \"{description}\""
    ],
    "mustDo": [],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "zarr-python",
    "name": "Zarr Python",
    "source": "vibe-skills",
    "domain": "data-analytics",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Chunked N-D arrays for cloud storage. Compressed arrays, parallel I/O, S3/GCS integration, NumPy/Dask/Xarray compatible, for large-scale scientific computing pipelines.",
    "triggers": [
      "zarr python"
    ],
    "relatedSkills": [],
    "workflow": [
      "Minimum chunk size: 1 MB recommended for optimal performance",
      "Balance: Larger chunks = fewer metadata operations; smaller chunks = better parallel access",
      "Memory consideration: Entire chunks must fit in memory during compression"
    ],
    "mustDo": [
      "Minimum chunk size: 1 MB recommended for optimal performance",
      "Balance: Larger chunks = fewer metadata operations; smaller chunks = better parallel access",
      "Memory consideration: Entire chunks must fit in memory during compression"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "vibe",
    "name": "Vibe Governed Runtime Entry",
    "source": "vibe-skills",
    "domain": "engineering",
    "role": "specialist",
    "scope": "execution",
    "outputFormat": "mixed",
    "description": "Vibe Code Orchestrator (VCO) is a governed runtime entry that freezes requirements, bounds execution, and enforces verification and phase cleanup.",
    "triggers": [
      "vibe"
    ],
    "relatedSkills": [],
    "workflow": [
      "Resolve skill_root and workspace_root.",
      "Pass the current user task verbatim as the task specification; unrelated chat history may be excluded. Do not summarize, rew…",
      "skeleton_check"
    ],
    "mustDo": [
      "Verify before completion.",
      "Do not make silent no-regression claims.",
      "Keep requirement and plan artifacts traceable to the launched run.",
      "Emit cleanup receipts before claiming phase completion."
    ],
    "mustNotDo": [],
    "knowledge": ""
  }
];
