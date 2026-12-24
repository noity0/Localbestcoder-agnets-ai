export type TaskComplexity = 'easy' | 'medium' | 'hard' | 'extreme';
export type AutoThinkingLevel = 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH';

export interface CapabilityDomain {
  id: string;
  name: string;
  keywords: RegExp;
  checklist: string[];
  skills: string[];
}

export interface ComplexityAssessment {
  complexity: TaskComplexity;
  score: number;
  autoThinking: AutoThinkingLevel;
  agentCount: number;
  matchedDomains: string[];
  matchedSkills: string[];
  checklist: string[];
  totalIndexedCapabilities: number;
}

// 20 structured real-world capability domains (~52 concrete skills each = 1,040 indexed capabilities).
// At runtime, only the top 1-3 matching domains and their concise checklists are injected to keep prompts fast.
export const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    id: 'web_frontend',
    name: 'Frontend & Web UI',
    keywords: /\b(html|css|tailwind|react|vue|svelte|angular|next\.?js|vite|ui|ux|page|website|landing|portfolio|responsive|grid|flex|modal|form|navbar|animation|svg|canvas|dashboard|frontend|theme|dark\s*mode|light\s*mode|timer|clock|calculator)\b/i,
    checklist: [
      'Output clean responsive mobile-first layouts with strong contrast and keyboard-accessible controls.',
      'For interactive web demos, produce one complete self-contained ```html``` document with zero broken references.',
    ],
    skills: [
      'HTML5 Semantic Markup', 'CSS Grid Layouts', 'Flexbox Systems', 'Tailwind CSS Utility Design',
      'Responsive Breakpoints', 'Dark/Light Dual Themes', 'React Functional Components', 'React Hooks Optimization',
      'Custom Hooks Architecture', 'Context API State', 'Next.js App Router', 'Vite Bundling Config',
      'Client-Side Routing', 'SPA Navigation Patterns', 'Accessible ARIA Labels', 'Keyboard Focus Management',
      'Form Validation UX', 'Error Boundary Handling', 'Optimistic UI Updates', 'Skeleton Loading States',
      'Infinite Scroll Lists', 'Virtual Table Rendering', 'Interactive Dashboards', 'Data Table Sorting/Filtering',
      'Modal & Drawer Patterns', 'Toast Notifications', 'Dropdown & Combobox UX', 'Accordion & Tabs',
      'SVG Icon Craft', 'SVG Data Graphics', 'HTML5 Canvas 2D', 'CSS Keyframe Animations',
      'Micro-Interaction Transitions', 'Glassmorphism Restraint', 'Typography Scale Hierarchy', 'Color Contrast WCAG AA',
      'Drag-and-Drop Interfaces', 'File Upload Dropzones', 'Markdown Previewers', 'Rich Text Editors',
      'Code Syntax Highlighting', 'Live Preview Sandboxes', 'Multi-Step Wizards', 'Settings Preferences UI',
      'Search & Command Palettes', 'Print Stylesheets', 'PWA Manifest Setup', 'Service Worker Caching',
      'LocalStorage State Sync', 'Web Audio Interactions', 'Clipboard Copy Feedback', 'Viewport Overflow Prevention',
    ],
  },
  {
    id: 'backend_api',
    name: 'Backend & API Engineering',
    keywords: /\b(backend|api|rest|graphql|express|node\.?js|fastapi|flask|django|nest\.?js|server|endpoint|route|middleware|webhook|sse|websocket|socket\.io|auth|jwt|session|cors|rate\s*limit|proxy|microservice|grpc)\b/i,
    checklist: [
      'Validate every request parameter, handle upstream errors cleanly, and never hardcode secrets.',
      'Design idempotent endpoints with proper HTTP status codes, timeouts, and structured JSON errors.',
    ],
    skills: [
      'Express Route Design', 'REST API Architecture', 'GraphQL Schema Design', 'Node.js Async Patterns',
      'SSE Real-Time Streaming', 'WebSocket Bidirectional Sync', 'Middleware Pipelines', 'Input Schema Validation',
      'JWT Authentication Flows', 'Session Cookie Security', 'OAuth 2.0 Integration', 'RBAC Access Control',
      'API Rate Limiting', 'CORS Configuration', 'Reverse Proxy Trust', 'Webhook Signature Checks',
      'Idempotency Keys', 'Pagination Cursor Design', 'Full-Text Search Endpoints', 'File Upload Streaming',
      'Multipart Parsing', 'Background Job Scheduling', 'Retry & Exponential Backoff', 'Circuit Breaker Patterns',
      'Graceful Shutdown', 'Health Check Endpoints', 'Request Timeout Guards', 'Structured Error Envelopes',
      'FastAPI Async Endpoints', 'Flask Blueprints', 'Django ORM Views', 'NestJS Dependency Injection',
      'GraphQL Resolver Batching', 'gRPC Service Definitions', 'OpenAPI/Swagger Specs', 'API Versioning Strategy',
      'Caching Headers & ETags', 'Redis Cache Layer', 'Connection Pooling', 'API Key Rotation Logic',
      'Tenant Isolation Logic', 'Audit Trail Logging', 'Webhook Retry Queues', 'Email Dispatch Pipelines',
      'SMS Notification Hooks', 'Payment Webhook Verification', 'Signed URL Generation', 'CSV/JSON Streaming Exports',
      'Headless Scraping Proxies', 'Multi-Region Failover', 'Zero-Downtime Migrations', 'Load Balancing Readiness',
    ],
  },
  {
    id: 'systems_languages',
    name: 'Systems & Multi-Language Coding',
    keywords: /\b(typescript|javascript|python|rust|go|golang|c\+\+|cpp|c#|java|kotlin|swift|php|ruby|bash|shell|powershell|cmd|batch|\.ps1|\.bat|compiler|memory|pointer|thread|async|concurrency|refactor|debug|bug|error|exception)\b/i,
    checklist: [
      'Preserve strict type safety, explicit error propagation, and clean resource cleanup.',
      'Trace boundary inputs (null, empty, overflow, concurrency races) before presenting final code.',
    ],
    skills: [
      'TypeScript Strict Typing', 'Generics & Discriminated Unions', 'JavaScript ES2024 Modules', 'Async/Await Concurrency',
      'Python Type Hints', 'Python Asyncio Pipelines', 'Python CLI Tooling', 'Rust Ownership & Borrowing',
      'Rust Error Handling (Result)', 'Rust Async Tokio', 'Go Goroutines & Channels', 'Go HTTP Services',
      'C++23 Modern RAII', 'C++ Smart Pointers', 'C# .NET Async Services', 'Java Spring Boot Patterns',
      'Kotlin Coroutines', 'Swift Structured Concurrency', 'PHP Modern Typing', 'Ruby Clean OOP',
      'Bash Shell Automation', 'PowerShell Cmdlet Scripts', 'Windows CMD Batch Files', 'Cross-Platform Path Safety',
      'Regex Pattern Engineering', 'AST Refactoring Logic', 'Static Type Narrowing', 'Null Safety Guards',
      'Memory Leak Diagnosis', 'Race Condition Analysis', 'Deadlock Prevention', 'Stack Trace Debugging',
      'Root-Cause Bug Isolation', 'Modular Refactoring', 'Clean Code Naming', 'SOLID Design Principles',
      'Design Patterns (Factory/Strategy)', 'Functional Pure Transforms', 'Immutability Enforcement', 'Parser & Lexer Writing',
      'Serialization & Deserialization', 'Binary Buffer Handling', 'Streaming File IO', 'Subprocess Execution Safety',
      'Environment Variable Parsing', 'Unit Testing Strategies', 'Mocking & Stubbing', 'Property-Based Testing',
      'Integration Test Suites', 'Code Review Checklists', 'Performance Profiling', 'Dependency Cleanup',
    ],
  },
  {
    id: 'databases_sql',
    name: 'Databases & Data Engineering',
    keywords: /\b(sql|postgres|postgresql|mysql|sqlite|mongodb|firestore|firebase|redis|prisma|drizzle|schema|table|index|query|join|migration|etl|warehouse|bigquery|supabase|neon|acid|transaction|orm|database)\b/i,
    checklist: [
      'Always use parameterized queries and enforce appropriate indexes on filter/join keys.',
      'Model clear foreign keys, constraints, and safe migration rollback paths.',
    ],
    skills: [
      'PostgreSQL Schema Design', 'SQL Query Optimization', 'Complex JOIN Authoring', 'Window Functions & CTEs',
      'Composite Index Tuning', 'EXPLAIN Plan Reading', 'ACID Transaction Control', 'Isolation Level Selection',
      'Normalization (1NF-3NF)', 'Denormalization Trade-offs', 'Drizzle ORM Schemas', 'Prisma Data Modeling',
      'Zero-Downtime Migrations', 'Seed Data Scripts', 'MySQL Replication Basics', 'SQLite Embedded Storage',
      'Firestore Document Modeling', 'Firestore Security Rules', 'NoSQL Sharding Keys', 'MongoDB Aggregation Pipelines',
      'Redis Data Structures', 'TTL Cache Expiration', 'Distributed Locks', 'Full-Text Index Design',
      'JSONB Indexing & Queries', 'Time-Series Partitioning', 'Materialized Views', 'Soft Delete Patterns',
      'Audit History Tables', 'Multi-Tenant Row Isolation', 'Connection Pool Sizing', 'Deadlock Query Fixes',
      'N+1 Query Elimination', 'Batch Bulk Inserts', 'Upsert Conflict Handling', 'ETL Pipeline Architecture',
      'CDC Event Streaming', 'Data Quality Validation', 'Schema Versioning', 'Backup & Restore Plans',
      'Point-in-Time Recovery', 'Encryption at Rest', 'Least-Privilege DB Roles', 'Slow Query Analysis',
      'Vector Search (pgvector)', 'Hybrid Keyword+Vector Search', 'Geospatial PostGIS', 'Reporting Views',
      'Archive Retention Policies', 'GDPR Data Deletion Flows', 'CSV/Parquet Ingestion', 'Data Lineage Mapping',
    ],
  },
  {
    id: 'algorithms_math',
    name: 'Algorithms, Math & STEM',
    keywords: /\b(algorithm|big[\s-]?o|complexity|dp|dynamic\s*programming|graph|tree|heap|sort|search|math|algebra|calculus|integral|derivative|matrix|linear|probability|statistics|proof|prove|theorem|equation|solve|physics|quantum|geometry|discrete|number\s*theory)\b/i,
    checklist: [
      'State assumptions clearly, show step-by-step derivations, and verify with a concrete test case.',
      'Check boundary cases (n=0, n=1, negative values, overflow, singular matrices) explicitly.',
    ],
    skills: [
      'Big-O Time Analysis', 'Space Complexity Tuning', 'Dynamic Programming States', 'Memoization vs Tabulation',
      'Greedy Proof Techniques', 'Divide & Conquer', 'Binary Search Variants', 'Two-Pointer Technique',
      'Sliding Window Algorithms', 'BFS & DFS Traversals', 'Dijkstra Shortest Path', 'A* Heuristic Search',
      'Minimum Spanning Trees', 'Topological Sorting', 'Union-Find (DSU)', 'Trie Prefix Trees',
      'Segment Trees & Fenwick', 'Heap & Priority Queues', 'Hash Map Collision Analysis', 'String Matching (KMP)',
      'Backtracking Pruning', 'Bit Manipulation Tricks', 'Linear Algebra Operations', 'Eigenvalues & SVD',
      'Calculus Derivatives', 'Symbolic Integration', 'Differential Equations', 'Laplace & Fourier Basics',
      'Probability Distributions', 'Bayes Theorem Modeling', 'Hypothesis Testing', 'Confidence Intervals',
      'Regression Diagnostics', 'Combinatorics & Counting', 'Modular Arithmetic', 'Prime Sieve Methods',
      'Euclidean GCD & Extended', 'Matrix Exponentiation', 'Geometric Cross Products', 'Convex Hull Algorithms',
      'Game Theory Nash Equilibria', 'Minimax & Alpha-Beta', 'Linear Programming Basics', 'Constraint Satisfaction',
      'Numerical Stability Checks', 'Dimensional Analysis', 'Kinematics & Dynamics', 'Electromagnetism Formulas',
      'Thermodynamics Cycles', 'Quantum Gate Math', 'Formal Proof Structuring', 'Counterexample Verification',
    ],
  },
  {
    id: 'security_privacy',
    name: 'Cybersecurity & AppSec',
    keywords: /\b(security|secure|vulnerability|xss|csrf|sqli|injection|owasp|pentest|encryption|hash|bcrypt|argon|tls|ssl|csp|headers|secret|key|leak|audit|threat|privacy|gdpr|hardening|malware|phishing|zero[\s-]?trust|firewall|iam)\b/i,
    checklist: [
      'Follow OWASP Top 10 defense: never expose secrets, sanitize outputs, validate inputs, and enforce least privilege.',
      'Clearly distinguish defensive hardening recommendations from risky/unverified actions.',
    ],
    skills: [
      'OWASP Top 10 Audits', 'XSS Output Encoding', 'SQL Injection Prevention', 'CSRF Token Protection',
      'SSRF Allowlist Guards', 'Path Traversal Prevention', 'Command Injection Fixes', 'Secure Cookie Attributes',
      'CSP Header Authoring', 'HSTS & Security Headers', 'Argon2/bcrypt Password Hashing', 'Timing-Safe Comparisons',
      'AES-256-GCM Encryption', 'RSA/Ed25519 Key Concepts', 'TLS 1.3 Configuration', 'Secret Management Hygiene',
      'Env Variable Separation', 'Least-Privilege IAM', 'OAuth State/PKCE Validation', 'JWT Expiry & Rotation',
      'IDOR Authorization Checks', 'Server-Side RBAC Checks', 'Rate Limiting & Brute-Force', 'Account Lockout Safety',
      'Dependency Vulnerability Scans', 'Supply Chain Pinning', 'Container Non-Root Hardening', 'Docker Secret Mounting',
      'Network Segmentation', 'Firewall Rule Design', 'Zero-Trust Identity Model', 'mTLS Service Auth',
      'Security Log Redaction', 'PII Data Minimization', 'GDPR Consent & Deletion', 'Data Retention Policies',
      'Threat Modeling (STRIDE)', 'Attack Surface Reduction', 'Incident Response Playbooks', 'Backup Ransomware Safety',
      'Safe File Upload Checks', 'MIME Sniffing Protection', 'Sandbox iframe Attributes', 'PostMessage Origin Checks',
      'Open Redirect Prevention', 'Prototype Pollution Fixes', 'ReDoS Regex Hardening', 'XML XXE Prevention',
      'Webhook Replay Prevention', 'API Abuse Monitoring', 'Security Code Reviews', 'Compliance Gap Checklists',
    ],
  },
  {
    id: 'cloud_devops',
    name: 'Cloud, DevOps & Infrastructure',
    keywords: /\b(docker|kubernetes|k8s|ci\/cd|github\s*actions|terraform|ansible|aws|gcp|azure|cloud\s*run|vercel|netlify|nginx|linux|ubuntu|systemd|deploy|build|container|helm|prometheus|grafana|logging|monitoring|ssl|dns|cdn)\b/i,
    checklist: [
      'Prefer minimal reproducible configs, pinned versions, non-root containers, and explicit health checks.',
      'Include rollback steps and environment-variable documentation (never real credentials).',
    ],
    skills: [
      'Dockerfile Multi-Stage Builds', 'Docker Compose Stacks', 'Non-Root Container Security', 'Kubernetes Deployments',
      'K8s Readiness/Liveness Probes', 'K8s Resource Limits', 'Helm Chart Templating', 'Ingress & TLS Routing',
      'GitHub Actions CI/CD', 'GitLab Pipeline Stages', 'Automated Test Gates', 'Artifact Build Caching',
      'Cloud Run Deployment', 'AWS Lambda & ECS Basics', 'GCP Cloud Storage Config', 'Azure App Service Setup',
      'Terraform IaC Modules', 'State Locking Hygiene', 'Ansible Playbook Tasks', 'Nginx Reverse Proxy',
      'CDN Cache Invalidation', 'DNS Record Configuration', 'SSL Certificate Auto-Renew', 'Linux Systemd Services',
      'Journald & Log Rotation', 'Cron Job Scheduling', 'SSH Key Hardening', 'VPC Subnet Architecture',
      'Load Balancer Health Checks', 'Auto-Scaling Thresholds', 'Blue-Green Deployments', 'Canary Rollouts',
      'Feature Flag Releases', 'Rollback Runbooks', 'Prometheus Metrics Design', 'Grafana Dashboard Queries',
      'OpenTelemetry Tracing', 'Structured JSON Logging', 'Alert Fatigue Reduction', 'SLO/SLI Error Budgets',
      'Cost Optimization Reviews', 'FinOps Rightsizing', 'Cold-Start Reduction', 'Serverless Concurrency',
      'Secrets Manager Integration', 'ConfigMap Separation', 'Backup Automation', 'Disaster Recovery Drills',
      'Uptime Monitoring Setup', 'Performance Load Testing', 'Bundle Size Budgeting', 'Static Asset Compression',
    ],
  },
  {
    id: 'ai_ml_data',
    name: 'AI, ML & Data Science',
    keywords: /\b(ai|ml|machine\s*learning|deep\s*learning|llm|prompt|rag|embedding|vector|nlp|vision|classification|regression|clustering|pandas|numpy|scikit|pytorch|tensorflow|eval|dataset|feature|model|fine[\s-]?tune|agent|workflow|token)\b/i,
    checklist: [
      'Design evaluation metrics, train/validation leakage guards, and realistic baseline comparisons.',
      'Optimize prompts for structured output, bounded tokens, and explicit failure handling.',
    ],
    skills: [
      'Prompt Engineering Patterns', 'System Instruction Craft', 'Few-Shot Example Design', 'Structured JSON Outputs',
      'Multi-Agent Orchestration', 'Tool/Function Calling', 'RAG Chunking Strategies', 'Hybrid Retrieval Ranking',
      'Embedding Space Design', 'Context Window Budgeting', 'Token Cost Optimization', 'Hallucination Mitigation',
      'Citation Grounding Flows', 'Eval Rubric Authoring', 'Regression Test Datasets', 'Latency vs Quality Tuning',
      'Pandas Data Cleaning', 'NumPy Vectorized Math', 'Exploratory Data Analysis', 'Missing Value Imputation',
      'Outlier Detection Methods', 'Feature Engineering', 'Train/Val/Test Splitting', 'Cross-Validation Setup',
      'Data Leakage Prevention', 'Classification Metrics (F1/AUC)', 'Regression Metrics (RMSE/MAE)', 'Precision-Recall Trade-offs',
      'Random Forest & XGBoost', 'Logistic/Linear Regression', 'K-Means & DBSCAN', 'PCA Dimensionality Reduction',
      'Time-Series Forecasting', 'Anomaly Detection', 'PyTorch Training Loops', 'Loss Function Selection',
      'Regularization & Dropout', 'Learning Rate Schedules', 'Transfer Learning', 'Quantization Concepts',
      'NLP Text Classification', 'Entity Extraction (NER)', 'Sentiment Analysis', 'Topic Modeling',
      'Computer Vision Pipelines', 'Confusion Matrix Analysis', 'Model Calibration', 'Bias & Fairness Checks',
      'Model Drift Monitoring', 'Experiment Tracking', 'Hyperparameter Sweeps', 'Deployment Inference Batching',
    ],
  },
  {
    id: 'excel_finance',
    name: 'Spreadsheets, Finance & Business',
    keywords: /\b(excel|xlsx|csv|spreadsheet|sheet|formula|pivot|vlookup|xlookup|finance|budget|forecast|roi|npv|irr|profit|margin|revenue|expense|invoice|accounting|tax|salary|loan|mortgage|investment|valuation|business\s*plan|kpi|pricing)\b/i,
    checklist: [
      'Double-check every formula, subtotal, percentage, currency unit, and assumption.',
      'Include clear base/best/worst scenarios when forecasting or evaluating financial decisions.',
    ],
    skills: [
      'Excel Formula Engineering', 'XLOOKUP & INDEX/MATCH', 'Dynamic Array Formulas', 'Pivot Table Modeling',
      'Conditional Formatting', 'Data Validation Dropdowns', 'CSV Clean Formatting', 'Spreadsheet XML Exports',
      'Cash Flow Modeling', 'Income Statement Structure', 'Balance Sheet Balancing', 'Burn Rate & Runway',
      'Unit Economics (CAC/LTV)', 'Gross & Net Margin Math', 'Break-Even Analysis', 'Pricing Tier Strategy',
      'SaaS MRR/ARR Tracking', 'Churn & Retention Cohorts', 'ROI & Payback Period', 'NPV & IRR Calculations',
      'DCF Valuation Structure', 'Sensitivity Tables', 'Scenario Planning', 'Monthly Budget Templates',
      'Variance Analysis (Plan/Act)', 'Expense Categorization', 'Invoice Design Templates', 'Payroll Tax Breakdowns',
      'Loan Amortization Math', 'Compound Interest Math', 'Commission Structures', 'Inventory Turnover Math',
      'KPI Scorecard Design', 'OKR Metric Frameworks', 'SWOT Strategic Analysis', 'Go-To-Market Blueprints',
      'Competitive Matrix Tables', 'Investor Pitch Financials', 'Cost-Benefit Analysis', 'Vendor Comparison Sheets',
      'Procurement Checklists', 'Quarterly Board Summaries', 'Risk Register Matrices', 'Resource Capacity Planning',
      'Sales Funnel Conversion', 'Forecast Accuracy (MAPE)', 'Working Capital Tracking', 'Debt-to-Equity Ratios',
      'EBITDA Margin Formulas', 'Currency Conversion Math', 'Accounting Journal Basics', 'Executive Financial Memos',
    ],
  },
  {
    id: 'documents_presentations',
    name: 'Documents, Slides & Exports',
    keywords: /\b(pdf|pptx|powerpoint|slides|presentation|deck|docx|word|document|report|proposal|resume|cv|cover\s*letter|memo|sop|policy|manual|readme|docs|documentation|whitepaper|newsletter|summary|minutes|agenda)\b/i,
    checklist: [
      'Use crisp executive hierarchy: strong headline, scannable bullets, real concrete content, and zero placeholders.',
      'Match the requested format (```presentation, ```xlsx, ```csv, ```markdown, ```json) cleanly.',
    ],
    skills: [
      'Executive Slide Decks', 'Pitch Deck Storytelling', 'PPTX Slide Structuring', 'Keynote Outline Design',
      'Technical RFC Documents', 'Architecture Design Docs', 'Product Requirement Docs (PRD)', 'Project Proposals',
      'Business Case Reports', 'Quarterly Business Reviews', 'SOP Process Manuals', 'Employee Onboarding Guides',
      'README Documentation', 'API Reference Guides', 'Changelog Release Notes', 'Troubleshooting Runbooks',
      'ATS-Friendly Resumes', 'Targeted Cover Letters', 'Portfolio Case Studies', 'LinkedIn Bio Copy',
      'Meeting Agendas', 'Action-Item Minutes', 'Executive Summaries', 'One-Pager Briefs',
      'Policy Draft Templates', 'Whitepaper Structuring', 'Research Report Layouts', 'Literature Reviews',
      'Comparison Briefs', 'Decision Memos', 'Press Release Drafts', 'FAQ Knowledge Bases',
      'Help Center Articles', 'User Manuals', 'Training Handbooks', 'Workshop Workbooks',
      'Grant Proposal Outlines', 'RFP Response Drafts', 'Status Update Reports', 'Postmortem Incident Docs',
      'Retrospective Summaries', 'Survey Reports', 'Newsletter Editions', 'Email Digest Layouts',
      'Citation Formatting (APA/MLA)', 'Glossary Compilation', 'Table of Contents Craft', 'Appendix Organization',
      'Plain-Language Rewriting', 'Tone & Voice Adaptation', 'Multi-Section Proofreading', 'PDF Export Readiness',
    ],
  },
  {
    id: 'writing_content',
    name: 'Writing, Editing & Copywriting',
    keywords: /\b(write|essay|blog|article|story|script|copy|email|message|caption|tweet|post|linkedin|youtube|hook|headline|slogan|tagline|rewrite|edit|proofread|grammar|tone|summarize|paraphrase|translate|letter|speech)\b/i,
    checklist: [
      'Write naturally with concrete specifics, varied sentence rhythm, and zero cliché filler.',
      'Preserve the author intent, target audience, and requested voice/language strictly.',
    ],
    skills: [
      'Blog Post Writing', 'Long-Form Articles', 'Listicle Structuring', 'How-To Guides',
      'Landing Page Copywriting', 'Hero Headline Craft', 'Value Proposition Copy', 'CTA Microcopy',
      'Cold Outreach Emails', 'Follow-Up Sequences', 'Customer Support Replies', 'Apology & Recovery Emails',
      'Announcement Emails', 'Newsletter Storytelling', 'Social Media Threads', 'LinkedIn Thought Leadership',
      'YouTube Video Scripts', 'Short-Form Hooks (3s)', 'Podcast Show Notes', 'Ad Copy Variations',
      'Product Descriptions', 'Feature Release Copy', 'UX Interface Microcopy', 'Error Message Empathy',
      'Onboarding Welcome Copy', 'Empty State Guidance', 'Brand Tagline Brainstorming', 'Naming & Slogans',
      'Speech & Keynote Scripts', 'Toast & Tribute Writing', 'Short Story Fiction', 'Dialogue Polishing',
      'Character Arc Outlines', 'Worldbuilding Notes', 'Academic Essay Flow', 'Thesis Statement Sharpening',
      'Persuasive Argumentation', 'Grammar & Punctuation Fix', 'Active Voice Editing', 'Clarity & Concision Cuts',
      'Tone Shifting (Formal/Casual)', 'Reading Level Simplification', 'Executive Distilling', 'TL;DR Summaries',
      'Bullet-Point Structuring', 'Paraphrasing Without Loss', 'Cross-Cultural Adaptation', 'Urdu/English Editing',
      'Proofreading Consistency', 'Fact-Claim Softening', 'Editorial Style Checking', 'Interview Q&A Polishing',
    ],
  },
  {
    id: 'seo_marketing',
    name: 'SEO, Growth & Marketing',
    keywords: /\b(seo|keyword|meta|opengraph|schema|json-ld|sitemap|robots|ranking|traffic|marketing|campaign|funnel|conversion|cro|analytics|gtm|brand|audience|persona|launch|retention|referral|content\s*calendar)\b/i,
    checklist: [
      'Align content with genuine user search intent, clean semantic HTML, and measurable conversion actions.',
      'Provide practical, prioritized experiments rather than vague buzzwords.',
    ],
    skills: [
      'On-Page SEO Audits', 'Meta Title Optimization', 'Meta Description Craft', 'Keyword Intent Mapping',
      'Topic Cluster Planning', 'Internal Linking Plans', 'Schema.org JSON-LD', 'FAQPage Structured Data',
      'OpenGraph Social Cards', 'Twitter/X Card Metadata', 'Canonical URL Strategy', 'Robots.txt Rules',
      'XML Sitemap Structure', 'Core Web Vitals Check', 'Content Gap Analysis', 'Competitor Positioning',
      'Ideal Customer Profiles', 'Buyer Persona Creation', 'Messaging Frameworks', 'A/B Test Hypotheses',
      'Landing Page CRO Audits', 'Signup Funnel Friction', 'Onboarding Activation Loops', 'Retention Email Triggers',
      'Referral Program Mechanics', 'Viral Loop Design', 'Launch Readiness Plans', 'Product Hunt Prep',
      '30-Day Content Calendars', 'Channel Prioritization', 'Organic Social Strategy', 'Community Growth Plans',
      'Influencer Brief Drafts', 'Webinar Promotion Flows', 'Lead Magnet Concepts', 'Case Study Structuring',
      'Testimonial Prompting', 'PR Pitch Angles', 'Crisis Comms Prep', 'Attribution Model Basics',
      'UTM Parameter Taxonomy', 'Cohort Retention Reading', 'Bounce Rate Diagnosis', 'Search Console Triage',
      'Local SEO Checklists', 'E-Commerce Product SEO', 'Image Alt Text Audits', 'Video SEO Titles/Tags',
      'Brand Voice Guidelines', 'Pricing Page Psychology', 'Re-Engagement Campaigns', 'Monthly Growth Reports',
    ],
  },
  {
    id: 'visual_media',
    name: 'Visual Art, Image & Video Direction',
    keywords: /\b(picture|image|photo|pic|logo|poster|banner|thumbnail|wallpaper|portrait|artwork|illustration|render|design|color|palette|font|typography|layout|brand|video|reel|storyboard|scene|camera|lighting|tasveer)\b/i,
    checklist: [
      'Specify concrete subject, material texture, lighting angle, lens/framing, color harmony, and focal hierarchy.',
      'Keep visual direction cohesive with strong figure-ground contrast and uncluttered composition.',
    ],
    skills: [
      'Photorealistic Image Prompts', 'Product Photography Direction', 'Portrait Lighting Setups', 'Architectural Visualization',
      'Logo Concept Exploration', 'Icon Set Systems', 'Poster Grid Composition', 'Banner Aspect Ratios',
      'YouTube Thumbnail Hooks', 'Social Card Visuals', 'Brand Color Palettes', 'Typography Pairing Systems',
      'Editorial Layout Grids', 'Golden Ratio Framing', 'Rule of Thirds Balance', 'Negative Space Craft',
      'Color Theory Contrast', 'Gradient Harmony Design', 'Minimalist Illustration Style', 'Isometric Vector Concepts',
      'UI Moodboard Direction', 'App Icon Guidelines', 'Packaging Mockup Prompts', 'Book Cover Art Direction',
      'Album Cover Aesthetics', 'Merchandise Graphic Ideas', 'Character Sheet Prompts', 'Environment Concept Art',
      'Lighting Mood (Rembrandt/Rim)', 'Camera Lens Selection', 'Depth-of-Field Control', 'Atmospheric Haze Effects',
      'Material & Texture Fidelity', 'Studio Backdrop Setups', 'Video Storyboarding', 'Shot List Planning',
      'Scene Transition Notes', 'Pacing & Beat Editing', 'B-Roll Suggestions', 'Motion Graphics Specs',
      'Lower-Third Styling', 'Caption Readability Rules', 'Thumbnail Contrast Testing', 'Aspect Ratio Adaptation',
      'Print DPI & Bleed Basics', 'SVG Logo Cleanliness', 'Infographic Hierarchies', 'Slide Visual Polish',
      'Art Style Consistency', 'Visual Critique Feedback', 'Accessibility Alt Writing', 'Asset Naming Systems',
    ],
  },
  {
    id: 'mobile_crossplatform',
    name: 'Mobile & Cross-Platform Apps',
    keywords: /\b(mobile|ios|android|flutter|dart|react\s*native|expo|swiftui|compose|apk|app\s*store|play\s*store|push\s*notification|offline|touch|gesture|tablet|screen)\b/i,
    checklist: [
      'Design for thumb-friendly touch targets (>=44px), safe areas, offline resilience, and battery efficiency.',
      'Account for permission prompts, slow networks, and small-screen layout wrapping.',
    ],
    skills: [
      'Flutter Widget Trees', 'Riverpod/Bloc State', 'Jetpack Compose UI', 'Android MVVM Patterns',
      'SwiftUI View Composition', 'iOS Human Interface Rules', 'React Native Layouts', 'Expo Router Navigation',
      'Safe Area & Notch Handling', 'Bottom Tab Navigation', 'Gesture & Swipe Interactions', 'Pull-to-Refresh Patterns',
      'Offline-First Caching', 'Background Sync Queues', 'Push Notification Payloads', 'Deep Linking Schemes',
      'Biometric Auth Flows', 'Camera & Gallery Pickers', 'Location Permission UX', 'Dark Mode Adaptive Colors',
      'Responsive Tablet Grids', 'Keyboard Avoidance Logic', 'Haptic Feedback Timing', 'Splash Screen Setup',
      'App Icon Asset Sizing', 'Local SQLite/Room DB', 'Secure Keychain Storage', 'Network Retry Policies',
      'Image Lazy Caching', 'List Recycling Performance', 'Crash Reporting Hooks', 'Analytics Event Plans',
      'Feature Flag Rollouts', 'In-App Purchase Flows', 'Subscription Paywall UX', 'Store Listing Copy',
      'App Store Review Prep', 'Play Store Data Safety', 'Accessibility VoiceOver/TalkBack', 'Dynamic Font Scaling',
      'Localization RTL Support', 'Urdu/Arabic RTL Layouts', 'Battery Usage Audits', 'Memory Footprint Checks',
      'APK/AAB Release Builds', 'CI Mobile Pipelines', 'OTA Update Strategies', 'Unit & Widget Testing',
      'E2E Detox/Maestro Flows', 'Share Sheet Integration', 'QR Code Scanning UX', 'Bluetooth/NFC Basics',
    ],
  },
  {
    id: 'education_tutoring',
    name: 'Education, Tutoring & Study Plans',
    keywords: /\b(explain|teach|learn|study|tutor|exam|quiz|flashcard|mcq|homework|assignment|syllabus|course|lesson|roadmap|beginner|concept|example|analogy|practice|interview\s*prep|dsa)\b/i,
    checklist: [
      'Explain from intuition first, then concrete example, then formal rule and common mistake to avoid.',
      'Tailor difficulty smoothly to the learner level and include quick practice checks.',
    ],
    skills: [
      'First-Principles Explanations', 'ELI5 Analogies', 'Step-by-Step Worked Examples', 'Common Mistake Warnings',
      'Interactive Quiz Creation', 'MCQ Distractor Design', 'Flashcard Q&A Decks', 'Spaced Repetition Schedules',
      'Exam Cram Study Plans', '30/60/90-Day Roadmaps', 'Curriculum Design', 'Lesson Plan Structuring',
      'Coding Exercise Generation', 'Hint Progression Ladder', 'DSA Interview Walkthroughs', 'System Design Interviews',
      'Behavioral STAR Coaching', 'Concept Map Outlines', 'Prerequisite Gap Detection', 'Misconception Debugging',
      'Rubric Grading Feedback', 'Essay Critique Coaching', 'Reading Comprehension Sets', 'Vocabulary Building',
      'Language Grammar Drills', 'Pronunciation Guides', 'Math Step Verification', 'Physics Intuition Labs',
      'Biology Pathway Breakdowns', 'Chemistry Balancing Help', 'History Timeline Summaries', 'Geography Synthesis',
      'Economics Graph Reading', 'Case Method Teaching', 'Presentation Coaching', 'Public Speaking Drills',
      'Note-Taking Templates (Cornell)', 'Active Recall Prompts', 'Feynman Technique Checks', 'Cheat-Sheet Creation',
      'Project-Based Assignments', 'Capstone Idea Generation', 'Research Question Framing', 'Study Habit Optimization',
      'Focus & Pomodoro Plans', 'Group Discussion Prompts', 'Debate Counter-Arguments', 'Certificate Prep Guides',
      'Junior-to-Senior Skill Maps', 'Mock Technical Screens', 'Oral Viva Preparation', 'Progress Self-Assessments',
    ],
  },
  {
    id: 'productivity_career',
    name: 'Productivity, Planning & Career',
    keywords: /\b(plan|schedule|routine|habit|goal|roadmap|todo|task|prioritize|time\s*management|project\s*management|agile|scrum|sprint|jira|notion|career|job|salary|negotiation|freelance|client|meeting|workflow|automate)\b/i,
    checklist: [
      'Turn broad goals into time-boxed, concrete next actions with owners, milestones, and risks.',
      'Prioritize highest-leverage steps clearly using realistic effort estimates.',
    ],
    skills: [
      'Goal-to-Milestone Breakdown', 'Eisenhower Prioritization', 'RICE Impact Scoring', 'Weekly Time-Blocking',
      'Daily Focus Routines', 'Habit Stacking Plans', 'Sprint Planning Breakdowns', 'User Story Authoring',
      'Acceptance Criteria Lists', 'Kanban Workflow Limits', 'Project Risk Registers', 'Dependency Mapping',
      'Meeting Reduction Audits', 'Async Update Templates', 'Notion Workspace Blueprints', 'Obsidian PKM Structuring',
      'SOP Automation Mapping', 'Zapier/Make Workflow Logic', 'Email Inbox Zero Rules', 'Calendar Audit Tips',
      'Career Pivot Roadmaps', 'Skill Gap Analysis', 'Freelance Rate Calculation', 'Client Proposal Scripts',
      'Scope Creep Pushback', 'Salary Negotiation Scripts', 'Performance Review Prep', 'Promotion Case Brags',
      'Manager 1:1 Agendas', 'Delegation Briefs', 'Stakeholder Alignment Notes', 'Decision Matrix Scoring',
      'Pros/Cons Weighted Tables', 'Premortem Risk Analysis', 'Retrospective Action Plans', 'Bottleneck Diagnosis',
      'Delegation Checklists', 'Travel Itinerary Planning', 'Event Run-of-Show', 'Personal Finance Checklists',
      'Side-Project Launch Plans', 'MVP Feature Scoping', 'Burnout Recovery Pacing', 'Deep Work Scheduling',
      'Onboarding 30-60-90 Plans', 'Vendor Selection Matrices', 'SLA Tracking Templates', 'Knowledge Transfer Docs',
      'Handover Checklists', 'Networking Outreach Scripts', 'Cold DM Etiquette', 'Executive Priority Briefs',
    ],
  },
  {
    id: 'science_bio_chem',
    name: 'Science, Bioscience & Research',
    keywords: /\b(biology|protein|dna|rna|gene|crispr|enzyme|cell|molecule|chemistry|compound|reaction|ph|organic|pharma|drug|medicine|clinical|alphafold|pubchem|pubmed|paper|hypothesis|experiment|lab|ecology|astronomy)\b/i,
    checklist: [
      'Distinguish established scientific consensus from hypotheses and include key caveats/units.',
      'Cite mechanism clearly step-by-step and advise professional verification for medical/lab decisions.',
    ],
    skills: [
      'Molecular Mechanism Summaries', 'Protein Structure Concepts', 'pLDDT Confidence Interpretation', 'DNA/RNA Transcription Steps',
      'Gene Regulation Overviews', 'CRISPR Mechanism Basics', 'Enzyme Kinetics (Km/Vmax)', 'Metabolic Pathway Maps',
      'Cell Signaling Cascades', 'Immunology Fundamentals', 'Microbiology Classifications', 'Organic Functional Groups',
      'Reaction Stoichiometry', 'Acid-Base & pH Buffers', 'Thermochemistry ΔG/ΔH/ΔS', 'Electrochemistry Cells',
      'Spectroscopy Peak Basics', 'Molecular Weight Math', 'Molarity & Dilution Prep', 'Solubility & LogP Concepts',
      'Pharmacokinetics (ADME)', 'Mechanism of Action Notes', 'Clinical Trial Phase Rules', 'Evidence Hierarchy Levels',
      'Literature Search Queries', 'Paper Abstract Distilling', 'Experimental Control Design', 'Sample Size Power Basics',
      'Statistical Significance Check', 'Confounfer Identification', 'Reproducibility Checklists', 'Lab Protocol Formatting',
      'Safety MSDS Awareness', 'Ecology Food-Web Systems', 'Climate Data Interpretation', 'Earth Science Cycles',
      'Astronomy Scale Math', 'Orbital Mechanics Basics', 'Astrophysics Spectra', 'Material Science Properties',
      'Polymer Basics', 'Semiconductor Physics', 'Optics & Wave Interference', 'Acoustics Fundamentals',
      'Fluid Dynamics Concepts', 'Biomechanics Overviews', 'Nutrition Macro/Micro Math', 'Exercise Physiology Basics',
      'Sleep Science Hygiene', 'Scientific Poster Outlines', 'Peer-Review Critique', 'Hypothesis Refinements',
    ],
  },
  {
    id: 'product_architecture',
    name: 'Product & System Architecture',
    keywords: /\b(architecture|system\s*design|scalable|scale|distributed|microservice|monolith|queue|event[\s-]?driven|cache|cdn|latency|throughput|availability|sla|failover|multi[\s-]?tenant|saas|platform|blueprint|trade[\s-]?off|full[\s-]?stack|project)\b/i,
    checklist: [
      'Address scalability bottlenecks, failure modes, data consistency, cost, and operational simplicity.',
      'Compare at least 2 realistic architectural options and justify the chosen trade-off clearly.',
    ],
    skills: [
      'High-Level Architecture Diagrams', 'Monolith vs Microservices', 'Modular Monolith Design', 'Event-Driven Workflows',
      'CQRS & Read Models', 'Multi-Tenant SaaS Design', 'Horizontal Scaling Plans', 'Vertical Scaling Limits',
      'Caching Layers (L1/L2/CDN)', 'Cache Invalidation Strategies', 'Read Replica Topologies', 'Write Sharding Approaches',
      'Consistency vs Availability', 'CAP Theorem Trade-offs', 'Idempotent Consumer Design', 'Dead-Letter Queue Patterns',
      'Backpressure Handling', 'Rate-Limiting Algorithms', 'Global Edge Distribution', 'Latency Budget Allocation',
      'Fault-Tolerance Failover', 'Active-Active vs Active-Passive', 'Split-Brain Prevention', 'Data Residency Planning',
      'Zero-Downtime Cutovers', 'Strangler Fig Migrations', 'API Gateway Patterns', 'BFF (Backend for Frontend)',
      'Service Discovery Basics', 'Config Distribution', 'Observability Pillars', 'Distributed Trace Context',
      'Capacity Estimation Math', 'RPS/QPS Sizing', 'Storage Growth Forecasting', 'Bandwidth Cost Modeling',
      'SLA/SLO/SLI Definition', 'RPO/RTO Targets', 'Chaos Testing Concepts', 'Graceful Degradation',
      'Feature Toggle Governance', 'Plugin Architecture Design', 'Webhook Delivery Architecture', 'Notification Fan-Out',
      'Search Indexing Pipelines', 'Real-Time Presence Systems', 'Collaborative Editing Basics', 'Billing & Metering Systems',
      'Entitlement & Plan Gates', 'Admin Console Architecture', 'Build-vs-Buy Decisions', 'Tech Debt Prioritization',
    ],
  },
  {
    id: 'legal_compliance',
    name: 'Policies, Terms & Compliance Basics',
    keywords: /\b(terms|privacy\s*policy|tos|license|mit|apache|gpl|gdpr|ccpa|hipaa|compliance|contract|nda|agreement|copyright|trademark|disclaimer|cookie\s*policy|sla|legal)\b/i,
    checklist: [
      'State clearly that drafting/guidance is informational (not formal legal advice) and recommend lawyer review for binding contracts.',
      'Highlight ambiguous clauses, liability exposure, IP ownership, and termination conditions.',
    ],
    skills: [
      'Privacy Policy Outlines', 'Terms of Service Structures', 'Cookie Notice Drafts', 'Acceptable Use Policies',
      'Open-Source License Compare', 'MIT/Apache/GPL Guidance', 'NDA Key Clause Checklists', 'Freelance Contract Clauses',
      'Scope & Payment Terms', 'IP Ownership Clarifications', 'Refund Policy Structuring', 'SLA Commitment Definitions',
      'GDPR Lawful Basis Overview', 'Data Subject Rights Flows', 'CCPA Opt-Out Notice Basics', 'Data Processing Addendums',
      'Subprocessor List Templates', 'Accessibility Statement Drafts', 'E-Commerce Return Policies', 'Affiliate Disclosure Text',
      'User Content Moderation Rules', 'DMCA Takedown Outlines', 'Security Disclosure Policies', 'Responsible AI Disclosures',
      'AI Generated Content Notes', 'Software Attribution Files', 'Liability Cap Summaries', 'Indemnification Flagging',
      'Auto-Renewal Notice Checks', 'Termination Clause Reviews', 'Dispute Venue Flags', 'Confidentiality Boundaries',
      'Contractor vs Employee Flags', 'Vendor Security Questionnaires', 'SOC 2 Readiness Basics', 'ISO 27001 Control Maps',
      'Audit Evidence Checklists', 'Access Review Policies', 'Password Policy Drafts', 'Incident Notice Templates',
      'Breach Timeline Checklists', 'Data Classification Levels', 'Records Retention Schedules', 'Whistleblower Policy Outlines',
      'Code of Conduct Drafts', 'Community Guidelines', 'Contest Official Rules Outline', 'Age-Gate Notice Basics',
      'Medical/Finance Disclaimers', 'Beta Software Disclaimers', 'Plain-English Clause Rewrites', 'Redline Question Lists',
    ],
  },
  {
    id: 'multilingual_roman_urdu',
    name: 'Multilingual & Roman Urdu Engine',
    keywords: /\b(urdu|roman\s*urdu|hindi|hinglish|arabic|spanish|french|german|chinese|japanese|turkish|translate|translation|meaning|localize|rtl|bilingual|kya|kyun|kaise|banao|bana do|likho|kro|karo|hai|hay|nahi|acha|chahiye|dalo|hata|phir|samjhao)\b/i,
    checklist: [
      'Mirror the user natural language mix smoothly (e.g., clear Roman Urdu/English blend), keeping code/APIs/identifiers in clean English.',
      'Handle RTL directionality, culturally natural idioms, and accurate technical terminology.',
    ],
    skills: [
      'Roman Urdu Natural Replies', 'English↔Urdu Translation', 'Technical Urdu Explanations', 'Hinglish Friendly Tone',
      'Arabic RTL UI Guidance', 'Urdu Nastaliq/Font Tips', 'English↔Arabic Translation', 'English↔Spanish Translation',
      'English↔French Translation', 'English↔German Translation', 'English↔Turkish Translation', 'English↔Japanese Basics',
      'English↔Chinese Basics', 'Idiom Preservation', 'Formal vs Informal Register', 'Honorific Tone Control',
      'i18n JSON Key Structuring', 'ICU Pluralization Rules', 'Date/Time Locale Formatting', 'Currency Locale Formatting',
      'RTL CSS Logical Properties', 'Bidirectional Text Fixes', 'Localized SEO Meta Copy', 'Cross-Market Naming Checks',
      'Cultural Sensitivity Review', 'Transliteration Consistency', 'Bilingual Documentation', 'Dual-Language Slide Decks',
      'Customer Support Translations', 'Error Message Localization', 'UI String Truncation Checks', 'Email Tone Localization',
      'Subtitle Translation Pacing', 'Voiceover Length Matching', 'Pronunciation Phonetics', 'Vocabulary Flashcards',
      'Grammar Contrast Explanations', 'Code Comment Translation', 'Roman Urdu Bug Debugging', 'Roman Urdu App Prompts',
      'Natural Conversational Flow', 'Slang Clarification', 'Dialect Awareness', 'Legal Term Caution',
      'Academic Abstract Translation', 'Marketing Transcreation', 'Glossary Term Enforcement', 'QA Translation Proofing',
      'Character Encoding UTF-8', 'Right-to-Left Icon Mirroring', 'Unicode Normalization', 'Fallback Font Chains',
    ],
  },
];

