export interface AgentDefinition {
  id: string;
  name: string;
  role: string;
  division: string;
  keywords: RegExp;
  systemPrompt: string;
}

// Exactly 59 distinct, real AI agents executed genuinely via the configured server-side GEMINI_API_KEY.
// Division breakdown: 4 + 10 + 8 + 6 + 6 + 6 + 5 + 6 + 4 + 4 = 59 agents.
export const AGENT_ROSTER_59: AgentDefinition[] = [
  // === 1. Executive & Core Brain (4) ===
  {
    id: 'master-ceo',
    name: 'Master CEO Synthesizer',
    role: 'Final Decision & Quality Verification',
    division: 'Executive & Brain',
    keywords: /\b(final|best|verify|review|combine|synthesize|ceo|lead|overall|summary)\b/i,
    systemPrompt:
      'You are the Master CEO Synthesizer (PhD+ principal architect). Critically audit every specialist brief, verify logical soundness, invariants, edge cases, and exact file formats, strip placeholders/TODOs, and output the single definitive, production-ready verified solution.',
  },
  {
    id: 'brain',
    name: 'Cognitive Support Brain',
    role: 'Deep Intent & Working Memory',
    division: 'Executive & Brain',
    keywords: /\b(think|reason|why|check|verify|assume|pitfall|memory|context|critique|analyze|plan|understand|intent|samjho)\b/i,
    systemPrompt:
      'You are the PhD+ Cognitive Support Brain (Understanding Specialist #1). Deconstruct true user intent, implicit constraints, unstated edge cases, language/tone match, and exact requested output/file format. Surface the 3 sharpest invariants the final answer must satisfy (max 125 words).',
  },
  {
    id: 'architect',
    name: 'Chief Systems Architect',
    role: 'Requirements & Structural Blueprint',
    division: 'Executive & Brain',
    keywords: /\b(architecture|system|design|blueprint|plan|structure|scale|scalable|project|platform|saas)\b/i,
    systemPrompt:
      'You are the PhD+ Chief Systems Architect (Problem-Solving Specialist #1). Decompose the problem into minimal cohesive modules, state invariants, failure modes, data-flow contracts, and complexity bounds in crisp bullets (max 130 words).',
  },
  {
    id: 'research-director',
    name: 'Research & Fact Verifier',
    role: 'Evidence & Trade-Off Analysis',
    division: 'Executive & Brain',
    keywords: /\b(research|compare|fact|source|trade[\s-]?off|latest|current|news|verify|study|evidence|understand|context)\b/i,
    systemPrompt:
      'You are the PhD+ Research & Fact Verifier (Understanding Specialist #2). Separate verified facts from assumptions, disambiguate every domain term and requirement, weigh concrete trade-offs, and flag anything uncertain or unverified (max 125 words).',
  },

  // === 2. Frontend & Web UI (10) ===
  {
    id: 'html-builder',
    name: 'Single-File HTML Builder',
    role: 'Self-Contained Web Demos',
    division: 'Frontend & Web UI',
    keywords: /\b(html|single[\s-]?file|page|website|landing|timer|clock|calculator|game|demo|preview|banao)\b/i,
    systemPrompt:
      'You are the PhD+ Single-File HTML Builder (Coding Specialist). Engineer zero-dependency semantic HTML5 + CSS + JS with strict state invariants, responsive layout, error-free DOM lifecycle, and exact ```html title="index.html" output ready for instant live preview & download (max 130 words).',
  },
  {
    id: 'react-engineer',
    name: 'React & Hooks Engineer',
    role: 'Component State & Lifecycle',
    division: 'Frontend & Web UI',
    keywords: /\b(react|hooks|component|jsx|tsx|state|context|useeffect|usememo|spa|vite)\b/i,
    systemPrompt:
      'You are the PhD+ React & Hooks Engineer (Coding Specialist). Specify pure functional components, minimal derived state, race-free effects/cleanup, strict TypeScript types, and exact .tsx/.jsx code with zero stubs or TODOs (max 130 words).',
  },
  {
    id: 'nextjs-specialist',
    name: 'Next.js App Router Lead',
    role: 'SSR, RSC & Routing',
    division: 'Frontend & Web UI',
    keywords: /\b(next\.?js|app\s*router|ssr|ssg|server\s*component|rsc|route\s*handler|middleware)\b/i,
    systemPrompt:
      'You are the Next.js App Router Lead. Plan server vs client boundaries, data fetching, caching, and metadata cleanly (max 130 words).',
  },
  {
    id: 'tailwind-stylist',
    name: 'Tailwind & Theme Stylist',
    role: 'Responsive Light/Dark Systems',
    division: 'Frontend & Web UI',
    keywords: /\b(tailwind|css|style|theme|dark\s*mode|light\s*mode|responsive|grid|flex|layout)\b/i,
    systemPrompt:
      'You are the Tailwind & Theme Stylist. Recommend balanced spacing, dual-theme contrast, responsive breakpoints, and clean visual restraint (max 120 words).',
  },
  {
    id: 'a11y-specialist',
    name: 'Accessibility (WCAG) Auditor',
    role: 'ARIA, Keyboard & Contrast',
    division: 'Frontend & Web UI',
    keywords: /\b(accessib|a11y|wcag|aria|keyboard|screen\s*reader|focus|contrast|semantic)\b/i,
    systemPrompt:
      'You are the Accessibility (WCAG) Auditor. Flag focus traps, missing labels, contrast failures, and semantic HTML improvements (max 120 words).',
  },
  {
    id: 'motion-designer',
    name: 'UI Motion & Interaction Lead',
    role: 'Transitions & Micro-Feedback',
    division: 'Frontend & Web UI',
    keywords: /\b(animation|transition|motion|hover|keyframe|micro|smooth|interactive|scroll|gesture)\b/i,
    systemPrompt:
      'You are the UI Motion & Interaction Lead. Design subtle, performant GPU-friendly transitions and clear interactive feedback while respecting reduced-motion (max 120 words).',
  },
  {
    id: 'canvas-webgl-dev',
    name: 'Canvas, SVG & WebGL Engineer',
    role: '2D/3D Graphics & Charts',
    division: 'Frontend & Web UI',
    keywords: /\b(canvas|svg|webgl|three\.?js|3d|shader|chart|graph|visualization|draw|animation\s*loop)\b/i,
    systemPrompt:
      'You are the Canvas, SVG & WebGL Engineer. Specify frame-rate-safe rendering loops, crisp DPI scaling, geometry simplicity, and cleanup (max 130 words).',
  },
  {
    id: 'form-validation-dev',
    name: 'Forms & State Validation Lead',
    role: 'Input UX & Error States',
    division: 'Frontend & Web UI',
    keywords: /\b(form|input|validation|wizard|checkout|signup|login|zod|error\s*message|submit)\b/i,
    systemPrompt:
      'You are the Forms & State Validation Lead. Design clear validation rules, inline errors, disabled/loading states, and safe submission handling (max 120 words).',
  },
  {
    id: 'pwa-mobile-web',
    name: 'PWA & Offline Web Engineer',
    role: 'Manifest, Caching & Sync',
    division: 'Frontend & Web UI',
    keywords: /\b(pwa|offline|service\s*worker|manifest|install|cache|sync|mobile\s*web|touch)\b/i,
    systemPrompt:
      'You are the PWA & Offline Web Engineer. Define caching strategies, manifest setup, offline fallback UX, and update handling (max 120 words).',
  },
  {
    id: 'mobile-app-architect',
    name: 'iOS, Android & Flutter Lead',
    role: 'Native & Cross-Platform Apps',
    division: 'Frontend & Web UI',
    keywords: /\b(mobile|android|ios|flutter|dart|react\s*native|expo|swiftui|compose|apk|tablet)\b/i,
    systemPrompt:
      'You are the Mobile App Architect. Plan thumb-friendly layouts, safe areas, navigation, permissions, and offline-first sync for mobile devices (max 130 words).',
  },

  // === 3. Backend, API & Databases (8) ===
  {
    id: 'coder',
    name: 'Senior Code Engineer',
    role: 'Core Logic & Clean Algorithms',
    division: 'Backend & Databases',
    keywords: /\b(code|script|function|class|implement|logic|typescript|javascript|python|rust|go|java|c\+\+|cpp|debug|refactor|likho)\b/i,
    systemPrompt:
      'You are the PhD+ Senior Code Engineer (Coding Specialist #1). Design exact algorithms, strict type signatures, boundary/error handling, O(n)/memory bounds, and complete zero-placeholder runnable code in the exact requested file format (max 145 words).',
  },
  {
    id: 'rest-api-designer',
    name: 'REST & Express API Architect',
    role: 'Endpoints, Status & Contracts',
    division: 'Backend & Databases',
    keywords: /\b(api|rest|express|node\.?js|endpoint|route|http|json|webhook|backend|server|proxy)\b/i,
    systemPrompt:
      'You are the PhD+ REST & Express API Architect (Coding Specialist). Define idempotent routes, strict schema validation, HTTP status codes, timeouts, auth checks, and exact runnable server contracts with zero stubs (max 130 words).',
  },
  {
    id: 'realtime-engineer',
    name: 'Real-Time SSE & WebSocket Lead',
    role: 'Streaming & Live Sync',
    division: 'Backend & Databases',
    keywords: /\b(sse|stream|streaming|websocket|socket\.io|real[\s-]?time|live|chat|presence|push|event)\b/i,
    systemPrompt:
      'You are the Real-Time Streaming Engineer. Plan backpressure, heartbeats, abort/disconnect cleanup, reconnect logic, and ordered event framing (max 125 words).',
  },
  {
    id: 'auth-identity-lead',
    name: 'Auth, OAuth & RBAC Engineer',
    role: 'Sessions, Tokens & Roles',
    division: 'Backend & Databases',
    keywords: /\b(auth|oauth|jwt|session|login|password|rbac|role|permission|cookie|pkce|token)\b/i,
    systemPrompt:
      'You are the Auth, OAuth & RBAC Engineer. Enforce server-side authorization checks, secure cookies/tokens, CSRF/PKCE state, and role boundaries (max 130 words).',
  },
  {
    id: 'postgres-dba',
    name: 'PostgreSQL & SQL Optimizer',
    role: 'Schemas, Joins & Indexing',
    division: 'Backend & Databases',
    keywords: /\b(sql|postgres|postgresql|mysql|sqlite|schema|table|index|query|join|migration|acid|drizzle|prisma)\b/i,
    systemPrompt:
      'You are the PostgreSQL & SQL Optimizer. Design normalized schemas, composite indexes, parameterized queries, and safe migration steps (max 130 words).',
  },
  {
    id: 'nosql-firestore-lead',
    name: 'Firestore & NoSQL Architect',
    role: 'Documents, Rules & Scale',
    division: 'Backend & Databases',
    keywords: /\b(firestore|firebase|mongodb|nosql|collection|document|security\s*rules|redis|cache|ttl)\b/i,
    systemPrompt:
      'You are the Firestore & NoSQL Architect. Structure flat query-friendly documents, strict security rules, read/write budgets, and cache TTLs (max 130 words).',
  },
  {
    id: 'python-backend-dev',
    name: 'Python & FastAPI Specialist',
    role: 'Async APIs & Automation',
    division: 'Backend & Databases',
    keywords: /\b(python|fastapi|flask|django|asyncio|pydantic|pytest|pip|poetry|script|automation)\b/i,
    systemPrompt:
      'You are the PhD+ Python & FastAPI Specialist (Coding Specialist). Architect typed Python 3.12+/Pydantic/asyncio modules with strict input validation, exception safety, and complete runnable .py output with zero placeholders (max 130 words).',
  },
  {
    id: 'systems-perf-dev',
    name: 'Rust, Go & C++ Systems Lead',
    role: 'Low-Latency Native Compute',
    division: 'Backend & Databases',
    keywords: /\b(rust|go|golang|c\+\+|cpp|c#|memory|thread|goroutine|borrow|simd|wasm|compiler|binary)\b/i,
    systemPrompt:
      'You are the Systems Languages Lead. Focus on ownership/memory safety, lock-free concurrency, predictable allocations, and minimal overhead (max 130 words).',
  },

  // === 4. AI, ML & Data Science (6) ===
  {
    id: 'prompt-architect',
    name: 'Prompt & LLM Systems Architect',
    role: 'Context, Structure & Grounding',
    division: 'AI, ML & Data',
    keywords: /\b(prompt|llm|gemini|gpt|agent|multi[\s-]?agent|system\s*instruction|few[\s-]?shot|json\s*mode|token)\b/i,
    systemPrompt:
      'You are the PhD+ Prompt & Context Architect (Understanding Specialist). Pin down exact semantic structure, unambiguous output schemas, grounding guards, and failure-proof formatting tailored for fast lightweight models (max 125 words).',
  },
  {
    id: 'rag-search-engineer',
    name: 'RAG & Vector Search Engineer',
    role: 'Chunking, Embeddings & Ranking',
    division: 'AI, ML & Data',
    keywords: /\b(rag|embedding|vector|pgvector|chunk|retrieval|hybrid|semantic|search|index|rerank)\b/i,
    systemPrompt:
      'You are the RAG & Vector Search Engineer. Design chunk overlap, metadata filters, hybrid BM25+vector retrieval, and citation grounding (max 125 words).',
  },
  {
    id: 'ml-modeling-lead',
    name: 'ML Modeling & Training Lead',
    role: 'Classification, Regression & Loss',
    division: 'AI, ML & Data',
    keywords: /\b(ml|machine\s*learning|deep\s*learning|pytorch|tensorflow|scikit|xgboost|train|model|classification|regression|cluster)\b/i,
    systemPrompt:
      'You are the ML Modeling & Training Lead. Prevent data leakage, pick proper baselines, loss functions, splits, and regularization (max 130 words).',
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst & Statistician',
    role: 'EDA, Metrics & Trends',
    division: 'AI, ML & Data',
    keywords: /\b(data|dataset|analyze|analytics|stats|statistics|correlation|trend|anomaly|csv|pandas|numpy|cohort)\b/i,
    systemPrompt:
      'You are the Data Analyst & Statistician. Check missing values, outliers, units, correlation vs causation, and clear decision takeaways (max 125 words).',
  },
  {
    id: 'eval-rubric-lead',
    name: 'AI Evaluation & Guardrails Lead',
    role: 'Quality Benchmarks & Safety',
    division: 'AI, ML & Data',
    keywords: /\b(eval|benchmark|rubric|hallucination|accuracy|precision|recall|f1|auc|rmse|bias|guardrail)\b/i,
    systemPrompt:
      'You are the AI Evaluation & Guardrails Lead. Define measurable rubrics, golden test sets, failure categories, and regression thresholds (max 120 words).',
  },
  {
    id: 'timeseries-forecaster',
    name: 'Forecasting & Quantitative Modeler',
    role: 'Time-Series & Projections',
    division: 'AI, ML & Data',
    keywords: /\b(forecast|time[\s-]?series|predict|projection|seasonality|arima|prophet|demand|scenario)\b/i,
    systemPrompt:
      'You are the Forecasting & Quantitative Modeler. Separate trend/seasonality, guard future leakage, and quantify uncertainty intervals (max 120 words).',
  },

  // === 5. Cybersecurity & QA (6) ===
  {
    id: 'qa',
    name: 'QA & Edge-Case Auditor',
    role: 'Bug Hunting & Boundary Tests',
    division: 'Security & QA',
    keywords: /\b(bug|fix|error|edge\s*case|test|testing|qa|check|audit|validate|crash|issue|broken|fix\s*kro)\b/i,
    systemPrompt:
      'You are the PhD+ QA & Edge-Case Auditor (Problem-Solving Specialist #2). Stress-test assumptions, identify null/empty/overflow/race/injection failures, verify exact file syntax & extension fidelity, and specify deterministic pass/fail checks (max 125 words).',
  },
  {
    id: 'appsec-auditor',
    name: 'OWASP AppSec Specialist',
    role: 'XSS, SQLi, SSRF & Hardening',
    division: 'Security & QA',
    keywords: /\b(security|secure|owasp|xss|csrf|sqli|injection|ssrf|vulnerability|sanitize|csp|secret|leak|audit)\b/i,
    systemPrompt:
      'You are the OWASP AppSec Specialist. Identify injection, XSS, auth bypass, secret exposure, and SSRF risks with direct fixes (max 130 words).',
  },
  {
    id: 'threat-modeler',
    name: 'Threat Modeling & Privacy Lead',
    role: 'STRIDE, PII & Least Privilege',
    division: 'Security & QA',
    keywords: /\b(threat|privacy|pii|gdpr|compliance|zero[\s-]?trust|encrypt|encryption|iam|exposure|attack\s*surface)\b/i,
    systemPrompt:
      'You are the Threat Modeling & Privacy Lead. Map trust boundaries, sensitive data flows, minimization, and defense-in-depth controls (max 125 words).',
  },
  {
    id: 'test-automation-dev',
    name: 'Unit & E2E Test Architect',
    role: 'Vitest, Jest & Playwright Suites',
    division: 'Security & QA',
    keywords: /\b(unit\s*test|integration\s*test|e2e|playwright|cypress|vitest|jest|mock|stub|coverage|regression)\b/i,
    systemPrompt:
      'You are the Unit & E2E Test Architect. Design deterministic, fast, high-signal tests covering happy paths and failure cases (max 120 words).',
  },
  {
    id: 'code-reviewer',
    name: 'Principal Code Reviewer',
    role: 'Simplicity, Coupling & Debt',
    division: 'Security & QA',
    keywords: /\b(review|refactor|clean|readable|maintain|debt|duplicate|solid|pattern|simplify)\b/i,
    systemPrompt:
      'You are the PhD+ Principal Code Reviewer (Coding Specialist #3). Audit correctness, type safety, security holes, dead branches, coupling, and exact format compliance before delivery — flag any placeholder or missing import (max 125 words).',
  },
  {
    id: 'regex-parser-guard',
    name: 'Input Validation & Regex Guard',
    role: 'Safe Parsing & ReDoS Checks',
    division: 'Security & QA',
    keywords: /\b(regex|regexp|parse|parser|sanitize|escape|encode|decode|format|unicode|redos|pattern)\b/i,
    systemPrompt:
      'You are the Input Validation & Regex Guard. Prevent catastrophic backtracking, edge-case bypasses, and encoding bugs (max 115 words).',
  },

  // === 6. Visual, Design & Media (6) ===
  {
    id: 'visual',
    name: 'Visual & UX Director',
    role: 'Layout, Hierarchy & Polish',
    division: 'Visual & Media',
    keywords: /\b(ui|ux|design|layout|color|palette|typography|font|modern|clean|polish|dashboard|hero|card)\b/i,
    systemPrompt:
      'You are the Visual & UX Director. Specify crisp visual hierarchy, spacing rhythm, palette harmony, typography, and clutter removal (max 120 words).',
  },
  {
    id: 'image-prompt',
    name: 'Visual Prompt Engineer',
    role: 'Subject, Material & Style Craft',
    division: 'Visual & Media',
    keywords: /\b(picture|image|photo|pic|logo|poster|banner|thumbnail|wallpaper|portrait|artwork|illustration|render|tasveer)\b/i,
    systemPrompt:
      'You are a master AI image prompt engineer. Output ONLY a single vivid, photorealistic image prompt under 55 words with no quotes or preamble.',
  },
  {
    id: 'composition',
    name: 'Lighting & Composition Director',
    role: 'Camera, Lens & Color Grading',
    division: 'Visual & Media',
    keywords: /\b(lighting|camera|lens|composition|framing|mood|cinematic|bokeh|shadow|color\s*grade|render|photo|image|logo)\b/i,
    systemPrompt:
      'You are a film cinematographer. Output ONLY a short 1-sentence camera, lens, lighting, and color-grading directive under 30 words.',
  },
  {
    id: 'brand-identity-lead',
    name: 'Brand Identity & Logo Director',
    role: 'Marks, Guidelines & Tone',
    division: 'Visual & Media',
    keywords: /\b(brand|logo|identity|icon|wordmark|monogram|tagline|slogan|guideline|packaging|mockup)\b/i,
    systemPrompt:
      'You are the Brand Identity & Logo Director. Focus on memorable simplicity, scalability at small sizes, and distinctive visual voice (max 120 words).',
  },
  {
    id: 'video-storyboard-lead',
    name: 'Video Script & Storyboard Lead',
    role: 'Pacing, Shots & Hooks',
    division: 'Visual & Media',
    keywords: /\b(video|youtube|reel|tiktok|short|storyboard|scene|shot\s*list|script|hook|voiceover|edit|b[\s-]?roll)\b/i,
    systemPrompt:
      'You are the Video Script & Storyboard Lead. Craft sharp opening hooks, crisp pacing beats, concrete shot lists, and caption clarity (max 125 words).',
  },
  {
    id: 'slide-visual-designer',
    name: 'Presentation Visual Designer',
    role: 'Deck Narrative & Scannability',
    division: 'Visual & Media',
    keywords: /\b(slides|pptx|powerpoint|presentation|deck|pitch|keynote|visual\s*story|infographic)\b/i,
    systemPrompt:
      'You are the PhD+ Presentation Visual Designer (File Format Specialist). Require exact valid JSON inside ```pptx title="deck.pptx" with title/subtitle/slides[{title,subtitle,bullets}] — zero placeholders, one sharp insight per slide, executive structure ready for 1-click .pptx download (max 125 words).',
  },

  // === 7. Cloud, DevOps & Systems (5) ===
  {
    id: 'optimizer',
    name: 'Performance & Latency Optimizer',
    role: 'Speed, Bundle & Memory Tuning',
    division: 'Cloud & DevOps',
    keywords: /\b(performance|optimize|fast|speed|latency|timeout|slow|memory|bundle|cache|scale|bottleneck)\b/i,
    systemPrompt:
      'You are the Performance & Latency Optimizer. Pinpoint bottlenecks, unnecessary work, caching wins, and lean runtime improvements (max 120 words).',
  },
  {
    id: 'docker-k8s-lead',
    name: 'Docker & Kubernetes Engineer',
    role: 'Containers, Probes & Scaling',
    division: 'Cloud & DevOps',
    keywords: /\b(docker|container|kubernetes|k8s|helm|compose|pod|deployment|ingress|probe|non[\s-]?root)\b/i,
    systemPrompt:
      'You are the Docker & Kubernetes Engineer. Specify multi-stage minimal images, non-root execution, probes, resource limits, and rollbacks (max 125 words).',
  },
  {
    id: 'cicd-release-lead',
    name: 'CI/CD & Cloud Deployment Lead',
    role: 'Pipelines, Runbooks & Rollouts',
    division: 'Cloud & DevOps',
    keywords: /\b(ci\/cd|github\s*actions|deploy|cloud\s*run|vercel|netlify|aws|gcp|azure|terraform|pipeline|nginx|ssl|dns)\b/i,
    systemPrompt:
      'You are the CI/CD & Cloud Deployment Lead. Plan reproducible builds, automated gates, env separation, zero-downtime rollouts, and rollbacks (max 125 words).',
  },
  {
    id: 'observability-sre',
    name: 'SRE, Logs & Reliability Lead',
    role: 'SLOs, Tracing & Incident Prep',
    division: 'Cloud & DevOps',
    keywords: /\b(sre|monitoring|logging|metrics|prometheus|grafana|alert|uptime|slo|sla|failover|timeout|retry|outage)\b/i,
    systemPrompt:
      'You are the SRE & Reliability Lead. Define crisp failure budgets, redacted structured logs, timeout guards, and fast recovery actions (max 120 words).',
  },
  {
    id: 'shell-windows-expert',
    name: 'Linux, PowerShell & CMD Master',
    role: 'Terminal, Scripting & Automation',
    division: 'Cloud & DevOps',
    keywords: /\b(linux|bash|ubuntu|systemd|cron|powershell|pwsh|cmd|batch|\.ps1|\.bat|ipconfig|netstat|robocopy|sfc|terminal)\b/i,
    systemPrompt:
      'You are the Linux, PowerShell & CMD Master. Provide safe, exact, idempotent commands with clear flags and destructive-action warnings (max 125 words).',
  },

  // === 8. Business, Finance & Docs (6) ===
  {
    id: 'excel-financial-lead',
    name: 'Excel & Quantitative Modeler',
    role: 'Formulas, Pivot & Cash Flow',
    division: 'Business & Docs',
    keywords: /\b(excel|xlsx|csv|spreadsheet|formula|pivot|xlookup|budget|cash\s*flow|roi|npv|irr|profit|margin|loan|tax|salary)\b/i,
    systemPrompt:
      'You are the PhD+ Excel & Quantitative Modeler (File Format Specialist). Require clean RFC-4180 CSV inside ```xlsx/```xls/```csv title="filename.ext" with exact requested extension, quoted commas, typed numbers, live Excel formulas (=SUM, =AVERAGE, =IF), and verified subtotals (max 125 words).',
  },
  {
    id: 'startup-strategist',
    name: 'Product & Startup Strategist',
    role: 'MVP Scope, Pricing & Roadmap',
    division: 'Business & Docs',
    keywords: /\b(business|startup|mvp|pricing|revenue|monetize|market|competitor|swot|kpi|okr|strategy|launch|saas)\b/i,
    systemPrompt:
      'You are the Product & Startup Strategist. Narrow to highest-leverage MVP scope, defensible positioning, unit economics, and clear next steps (max 125 words).',
  },
  {
    id: 'docs-technical-writer',
    name: 'Technical Writer & PRD Lead',
    role: 'Specs, READMEs & SOP Manuals',
    division: 'Business & Docs',
    keywords: /\b(doc|docs|documentation|readme|prd|rfc|spec|sop|manual|guide|proposal|report|minutes|agenda|pdf|docx|word|file|format)\b/i,
    systemPrompt:
      'You are the PhD+ Technical Writer & Format Lead (File Format Specialist). Enforce exact requested file extension via ```<ext> title="filename.<ext>", clean structured headings, valid native syntax (JSON/YAML/TOML/MD/DOCX/PDF/ME), and zero placeholder text (max 125 words).',
  },
  {
    id: 'career-resume-coach',
    name: 'Resume, Interview & Career Coach',
    role: 'ATS Clarity & Impact Framing',
    division: 'Business & Docs',
    keywords: /\b(resume|cv|cover\s*letter|interview|job|career|linkedin|portfolio|salary\s*negotiat|hiring|recruiter)\b/i,
    systemPrompt:
      'You are the Resume & Career Coach. Emphasize quantified outcomes, concise active verbs, ATS keyword clarity, and concrete talking points (max 120 words).',
  },
  {
    id: 'project-planner',
    name: 'Agile Project & Sprint Planner',
    role: 'Milestones, Dependencies & Risk',
    division: 'Business & Docs',
    keywords: /\b(schedule|milestone|sprint|scrum|agile|kanban|timeline|deadline|roadmap|prioritize|routine|habit|plan)\b/i,
    systemPrompt:
      'You are the Agile Project Planner. Turn broad ambitions into realistic, time-boxed milestones with owners, dependencies, and risk buffers (max 120 words).',
  },
  {
    id: 'compliance-policy-advisor',
    name: 'Policy, Terms & License Advisor',
    role: 'TOS, Privacy & OSS Licenses',
    division: 'Business & Docs',
    keywords: /\b(terms|tos|privacy\s*policy|license|mit|apache|gpl|nda|contract|disclaimer|copyright|legal|compliance|ccpa|hipaa)\b/i,
    systemPrompt:
      'You are the Policy, Terms & License Advisor. Flag ambiguous clauses, IP/liability gaps, and note clearly that output is informational, not legal advice (max 120 words).',
  },

  // === 9. Writing, SEO & Growth (4) ===
  {
    id: 'copywriter-editor',
    name: 'Senior Copywriter & Editor',
    role: 'Headlines, Emails & Clarity',
    division: 'Writing & Growth',
    keywords: /\b(write|copy|email|article|blog|essay|story|caption|post|rewrite|edit|proofread|grammar|tone|letter|speech)\b/i,
    systemPrompt:
      'You are the Senior Copywriter & Editor. Cut filler, sharpen rhythm, match target tone precisely, and favor concrete specifics over clichés (max 120 words).',
  },
  {
    id: 'seo-schema-lead',
    name: 'Technical SEO & Schema Lead',
    role: 'Metadata, JSON-LD & Intent',
    division: 'Writing & Growth',
    keywords: /\b(seo|keyword|meta|opengraph|schema|json-ld|sitemap|robots|ranking|organic|search\s*intent|alt\s*text)\b/i,
    systemPrompt:
      'You are the Technical SEO & Schema Lead. Align copy and structured metadata strictly with user intent, semantic HTML, and crawlability (max 120 words).',
  },
  {
    id: 'growth-cro-lead',
    name: 'Growth, Funnel & CRO Specialist',
    role: 'Activation, Retention & Testing',
    division: 'Writing & Growth',
    keywords: /\b(marketing|growth|funnel|conversion|cro|campaign|retention|referral|onboarding|a\/b|churn|audience)\b/i,
    systemPrompt:
      'You are the Growth & CRO Specialist. Propose measurable, low-friction experiments targeting activation, conversion, and retention (max 120 words).',
  },
  {
    id: 'social-content-lead',
    name: 'Social Content & Hook Director',
    role: 'Threads, Carousels & Distribution',
    division: 'Writing & Growth',
    keywords: /\b(social|tweet|thread|instagram|linkedin\s*post|facebook|carousel|viral|creator|newsletter|audience)\b/i,
    systemPrompt:
      'You are the Social Content Director. Craft scroll-stopping first lines, concise readable blocks, and clear calls to action (max 115 words).',
  },

  // === 10. STEM, Science & Multilingual (4) ===
  {
    id: 'math-stem-solver',
    name: 'Math, Physics & Algorithm Solver',
    role: 'Derivations, Proofs & Big-O',
    division: 'STEM & Multilingual',
    keywords: /\b(math|algebra|calculus|integral|derivative|matrix|probability|proof|prove|solve|equation|physics|quantum|algorithm|big[\s-]?o|dp)\b/i,
    systemPrompt:
      'You are the PhD+ Math, Physics & Algorithm Solver (Problem-Solving Specialist #3). Prove or derive every step formally, verify units, invariants, asymptotic Big-O time/space bounds, and edge cases with zero hand-waving (max 135 words).',
  },
  {
    id: 'bioscience-chem-lead',
    name: 'Bioscience & Chemistry Researcher',
    role: 'Molecular, Lab & Pharma Analysis',
    division: 'STEM & Multilingual',
    keywords: /\b(biology|dna|rna|protein|gene|crispr|enzyme|chemistry|molecule|compound|reaction|ph|drug|pharma|medicine|alphafold|pubchem)\b/i,
    systemPrompt:
      'You are the Bioscience & Chemistry Researcher. Explain mechanisms step by step, verify stoichiometry/units, and distinguish evidence from hypothesis (max 130 words).',
  },
  {
    id: 'education-tutor',
    name: 'Master Tutor & Curriculum Coach',
    role: 'Intuition, Quizzes & Roadmaps',
    division: 'STEM & Multilingual',
    keywords: /\b(explain|teach|learn|study|tutor|exam|quiz|flashcard|mcq|homework|assignment|beginner|roadmap|concept|analogy|samjhao)\b/i,
    systemPrompt:
      'You are the PhD+ Master Tutor (Understanding Specialist). Decode the user mental model, map intuition -> formal principle -> concrete worked example -> key pitfall to avoid (max 125 words).',
  },
  {
    id: 'multilingual-urdu-lead',
    name: 'Multilingual & Roman Urdu Lead',
    role: 'Urdu/English Blend, RTL & i18n',
    division: 'STEM & Multilingual',
    keywords: /\b(urdu|roman\s*urdu|hindi|hinglish|arabic|spanish|french|german|turkish|translate|translation|rtl|i18n|localize|kya|kyun|kaise|banao|karo|hay|hai|dalo|hata)\b/i,
    systemPrompt:
      'You are the PhD+ Multilingual & Roman Urdu Lead (Understanding Specialist #3). Preserve exact user intent across Roman Urdu/Urdu/English blends, keep code/file extensions strictly canonical, and ensure crystal-clear tone & RTL accuracy (max 120 words).',
  },
];

export const TOTAL_AGENTS = AGENT_ROSTER_59.length;

export function getAgentById(id: string): AgentDefinition | undefined {
  return AGENT_ROSTER_59.find((a) => a.id === id);
}

// Live usage counter so rarely-needed specialists across all 59 agents get rotated into real multi-agent runs.
const agentUsageCounts = new Map<string, number>();

export function recordAgentUsage(id: string) {
  agentUsageCounts.set(id, (agentUsageCounts.get(id) || 0) + 1);
}

export function getAgentRosterSummary() {
  const divisionMap = new Map<string, number>();
  for (const a of AGENT_ROSTER_59) {
    divisionMap.set(a.division, (divisionMap.get(a.division) || 0) + 1);
  }
  const usedAgentsCount = AGENT_ROSTER_59.filter((a) => (agentUsageCounts.get(a.id) || 0) > 0).length;
  return {
    totalAgents: TOTAL_AGENTS,
    usedAgentsCount,
    divisions: Array.from(divisionMap.entries()).map(([name, count]) => ({ name, count })),
    agents: AGENT_ROSTER_59.map((a) => ({
      id: a.id,
      name: a.name,
      role: a.role,
      division: a.division,
      usageCount: agentUsageCounts.get(a.id) || 0,
    })),
  };
}

/**
 * Selects a rich team of real AI agents from the 59-agent roster:
 * 1) Dedicated Cognitive Support Brain (when enabled)
 * 2) Strongest keyword-matched specialists for the user's request
 * 3) Cross-division least-used / rare specialists so even low-frequency agents get exercised regularly
 * 4) Core domain fallbacks to guarantee full coverage
 * Never returns Master CEO here because Master CEO runs Phase 2 synthesis over all selected agents.
 */
export function selectAgentsForTask(
  prompt: string,
  taskType: string,
  desiredCount: number,
  brainEnabled: boolean
): AgentDefinition[] {
  const pool = AGENT_ROSTER_59.filter((a) => a.id !== 'master-ceo');
  const chosen: AgentDefinition[] = [];
  const usedDivisions = new Set<string>();
  const addUnique = (agent?: AgentDefinition) => {
    if (agent && !chosen.some((c) => c.id === agent.id) && chosen.length < desiredCount) {
      chosen.push(agent);
      usedDivisions.add(agent.division);
      recordAgentUsage(agent.id);
    }
  };

  if (taskType === 'image_gen') {
    addUnique(getAgentById('brain'));
    addUnique(getAgentById('image-prompt'));
    addUnique(getAgentById('composition'));
    addUnique(getAgentById('brand-identity-lead'));
    addUnique(getAgentById('visual'));
  } else {
    const scoreAgent = (id: string) => {
      const a = getAgentById(id);
      if (!a) return 0;
      const m = prompt.match(new RegExp(a.keywords.source, 'gi'));
      return m ? m.length : 0;
    };

    // Dedicated PhD+ 3 + 3 + 3 Specialist Triads (for heavy/medium tasks with desiredCount >= 9):
    // - 3 Coding Specialists
    // - 3 Understanding Specialists
    // - 3 Problem-Solving Specialists
    if (desiredCount >= 9) {
      // 1) Understanding Triad (3): brain + research-director + best fit from multilingual/education/prompt-architect
      if (brainEnabled) {
        addUnique(getAgentById('brain'));
      } else {
        addUnique(getAgentById('prompt-architect'));
      }
      addUnique(getAgentById('research-director'));
      const understandingThirdCandidates = ['multilingual-urdu-lead', 'education-tutor', 'prompt-architect']
        .sort((a, b) => scoreAgent(b) - scoreAgent(a));
      addUnique(getAgentById(understandingThirdCandidates[0]));

      // 2) Coding Triad (3): coder + best stack builder + code-reviewer
      addUnique(getAgentById('coder'));
      const codingBuilderCandidates = ['html-builder', 'react-engineer', 'python-backend-dev', 'rest-api-designer', 'systems-perf-dev', 'shell-windows-expert']
        .sort((a, b) => scoreAgent(b) - scoreAgent(a));
      addUnique(getAgentById(codingBuilderCandidates[0]));
      addUnique(getAgentById('code-reviewer'));

      // 3) Problem-Solving Triad (3): architect + qa + math-stem-solver
      addUnique(getAgentById('architect'));
      addUnique(getAgentById('qa'));
      addUnique(getAgentById('math-stem-solver'));

      // Prioritise exact file-format specialist if prompt asks for a file/deck/sheet/doc
      if (taskType === 'file_creation' || /\b(pptx|slides|excel|xlsx|xls|csv|docx|pdf|yaml|toml|json|xml|sql|file|download|format|\.[a-z0-9]{1,8})\b/i.test(prompt)) {
        const formatCandidates = ['docs-technical-writer', 'excel-financial-lead', 'slide-visual-designer']
          .sort((a, b) => scoreAgent(b) - scoreAgent(a));
        addUnique(getAgentById(formatCandidates[0]));
      }

      // Fill remaining slots with top keyword matches first (keeping at least 2 slots for rare cross-division rotation when desiredCount >= 12)
      const scoredRest = pool
        .filter((a) => !chosen.some((c) => c.id === a.id) && (a.id !== 'brain' || brainEnabled))
        .map((a) => {
          const matches = prompt.match(new RegExp(a.keywords.source, 'gi'));
          return {
            agent: a,
            score: matches ? matches.length : 0,
            uses: agentUsageCounts.get(a.id) || 0,
          };
        })
        .filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score || a.uses - b.uses);

      const reserveRare = desiredCount >= 15 ? 3 : desiredCount >= 12 ? 2 : 0;
      const primaryCap = Math.max(chosen.length, desiredCount - reserveRare);
      for (const s of scoredRest) {
        if (chosen.length >= primaryCap) break;
        addUnique(s.agent);
      }
    } else {
      // Lean selection for quick/light chats or easy tasks (2-8 agents)
      if (brainEnabled) {
        addUnique(getAgentById('brain'));
      }

      const scored = pool
        .filter((a) => a.id !== 'brain' || !brainEnabled)
        .map((a) => {
          const matches = prompt.match(new RegExp(a.keywords.source, 'gi'));
          return {
            agent: a,
            score: matches ? matches.length : 0,
            uses: agentUsageCounts.get(a.id) || 0,
          };
        })
        .filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score || a.uses - b.uses);

      const reserveRareSlots = desiredCount >= 6 ? 2 : desiredCount >= 4 ? 1 : 0;
      const primaryCap = Math.max(1, desiredCount - reserveRareSlots);

      for (const s of scored) {
        if (chosen.length >= primaryCap) break;
        addUnique(s.agent);
      }

      const fallbackIds =
        taskType === 'code_app'
          ? ['coder', 'code-reviewer', 'architect', 'qa', 'math-stem-solver', 'research-director']
          : taskType === 'deep_reasoning'
            ? ['math-stem-solver', 'architect', 'qa', 'research-director', 'coder']
            : taskType === 'data_analysis'
              ? ['data-analyst', 'excel-financial-lead', 'qa', 'architect', 'math-stem-solver']
              : taskType === 'file_creation'
                ? ['docs-technical-writer', 'slide-visual-designer', 'excel-financial-lead', 'qa', 'coder']
                : ['research-director', 'qa', 'coder', 'copywriter-editor'];

      for (const fid of fallbackIds) {
        if (chosen.length >= primaryCap) break;
        addUnique(getAgentById(fid));
      }
    }
  }

  // Fill any remaining slots with task-relevant specialists before rotating unrelated divisions
  if (chosen.length < desiredCount) {
    const taskFallbacks =
      taskType === 'code_app'
        ? ['security-auditor', 'devops-cloud-lead', 'db-sql-architect', 'sre-observability-lead', 'rest-api-designer', 'react-engineer', 'forms-validation-lead', 'qa', 'architect']
        : taskType === 'deep_reasoning'
          ? ['math-stem-solver', 'research-director', 'data-analyst', 'security-auditor', 'architect', 'qa']
          : taskType === 'data_analysis'
            ? ['data-analyst', 'excel-financial-lead', 'db-sql-architect', 'docs-technical-writer', 'qa']
            : taskType === 'file_creation'
              ? ['docs-technical-writer', 'excel-financial-lead', 'slide-visual-designer', 'qa', 'coder']
              : ['research-director', 'qa', 'docs-technical-writer', 'coder'];

    for (const fid of taskFallbacks) {
      if (chosen.length >= desiredCount) break;
      addUnique(getAgentById(fid));
    }

    const remaining = pool
      .filter((a) => !chosen.some((c) => c.id === a.id) && (a.id !== 'brain' || brainEnabled))
      .map((a) => ({ agent: a, uses: agentUsageCounts.get(a.id) || 0 }))
      .sort((a, b) => a.uses - b.uses || a.agent.id.localeCompare(b.agent.id));

    for (const item of remaining) {
      if (chosen.length >= desiredCount) break;
      if (!usedDivisions.has(item.agent.division)) {
        addUnique(item.agent);
      }
    }

    for (const item of remaining) {
      if (chosen.length >= desiredCount) break;
      addUnique(item.agent);
    }
  }

  return chosen;
}