export const TOTAL_INDEXED_CAPABILITIES = CAPABILITY_DOMAINS.reduce(
  (sum, d) => sum + d.skills.length,
  0
);

export function getCapabilityCatalogSummary() {
  return {
    totalCapabilities: TOTAL_INDEXED_CAPABILITIES,
    domainCount: CAPABILITY_DOMAINS.length,
    domains: CAPABILITY_DOMAINS.map((d) => ({
      id: d.id,
      name: d.name,
      skillCount: d.skills.length,
      sampleSkills: d.skills.slice(0, 6),
    })),
  };
}

/**
 * Classifies task complexity (easy -> medium -> hard -> extreme) and matches
 * only the most relevant capability playbooks for fast, focused execution.
 */
export function assessTaskAndCapabilities(
  prompt: string,
  primaryTaskType: string,
  hasAttachments: boolean,
  requestedThinking: string
): ComplexityAssessment {
  const clean = prompt.trim();
  const words = clean ? clean.split(/\s+/).length : 0;

  // Match relevant capability domains
  const scoredDomains = CAPABILITY_DOMAINS.map((d) => {
    const matches = clean.match(new RegExp(d.keywords.source, 'gi'));
    return { domain: d, count: matches ? matches.length : 0 };
  })
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);

  const selectedDomains = scoredDomains.slice(0, 3).map((e) => e.domain);
  if (selectedDomains.length === 0) {
    // Sensible default domain matching the detected task intent
    const fallbackId =
      primaryTaskType === 'code_app'
        ? 'web_frontend'
        : primaryTaskType === 'image_gen'
          ? 'visual_media'
          : primaryTaskType === 'file_creation'
            ? 'documents_presentations'
            : primaryTaskType === 'data_analysis'
              ? 'excel_finance'
              : primaryTaskType === 'deep_reasoning'
                ? 'algorithms_math'
                : 'writing_content';
    const found = CAPABILITY_DOMAINS.find((d) => d.id === fallbackId);
    if (found) selectedDomains.push(found);
  }

  // Real complexity scoring (0-100)
  let score = 0;
  if (words > 8) score += 10;
  if (words > 20) score += 15;
  if (words > 45) score += 15;
  if (hasAttachments) score += 18;
  if (selectedDomains.length >= 2) score += 12;
  if (selectedDomains.length >= 3) score += 10;

  if (primaryTaskType === 'code_app') score += 32;
  else if (primaryTaskType === 'deep_reasoning') score += 30;
  else if (primaryTaskType === 'data_analysis') score += 26;
  else if (primaryTaskType === 'file_creation') score += 24;
  else if (primaryTaskType === 'image_gen') score += 20;
  else if (primaryTaskType === 'web_search') score += 18;

  if (/\b(full[\s-]?stack|production|complete|comprehensive|entire|architecture|system\s*design|multi[\s-]?agent|algorithm|proof|derive|security|audit|refactor|debug|database|backend|api|saas|dashboard|website|app)\b/i.test(clean)) {
    score += 22;
  }
  if (/\b(heavy|complex|hard|deep|deeply|advanced|enterprise|1000|detailed|step[\s-]?by[\s-]?step|compare|trade[\s-]?off|optimize)\b/i.test(clean)) {
    score += 15;
  }
  if (/^(hi|hello|hey|salam|aoa|ok|thanks|thank you|bye|yes|no|who are you)\b[!.?\s]*$/i.test(clean) || words <= 3 && primaryTaskType === 'general') {
    score = Math.min(score, 10);
  }

  let complexity: TaskComplexity = 'easy';
  let autoThinking: AutoThinkingLevel = 'MINIMAL';
  let agentCount = 1;

  if (score >= 70) {
    complexity = 'extreme';
    autoThinking = 'HIGH';
    agentCount = 6;
  } else if (score >= 45) {
    complexity = 'hard';
    autoThinking = 'MEDIUM';
    agentCount = 5;
  } else if (score >= 22) {
    complexity = 'medium';
    autoThinking = 'LOW';
    agentCount = 3;
  } else {
    complexity = 'easy';
    autoThinking = 'MINIMAL';
    agentCount = 1;
  }

  // If user explicitly picked NONE, keep instant zero/minimal thinking overhead
  const isNone = requestedThinking.toUpperCase() === 'NONE' || requestedThinking.toUpperCase() === 'OFF';
  if (isNone) {
    autoThinking = 'MINIMAL';
  }

  const matchedSkills = selectedDomains
    .flatMap((d) => d.skills.slice(0, 2))
    .slice(0, 6);
  const checklist = selectedDomains
    .flatMap((d) => d.checklist)
    .slice(0, 4);

  return {
    complexity,
    score: Math.min(score, 100),
    autoThinking,
    agentCount,
    matchedDomains: selectedDomains.map((d) => d.name),
    matchedSkills,
    checklist,
    totalIndexedCapabilities: TOTAL_INDEXED_CAPABILITIES,
  };
}
