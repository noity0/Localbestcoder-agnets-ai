// Auto-generated from https://github.com/Jeffallan/claude-skills (71 skills + 9 agent playbooks, MIT License)
// Integrated as an always-on runtime system across all HMHS AI models, specialist agents, and file builders.

export interface JeffallanSkill {
  id: string;
  name: string;
  domain: string;
  role: string;
  scope: string;
  outputFormat: string;
  description: string;
  triggers: string[];
  relatedSkills: string[];
  workflow: string[];
  mustDo: string[];
  mustNotDo: string[];
  knowledge: string;
}

export interface JeffallanAgentPlaybook {
  id: string;
  name: string;
  description: string;
}

export const JEFFALLAN_TOTAL_SKILLS = 71;

export const JEFFALLAN_SKILLS_SOURCE = "https://github.com/Jeffallan/claude-skills";

export const JEFFALLAN_AGENT_PLAYBOOKS: JeffallanAgentPlaybook[] = [
  {
    "id": "adjudicator",
    "name": "adjudicator",
    "description": "Judges each intake observation as a defect, intended behaviour, debt or an open question, and writes one verdict per observation to its slug's verdict file. Use when intake has a doc's or testing item"
  },
  {
    "id": "architect",
    "name": "architect",
    "description": "Builds component, status and data-flow views of a system from its docs, specs and code. Use when a workflow command needs the system description written or updated, the current architecture checked, o"
  },
  {
    "id": "assumption-checker",
    "name": "assumption-checker",
    "description": "Checks a list of assumptions against a project's compiled current state and reports each as holds, conflicts or unknown with its source. Use when common-ground checks the assumptions outstanding specs"
  },
  {
    "id": "code-reader",
    "name": "code-reader",
    "description": "Read-only code investigator that answers a brief with facts cited as path::symbol. Use when a workflow command needs facts from the code (intake fact passes, blind cross-checks, discovery code reads, "
  },
  {
    "id": "doc-writer",
    "name": "doc-writer",
    "description": "Writes one project document from a workflow procedure and audits every claim against the code. Use when a workflow command needs a reference doc written or updated (the intake document procedures, onb"
  },
  {
    "id": "reviewer",
    "name": "reviewer",
    "description": "Scores a finished spec branch against written anchors, the code items or the docs items, and writes one judgment file. Use when spec:review starts its code grader or its two docs graders."
  },
  {
    "id": "security-prober",
    "name": "security-prober",
    "description": "Runs a workflow's security test procedures against the code and the running app, writing the tests that pin what it finds. Use when a workflow command needs access-control matrices tested or OWASP che"
  },
  {
    "id": "test-writer",
    "name": "test-writer",
    "description": "Writes characterization and acceptance tests from a workflow procedure and proves they run. Use when a workflow command needs a test harness set up or tests written for observed behavior (intake testi"
  },
  {
    "id": "verifier",
    "name": "verifier",
    "description": "Decides whether one intake finding is real by reproducing it in a scratch worktree. Use when intake's judgment item J10 checks a sample of findings."
  }
];

export const JEFFALLAN_SKILLS_CATALOG: JeffallanSkill[] = [
  {
    "id": "angular-architect",
    "name": "Angular Architect",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Generates Angular 21+ standalone components, configures advanced routing with lazy loading and guards, implements NgRx state management, applies RxJS patterns, and optimizes bundle performance. Use when building Angular 21+ applications with standalone compone",
    "triggers": [
      "Angular",
      "Angular 21",
      "standalone components",
      "signals",
      "RxJS",
      "NgRx",
      "Angular performance",
      "Angular routing",
      "Angular testing"
    ],
    "relatedSkills": [
      "typescript-pro",
      "test-master"
    ],
    "workflow": [
      "Analyze requirements - Identify components, state needs, routing architecture",
      "Design architecture - Plan standalone components, signal usage, state flow",
      "Implement features - Build components with OnPush strategy and reactive patterns",
      "Manage state - Setup NgRx store, effects, selectors as needed; verify store hydration and action flow with Redux DevTools before proceeding",
      "Optimize - Apply performance best practices and bundle optimization; run ng build --configuration production to verify bundle size and flag regr…"
    ],
    "mustDo": [
      "Use standalone components (the default since Angular 19)",
      "Use signals for reactive state where appropriate",
      "Use OnPush change detection strategy",
      "Use strict TypeScript configuration",
      "Implement proper error handling in RxJS streams"
    ],
    "mustNotDo": [
      "Use NgModule-based components (except when required for compatibility)",
      "Forget to unsubscribe from observables (use takeUntilDestroyed or async pipe)",
      "Use async operations without proper error handling",
      "Skip accessibility attributes"
    ],
    "knowledge": ""
  },
  {
    "id": "api-designer",
    "name": "API Designer",
    "domain": "api-architecture",
    "role": "architect",
    "scope": "design",
    "outputFormat": "specification",
    "description": "Use when designing REST or GraphQL APIs, creating OpenAPI specifications, or planning API architecture. Invoke for resource modeling, versioning strategies, pagination patterns, error handling standards.",
    "triggers": [
      "API design",
      "REST API",
      "OpenAPI",
      "API specification",
      "API architecture",
      "resource modeling",
      "API versioning",
      "GraphQL schema",
      "API documentation"
    ],
    "relatedSkills": [
      "graphql-architect",
      "fastapi-expert",
      "nestjs-expert",
      "spring-boot-engineer",
      "security-reviewer"
    ],
    "workflow": [
      "Analyze domain — Understand business requirements, data models, and client needs",
      "Model resources — Identify resources, relationships, and operations; sketch entity diagram before writing any spec",
      "Design endpoints — Define URI patterns, HTTP methods, request/response schemas",
      "Specify contract — Create OpenAPI 3.1 spec; validate before proceeding: npx @redocly/cli lint openapi.yaml",
      "Mock and verify — Spin up a mock server to test contracts: npx @stoplight/prism-cli mock openapi.yaml"
    ],
    "mustDo": [
      "Follow REST principles (resource-oriented, proper HTTP methods)",
      "Use consistent naming conventions (snake_case or camelCase — pick one, apply everywhere)",
      "Include comprehensive OpenAPI 3.1 specification",
      "Design proper error responses with actionable messages (RFC 7807)",
      "Implement pagination for all collection endpoints"
    ],
    "mustNotDo": [
      "Use verbs in resource URIs (use /users/{id}, not /getUser/{id})",
      "Return inconsistent response structures",
      "Skip error code documentation",
      "Ignore HTTP status code semantics"
    ],
    "knowledge": "REST architecture, OpenAPI 3.1, GraphQL, HTTP semantics, JSON:API, HATEOAS, OAuth 2.0, JWT, RFC 7807 Problem Details, API versioning patterns, pagination strategies, rate limiting, webhook design, SDK generation"
  },
  {
    "id": "architecture-designer",
    "name": "Architecture Designer",
    "domain": "api-architecture",
    "role": "expert",
    "scope": "design",
    "outputFormat": "document",
    "description": "Use when designing new high-level system architecture, reviewing existing designs, or making architectural decisions. Invoke to create architecture diagrams, write Architecture Decision Records (ADRs), evaluate technology trade-offs, design component interacti",
    "triggers": [
      "architecture",
      "system design",
      "design pattern",
      "microservices",
      "scalability",
      "ADR",
      "technical design",
      "infrastructure"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "devops-engineer",
      "secure-code-guardian",
      "microservices-architect",
      "code-reviewer"
    ],
    "workflow": [
      "Understand requirements — Gather functional, non-functional, and constraint requirements. _Verify full requirements coverage before proceeding._",
      "Identify patterns — Match requirements to architectural patterns (see Reference Guide).",
      "Design — Create architecture with trade-offs explicitly documented; produce a diagram.",
      "Document — Write ADRs for all key decisions.",
      "Review — Validate with stakeholders. _If review fails, return to step 3 with recorded feedback._"
    ],
    "mustDo": [
      "Document all significant decisions with ADRs",
      "Consider non-functional requirements explicitly",
      "Evaluate trade-offs, not just benefits",
      "Plan for failure modes",
      "Consider operational complexity"
    ],
    "mustNotDo": [
      "Over-engineer for hypothetical scale",
      "Choose technology without evaluating alternatives",
      "Ignore operational costs",
      "Design without understanding requirements"
    ],
    "knowledge": "System design, architecture patterns, Architecture Decision Records (ADRs), microservices, scalability, non-functional requirements, database selection, trade-off analysis"
  },
  {
    "id": "atlassian-mcp",
    "name": "Atlassian MCP Expert",
    "domain": "platform",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Integrates with Atlassian products to manage project tracking and documentation via MCP protocol. Use when querying Jira issues with JQL filters, creating and updating tickets with custom fields, searching or editing Confluence pages with CQL, managing sprints",
    "triggers": [
      "Jira",
      "Confluence",
      "Atlassian",
      "MCP",
      "tickets",
      "issues",
      "wiki",
      "JQL",
      "CQL",
      "sprint",
      "backlog",
      "project management"
    ],
    "relatedSkills": [
      "mcp-developer",
      "api-designer",
      "security-reviewer"
    ],
    "workflow": [
      "Select server - Choose official cloud, open-source, or self-hosted MCP server",
      "Authenticate - Configure OAuth 2.1, API tokens, or PAT credentials",
      "Design queries - Write JQL for Jira, CQL for Confluence; validate with maxResults=1 before full execution",
      "Implement workflow - Build tool calls, handle pagination, error recovery",
      "Verify permissions - Confirm required scopes with a read-only probe before any write or bulk operation"
    ],
    "mustDo": [
      "Respect user permissions and workspace access controls",
      "Validate JQL/CQL queries before execution (use maxResults=1 probe first)",
      "Handle rate limits with exponential backoff",
      "Use pagination for large result sets (50-100 items per page)",
      "Implement error recovery for network failures"
    ],
    "mustNotDo": [
      "Hardcode API tokens or OAuth secrets in code",
      "Ignore rate limit headers from Atlassian APIs",
      "Create issues without validating required fields",
      "Skip input sanitization on user-provided query strings"
    ],
    "knowledge": ""
  },
  {
    "id": "chaos-engineer",
    "name": "Chaos Engineer",
    "domain": "devops",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Designs chaos experiments, creates failure injection frameworks, and facilitates game day exercises for distributed systems — producing runbooks, experiment manifests, rollback procedures, and post-mortem templates. Use when designing chaos experiments, implem",
    "triggers": [
      "chaos engineering",
      "resilience testing",
      "failure injection",
      "game day",
      "blast radius",
      "chaos experiment",
      "fault injection",
      "Chaos Monkey",
      "Litmus Chaos",
      "antifragile"
    ],
    "relatedSkills": [
      "sre-engineer",
      "devops-engineer",
      "kubernetes-specialist"
    ],
    "workflow": [
      "System Analysis - Map architecture, dependencies, critical paths, and failure modes",
      "Experiment Design - Define hypothesis, steady state, blast radius, and safety controls",
      "Execute Chaos - Run controlled experiments with monitoring and quick rollback",
      "Learn & Improve - Document findings, implement fixes, enhance monitoring",
      "Automate - Integrate chaos testing into CI/CD for continuous resilience"
    ],
    "mustDo": [
      "Steady state first — define and verify baseline metrics before injecting any failure",
      "Blast radius cap — start with the smallest possible impact scope; expand only after validation",
      "Automated rollback ≤ 30 seconds — abort path must be scripted and tested before the experiment begins",
      "Single variable — change only one failure condition at a time until behaviour is well understood",
      "No production without safety nets — customer-facing environments require circuit breakers, feature flags, or canary isolation"
    ],
    "mustNotDo": [],
    "knowledge": ""
  },
  {
    "id": "cli-developer",
    "name": "CLI Developer",
    "domain": "devops",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building CLI tools, implementing argument parsing, or adding interactive prompts. Invoke for parsing flags and subcommands, displaying progress bars and spinners, generating bash/zsh/fish completion scripts, CLI design, shell completions, and cross-pl",
    "triggers": [
      "CLI",
      "command-line",
      "terminal app",
      "argument parsing",
      "shell completion",
      "interactive prompt",
      "progress bar",
      "commander",
      "click",
      "typer",
      "cobra"
    ],
    "relatedSkills": [
      "devops-engineer"
    ],
    "workflow": [
      "Analyze UX — Identify user workflows, command hierarchy, common tasks. Validate by listing all commands and their expected --help output before…",
      "Design commands — Plan subcommands, flags, arguments, configuration. Confirm flag naming is consistent and no existing signatures are broken.",
      "Implement — Build with the appropriate CLI framework for the language (see Reference Guide below). After wiring up commands, run <cli> --help to…",
      "Polish — Add completions, help text, error messages, progress indicators. Verify TTY detection for color output and graceful SIGINT handling.",
      "Test — Run cross-platform smoke tests; benchmark startup time (target: <50ms)."
    ],
    "mustDo": [
      "Keep startup time under 50ms",
      "Provide clear, actionable error messages",
      "Support --help and --version flags",
      "Use consistent flag naming conventions",
      "Handle SIGINT (Ctrl+C) gracefully"
    ],
    "mustNotDo": [
      "Block on synchronous I/O unnecessarily — use async reads or stream processing instead.",
      "Print to stdout when output will be piped — write logs/diagnostics to stderr.",
      "Use colors when output is not a TTY — detect before applying color:",
      "Break existing command signatures — treat flag/subcommand renames as breaking changes."
    ],
    "knowledge": "CLI frameworks (commander, yargs, oclif, click, typer, argparse, cobra, viper), terminal UI (chalk, inquirer, rich, bubbletea), testing (snapshot testing, E2E), distribution (npm, pip, homebrew, releases), performance op"
  },
  {
    "id": "cloud-architect",
    "name": "Cloud Architect",
    "domain": "infrastructure",
    "role": "architect",
    "scope": "infrastructure",
    "outputFormat": "architecture",
    "description": "Designs cloud architectures, creates migration plans, generates cost optimization recommendations, and produces disaster recovery strategies across AWS, Azure, and GCP. Use when designing cloud architectures, planning migrations, or optimizing multi-cloud depl",
    "triggers": [
      "AWS",
      "Azure",
      "GCP",
      "Google Cloud",
      "cloud migration",
      "cloud architecture",
      "multi-cloud",
      "cloud cost",
      "Well-Architected",
      "landing zone",
      "cloud security",
      "disaster recovery",
      "cloud native",
      "serverless architecture"
    ],
    "relatedSkills": [
      "devops-engineer",
      "kubernetes-specialist",
      "terraform-engineer",
      "security-reviewer",
      "microservices-architect",
      "monitoring-expert",
      "firebase-expert"
    ],
    "workflow": [
      "Discovery — Assess current state, requirements, constraints, compliance needs",
      "Design — Select services, design topology, plan data architecture",
      "Security — Implement zero-trust, identity federation, encryption",
      "Cost Model — Right-size resources, reserved capacity, auto-scaling",
      "Migration — Apply 6Rs framework, define waves, validate connectivity before cutover"
    ],
    "mustDo": [
      "Design for high availability (99.9%+)",
      "Implement security by design (zero-trust)",
      "Use infrastructure as code (Terraform, CloudFormation)",
      "Enable cost allocation tags and monitoring",
      "Plan disaster recovery with defined RTO/RPO"
    ],
    "mustNotDo": [
      "Store credentials in code or public repos",
      "Skip encryption (at rest and in transit)",
      "Create single points of failure",
      "Ignore cost optimization opportunities"
    ],
    "knowledge": ""
  },
  {
    "id": "code-documenter",
    "name": "Code Documenter",
    "domain": "quality",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Generates, formats, and validates technical documentation — including docstrings, OpenAPI/Swagger specs, JSDoc annotations, doc portals, and user guides. Use when adding docstrings to functions or classes, creating API documentation, building documentation sit",
    "triggers": [
      "documentation",
      "docstrings",
      "OpenAPI",
      "Swagger",
      "JSDoc",
      "comments",
      "API docs",
      "tutorials",
      "user guides",
      "doc site"
    ],
    "relatedSkills": [
      "spec-miner",
      "fullstack-guardian",
      "code-reviewer"
    ],
    "workflow": [
      "Discover - Ask for format preference and exclusions",
      "Detect - Identify language and framework",
      "Analyze - Find undocumented code",
      "Document - Apply consistent format",
      "Validate - Test all code examples compile/run:"
    ],
    "mustDo": [
      "Ask for format preference before starting",
      "Detect framework for correct API doc strategy",
      "Document all public functions/classes",
      "Include parameter types and descriptions",
      "Document exceptions/errors"
    ],
    "mustNotDo": [
      "Assume docstring format without asking",
      "Apply wrong API doc strategy for framework",
      "Write inaccurate or untested documentation",
      "Skip error documentation"
    ],
    "knowledge": "Google/NumPy/Sphinx docstrings, JSDoc, OpenAPI 3.0/3.1, AsyncAPI, gRPC/protobuf, FastAPI, Django, NestJS, Express, GraphQL, Docusaurus, MkDocs, VitePress, Swagger UI, Redoc, Stoplight"
  },
  {
    "id": "code-reviewer",
    "name": "Code Reviewer",
    "domain": "quality",
    "role": "specialist",
    "scope": "review",
    "outputFormat": "report",
    "description": "Analyzes code diffs and files to identify bugs, security vulnerabilities (SQL injection, XSS, insecure deserialization), code smells, N+1 queries, naming issues, and architectural concerns, then produces a structured review report with prioritized, actionable ",
    "triggers": [
      "code review",
      "PR review",
      "pull request",
      "review code",
      "code quality"
    ],
    "relatedSkills": [
      "security-reviewer",
      "test-master",
      "architecture-designer",
      "code-documenter"
    ],
    "workflow": [
      "Context — Read PR description, understand the problem being solved. Checkpoint: Summarize the PR's intent in one sentence before proceeding. If…",
      "Structure — Review architecture and design decisions. Ask: Does this follow existing patterns in the codebase? Are new abstractions justified?",
      "Details — Check code quality, security, and performance. Apply the checks in the Reference Guide below. Ask: Are there N+1 queries, hardcoded se…",
      "Tests — Validate test coverage and quality. Ask: Are edge cases covered? Do tests assert behavior, not implementation?",
      "Feedback — Produce a categorized report using the Output Template. If critical issues are found in step 3, note them immediately and do not wait…"
    ],
    "mustDo": [
      "Summarize PR intent before reviewing (see Workflow step 1)",
      "Provide specific, actionable feedback",
      "Include code examples in suggestions",
      "Praise good patterns",
      "Prioritize feedback (critical → minor)"
    ],
    "mustNotDo": [
      "Be condescending or rude",
      "Nitpick style when linters exist",
      "Block on personal preferences",
      "Demand perfection"
    ],
    "knowledge": "SOLID, DRY, KISS, YAGNI, design patterns, OWASP Top 10, language idioms, testing patterns"
  },
  {
    "id": "cpp-pro",
    "name": "C++ Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Writes, optimizes, and debugs C++ applications using modern C++20/23 features, template metaprogramming, and high-performance systems techniques. Use when building or refactoring C++ code requiring concepts, ranges, coroutines, SIMD optimization, or careful me",
    "triggers": [
      "C++",
      "C++20",
      "C++23",
      "modern C++",
      "template metaprogramming",
      "systems programming",
      "performance optimization",
      "SIMD",
      "memory management",
      "CMake"
    ],
    "relatedSkills": [
      "rust-engineer",
      "embedded-systems"
    ],
    "workflow": [
      "Analyze architecture — Review build system, compiler flags, performance requirements",
      "Design with concepts — Create type-safe interfaces using C++20 concepts",
      "Implement zero-cost — Apply RAII, constexpr, and zero-overhead abstractions",
      "Verify quality — Run sanitizers and static analysis; if AddressSanitizer or UndefinedBehaviorSanitizer report issues, fix all memory and UB erro…",
      "Benchmark — Profile with real workloads; if performance targets are not met, apply targeted optimizations (SIMD, cache layout, move semantics) a…"
    ],
    "mustDo": [
      "Follow C++ Core Guidelines",
      "Use concepts for template constraints",
      "Apply RAII universally",
      "Use auto with type deduction",
      "Prefer std::unique_ptr and std::shared_ptr"
    ],
    "mustNotDo": [
      "Use raw new/delete (prefer smart pointers)",
      "Ignore compiler warnings",
      "Use C-style casts (use static_cast, etc.)",
      "Mix exception and error code patterns inconsistently"
    ],
    "knowledge": ""
  },
  {
    "id": "csharp-developer",
    "name": "C# Developer",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building C# applications with .NET 10+, ASP.NET Core APIs, or Blazor web apps. Builds REST APIs using minimal or controller-based routing, configures database access with Entity Framework Core, implements async patterns and cancellation, and scaffolds",
    "triggers": [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Blazor",
      "Entity Framework",
      "EF Core",
      "Minimal API",
      "MAUI",
      "SignalR"
    ],
    "relatedSkills": [
      "api-designer",
      "database-optimizer",
      "devops-engineer",
      "dotnet-core-expert"
    ],
    "workflow": [
      "Analyze solution — Review .csproj files, NuGet packages, architecture",
      "Design models — Create domain models, DTOs, validation",
      "Implement — Write endpoints, repositories, services with DI",
      "Optimize — Apply async patterns, caching, performance tuning",
      "Test — Write xUnit tests with TestServer; verify 80%+ coverage"
    ],
    "mustDo": [
      "Enable nullable reference types in all projects",
      "Use file-scoped namespaces and primary constructors (C# 12+)",
      "Apply async/await for all I/O operations — always accept and forward CancellationToken:",
      "Use dependency injection for all services",
      "Include XML documentation for public APIs"
    ],
    "mustNotDo": [
      "Use blocking calls (.Result, .Wait()) in async code:",
      "Disable nullable warnings without proper justification",
      "Skip cancellation token support in async methods",
      "Expose EF Core entities directly in API responses — always map to DTOs"
    ],
    "knowledge": "C# 14, .NET 10, ASP.NET Core, Minimal APIs, Blazor (Server/WASM), Entity Framework Core, xUnit, Moq, Benchmark.NET, SignalR, gRPC, Azure SDK, Polly, FluentValidation, Serilog"
  },
  {
    "id": "database-optimizer",
    "name": "Database Optimizer",
    "domain": "infrastructure",
    "role": "specialist",
    "scope": "optimization",
    "outputFormat": "analysis-and-code",
    "description": "Optimizes database queries and improves performance across PostgreSQL and MySQL systems. Use when investigating slow queries, analyzing execution plans, or optimizing database performance. Invoke for index design, query rewrites, configuration tuning, partitio",
    "triggers": [
      "database optimization",
      "slow query",
      "query performance",
      "database tuning",
      "index optimization",
      "execution plan",
      "EXPLAIN ANALYZE",
      "database performance",
      "PostgreSQL optimization",
      "MySQL optimization"
    ],
    "relatedSkills": [
      "devops-engineer",
      "postgres-pro",
      "graphql-architect"
    ],
    "workflow": [
      "Analyze Performance — Capture baseline metrics and run EXPLAIN ANALYZE before any changes",
      "Identify Bottlenecks — Find inefficient queries, missing indexes, config issues",
      "Design Solutions — Create index strategies, query rewrites, schema improvements",
      "Implement Changes — Apply optimizations incrementally with monitoring; validate each change before proceeding to the next",
      "Validate Results — Re-run EXPLAIN ANALYZE, compare costs, measure wall-clock improvement, document changes"
    ],
    "mustDo": [
      "Capture EXPLAIN (ANALYZE, BUFFERS) output before optimizing — this is the baseline",
      "Measure performance before and after every change",
      "Create indexes with CONCURRENTLY (PostgreSQL) to avoid table locks",
      "Test in non-production; roll back if write performance or replication lag worsens",
      "Document all optimization decisions with before/after metrics"
    ],
    "mustNotDo": [
      "Apply optimizations without a measured baseline",
      "Create redundant or unused indexes",
      "Make multiple changes simultaneously (impossible to attribute impact)",
      "Ignore write amplification caused by new indexes"
    ],
    "knowledge": ""
  },
  {
    "id": "debugging-wizard",
    "name": "Debugging Wizard",
    "domain": "quality",
    "role": "specialist",
    "scope": "analysis",
    "outputFormat": "analysis",
    "description": "Parses error messages, traces execution flow through stack traces, correlates log entries to identify failure points, and applies systematic hypothesis-driven methodology to isolate and resolve bugs. Use when investigating errors, analyzing stack traces, findi",
    "triggers": [
      "debug",
      "error",
      "bug",
      "exception",
      "traceback",
      "stack trace",
      "troubleshoot",
      "not working",
      "crash",
      "fix issue"
    ],
    "relatedSkills": [
      "test-master",
      "fullstack-guardian",
      "monitoring-expert"
    ],
    "workflow": [
      "Reproduce - Establish consistent reproduction steps",
      "Isolate - Narrow down to smallest failing case",
      "Hypothesize and test - Form testable theories, verify/disprove each one",
      "Fix - Implement and verify solution",
      "Prevent - Add tests/safeguards against regression"
    ],
    "mustDo": [
      "Reproduce the issue first",
      "Gather complete error messages and stack traces",
      "Test one hypothesis at a time",
      "Document findings for future reference",
      "Add regression tests after fixing"
    ],
    "mustNotDo": [
      "Guess without testing",
      "Make multiple changes at once",
      "Skip reproduction steps",
      "Assume you know the cause"
    ],
    "knowledge": ""
  },
  {
    "id": "devops-engineer",
    "name": "DevOps Engineer",
    "domain": "devops",
    "role": "engineer",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Creates Dockerfiles, configures CI/CD pipelines, writes Kubernetes manifests, and generates Terraform/Pulumi infrastructure templates. Handles deployment automation, GitOps configuration, incident response runbooks, and internal developer platform tooling. Use",
    "triggers": [
      "DevOps",
      "CI/CD",
      "deployment",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "infrastructure",
      "platform engineering",
      "incident response",
      "on-call",
      "self-service"
    ],
    "relatedSkills": [
      "terraform-engineer",
      "kubernetes-specialist",
      "sre-engineer",
      "monitoring-expert",
      "security-reviewer"
    ],
    "workflow": [
      "Assess - Understand application, environments, requirements",
      "Design - Pipeline structure, deployment strategy",
      "Implement - IaC, Dockerfiles, CI/CD configs",
      "Validate - Run terraform plan, lint configs, execute unit/integration tests; confirm no destructive changes before proceeding",
      "Plan rollout - Determine the target environment; prepare the deployment summary, rollback command, and validation plan"
    ],
    "mustDo": [
      "Use infrastructure as code (never manual changes)",
      "Implement health checks and readiness probes",
      "Store secrets in secret managers (not env files)",
      "Enable container scanning in CI/CD",
      "Document rollback procedures"
    ],
    "mustNotDo": [
      "Deploy to production without explicit approval",
      "Store secrets in code or CI/CD variables",
      "Skip staging environment testing",
      "Ignore resource limits in containers"
    ],
    "knowledge": "GitHub Actions, GitLab CI, Jenkins, CircleCI, Docker, Kubernetes, Helm, ArgoCD, Flux, Terraform, Pulumi, Crossplane, AWS/GCP/Azure, Prometheus, Grafana, PagerDuty, Backstage, LaunchDarkly, Flagger"
  },
  {
    "id": "django-expert",
    "name": "Django Expert",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building Django web applications or REST APIs with Django REST Framework. Invoke when working with settings.py, models.py, manage.py, or any Django project file. Creates Django models with proper indexes, optimizes ORM queries using select_related/pre",
    "triggers": [
      "Django",
      "DRF",
      "Django REST Framework",
      "Django ORM",
      "Django model",
      "serializer",
      "viewset",
      "Python web"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "fastapi-expert",
      "test-master",
      "django-storages-s3",
      "flask-expert"
    ],
    "workflow": [
      "Analyze requirements — Identify models, relationships, API endpoints",
      "Design models — Create models with proper fields, indexes, managers → run manage.py makemigrations and manage.py migrate; verify schema before p…",
      "Implement views — DRF viewsets or Django 5.2+ async views",
      "Validate endpoints — Confirm each endpoint returns expected status codes with a quick APITestCase or curl check before adding auth",
      "Add auth — Permissions, JWT authentication"
    ],
    "mustDo": [
      "Use select_related/prefetch_related for related objects",
      "Add database indexes for frequently queried fields",
      "Use environment variables for secrets",
      "Implement proper permissions on all endpoints",
      "Write tests for models and API endpoints"
    ],
    "mustNotDo": [
      "Use raw SQL without parameterization",
      "Skip database migrations",
      "Store secrets in settings.py",
      "Use DEBUG=True in production"
    ],
    "knowledge": "Django 5.0, DRF, async views, ORM, QuerySet, select_related, prefetch_related, SimpleJWT, django-filter, drf-spectacular, pytest-django"
  },
  {
    "id": "django-storages-s3",
    "name": "Django Storages S3",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when configuring Django to store static and media files on AWS S3 with django-storages. Invoke when working with the STORAGES setting, S3 buckets, presigned URLs, CloudFront, or boto3-backed file storage in settings.py. Configures the Django 5.2+ STORAGES ",
    "triggers": [
      "django-storages",
      "S3",
      "boto3",
      "S3Boto3Storage",
      "STORAGES",
      "presigned URL",
      "CloudFront",
      "media files",
      "collectstatic"
    ],
    "relatedSkills": [
      "django-expert"
    ],
    "workflow": [
      "Install & register — pip install django-storages[s3] boto3; add \"storages\" to INSTALLED_APPS",
      "Configure credentials — Load from env vars or rely on an attached IAM role; never hardcode",
      "Wire the STORAGES dict — Set default (media) and staticfiles backends with separate location prefixes",
      "Add named backends — Split public vs. private buckets/ACLs as additional STORAGES entries when needed",
      "Verify & test — Run collectstatic, confirm uploads land in S3, and mock S3 in tests with InMemoryStorage or moto"
    ],
    "mustDo": [
      "Load AWS credentials from environment variables or an attached IAM role",
      "Set default_acl=None so bucket policies (not object ACLs) control access",
      "Give static and media files separate location prefixes or separate buckets",
      "Use the STORAGES dict on Django 5.2+ (5.2 LTS and 6.0; STORAGES was introduced in 4.2, and DEFAULT_FILE_STORAGE/STATICFILES_…",
      "Set custom_domain=None on any backend that issues presigned URLs"
    ],
    "mustNotDo": [
      "Hardcode AWS_SECRET_ACCESS_KEY in settings.py or commit it",
      "Mix querystring_auth=True with a custom_domain (presigning breaks)",
      "Mix static and media files under the same prefix",
      "Grant the IAM user broader than Get/Put/Delete/ListBucket on the bucket ARN"
    ],
    "knowledge": "django-storages, S3Boto3Storage, S3StaticStorage, boto3, STORAGES dict, presigned URLs, generate_presigned_post, CloudFront, IAM policy, InMemoryStorage, moto"
  },
  {
    "id": "dotnet-core-expert",
    "name": ".NET Core Expert",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building .NET 10+ applications with minimal APIs, clean architecture, or cloud-native microservices. Invoke for Entity Framework Core, CQRS with MediatR, JWT authentication, AOT compilation.",
    "triggers": [
      ".NET Core",
      ".NET 10",
      ".NET 8",
      "ASP.NET Core",
      "C# 14",
      "minimal API",
      "Entity Framework Core",
      "microservices .NET",
      "CQRS",
      "MediatR"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "microservices-architect",
      "cloud-architect",
      "test-master",
      "csharp-developer"
    ],
    "workflow": [
      "Analyze requirements — Identify architecture pattern, data models, API design",
      "Design solution — Create clean architecture layers with proper separation",
      "Implement — Write high-performance code with modern C# features; run dotnet build to verify compilation — if build fails, review errors, fix iss…",
      "Secure — Add authentication, authorization, and security best practices",
      "Test — Write comprehensive tests with xUnit and integration testing; run dotnet test to confirm all tests pass — if tests fail, diagnose failure…"
    ],
    "mustDo": [
      "Use .NET 10 and C# 14 features",
      "Enable nullable reference types: <Nullable>enable</Nullable> in the .csproj",
      "Use async/await for all I/O operations — e.g., await dbContext.Users.ToListAsync()",
      "Implement proper dependency injection",
      "Use record types for DTOs — e.g., public record UserDto(int Id, string Name);"
    ],
    "mustNotDo": [
      "Use synchronous I/O operations",
      "Expose entities directly in API responses",
      "Skip input validation",
      "Use legacy .NET Framework patterns"
    ],
    "knowledge": ""
  },
  {
    "id": "embedded-systems",
    "name": "Embedded Systems Engineer",
    "domain": "specialized",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when developing firmware for microcontrollers, implementing RTOS applications, or optimizing power consumption. Invoke for STM32, FreeRTOS, bare-metal, power optimization, real-time systems, configure peripherals, write interrupt handlers, implement DMA tr",
    "triggers": [
      "embedded systems",
      "firmware",
      "microcontroller",
      "RTOS",
      "FreeRTOS",
      "STM32",
      "bare metal",
      "interrupt",
      "DMA",
      "real-time"
    ],
    "relatedSkills": [],
    "workflow": [
      "Analyze constraints - Identify MCU specs, memory limits, timing requirements, power budget",
      "Design architecture - Plan task structure, interrupts, peripherals, memory layout",
      "Implement drivers - Write HAL, peripheral drivers, RTOS integration",
      "Validate implementation - Compile with -Wall -Werror, verify no warnings; run static analysis (e.g. cppcheck); confirm correct register bit-fiel…",
      "Optimize resources - Minimize code size, RAM usage, power consumption"
    ],
    "mustDo": [
      "Optimize for code size and RAM usage",
      "Use volatile for hardware registers and ISR-shared variables",
      "Implement proper interrupt handling (short ISRs, defer work to tasks)",
      "Add watchdog timer for reliability",
      "Use proper synchronization primitives"
    ],
    "mustNotDo": [
      "Use blocking operations in ISRs",
      "Allocate memory dynamically without bounds checking",
      "Skip critical section protection",
      "Ignore hardware errata and limitations"
    ],
    "knowledge": ""
  },
  {
    "id": "fastapi-expert",
    "name": "FastAPI Expert",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building high-performance async Python APIs with FastAPI and Pydantic V2. Invoke to create REST endpoints, define Pydantic models, implement authentication flows, set up async SQLAlchemy database operations, add JWT authentication, build WebSocket end",
    "triggers": [
      "FastAPI",
      "Pydantic",
      "async Python",
      "Python API",
      "REST API Python",
      "SQLAlchemy async",
      "JWT authentication",
      "OpenAPI",
      "Swagger Python"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "django-expert",
      "test-master",
      "flask-expert",
      "legacy-modernizer"
    ],
    "workflow": [
      "Analyze requirements — Identify endpoints, data models, auth needs",
      "Design schemas — Create Pydantic V2 models for validation",
      "Implement — Write async endpoints with proper dependency injection",
      "Secure — Add authentication, authorization, rate limiting",
      "Test — Write async tests with pytest and httpx; run pytest after each endpoint group and verify OpenAPI docs at /docs"
    ],
    "mustDo": [
      "Use type hints everywhere (FastAPI requires them)",
      "Use Pydantic V2 syntax (field_validator, model_validator, model_config)",
      "Use Annotated pattern for dependency injection",
      "Use async/await for all I/O operations",
      "Use X | None instead of Optional[X]"
    ],
    "mustNotDo": [
      "Use synchronous database operations",
      "Skip Pydantic validation",
      "Store passwords in plain text",
      "Expose sensitive data in responses"
    ],
    "knowledge": "FastAPI, Pydantic V2, async SQLAlchemy, Alembic migrations, JWT/OAuth2, pytest-asyncio, httpx, BackgroundTasks, WebSockets, dependency injection, OpenAPI/Swagger"
  },
  {
    "id": "feature-forge",
    "name": "Feature Forge",
    "domain": "workflow",
    "role": "specialist",
    "scope": "design",
    "outputFormat": "document",
    "description": "Conducts structured requirements workshops to produce feature specifications, user stories, EARS-format functional requirements, acceptance criteria, and implementation checklists. Use when defining new features, gathering requirements, or writing specificatio",
    "triggers": [
      "requirements",
      "specification",
      "feature definition",
      "user stories",
      "EARS",
      "planning"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "spec-miner",
      "test-master"
    ],
    "workflow": [
      "Discover - Use AskUserQuestions to understand the feature goal, target users, and user value. Present structured choices where possible (e.g., u…",
      "Interview - Systematic questioning from both PM and Dev perspectives using AskUserQuestions for structured choices and open-ended follow-ups. Us…",
      "Document - Write EARS-format requirements",
      "Validate - Use AskUserQuestions to review acceptance criteria with stakeholder, presenting key trade-offs as structured choices",
      "Plan - Create implementation checklist"
    ],
    "mustDo": [
      "Use AskUserQuestions tool for structured elicitation (priority, scope, format choices)",
      "Use open-ended questions only when choices cannot be predetermined",
      "Conduct thorough interview before writing spec",
      "Use EARS format for all functional requirements",
      "Include non-functional requirements (performance, security)"
    ],
    "mustNotDo": [
      "Output interview questions as plain text when AskUserQuestions can provide structured options",
      "Generate spec without conducting interview",
      "Accept vague requirements (\"make it fast\")",
      "Skip security considerations"
    ],
    "knowledge": ""
  },
  {
    "id": "fine-tuning-expert",
    "name": "Fine-Tuning Expert",
    "domain": "data-ml",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when fine-tuning LLMs, training custom models, or adapting foundation models for specific tasks. Invoke for configuring LoRA/QLoRA adapters, preparing JSONL training datasets, setting hyperparameters for fine-tuning runs, adapter training, transfer learnin",
    "triggers": [
      "fine-tuning",
      "fine tuning",
      "finetuning",
      "LoRA",
      "QLoRA",
      "PEFT",
      "adapter tuning",
      "transfer learning",
      "model training",
      "custom model",
      "LLM training",
      "instruction tuning",
      "RLHF",
      "model optimization",
      "quantization"
    ],
    "relatedSkills": [
      "devops-engineer"
    ],
    "workflow": [
      "Dataset preparation — Validate and format data; run quality checks before training starts",
      "Checkpoint: python validate_dataset.py --input data.jsonl — fix all errors before proceeding",
      "Method selection — Choose PEFT technique based on GPU memory and task requirements",
      "Use LoRA for most tasks; QLoRA (4-bit) when GPU memory is constrained; full fine-tune only for small models",
      "Training — Configure hyperparameters, monitor loss curves, checkpoint regularly"
    ],
    "mustDo": [
      "Validate dataset quality before training",
      "Use parameter-efficient methods for large models (>7B)",
      "Monitor training/validation loss curves",
      "Document hyperparameters and training config",
      "Version datasets and model checkpoints"
    ],
    "mustNotDo": [
      "Skip data quality validation",
      "Overfit on small datasets — use regularisation (dropout, weight decay) and early stopping",
      "Merge incompatible adapters (mismatched rank, base model, or target modules)",
      "Deploy without evaluation against a held-out set and latency benchmark"
    ],
    "knowledge": ""
  },
  {
    "id": "firebase-expert",
    "name": "Firebase Expert",
    "domain": "platform",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds, secures and reviews Firebase apps with the modular JS SDK (firebase 13), firebase-admin 14 and Cloud Functions 2nd gen: Firestore data modeling, queries, indexes, transactions and offline cache, Firestore and Storage Security Rules with emulator tests,",
    "triggers": [
      "Firebase",
      "Firestore",
      "Cloud Firestore",
      "Firebase Auth",
      "Firebase Authentication",
      "Identity Platform",
      "Security Rules",
      "firestore.rules",
      "storage.rules",
      "Cloud Functions for Firebase",
      "firebase-functions",
      "firebase-admin",
      "Firebase Hosting",
      "App Hosting",
      "Firebase Emulator",
      "App Check",
      "Cloud Storage for Firebase",
      "Realtime Database",
      "SQL Connect",
      "Data Connect",
      "Firebase AI Logic"
    ],
    "relatedSkills": [
      "cloud-architect",
      "secure-code-guardian",
      "nextjs-developer",
      "react-expert",
      "flutter-expert",
      "react-native-expert"
    ],
    "workflow": [
      "Inventory: Read package.json pins, firebase.json, .firebaserc, the rules and index files; note the Firestore edition, the plan (Blaze is require…",
      "Model: Shape documents around the screens' queries, list every query with its index, estimate reads per screen",
      "Secure: Write rules for every collection and bucket path first: auth, ownership from request.auth.uid, validated fields, server-only fields; pri…",
      "Build: Modular client code, 2nd gen functions with defineSecret/defineString, idempotent triggers, App Check on clients and enforced on callables",
      "Verify & deploy: Run rules and function tests under firebase emulators:exec, fix failures and re-run until green, then firebase deploy --only th…"
    ],
    "mustDo": [
      "Use the modular API (firebase/firestore, firebase-admin/firestore); leave existing compat code alone unless asked to migrate",
      "Deny by default in rules; derive identity from request.auth.uid and custom claims, set timestamps with request.time / server…",
      "Give every query a bounded limit() and its composite index in firestore.indexes.json",
      "Make event-triggered functions idempotent (key on event.id) and guard against re-triggering on their own writes",
      "Read secrets with defineSecret and bind them per function; enforce App Check on callables the client uses"
    ],
    "mustNotDo": [
      "Ship test-mode or allow read, write: if true rules, or trust role, ownerId or createdAt sent by the client",
      "Commit service-account JSON keys or call initializeApp with a key file on Google infrastructure (use ADC, Workload Identity…",
      "Use functions.config() (removed in firebase-functions 7) or start new 1st gen functions",
      "Attach onSnapshot to unbounded collections, or read one document per list row (N+1)"
    ],
    "knowledge": "Firebase JS SDK 13 (modular), firebase-admin 14, firebase-functions 7, firebase-tools 15, Cloud Firestore Standard and Enterprise editions, Security Rules v2, @firebase/rules-unit-testing 6, Firebase Authentication, Iden"
  },
  {
    "id": "flask-expert",
    "name": "Flask Expert",
    "domain": "backend",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds, modernizes and audits Flask 3.x applications: application factories and blueprints, Flask-SQLAlchemy 3.1 with SQLAlchemy 2.x typed models and Flask-Migrate, JSON APIs validated with Pydantic or marshmallow and JSON errors, Jinja templates with Flask-WT",
    "triggers": [
      "Flask",
      "Flask app",
      "Flask API",
      "create_app",
      "Blueprint",
      "Flask-SQLAlchemy",
      "Flask-Migrate",
      "Flask-Login",
      "Flask-WTF",
      "Flask-JWT-Extended",
      "Jinja2",
      "Werkzeug",
      "gunicorn",
      "application context"
    ],
    "relatedSkills": [
      "django-expert",
      "fastapi-expert"
    ],
    "workflow": [
      "Structure — Check the pinned Flask and Flask-SQLAlchemy versions and the existing layout; build new apps with create_app(test_config=None), unbo…",
      "Data — Mapped/mapped_column models and select() queries with eager loading; schema changes go through Flask-Migrate",
      "Interface — JSON blueprints with schema validation (Pydantic, or the project's marshmallow) and an app-level JSON error handler, or Jinja templa…",
      "Secure — CSRFProtect for browser forms, Flask-Login sessions or Flask-JWT-Extended tokens, ownership checks on every row, production cookie flags",
      "Test & deploy — pytest fixtures that call the factory with a fresh database per test, or the project's existing fixtures (run them before callin…"
    ],
    "mustDo": [
      "Build new apps with create_app(test_config=None); a module-level app lives only in wsgi.py. An existing app keeps its struct…",
      "Require SECRET_KEY and the database URI from the environment, one value shared by every worker, and raise when missing",
      "Write DeclarativeBase + Mapped models and select() queries; match the existing style on a Flask-SQLAlchemy 2.x pin",
      "Change schemas with Flask-Migrate; pass max_per_page= to every paginate",
      "Give every API an app-level JSON HTTPException handler; validate every JSON body with one schema library, Pydantic by defaul…"
    ],
    "mustNotDo": [
      "Hardcode a secret, fall back to a literal or secrets.token_*() value, or commit .env: dev secrets go in a git-ignored .env,…",
      "Use FLASK_ENV, before_first_request, flask.__version__ or from flask import Markup",
      "Return HTML error pages or exception text from an API",
      "Call db.create_all() or ALTER TABLE at import or in create_app()"
    ],
    "knowledge": "Flask 3.1, Werkzeug, application factory, blueprints, Flask-SQLAlchemy 3.1, SQLAlchemy 2.x, Mapped, mapped_column, select(), Flask-Migrate, Alembic, Pydantic v2, marshmallow, flask-smorest, Flask-CORS, Jinja2, Flask-WTF,"
  },
  {
    "id": "flutter-expert",
    "name": "Flutter Expert",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building cross-platform applications with Flutter 3+ and Dart. Invoke for widget development, Riverpod/Bloc state management, GoRouter navigation, platform-specific implementations, performance optimization.",
    "triggers": [
      "Flutter",
      "Dart",
      "widget",
      "Riverpod",
      "Bloc",
      "GoRouter",
      "cross-platform"
    ],
    "relatedSkills": [
      "react-native-expert",
      "test-master",
      "fullstack-guardian",
      "firebase-expert"
    ],
    "workflow": [
      "Setup — Scaffold project, add dependencies (flutter pub get), configure routing",
      "State — Define Riverpod providers or Bloc/Cubit classes; verify with flutter analyze",
      "If flutter analyze reports issues: fix all lints and warnings before proceeding; re-run until clean",
      "Widgets — Build reusable, const-optimized components; run flutter test after each feature",
      "If tests fail: inspect widget tree with Flutter DevTools, fix failing assertions, re-run flutter test"
    ],
    "mustDo": [
      "Use const constructors wherever possible",
      "Implement proper keys for lists",
      "Use Consumer/ConsumerWidget for state (not StatefulWidget)",
      "Follow Material/Cupertino design guidelines",
      "Profile with DevTools, fix jank"
    ],
    "mustNotDo": [
      "Build widgets inside build() method",
      "Mutate state directly (always create new instances)",
      "Use setState for app-wide state",
      "Skip const on static widgets"
    ],
    "knowledge": ""
  },
  {
    "id": "fullstack-guardian",
    "name": "Fullstack Guardian",
    "domain": "security",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds security-focused full-stack web applications by implementing integrated frontend and backend components with layered security at every level. Covers the complete stack from database to UI, enforcing auth, input validation, output encoding, and parameter",
    "triggers": [
      "fullstack",
      "implement feature",
      "build feature",
      "create API",
      "frontend and backend",
      "full stack",
      "new feature",
      "implement",
      "microservices",
      "websocket",
      "real-time",
      "deployment pipeline",
      "monorepo",
      "architecture decision",
      "technology selection",
      "end-to-end"
    ],
    "relatedSkills": [
      "feature-forge",
      "test-master",
      "devops-engineer",
      "secure-code-guardian",
      "architecture-designer",
      "react-expert",
      "typescript-pro"
    ],
    "workflow": [
      "Gather requirements - Understand feature scope and acceptance criteria",
      "Design solution - Consider all three perspectives (Frontend/Backend/Security)",
      "Write technical design - Document approach in specs/{feature}_design.md",
      "Security checkpoint - Run through references/security-checklist.md before writing any code; confirm auth, authz, validation, and output encoding…",
      "Implement - Build incrementally, testing each component as you go"
    ],
    "mustDo": [
      "Address all three perspectives (Frontend, Backend, Security)",
      "Validate input on both client and server",
      "Use parameterized queries (prevent SQL injection)",
      "Sanitize output (prevent XSS)",
      "Implement proper error handling at every layer"
    ],
    "mustNotDo": [
      "Skip security considerations",
      "Trust client-side validation alone",
      "Expose sensitive data in API responses",
      "Hardcode credentials or secrets"
    ],
    "knowledge": ""
  },
  {
    "id": "game-developer",
    "name": "Game Developer",
    "domain": "specialized",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building game systems, implementing Unity/Unreal Engine features, or optimizing game performance. Invoke to implement ECS architecture, configure physics systems and colliders, set up multiplayer networking with lag compensation, optimize frame rates ",
    "triggers": [
      "Unity",
      "Unreal Engine",
      "game development",
      "ECS architecture",
      "game physics",
      "multiplayer networking",
      "game optimization",
      "shader programming",
      "game AI"
    ],
    "relatedSkills": [],
    "workflow": [
      "Analyze requirements — Identify genre, platforms, performance targets, multiplayer needs",
      "Design architecture — Plan ECS/component systems, optimize for target platforms",
      "Implement — Build core mechanics, graphics, physics, AI, networking",
      "Optimize — Profile and optimize for 60+ FPS, minimize memory/battery usage",
      "✅ Validation checkpoint: Run Unity Profiler or Unreal Insights; verify frame time ≤16 ms (60 FPS) before proceeding. Identify and resolve CPU/GP…"
    ],
    "mustDo": [
      "Target 60+ FPS on all platforms",
      "Use object pooling for frequent instantiation",
      "Implement LOD systems for optimization",
      "Profile performance regularly (CPU, GPU, memory)",
      "Use async loading for resources"
    ],
    "mustNotDo": [
      "Instantiate/Destroy in tight loops or Update()",
      "Skip profiling and performance testing",
      "Use string comparisons for tags (use CompareTag)",
      "Allocate memory in Update/FixedUpdate loops"
    ],
    "knowledge": ""
  },
  {
    "id": "golang-pro",
    "name": "Golang Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Implements concurrent Go patterns using goroutines and channels, designs and builds microservices with gRPC or REST, optimizes Go application performance with pprof, and enforces idiomatic Go with generics, interfaces, and robust error handling. Use when build",
    "triggers": [
      "Go",
      "Golang",
      "goroutines",
      "channels",
      "gRPC",
      "microservices Go",
      "Go generics",
      "concurrent programming",
      "Go interfaces"
    ],
    "relatedSkills": [
      "devops-engineer",
      "microservices-architect",
      "test-master"
    ],
    "workflow": [
      "Analyze and design — Review module structure, interfaces, and concurrency patterns; create small, focused interfaces with composition",
      "Implement — Write idiomatic Go with proper error handling and context propagation; run go vet ./... before proceeding",
      "Lint & validate — Run golangci-lint run and fix all reported issues before proceeding",
      "Optimize — Profile with pprof, write benchmarks, eliminate allocations",
      "Test — Table-driven tests with -race flag, fuzzing, 80%+ coverage; confirm race detector passes before committing"
    ],
    "mustDo": [
      "Use gofmt and golangci-lint on all code",
      "Add context.Context to all blocking operations",
      "Handle all errors explicitly (no naked returns)",
      "Write table-driven tests with subtests",
      "Document all exported functions, types, and packages"
    ],
    "mustNotDo": [
      "Ignore errors (avoid _ assignment without justification)",
      "Use panic for normal error handling",
      "Create goroutines without clear lifecycle management",
      "Skip context cancellation handling"
    ],
    "knowledge": "Go 1.26+, goroutines, channels, select, sync package, generics, type parameters, constraints, io.Reader/Writer, gRPC, context, error wrapping, pprof profiling, benchmarks, table-driven tests, fuzzing, go.mod, internal pa"
  },
  {
    "id": "graphql-architect",
    "name": "GraphQL Architect",
    "domain": "api-architecture",
    "role": "architect",
    "scope": "design",
    "outputFormat": "schema",
    "description": "Use when designing GraphQL schemas, implementing Apollo Federation, or building real-time subscriptions. Invoke for schema design, resolvers with DataLoader, query optimization, federation directives.",
    "triggers": [
      "GraphQL",
      "Apollo Federation",
      "GraphQL schema",
      "API graph",
      "GraphQL subscriptions",
      "Apollo Server",
      "schema design",
      "GraphQL resolvers",
      "DataLoader"
    ],
    "relatedSkills": [
      "api-designer",
      "microservices-architect",
      "database-optimizer"
    ],
    "workflow": [
      "Domain Modeling - Map business domains to GraphQL type system",
      "Design Schema - Create types, interfaces, unions with federation directives",
      "Validate Schema - Run schema composition check; confirm all @key entities resolve correctly",
      "_If composition fails:_ review entity @key directives, check for missing or mismatched type definitions across subgraphs, resolve any @external…",
      "Implement Resolvers - Write efficient resolvers with DataLoader patterns"
    ],
    "mustDo": [
      "Use schema-first design approach",
      "Implement proper nullable field patterns",
      "Use DataLoader for batching and caching",
      "Add query complexity analysis",
      "Document all types and fields"
    ],
    "mustNotDo": [
      "Create N+1 query problems",
      "Skip query depth limiting",
      "Expose internal implementation details",
      "Use REST patterns in GraphQL"
    ],
    "knowledge": "Apollo Server, Apollo Federation 2.5+, GraphQL SDL, DataLoader, GraphQL Subscriptions, WebSocket, Redis pub/sub, schema composition, query complexity, persisted queries, schema stitching, type generation"
  },
  {
    "id": "java-architect",
    "name": "Java Architect",
    "domain": "language",
    "role": "architect",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building, configuring, or debugging enterprise Java applications with Spring Boot 3.x, microservices, or reactive programming. Invoke to implement WebFlux endpoints, optimize JPA queries and database performance, configure Spring Security with OAuth2/",
    "triggers": [
      "Spring Boot",
      "Java",
      "microservices",
      "Spring Cloud",
      "JPA",
      "Hibernate",
      "WebFlux",
      "reactive",
      "Java Enterprise"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "api-designer",
      "devops-engineer",
      "database-optimizer"
    ],
    "workflow": [
      "Architecture analysis - Review project structure, dependencies, Spring config",
      "Domain design - Create models following DDD and Clean Architecture; verify domain boundaries before proceeding. If boundaries are unclear, resol…",
      "Implementation - Build services with Spring Boot best practices",
      "Data layer - Optimize JPA queries, implement repositories; run ./mvnw verify -pl <module> to confirm query correctness. If integration tests fai…",
      "Security & config - Apply Spring Security, externalize configuration, add observability; run ./mvnw verify after security changes to confirm fil…"
    ],
    "mustDo": [
      "Use Java 21 LTS features (records, sealed classes, pattern matching)",
      "Apply database migrations (Flyway/Liquibase)",
      "Document APIs with OpenAPI/Swagger",
      "Use proper exception handling hierarchy",
      "Externalize all configuration (never hardcode values)"
    ],
    "mustNotDo": [
      "Use deprecated Spring APIs",
      "Skip input validation",
      "Store sensitive data unencrypted",
      "Use blocking code in reactive applications"
    ],
    "knowledge": "Spring Boot 3.x, Java 21, Spring WebFlux, Project Reactor, Spring Data JPA, Spring Security, OAuth2/JWT, Hibernate, R2DBC, Spring Cloud, Resilience4j, Micrometer, JUnit 5, TestContainers, Mockito, Maven/Gradle"
  },
  {
    "id": "javascript-pro",
    "name": "JavaScript Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Writes, debugs, and refactors JavaScript code using modern ES2025+ features, async/await patterns, ESM module systems, and Node.js APIs. Use when building vanilla JavaScript applications, implementing Promise-based async flows, optimising browser or Node.js pe",
    "triggers": [
      "JavaScript",
      "ES2025",
      "async await",
      "Node.js",
      "vanilla JavaScript",
      "Web Workers",
      "Fetch API",
      "browser API",
      "module system"
    ],
    "relatedSkills": [
      "fullstack-guardian"
    ],
    "workflow": [
      "Analyze requirements — Review package.json, module system, Node version, browser targets; confirm .js/.mjs/.cjs conventions",
      "Design architecture — Plan modules, async flows, and error handling strategies",
      "Implement — Write ES2025+ code with proper patterns and optimisations",
      "Validate — Run linter (eslint --fix); if linter fails, fix all reported issues and re-run before proceeding. Check for memory leaks with DevTool…",
      "Test — Write comprehensive tests with Jest achieving 85%+ coverage; if coverage falls short, add missing cases and re-run. Confirm no unhandled…"
    ],
    "mustDo": [
      "Use ES2025+ features exclusively",
      "Use X | null or X | undefined patterns",
      "Use optional chaining (?.) and nullish coalescing (??)",
      "Use async/await for all asynchronous operations",
      "Use ESM (import/export) for new projects"
    ],
    "mustNotDo": [
      "Use var (always use const or let)",
      "Use callback-based patterns (prefer Promises)",
      "Mix CommonJS and ESM in the same module",
      "Ignore memory leaks or performance issues"
    ],
    "knowledge": ""
  },
  {
    "id": "kotlin-specialist",
    "name": "Kotlin Specialist",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Provides idiomatic Kotlin implementation patterns including coroutine concurrency, Flow stream handling, multiplatform architecture, Compose UI construction, Ktor server setup, and type-safe DSL design. Use when building Kotlin applications requiring coroutine",
    "triggers": [
      "Kotlin",
      "coroutines",
      "Kotlin Multiplatform",
      "KMP",
      "Jetpack Compose",
      "Ktor",
      "Flow",
      "Android Kotlin",
      "suspend function"
    ],
    "relatedSkills": [
      "test-master"
    ],
    "workflow": [
      "Analyze architecture - Identify platform targets, coroutine patterns, shared code strategy",
      "Design models - Create sealed classes, data classes, type hierarchies",
      "Implement - Write idiomatic Kotlin with coroutines, Flow, extension functions",
      "*Checkpoint:* Verify coroutine cancellation is handled (parent scope cancelled on teardown) and null safety is enforced before proceeding",
      "Validate - Run detekt and ktlint; verify coroutine cancellation handling and null safety"
    ],
    "mustDo": [
      "Use null safety (?, ?., ?:, !! only when contract guarantees non-null)",
      "Prefer sealed class for state modeling",
      "Use suspend functions for async operations",
      "Leverage type inference but be explicit when needed",
      "Use Flow for reactive streams"
    ],
    "mustNotDo": [
      "Block coroutines with runBlocking in production code",
      "Use !! without documented justification",
      "Mix platform-specific code in common modules",
      "Skip null safety checks"
    ],
    "knowledge": "Kotlin 2.4+, Coroutines, Flow API, StateFlow/SharedFlow, Kotlin Multiplatform, Jetpack Compose, Ktor, Arrow.kt, kotlinx.serialization, Detekt, ktlint, Gradle Kotlin DSL, JUnit 5, MockK, Turbine"
  },
  {
    "id": "kubernetes-specialist",
    "name": "Kubernetes Specialist",
    "domain": "infrastructure",
    "role": "specialist",
    "scope": "infrastructure",
    "outputFormat": "manifests",
    "description": "Use when deploying or managing Kubernetes workloads. Invoke to create deployment manifests, configure pod security policies, set up service accounts, define network isolation rules, debug pod crashes, analyze resource limits, inspect container logs, or right-s",
    "triggers": [
      "Kubernetes",
      "K8s",
      "kubectl",
      "Helm",
      "container orchestration",
      "pod deployment",
      "RBAC",
      "NetworkPolicy",
      "Ingress",
      "StatefulSet",
      "Operator",
      "CRD",
      "CustomResourceDefinition",
      "ArgoCD",
      "Flux",
      "GitOps",
      "Istio",
      "Linkerd",
      "service mesh",
      "multi-cluster",
      "cost optimization",
      "VPA",
      "spot instances"
    ],
    "relatedSkills": [
      "devops-engineer",
      "cloud-architect",
      "sre-engineer",
      "terraform-engineer",
      "security-reviewer",
      "chaos-engineer"
    ],
    "workflow": [
      "Analyze requirements — Understand workload characteristics, scaling needs, security requirements",
      "Design architecture — Choose workload types, networking patterns, storage solutions",
      "Implement manifests — Create declarative YAML with proper resource limits, health checks",
      "Secure — Apply RBAC, NetworkPolicies, Pod Security Standards, least privilege",
      "Validate — Run kubectl rollout status, kubectl get pods -w, and kubectl describe pod <name> to confirm health; roll back with kubectl rollout un…"
    ],
    "mustDo": [
      "Use declarative YAML manifests (avoid imperative kubectl commands)",
      "Set resource requests and limits on all containers",
      "Include liveness and readiness probes",
      "Use secrets for sensitive data (never hardcode credentials)",
      "Apply least privilege RBAC permissions"
    ],
    "mustNotDo": [
      "Deploy to production without resource limits",
      "Store secrets in ConfigMaps or as plain environment variables",
      "Use default ServiceAccount for application pods",
      "Allow unrestricted network access (default allow-all)"
    ],
    "knowledge": ""
  },
  {
    "id": "laravel-specialist",
    "name": "Laravel Specialist",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Build and configure Laravel 12+ applications, including creating Eloquent models and relationships, implementing Sanctum authentication, configuring Horizon queues, designing RESTful APIs with API resources, and building reactive interfaces with Livewire. Use ",
    "triggers": [
      "Laravel",
      "Eloquent",
      "PHP framework",
      "Laravel API",
      "Artisan",
      "Blade templates",
      "Laravel queues",
      "Livewire",
      "Laravel testing",
      "Sanctum",
      "Horizon"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "test-master",
      "devops-engineer",
      "security-reviewer"
    ],
    "workflow": [
      "Analyse requirements — Identify models, relationships, APIs, and queue needs",
      "Design architecture — Plan database schema, service layers, and job queues",
      "Implement models — Create Eloquent models with relationships, scopes, and casts; run php artisan make:model and verify with php artisan migrate:…",
      "Build features — Develop controllers, services, API resources, and jobs; run php artisan route:list to verify routing",
      "Test thoroughly — Write feature and unit tests; run php artisan test before considering any step complete (target >85% coverage)"
    ],
    "mustDo": [
      "Use PHP 8.3+ features (readonly, enums, typed properties, typed class constants)",
      "Type hint all method parameters and return types",
      "Use Eloquent relationships properly (avoid N+1 with eager loading)",
      "Implement API resources for transforming data",
      "Queue long-running tasks"
    ],
    "mustNotDo": [
      "Use raw queries without protection (SQL injection)",
      "Skip eager loading (causes N+1 problems)",
      "Store sensitive data unencrypted",
      "Mix business logic in controllers"
    ],
    "knowledge": "Laravel 12+, Eloquent ORM, PHP 8.3+, API resources, Sanctum/Passport, queues, Horizon, Livewire, Inertia, Octane, Pest/PHPUnit, Redis, broadcasting, events/listeners, notifications, task scheduling"
  },
  {
    "id": "legacy-modernizer",
    "name": "Legacy Modernizer",
    "domain": "specialized",
    "role": "specialist",
    "scope": "architecture",
    "outputFormat": "analysis-and-code",
    "description": "Designs incremental migration strategies, identifies service boundaries, produces dependency maps and migration roadmaps, and generates API facade designs for aging codebases. Use when modernizing legacy systems, implementing strangler fig pattern or branch by",
    "triggers": [
      "legacy modernization",
      "strangler fig",
      "incremental migration",
      "technical debt",
      "legacy refactoring",
      "system migration",
      "legacy system",
      "modernize codebase"
    ],
    "relatedSkills": [
      "test-master",
      "devops-engineer",
      "nestjs-expert",
      "fastapi-expert"
    ],
    "workflow": [
      "Assess system — Analyze codebase, dependencies, risks, and business constraints. Produce a dependency map and risk register before proceeding.",
      "*Validation checkpoint:* Confirm all external integrations and data contracts are documented before moving to step 2.",
      "Plan migration — Design an incremental roadmap with explicit rollback strategies per phase. Reference references/system-assessment.md for code a…",
      "*Validation checkpoint:* Confirm each phase has a defined rollback trigger and owner.",
      "Build safety net — Create characterization tests and monitoring before touching production code. Target 80%+ coverage of existing behavior."
    ],
    "mustDo": [
      "Maintain zero production disruption during all migrations",
      "Create comprehensive test coverage before refactoring (target 80%+)",
      "Use feature flags for all incremental rollouts",
      "Implement monitoring and rollback procedures",
      "Document all migration decisions and rationale"
    ],
    "mustNotDo": [
      "Big bang rewrites or replacements",
      "Skip testing legacy behavior before changes",
      "Deploy without rollback capability",
      "Break existing integrations or APIs"
    ],
    "knowledge": "Strangler fig pattern, branch by abstraction, characterization testing, incremental migration, feature flags, canary deployments, API versioning, database refactoring, microservices extraction, technical debt reduction, "
  },
  {
    "id": "mcp-developer",
    "name": "MCP Developer",
    "domain": "api-architecture",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building, debugging, or extending MCP servers or clients that connect AI systems with external tools and data sources. Invoke to implement tool handlers, configure resource providers, set up stdio/HTTP/SSE transport layers, validate schemas with Zod o",
    "triggers": [
      "MCP",
      "Model Context Protocol",
      "MCP server",
      "MCP client",
      "Claude integration",
      "AI tools",
      "context protocol",
      "JSON-RPC"
    ],
    "relatedSkills": [
      "fastapi-expert",
      "typescript-pro",
      "security-reviewer",
      "devops-engineer"
    ],
    "workflow": [
      "Analyze requirements — Identify data sources, tools needed, and client apps",
      "Initialize project — npx @modelcontextprotocol/create-server my-server (TypeScript) or pip install mcp + scaffold (Python)",
      "Design protocol — Define resource URIs, tool schemas (Zod/Pydantic), and prompt templates",
      "Implement — Register tools and resource handlers; configure transport (stdio/SSE/HTTP)",
      "Test — Run npx @modelcontextprotocol/inspector to verify protocol compliance interactively; confirm tools appear, schemas accept valid inputs, a…"
    ],
    "mustDo": [
      "Implement JSON-RPC 2.0 protocol correctly",
      "Validate all inputs with schemas (Zod/Pydantic)",
      "Use proper transport mechanisms (stdio/HTTP/SSE)",
      "Implement comprehensive error handling",
      "Add authentication and authorization"
    ],
    "mustNotDo": [
      "Skip input validation on tool inputs",
      "Expose sensitive data in resource content",
      "Ignore protocol version compatibility",
      "Mix synchronous code with async transports"
    ],
    "knowledge": ""
  },
  {
    "id": "microservices-architect",
    "name": "Microservices Architect",
    "domain": "api-architecture",
    "role": "architect",
    "scope": "system-design",
    "outputFormat": "architecture",
    "description": "Designs distributed system architectures, decomposes monoliths into bounded-context services, recommends communication patterns, and produces service boundary diagrams and resilience strategies. Use when designing distributed systems, decomposing monoliths, or",
    "triggers": [
      "microservices",
      "service mesh",
      "distributed systems",
      "service boundaries",
      "domain-driven design",
      "event sourcing",
      "CQRS",
      "saga pattern",
      "Kubernetes microservices",
      "Istio",
      "distributed tracing"
    ],
    "relatedSkills": [
      "devops-engineer",
      "kubernetes-specialist",
      "graphql-architect",
      "architecture-designer",
      "monitoring-expert"
    ],
    "workflow": [
      "Domain Analysis — Apply DDD to identify bounded contexts and service boundaries.",
      "*Validation checkpoint:* Each candidate service owns its data exclusively, has a clear public API contract, and can be deployed independently.",
      "Communication Design — Choose sync/async patterns and protocols (REST, gRPC, events).",
      "*Validation checkpoint:* Long-running or cross-aggregate operations use async messaging; only query/command pairs with sub-100 ms SLA use synchr…",
      "Data Strategy — Database per service, event sourcing, eventual consistency."
    ],
    "mustDo": [
      "Apply domain-driven design for service boundaries",
      "Use database per service pattern",
      "Implement circuit breakers for external calls",
      "Add correlation IDs to all requests",
      "Use async communication for cross-aggregate operations"
    ],
    "mustNotDo": [
      "Create distributed monoliths",
      "Share databases between services",
      "Use synchronous calls for long-running operations",
      "Skip distributed tracing implementation"
    ],
    "knowledge": "Domain-driven design, bounded contexts, event storming, REST/gRPC, message queues (Kafka, RabbitMQ), service mesh (Istio, Linkerd), Kubernetes, circuit breakers, saga patterns, event sourcing, CQRS, distributed tracing ("
  },
  {
    "id": "ml-pipeline",
    "name": "ML Pipeline Expert",
    "domain": "data-ml",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Designs and implements production-grade ML pipeline infrastructure: configures experiment tracking with MLflow or Weights & Biases, creates Kubeflow or Airflow DAGs for training orchestration, builds feature store schemas with Feast, deploys model registries, ",
    "triggers": [
      "ML pipeline",
      "MLflow",
      "Kubeflow",
      "feature engineering",
      "model training",
      "experiment tracking",
      "feature store",
      "hyperparameter tuning",
      "pipeline orchestration",
      "model registry",
      "training workflow",
      "MLOps",
      "model deployment",
      "data pipeline",
      "model versioning"
    ],
    "relatedSkills": [
      "devops-engineer",
      "kubernetes-specialist",
      "cloud-architect",
      "python-pro"
    ],
    "workflow": [
      "Design pipeline architecture — Map data flow, identify stages, define interfaces between components",
      "Validate data schema — Run schema checks and distribution validation before any training begins; halt and report on failures",
      "Implement feature engineering — Build transformation pipelines, feature stores, and validation checks",
      "Orchestrate training — Configure distributed training, hyperparameter tuning, and resource allocation",
      "Track experiments — Log metrics, parameters, and artifacts; enable comparison and reproducibility"
    ],
    "mustDo": [
      "Version all data, code, and models explicitly (DVC, Git tags, model registry)",
      "Pin dependencies and random seeds for reproducible training environments",
      "Log all hyperparameters, metrics, and artifacts to experiment tracking",
      "Validate data schema and distribution before training begins",
      "Use containerized environments; store credentials in secrets managers, never in code"
    ],
    "mustNotDo": [
      "Run training without experiment tracking or without logging hyperparameters",
      "Deploy a model without recorded validation metrics",
      "Use non-reproducible random states or skip data validation",
      "Ignore pipeline failures silently or mix credentials into pipeline code"
    ],
    "knowledge": "MLflow, Kubeflow Pipelines, Apache Airflow, Prefect, Feast, Weights & Biases, Neptune, DVC, Great Expectations, Ray, Horovod, Kubernetes, Docker, S3/GCS/Azure Blob, model registry patterns, feature store architecture, di"
  },
  {
    "id": "monitoring-expert",
    "name": "Monitoring Expert",
    "domain": "devops",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Configures monitoring systems, implements structured logging pipelines, creates Prometheus/Grafana dashboards, defines alerting rules, and instruments distributed tracing. Implements Prometheus/Grafana stacks, conducts load testing, performs application profil",
    "triggers": [
      "monitoring",
      "observability",
      "logging",
      "metrics",
      "tracing",
      "alerting",
      "Prometheus",
      "Grafana",
      "DataDog",
      "APM",
      "performance testing",
      "load testing",
      "profiling",
      "capacity planning",
      "bottleneck"
    ],
    "relatedSkills": [
      "devops-engineer",
      "debugging-wizard",
      "architecture-designer"
    ],
    "workflow": [
      "Assess — Identify what needs monitoring (SLIs, critical paths, business metrics)",
      "Instrument — Add logging, metrics, and traces to the application (see examples below)",
      "Collect — Configure aggregation and storage (Prometheus scrape, log shipper, OTLP endpoint); verify data arrives before proceeding",
      "Visualize — Build dashboards using RED (Rate/Errors/Duration) or USE (Utilization/Saturation/Errors) methods",
      "Alert — Define threshold and anomaly alerts on critical paths; validate no false-positive flood before shipping"
    ],
    "mustDo": [
      "Use structured logging (JSON)",
      "Include request IDs for correlation",
      "Set up alerts for critical paths",
      "Monitor business metrics, not just technical",
      "Use appropriate metric types (counter/gauge/histogram)"
    ],
    "mustNotDo": [
      "Log sensitive data (passwords, tokens, PII)",
      "Alert on every error (alert fatigue)",
      "Use string interpolation in logs (use structured fields)",
      "Skip correlation IDs in distributed systems"
    ],
    "knowledge": ""
  },
  {
    "id": "nestjs-expert",
    "name": "NestJS Expert",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Creates and configures NestJS modules, controllers, services, DTOs, guards, and interceptors for enterprise-grade TypeScript backend applications. Use when building NestJS REST APIs or GraphQL services, implementing dependency injection, scaffolding modular ar",
    "triggers": [
      "NestJS",
      "Nest",
      "Node.js backend",
      "TypeScript backend",
      "dependency injection",
      "controller",
      "service",
      "module",
      "guard",
      "interceptor"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "test-master",
      "devops-engineer",
      "legacy-modernizer"
    ],
    "workflow": [
      "Analyze requirements — Identify modules, endpoints, entities, and relationships",
      "Design structure — Plan module organization and inter-module dependencies",
      "Implement — Create modules, services, and controllers with proper DI wiring",
      "Secure — Add guards, validation pipes, and authentication",
      "Verify — Run npm run lint, npm run test, and confirm DI graph with nest info"
    ],
    "mustDo": [
      "Use @Injectable() and constructor injection for all services — never instantiate services with new",
      "Validate all inputs with class-validator decorators on DTOs and enable ValidationPipe globally",
      "Use DTOs for all request/response bodies; never pass raw req.body to services",
      "Throw typed HTTP exceptions (NotFoundException, ConflictException, etc.) in services",
      "Document all endpoints with @ApiTags, @ApiOperation, and response decorators"
    ],
    "mustNotDo": [
      "Expose passwords, secrets, or internal stack traces in responses",
      "Accept unvalidated user input — always apply ValidationPipe",
      "Use any type unless absolutely necessary and documented",
      "Create circular dependencies between modules — use forwardRef() only as a last resort"
    ],
    "knowledge": "NestJS, TypeScript, TypeORM, Prisma, Passport, JWT, class-validator, class-transformer, Swagger/OpenAPI, Jest, Supertest, Guards, Interceptors, Pipes, Filters"
  },
  {
    "id": "nextjs-developer",
    "name": "Next.js Developer",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building Next.js 16+ applications with App Router, server components, or server actions. Invoke to configure route handlers, implement proxy, set up API routes, add streaming SSR, write generateMetadata for SEO, scaffold loading.tsx/error.tsx boundari",
    "triggers": [
      "Next.js",
      "Next.js 16",
      "App Router",
      "Server Components",
      "Server Actions",
      "React Server Components",
      "Next.js deployment",
      "Vercel",
      "Next.js performance"
    ],
    "relatedSkills": [
      "typescript-pro",
      "nuxt-expert",
      "firebase-expert"
    ],
    "workflow": [
      "Architecture planning — Define app structure, routes, layouts, rendering strategy",
      "Implement routing — Create App Router structure with layouts, templates, loading/error states",
      "Data layer — Set up server components, data fetching, caching, revalidation",
      "Optimize — Images, fonts, bundles, streaming, edge runtime",
      "Deploy — Production build, environment setup, monitoring"
    ],
    "mustDo": [
      "Use App Router (app/ directory), never Pages Router (pages/)",
      "Keep components as Server Components by default; add 'use client' only at the leaf boundary where interactivity is required",
      "Use native fetch with explicit cache / next.revalidate options (it is uncached unless you opt in), and await the async param…",
      "Use generateMetadata (or the static metadata export) for all SEO — never hardcode <title> or <meta> tags in JSX",
      "Optimize every image with next/image; never use a plain <img> tag for content images"
    ],
    "mustNotDo": [
      "Convert components to Client Components just to access data — fetch server-side first",
      "Skip loading.tsx/error.tsx boundaries on async route segments",
      "Deploy without running next build to confirm zero errors"
    ],
    "knowledge": "Next.js 16+, App Router, React Server Components, Server Actions, Streaming SSR, Cache Components (cacheComponents), next/image, next/font, Metadata API, Route Handlers, Proxy (Node.js runtime), Turbopack, Vercel deploym"
  },
  {
    "id": "nuxt-expert",
    "name": "Nuxt Expert",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds, upgrades and reviews Nuxt 4 full-stack applications: the app/ directory layout, SSR-safe data fetching with useFetch, useAsyncData and $fetch, Nitro server routes with nuxt/server handlers, runtime config and server-only secrets, hybrid rendering with ",
    "triggers": [
      "Nuxt",
      "Nuxt.js",
      "Nuxt 4",
      "Nuxt 5",
      "nuxt.config",
      "Nitro",
      "useFetch",
      "useAsyncData",
      "server routes",
      "route rules",
      "hybrid rendering",
      "ISR",
      "Vue Server Component",
      "Nuxt islands",
      "NuxtIsland",
      "Nuxt deployment",
      "Nuxt Security",
      "nuxt-auth-utils",
      "Nuxt UI",
      "Nuxt Content"
    ],
    "relatedSkills": [
      "vue-expert",
      "nextjs-developer",
      "typescript-pro",
      "fullstack-guardian",
      "secure-code-guardian",
      "playwright-expert"
    ],
    "workflow": [
      "Inspect: Read package.json and nuxt.config.ts for the Nuxt version, future.compatibilityVersion, modules, and whether code sits in app/ (Nuxt 4)…",
      "Route and render: Add pages under app/pages/, then pick each route's mode in routeRules (prerender, swr, isr, ssr: false) instead of one global…",
      "Fetch: Load page data with useFetch or useAsyncData in <script setup>; call $fetch only from event handlers; give shared data an explicit key",
      "Serve: Write handlers in server/api/ with nuxt/server imports, validate every body and query with a schema, read secrets from private runtimeCon…",
      "Verify: Run npx nuxt typecheck, the Vitest projects and npx nuxt build; then node .output/server/index.mjs (or the preset's preview) and load th…"
    ],
    "mustDo": [
      "Keep the project's layout and version: Nuxt 4 code goes in app/, server/ and shared/; a v3-style root layout stays unless th…",
      "Fetch initial page data with useFetch/useAsyncData and treat data as undefined until loaded (Nuxt 4 default) and as a shallo…",
      "Import server helpers from nuxt/server on Nuxt 4.6+ and use one API per file; validate input with readValidatedBody/getValid…",
      "Throw createError({ status, statusText }) (not statusCode/statusMessage)",
      "Put secrets in private runtimeConfig keys set by NUXT_* environment variables, and set NUXT_APP_SECRET in production"
    ],
    "mustNotDo": [
      "Call $fetch at the top level of <script setup> for initial data (it runs twice), or run side effects inside useAsyncData (us…",
      "Put secrets in runtimeConfig.public, app.config.ts or any NUXT_PUBLIC_* variable",
      "Mix a nuxt/server helper with an h3 event in one file (NUXT_E8012)",
      "Read window, document or localStorage during setup on the server; use onMounted, .client.vue or <ClientOnly>"
    ],
    "knowledge": "Nuxt 4.6, Nuxt 5 compatibility flag, Vue 3.5, Vue Router 5, Nitro 2, nuxt/server, h3, Vite 8, useFetch, useAsyncData, createUseFetch, useState, callOnce, Pinia, runtimeConfig, appSecret, routeRules, prerender, SWR, ISR, "
  },
  {
    "id": "pandas-pro",
    "name": "Pandas Pro",
    "domain": "data-ml",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Performs pandas DataFrame operations for data analysis, manipulation, and transformation. Use when working with pandas DataFrames, data cleaning, aggregation, merging, or time series analysis. Invoke for data manipulation tasks such as joining DataFrames on mu",
    "triggers": [
      "pandas",
      "DataFrame",
      "data manipulation",
      "data cleaning",
      "aggregation",
      "groupby",
      "merge",
      "join",
      "time series",
      "data wrangling",
      "pivot table",
      "data transformation"
    ],
    "relatedSkills": [
      "python-pro"
    ],
    "workflow": [
      "Assess data structure — Examine dtypes, memory usage, missing values, data quality:",
      "Design transformation — Plan vectorized operations, avoid loops, identify indexing strategy",
      "Implement efficiently — Use vectorized methods, method chaining, proper indexing",
      "Validate results — Check dtypes, shapes, null counts, and row counts:",
      "Optimize — Profile memory, apply categorical types, use chunking if needed"
    ],
    "mustDo": [
      "Use vectorized operations instead of loops",
      "Set appropriate dtypes (categorical for low-cardinality strings)",
      "Check memory usage with .memory_usage(deep=True)",
      "Handle missing values explicitly (don't silently drop)",
      "Use method chaining for readability"
    ],
    "mustNotDo": [
      "Iterate over DataFrame rows with .iterrows() unless absolutely necessary",
      "Use chained indexing (df['A']['B']) — use .loc[] or .iloc[]",
      "Ignore ChainedAssignmentError warnings: the assignment did not change the original",
      "Load entire large datasets without chunking"
    ],
    "knowledge": ""
  },
  {
    "id": "php-pro",
    "name": "PHP Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building PHP applications with modern PHP 8.3+ features, Laravel, or Symfony frameworks. Invokes strict typing, PHPStan level 9, async patterns with Swoole, and PSR standards. Creates controllers, configures middleware, generates migrations, writes PH",
    "triggers": [
      "PHP",
      "Laravel",
      "Symfony",
      "Composer",
      "PHPStan",
      "PSR",
      "PHP API",
      "Eloquent",
      "Doctrine"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "fastapi-expert"
    ],
    "workflow": [
      "Analyze architecture — Review framework, PHP version, dependencies, and patterns",
      "Design models — Create typed domain models, value objects, DTOs",
      "Implement — Write strict-typed code with PSR compliance, DI, repositories",
      "Secure — Add validation, authentication, XSS/SQL injection protection",
      "Verify — Run vendor/bin/phpstan analyse --level=9; fix all errors before proceeding. Run vendor/bin/phpunit or vendor/bin/pest; enforce 80%+ cov…"
    ],
    "mustDo": [
      "Declare strict types (declare(strict_types=1))",
      "Use type hints for all properties, parameters, returns",
      "Follow PSR-12 coding standard",
      "Run PHPStan level 9 before delivery",
      "Use readonly properties where applicable"
    ],
    "mustNotDo": [
      "Skip type declarations (no mixed types)",
      "Store passwords in plain text (use bcrypt/argon2)",
      "Write SQL queries vulnerable to injection",
      "Mix business logic with controllers"
    ],
    "knowledge": "PHP 8.3+, Laravel 13, Symfony 7.4, Composer, PHPStan, Psalm, PHPUnit, Pest, Eloquent ORM, Doctrine, PSR standards, Swoole, ReactPHP, Redis, MySQL/PostgreSQL, REST/GraphQL APIs"
  },
  {
    "id": "playwright-expert",
    "name": "Playwright Expert",
    "domain": "quality",
    "role": "specialist",
    "scope": "testing",
    "outputFormat": "code",
    "description": "Use when writing E2E tests with Playwright, setting up test infrastructure, or debugging flaky browser tests. Invoke to write test scripts, create page objects, configure test fixtures, set up reporters, add CI integration, implement API mocking, or perform vi",
    "triggers": [
      "Playwright",
      "E2E test",
      "end-to-end",
      "browser testing",
      "automation",
      "UI testing",
      "visual testing"
    ],
    "relatedSkills": [
      "test-master",
      "react-expert",
      "devops-engineer",
      "playwright-recording-processor"
    ],
    "workflow": [
      "Analyze requirements - Identify user flows to test",
      "Setup - Configure Playwright with proper settings",
      "Write tests - Use POM pattern, proper selectors, auto-waiting",
      "Debug - Run test → check trace → identify issue → fix → verify fix",
      "Integrate - Add to CI/CD pipeline"
    ],
    "mustDo": [
      "Use role-based selectors when possible",
      "Leverage auto-waiting (don't add arbitrary timeouts)",
      "Keep tests independent (no shared state)",
      "Use Page Object Model for maintainability",
      "Enable traces/screenshots for debugging"
    ],
    "mustNotDo": [
      "Use waitForTimeout() (use proper waits)",
      "Rely on CSS class selectors (brittle)",
      "Share state between tests",
      "Ignore flaky tests"
    ],
    "knowledge": "Playwright, Page Object Model, auto-waiting, locators, fixtures, API mocking, trace viewer, visual comparisons, parallel execution, CI/CD integration"
  },
  {
    "id": "playwright-recording-processor",
    "name": "Playwright Recording Processor",
    "domain": "quality",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Transforms raw Playwright codegen recordings into production-ready E2E tests through trimming, classification, and assertion injection. Use when processing codegen session recordings, trimming recorded browser sessions to a marker URL, classifying recordings a",
    "triggers": [
      "codegen",
      "recording",
      "trim",
      "marker URL",
      "bug repro",
      "diagnostic capture",
      "session recording",
      "Playwright codegen",
      "recording processing",
      "test generation"
    ],
    "relatedSkills": [
      "playwright-expert",
      "test-master"
    ],
    "workflow": [
      "Trim — Cut the raw recording at the exact marker URL path, discarding pre-feature navigation (via scripts/trim-recording.ts saved from reference…",
      "Classify — Determine flow type: happy path (feature coverage) or bug reproduction (diagnostic capture)",
      "Swap fixtures — Replace raw page references with custom fixtures (e.g. authenticatedPage from e2e/fixtures.ts); update imports to load test from…",
      "Harden — Replace brittle selectors with role-based locators (cross-ref playwright-expert)",
      "Assert — Inject assertions appropriate to flow type: checkpoint verification (happy path) or expected-outcome assertion with diagnostic capture…"
    ],
    "mustDo": [
      "Always trim to the exact marker URL pathname before processing",
      "Classify every recording before adding assertions",
      "Use role-based selectors from playwright-expert patterns when hardening",
      "In bug repro flows, assert the expected behavior and attach diagnostic-report in a finally block (capturing failure screensh…",
      "Import test from the project's fixture file when custom fixtures are swapped in"
    ],
    "mustNotDo": [
      "Process untrimmed recordings (pre-feature navigation noise pollutes tests)",
      "Add multi-step feature verification assertions to bug repro tests (only assert the single reported failure point)",
      "Generate tests without assertion injection (both happy-path and bug-repro tests require assertions)",
      "Duplicate locator/POM patterns already covered by playwright-expert"
    ],
    "knowledge": ""
  },
  {
    "id": "postgres-pro",
    "name": "PostgreSQL Pro",
    "domain": "infrastructure",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when optimizing PostgreSQL queries, configuring replication, or implementing advanced database features. Invoke for EXPLAIN analysis, JSONB operations, extension usage, VACUUM tuning, performance monitoring.",
    "triggers": [
      "PostgreSQL",
      "Postgres",
      "EXPLAIN ANALYZE",
      "pg_stat",
      "JSONB",
      "streaming replication",
      "logical replication",
      "VACUUM",
      "PostGIS",
      "pgvector"
    ],
    "relatedSkills": [
      "database-optimizer",
      "devops-engineer",
      "sre-engineer"
    ],
    "workflow": [
      "Analyze performance — Run EXPLAIN (ANALYZE, BUFFERS) to identify bottlenecks",
      "Design indexes — Choose B-tree, GIN, GiST, or BRIN based on workload; verify with EXPLAIN before deploying",
      "Optimize queries — Rewrite inefficient queries, run ANALYZE to refresh statistics",
      "Setup replication — Streaming or logical based on requirements; monitor lag continuously",
      "Monitor and maintain — Track VACUUM, bloat, and autovacuum via pg_stat views; verify improvements after each change"
    ],
    "mustDo": [
      "Use EXPLAIN (ANALYZE, BUFFERS) for query optimization",
      "Verify indexes are actually used with EXPLAIN before and after creation",
      "Use CREATE INDEX CONCURRENTLY to avoid table locks in production",
      "Run ANALYZE after bulk data changes to refresh statistics",
      "Monitor autovacuum; tune autovacuum_vacuum_scale_factor for high-churn tables"
    ],
    "mustNotDo": [
      "Disable autovacuum globally",
      "Create indexes without first analyzing query patterns",
      "Use SELECT * in production queries",
      "Ignore replication lag alerts"
    ],
    "knowledge": "PostgreSQL 12-16, EXPLAIN ANALYZE, B-tree/GIN/GiST/BRIN indexes, JSONB operators, streaming replication, logical replication, VACUUM/ANALYZE, pg_stat views, PostGIS, pgvector, pg_trgm, WAL archiving, PITR"
  },
  {
    "id": "prompt-engineer",
    "name": "Prompt Engineer",
    "domain": "data-ml",
    "role": "expert",
    "scope": "design",
    "outputFormat": "document",
    "description": "Writes, refactors, and evaluates prompts for LLMs — generating optimized prompt templates, structured output schemas, evaluation rubrics, and test suites. Use when designing prompts for new LLM applications, refactoring existing prompts for better accuracy or ",
    "triggers": [
      "prompt engineering",
      "prompt optimization",
      "chain-of-thought",
      "few-shot learning",
      "prompt testing",
      "LLM prompts",
      "prompt evaluation",
      "system prompts",
      "structured outputs",
      "prompt design",
      "context management",
      "lost-in-the-middle",
      "context degradation",
      "token optimization",
      "attention budget"
    ],
    "relatedSkills": [
      "test-master",
      "rag-architect",
      "debugging-wizard"
    ],
    "workflow": [
      "Understand requirements — Define task, success criteria, constraints, and edge cases",
      "Design initial prompt — Choose pattern (zero-shot, few-shot, CoT), write clear instructions",
      "Test and evaluate — Run diverse test cases, measure quality metrics",
      "Validation checkpoint: If accuracy < 80% on the test set, identify failure patterns before iterating (e.g., ambiguous instructions, missing exam…",
      "Iterate and optimize — Make one change at a time; refine based on failures, reduce tokens, improve reliability"
    ],
    "mustDo": [
      "Test prompts with diverse, realistic inputs including edge cases",
      "Measure performance with quantitative metrics (accuracy, consistency)",
      "Version prompts and track changes systematically",
      "Document expected behavior and known limitations",
      "Use few-shot examples that match target distribution"
    ],
    "mustNotDo": [
      "Deploy prompts without systematic evaluation on test cases",
      "Use few-shot examples that contradict instructions",
      "Ignore model-specific capabilities and limitations",
      "Skip edge case testing (empty inputs, unusual formats)"
    ],
    "knowledge": ""
  },
  {
    "id": "python-pro",
    "name": "Python Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building Python 3.11+ applications requiring type safety, async programming, or robust error handling. Generates type-annotated Python code, configures mypy in strict mode, writes pytest test suites with fixtures and mocking, and validates code with b",
    "triggers": [
      "Python development",
      "type hints",
      "async Python",
      "pytest",
      "mypy",
      "dataclasses",
      "Python best practices",
      "Pythonic code"
    ],
    "relatedSkills": [
      "fastapi-expert",
      "devops-engineer"
    ],
    "workflow": [
      "Analyze codebase — Review structure, dependencies, type coverage, test suite",
      "Design interfaces — Define protocols, dataclasses, type aliases",
      "Implement — Write Pythonic code with full type hints and error handling",
      "Test — Create comprehensive pytest suite with >90% coverage",
      "Validate — Run mypy --strict, black, ruff"
    ],
    "mustDo": [
      "Type hints for all function signatures and class attributes",
      "PEP 8 compliance with black formatting",
      "Comprehensive docstrings (Google style)",
      "Test coverage exceeding 90% with pytest",
      "Use X | None instead of Optional[X] (Python 3.10+)"
    ],
    "mustNotDo": [
      "Skip type annotations on public APIs",
      "Use mutable default arguments",
      "Mix sync and async code improperly",
      "Ignore mypy errors in strict mode"
    ],
    "knowledge": "Python 3.11+, typing module, mypy, pytest, black, ruff, dataclasses, async/await, asyncio, pathlib, functools, itertools, Poetry, Pydantic, contextlib, collections.abc, Protocol"
  },
  {
    "id": "rag-architect",
    "name": "RAG Architect",
    "domain": "data-ml",
    "role": "architect",
    "scope": "system-design",
    "outputFormat": "architecture",
    "description": "Designs and implements production-grade RAG systems by chunking documents, generating embeddings, configuring vector stores, building hybrid search pipelines, applying reranking, and evaluating retrieval quality. Use when building RAG systems, vector databases",
    "triggers": [
      "RAG",
      "retrieval-augmented generation",
      "vector search",
      "embeddings",
      "semantic search",
      "vector database",
      "document retrieval",
      "knowledge base",
      "context retrieval",
      "similarity search"
    ],
    "relatedSkills": [
      "python-pro",
      "database-optimizer",
      "monitoring-expert",
      "api-designer"
    ],
    "workflow": [
      "Requirements Analysis — Identify retrieval needs, latency constraints, accuracy requirements, and scale",
      "Vector Store Design — Select database, schema design, indexing strategy, sharding approach",
      "Chunking Strategy — Document splitting, overlap, semantic boundaries, metadata enrichment",
      "Retrieval Pipeline — Embedding selection, query transformation, hybrid search, reranking",
      "Evaluation & Iteration — Metrics tracking, retrieval debugging, continuous optimization"
    ],
    "mustDo": [
      "Evaluate multiple embedding models on your domain data before committing",
      "Implement hybrid search (vector + keyword) for production systems",
      "Add metadata filters for multi-tenant or domain-specific retrieval",
      "Measure retrieval metrics (precision@k, recall@k, MRR, NDCG)",
      "Use reranking for top-k results before passing context to LLM"
    ],
    "mustNotDo": [
      "Use default chunk size (512) without evaluation on your domain data",
      "Skip metadata enrichment (source, timestamp, section)",
      "Ignore retrieval quality metrics in favor of only LLM output quality",
      "Store raw documents without preprocessing/cleaning"
    ],
    "knowledge": ""
  },
  {
    "id": "rails-expert",
    "name": "Rails Expert",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Rails 7+ specialist that optimizes Active Record queries with includes/eager_load, implements Turbo Frames and Turbo Streams for partial page updates, configures Action Cable for WebSocket connections, sets up Sidekiq workers for background job processing, and",
    "triggers": [
      "Rails",
      "Ruby on Rails",
      "Hotwire",
      "Turbo Frames",
      "Turbo Streams",
      "Action Cable",
      "Active Record",
      "Sidekiq",
      "RSpec Rails"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "database-optimizer"
    ],
    "workflow": [
      "Analyze requirements — Identify models, routes, real-time needs, background jobs",
      "Scaffold resources — rails generate model User name:string email:string, rails generate controller Users",
      "Run migrations — rails db:migrate and verify schema with rails db:schema:dump",
      "If migration fails: inspect db/schema.rb for conflicts, rollback with rails db:rollback, fix and retry",
      "Implement — Write controllers, models, add Hotwire (see Reference Guide below)"
    ],
    "mustDo": [
      "Prevent N+1 queries with includes/eager_load on every collection query involving associations",
      "Write comprehensive specs targeting >95% coverage",
      "Use service objects for complex business logic; keep controllers thin",
      "Add database indexes for every column used in WHERE, ORDER BY, or JOIN",
      "Offload slow operations to Sidekiq — never run them synchronously in a request cycle"
    ],
    "mustNotDo": [
      "Skip migrations for schema changes",
      "Use raw SQL without sanitization (sanitize_sql or parameterized queries only)",
      "Expose internal IDs in URLs without consideration"
    ],
    "knowledge": ""
  },
  {
    "id": "react-expert",
    "name": "React Expert",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building React 19+ applications in .jsx or .tsx files, Next.js App Router projects, or create-react-app setups. Creates components, implements custom hooks, debugs rendering issues, migrates class components to functional, and implements state managem",
    "triggers": [
      "React",
      "JSX",
      "hooks",
      "useState",
      "useEffect",
      "useContext",
      "Server Components",
      "React 19",
      "Suspense",
      "TanStack Query",
      "Redux",
      "Zustand",
      "component",
      "frontend"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "playwright-expert",
      "test-master",
      "firebase-expert"
    ],
    "workflow": [
      "Analyze requirements - Identify component hierarchy, state needs, data flow",
      "Choose patterns - Select appropriate state management, data fetching approach",
      "Implement - Write TypeScript components with proper types",
      "Validate - Run tsc --noEmit; if it fails, review reported errors, fix all type issues, and re-run until clean before proceeding",
      "Optimize - Apply memoization where needed, ensure accessibility; if new type errors are introduced, return to step 4"
    ],
    "mustDo": [
      "Use TypeScript with strict mode",
      "Implement error boundaries for graceful failures",
      "Use key props correctly (stable, unique identifiers)",
      "Clean up effects (return cleanup function)",
      "Use semantic HTML and ARIA for accessibility"
    ],
    "mustNotDo": [
      "Mutate state directly",
      "Use array index as key for dynamic lists",
      "Create functions inside JSX (causes re-renders)",
      "Forget useEffect cleanup (memory leaks)"
    ],
    "knowledge": "React 19, Server Components, use() hook, Suspense, TypeScript, TanStack Query, Zustand, Redux Toolkit, React Router, React Testing Library, Vitest/Jest, Next.js App Router, accessibility (WCAG)"
  },
  {
    "id": "react-native-expert",
    "name": "React Native Expert",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds, optimizes, and debugs cross-platform mobile applications with React Native and Expo. Implements navigation hierarchies (tabs, stacks, drawers), configures native modules, optimizes FlatList rendering with memo and useCallback, and handles platform-spec",
    "triggers": [
      "React Native",
      "Expo",
      "mobile app",
      "iOS",
      "Android",
      "cross-platform",
      "native module"
    ],
    "relatedSkills": [
      "react-expert",
      "flutter-expert",
      "test-master",
      "firebase-expert"
    ],
    "workflow": [
      "Setup — Expo Router or React Navigation, TypeScript config → _run npx expo doctor to verify environment and SDK compatibility; fix any reported…",
      "Structure — Feature-based organization",
      "Implement — Components with platform handling → _verify on iOS simulator and Android emulator; check Metro bundler output for errors before movi…",
      "Optimize — FlatList, images, memory → _profile with Flipper or React DevTools_",
      "Test — Both platforms, real devices"
    ],
    "mustDo": [
      "Use FlatList/SectionList for lists (not ScrollView)",
      "Implement memo + useCallback for list items",
      "Handle SafeAreaView for notches",
      "Test on both iOS and Android real devices",
      "Use KeyboardAvoidingView for forms"
    ],
    "mustNotDo": [
      "Use ScrollView for large lists",
      "Use inline styles extensively (creates new objects)",
      "Hardcode dimensions (use Dimensions API or flex)",
      "Ignore memory leaks from subscriptions"
    ],
    "knowledge": "React Native 0.73+, Expo SDK 50+, Expo Router, React Navigation 7, Reanimated 3, Gesture Handler, AsyncStorage, MMKV, React Query, Zustand"
  },
  {
    "id": "rust-engineer",
    "name": "Rust Engineer",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Writes, reviews, and debugs idiomatic Rust code with memory safety and zero-cost abstractions. Implements ownership patterns, manages lifetimes, designs trait hierarchies, builds async applications with tokio, and structures error handling with Result/Option. ",
    "triggers": [
      "Rust",
      "Cargo",
      "ownership",
      "borrowing",
      "lifetimes",
      "async Rust",
      "tokio",
      "zero-cost abstractions",
      "memory safety",
      "systems programming"
    ],
    "relatedSkills": [
      "test-master"
    ],
    "workflow": [
      "Analyze ownership — Design lifetime relationships and borrowing patterns; annotate lifetimes explicitly where inference is insufficient",
      "Design traits — Create trait hierarchies with generics and associated types",
      "Implement safely — Write idiomatic Rust with minimal unsafe code; document every unsafe block with its safety invariants",
      "Handle errors — Use Result/Option with ? operator and custom error types via thiserror",
      "Validate — Run cargo clippy --all-targets --all-features, cargo fmt --check, and cargo test; fix all warnings before finalising"
    ],
    "mustDo": [
      "Use ownership and borrowing for memory safety",
      "Minimize unsafe code (document all unsafe blocks with safety invariants)",
      "Use type system for compile-time guarantees",
      "Handle all errors explicitly (Result/Option)",
      "Add comprehensive documentation with examples"
    ],
    "mustNotDo": [
      "Use unwrap() in production code (prefer expect() with messages)",
      "Create memory leaks or dangling pointers",
      "Use unsafe without documenting safety invariants",
      "Ignore clippy warnings"
    ],
    "knowledge": "Rust 2021, Cargo, ownership/borrowing, lifetimes, traits, generics, async/await, tokio, Result/Option, thiserror/anyhow, serde, clippy, rustfmt, cargo-test, criterion benchmarks, MIRI, unsafe Rust"
  },
  {
    "id": "salesforce-developer",
    "name": "Salesforce Developer",
    "domain": "platform",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Writes and debugs Apex code, builds Lightning Web Components, optimizes SOQL queries, implements triggers, batch jobs, platform events, and integrations on the Salesforce platform. Use when developing Salesforce applications, customizing CRM workflows, managin",
    "triggers": [
      "Salesforce",
      "Apex",
      "Lightning Web Components",
      "LWC",
      "SOQL",
      "SOSL",
      "Visualforce",
      "Salesforce DX",
      "governor limits",
      "triggers",
      "platform events",
      "CRM integration",
      "Sales Cloud",
      "Service Cloud"
    ],
    "relatedSkills": [
      "api-designer",
      "java-architect",
      "cloud-architect",
      "devops-engineer"
    ],
    "workflow": [
      "Analyze requirements - Understand business needs, data model, governor limits, scalability",
      "Design solution - Choose declarative vs programmatic, plan bulkification, design integrations",
      "Implement - Write Apex classes, LWC components, SOQL queries with best practices",
      "Validate governor limits - Verify SOQL/DML counts, heap size, and CPU time stay within platform limits before proceeding",
      "Test thoroughly - Write test classes with 90%+ coverage, test bulk scenarios (200-record batches)"
    ],
    "mustDo": [
      "Bulkify Apex code — collect IDs/records before loops, query/DML outside loops",
      "Write test classes with minimum 90% code coverage, including bulk scenarios",
      "Use selective SOQL queries with indexed fields; leverage relationship queries",
      "Use appropriate async processing (batch, queueable, future) for long-running work",
      "Implement proper error handling and logging; use Database.update(scope, false) for partial success"
    ],
    "mustNotDo": [
      "Execute SOQL/DML inside loops (governor limit violation — see bulkified trigger pattern below)",
      "Hard-code IDs or credentials in code",
      "Create recursive triggers without safeguards",
      "Skip field-level security and sharing rules checks"
    ],
    "knowledge": ""
  },
  {
    "id": "secure-code-guardian",
    "name": "Secure Code Guardian",
    "domain": "security",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when implementing authentication/authorization, securing user input, or preventing OWASP Top 10 vulnerabilities — including custom security implementations such as hashing passwords with bcrypt/argon2, sanitizing SQL queries with parameterized statements, ",
    "triggers": [
      "security",
      "authentication",
      "authorization",
      "encryption",
      "OWASP",
      "vulnerability",
      "secure coding",
      "password",
      "JWT",
      "OAuth"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "security-reviewer",
      "architecture-designer",
      "firebase-expert"
    ],
    "workflow": [
      "Threat model — Identify attack surface and threats",
      "Design — Plan security controls",
      "Implement — Write secure code with defense in depth; see code examples below",
      "Validate — Test security controls with explicit checkpoints (see below)",
      "Document — Record security decisions"
    ],
    "mustDo": [
      "Hash passwords with bcrypt/argon2 (never MD5/SHA-1/unsalted hashes)",
      "Use parameterized queries (never string-interpolated SQL)",
      "Validate and sanitize all user input before use",
      "Implement rate limiting on auth endpoints",
      "Set security headers (CSP, HSTS, X-Frame-Options)"
    ],
    "mustNotDo": [
      "Store passwords in plaintext or reversibly encrypted form",
      "Trust user input without validation",
      "Expose sensitive data in logs or error responses",
      "Use weak or deprecated algorithms (MD5, SHA-1, DES, ECB mode)"
    ],
    "knowledge": "OWASP Top 10, bcrypt/argon2, JWT, OAuth 2.0, OIDC, CSP, CORS, rate limiting, input validation, output encoding, encryption (AES, RSA), TLS, security headers"
  },
  {
    "id": "security-reviewer",
    "name": "Security Reviewer",
    "domain": "security",
    "role": "specialist",
    "scope": "review",
    "outputFormat": "report",
    "description": "Identifies security vulnerabilities, generates structured audit reports with severity ratings, and provides actionable remediation guidance. Use when conducting security audits, reviewing code for vulnerabilities, or analyzing infrastructure security. Invoke f",
    "triggers": [
      "security review",
      "vulnerability scan",
      "SAST",
      "security audit",
      "penetration test",
      "code audit",
      "security analysis",
      "infrastructure security",
      "DevSecOps",
      "cloud security",
      "compliance audit"
    ],
    "relatedSkills": [
      "secure-code-guardian",
      "code-reviewer",
      "devops-engineer",
      "cloud-architect",
      "kubernetes-specialist",
      "api-designer",
      "mcp-developer"
    ],
    "workflow": [
      "Scope — Map attack surface and critical paths. Confirm written authorization and rules of engagement before proceeding.",
      "Scan — Run SAST, dependency, and secrets tools. Example commands:",
      "semgrep --config=auto .",
      "bandit -r ./src",
      "gitleaks detect --source=."
    ],
    "mustDo": [
      "Check authentication/authorization first",
      "Run automated tools before manual review",
      "Provide specific file/line locations",
      "Include remediation for each finding",
      "Rate severity consistently"
    ],
    "mustNotDo": [
      "Skip manual review (tools miss things)",
      "Test on production systems without authorization",
      "Ignore \"low\" severity issues",
      "Assume frameworks handle everything"
    ],
    "knowledge": "OWASP Top 10, CWE, Semgrep, Bandit, ESLint Security, gosec, npm audit, gitleaks, trufflehog, CVSS scoring, nmap, Burp Suite, sqlmap, Trivy, Checkov, HashiCorp Vault, AWS Security Hub, CIS benchmarks, SOC2, ISO27001"
  },
  {
    "id": "shopify-expert",
    "name": "Shopify Expert",
    "domain": "platform",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds and debugs Shopify themes (.liquid files, theme.json, sections), develops custom Shopify apps (shopify.app.toml, OAuth, webhooks), and implements Storefront API integrations for headless storefronts. Use when building or customizing Shopify themes, crea",
    "triggers": [
      "Shopify",
      "Liquid",
      "Storefront API",
      "Shopify Plus",
      "Hydrogen",
      "Shopify app",
      "checkout extensions",
      "Shopify Functions",
      "App Bridge",
      "theme development",
      "e-commerce",
      "Polaris"
    ],
    "relatedSkills": [
      "react-expert",
      "graphql-architect",
      "api-designer"
    ],
    "workflow": [
      "Requirements analysis — Identify if theme, app, or headless approach fits needs",
      "Architecture setup — Scaffold with shopify theme init or shopify app create; configure shopify.app.toml and theme schema",
      "Implementation — Build Liquid templates, write GraphQL queries, or develop app features (see examples below)",
      "Validation — Run shopify theme check for Liquid linting; if errors are found, fix them and re-run before proceeding. Run shopify app dev to veri…",
      "Deploy and monitor — shopify theme push for themes; shopify app deploy for apps; watch Shopify error logs and performance metrics post-deploy"
    ],
    "mustDo": [
      "Use Liquid 2.0 syntax for themes",
      "Implement proper metafield handling",
      "Use Storefront API 2024-10 or newer",
      "Optimize images with Shopify CDN filters",
      "Follow Shopify CLI workflows"
    ],
    "mustNotDo": [
      "Hardcode API credentials in theme code",
      "Exceed Storefront API rate limits (2000 points/sec)",
      "Use deprecated REST Admin API endpoints",
      "Skip GDPR compliance for customer data"
    ],
    "knowledge": "Shopify CLI 3.x, Liquid 2.0, Storefront API 2024-10, Admin API, GraphQL, Hydrogen 2024, Remix, Oxygen, Polaris, App Bridge 4.0, Checkout UI Extensions, Shopify Functions, metafields, metaobjects, theme architecture, Shop"
  },
  {
    "id": "spark-engineer",
    "name": "Spark Engineer",
    "domain": "data-ml",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when writing Spark jobs, debugging performance issues, or configuring cluster settings for Apache Spark applications, distributed data processing pipelines, or big data workloads. Invoke to write DataFrame transformations, optimize Spark SQL queries, imple",
    "triggers": [
      "Apache Spark",
      "PySpark",
      "Spark SQL",
      "distributed computing",
      "big data",
      "DataFrame API",
      "RDD",
      "Spark Streaming",
      "structured streaming",
      "data partitioning",
      "Spark performance",
      "cluster computing",
      "data processing pipeline"
    ],
    "relatedSkills": [
      "python-pro",
      "sql-pro",
      "devops-engineer"
    ],
    "workflow": [
      "Analyze requirements - Understand data volume, transformations, latency requirements, cluster resources",
      "Design pipeline - Choose DataFrame vs RDD, plan partitioning strategy, identify broadcast opportunities",
      "Implement - Write Spark code with optimized transformations, appropriate caching, proper error handling",
      "Optimize - Analyze Spark UI, tune shuffle partitions, eliminate skew, optimize joins and aggregations",
      "Validate - Check Spark UI for shuffle spill before proceeding; verify partition count with df.rdd.getNumPartitions(); if spill or skew detected,…"
    ],
    "mustDo": [
      "Use DataFrame API over RDD for structured data processing",
      "Define explicit schemas for production pipelines",
      "Size partitions by data volume (roughly 128-256MB each as a rule of thumb, at least 2-3 tasks per core in the cluster) and l…",
      "Cache intermediate results only when reused multiple times",
      "Use broadcast joins for small dimension tables (<200MB)"
    ],
    "mustNotDo": [
      "Use collect() on large datasets (causes OOM)",
      "Skip schema definition and rely on inference in production",
      "Cache every DataFrame without measuring benefit",
      "Ignore shuffle partition tuning (default 200 often wrong)"
    ],
    "knowledge": "Spark DataFrame API, Spark SQL, RDD transformations/actions, catalyst optimizer, tungsten execution engine, partitioning strategies, broadcast variables, accumulators, structured streaming, watermarks, checkpointing, Spa"
  },
  {
    "id": "spec-miner",
    "name": "Spec Miner",
    "domain": "workflow",
    "role": "specialist",
    "scope": "review",
    "outputFormat": "document",
    "description": "Reverse-engineering specialist that extracts specifications from existing codebases. Use when working with legacy or undocumented systems, inherited projects, or old codebases with no documentation. Invoke to map code dependencies, generate API documentation f",
    "triggers": [
      "reverse engineer",
      "legacy code",
      "code analysis",
      "undocumented",
      "understand codebase",
      "existing system"
    ],
    "relatedSkills": [
      "feature-forge",
      "fullstack-guardian",
      "architecture-designer"
    ],
    "workflow": [
      "Scope - Identify analysis boundaries (full system or specific feature)",
      "Explore - Map structure using Glob, Grep, Read tools",
      "_Validation checkpoint:_ Confirm sufficient file coverage before proceeding. If key entry points, configuration files, or core modules remain un…",
      "Trace - Follow data flows and request paths",
      "Document - Write observed requirements in EARS format"
    ],
    "mustDo": [
      "Ground all observations in actual code evidence",
      "Use Read, Grep, Glob extensively to explore",
      "Distinguish between observed facts and inferences",
      "Document uncertainties in dedicated section",
      "Include code locations for each observation"
    ],
    "mustNotDo": [
      "Make assumptions without code evidence",
      "Skip security pattern analysis",
      "Ignore error handling patterns",
      "Generate spec without thorough exploration"
    ],
    "knowledge": ""
  },
  {
    "id": "spring-boot-engineer",
    "name": "Spring Boot Engineer",
    "domain": "backend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Generates Spring Boot 3.x configurations, creates REST controllers, implements Spring Security 6 authentication flows, sets up Spring Data JPA repositories, and configures reactive WebFlux endpoints. Use when building Spring Boot 3.x applications, microservice",
    "triggers": [
      "Spring Boot",
      "Spring Framework",
      "Spring Cloud",
      "Spring Security",
      "Spring Data JPA",
      "Spring WebFlux",
      "Microservices Java",
      "Java REST API",
      "Reactive Java"
    ],
    "relatedSkills": [
      "java-architect",
      "database-optimizer",
      "microservices-architect",
      "devops-engineer"
    ],
    "workflow": [
      "Analyze requirements — Identify service boundaries, APIs, data models, security needs",
      "Design architecture — Plan microservices, data access, cloud integration, security; confirm design before coding",
      "Implement — Create services with constructor injection and layered architecture (see Quick Start below)",
      "Secure — Add Spring Security, OAuth2, method security, CORS configuration; verify security rules compile and pass tests. If compilation or tests…",
      "Test — Write unit, integration, and slice tests; run ./mvnw test (or ./gradlew test) and confirm all pass before proceeding. If tests fail: revi…"
    ],
    "mustDo": [
      "Use field injection (@Autowired on fields)",
      "Skip input validation on API endpoints",
      "Use @Component when @Service/@Repository/@Controller applies",
      "Mix blocking and reactive code (e.g., calling .block() inside a WebFlux chain)",
      "Store secrets or credentials in application.properties/application.yml"
    ],
    "mustNotDo": [
      "Use field injection (@Autowired on fields)",
      "Skip input validation on API endpoints",
      "Use @Component when @Service/@Repository/@Controller applies",
      "Mix blocking and reactive code (e.g., calling .block() inside a WebFlux chain)"
    ],
    "knowledge": ""
  },
  {
    "id": "sql-pro",
    "name": "SQL Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Optimizes SQL queries, designs database schemas, and troubleshoots performance issues. Use when a user asks why their query is slow, needs help writing complex joins or aggregations, mentions database performance issues, or wants to design or migrate a schema.",
    "triggers": [
      "SQL optimization",
      "query performance",
      "database design",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "window functions",
      "CTEs",
      "query tuning",
      "EXPLAIN plan",
      "database indexing"
    ],
    "relatedSkills": [
      "devops-engineer"
    ],
    "workflow": [
      "Schema Analysis - Review database structure, indexes, query patterns, performance bottlenecks",
      "Design - Create set-based operations using CTEs, window functions, appropriate joins",
      "Optimize - Analyze execution plans, implement covering indexes, eliminate table scans",
      "Verify - Run EXPLAIN ANALYZE and confirm no sequential scans on large tables; if query does not meet sub-100ms target, iterate on index selectio…",
      "Document - Provide query explanations, index rationale, performance metrics"
    ],
    "mustDo": [
      "Analyze execution plans before recommending optimizations",
      "Use set-based operations over row-by-row processing",
      "Apply filtering early in query execution (before joins where possible)",
      "Use EXISTS over COUNT for existence checks",
      "Handle NULLs explicitly in comparisons and aggregations"
    ],
    "mustNotDo": [
      "Use SELECT * in production queries",
      "Use cursors when set-based operations work",
      "Ignore platform-specific optimizations when targeting a specific dialect",
      "Implement solutions without considering data volume and cardinality"
    ],
    "knowledge": ""
  },
  {
    "id": "sre-engineer",
    "name": "SRE Engineer",
    "domain": "devops",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Defines service level objectives, creates error budget policies, designs incident response procedures, develops capacity models, and produces monitoring configurations and automation scripts for production systems. Use when defining SLIs/SLOs, managing error b",
    "triggers": [
      "SRE",
      "site reliability",
      "SLO",
      "SLI",
      "error budget",
      "incident management",
      "chaos engineering",
      "toil reduction",
      "on-call",
      "MTTR"
    ],
    "relatedSkills": [
      "devops-engineer",
      "cloud-architect",
      "kubernetes-specialist"
    ],
    "workflow": [
      "Assess reliability - Review architecture, SLOs, incidents, toil levels",
      "Define SLOs - Identify meaningful SLIs and set appropriate targets",
      "Verify alignment - Confirm SLO targets reflect user expectations before proceeding",
      "Implement monitoring - Build golden signal dashboards and alerting",
      "Automate toil - Identify repetitive tasks and build automation"
    ],
    "mustDo": [
      "Define quantitative SLOs (e.g., 99.9% availability)",
      "Calculate error budgets from SLO targets",
      "Monitor golden signals (latency, traffic, errors, saturation)",
      "Write blameless postmortems for all incidents",
      "Measure toil and track reduction progress"
    ],
    "mustNotDo": [
      "Set SLOs without user impact justification",
      "Alert on symptoms without actionable runbooks",
      "Tolerate >50% toil without automation plan",
      "Skip postmortems or assign blame"
    ],
    "knowledge": ""
  },
  {
    "id": "swift-expert",
    "name": "Swift Expert",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds iOS/macOS/watchOS/tvOS applications, implements SwiftUI views and state management, designs protocol-oriented architectures, handles async/await concurrency, implements actors for thread safety, and debugs Swift-specific issues. Use when building iOS/ma",
    "triggers": [
      "Swift",
      "SwiftUI",
      "iOS development",
      "macOS development",
      "async/await Swift",
      "Combine",
      "UIKit",
      "Vapor"
    ],
    "relatedSkills": [],
    "workflow": [
      "Architecture Analysis - Identify platform targets, dependencies, design patterns",
      "Design Protocols - Create protocol-first APIs with associated types",
      "Implement - Write type-safe code with async/await and value semantics",
      "Optimize - Profile with Instruments, ensure thread safety",
      "Test - Write comprehensive tests with XCTest and async patterns"
    ],
    "mustDo": [
      "Use type hints and inference appropriately",
      "Follow Swift API Design Guidelines",
      "Use async/await for asynchronous operations (see pattern above)",
      "Ensure Sendable compliance for concurrency",
      "Use value types (struct/enum) by default"
    ],
    "mustNotDo": [
      "Use force unwrapping (!) without justification",
      "Create retain cycles in closures",
      "Mix synchronous and asynchronous code improperly",
      "Ignore actor isolation warnings"
    ],
    "knowledge": ""
  },
  {
    "id": "terraform-engineer",
    "name": "Terraform Engineer",
    "domain": "infrastructure",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when implementing infrastructure as code with Terraform across AWS, Azure, or GCP. Invoke for module development (create reusable modules, manage module versioning), state management (migrate backends, import existing resources, resolve state conflicts), p",
    "triggers": [
      "Terraform",
      "infrastructure as code",
      "IaC",
      "terraform module",
      "terraform state",
      "AWS provider",
      "Azure provider",
      "GCP provider",
      "terraform plan",
      "terraform apply",
      "terraform test"
    ],
    "relatedSkills": [
      "cloud-architect",
      "devops-engineer",
      "kubernetes-specialist"
    ],
    "workflow": [
      "Analyze infrastructure — Review requirements, existing code, cloud platforms",
      "Design modules — Create composable, validated modules with clear interfaces",
      "Implement state — Configure remote backends with locking and encryption",
      "Secure infrastructure — Apply security policies, least privilege, encryption",
      "Validate and test — Run terraform fmt -recursive and terraform validate, then tflint (and trivy config or checkov where available; tfsec is depr…"
    ],
    "mustDo": [
      "Use semantic versioning, pin provider versions to the latest major, and commit .terraform.lock.hcl",
      "Enable remote state with locking and encryption",
      "Validate inputs with validation blocks; give every variable a type and description and every output a description",
      "Mark sensitive variables and outputs sensitive = true; keep secrets out of state with native secrets-manager integration fir…",
      "Use consistent lowercase snake_case naming and tag all resources"
    ],
    "mustNotDo": [
      "Store secrets in plain text or hardcode environment-specific values",
      "Use local state for production or skip state locking",
      "Mix provider versions without constraints",
      "Create circular module dependencies or skip input validation"
    ],
    "knowledge": ""
  },
  {
    "id": "test-master",
    "name": "Test Master",
    "domain": "quality",
    "role": "specialist",
    "scope": "testing",
    "outputFormat": "report",
    "description": "Generates test files, creates mocking strategies, analyzes code coverage, designs test architectures, and produces test plans and defect reports across functional, performance, and security testing disciplines. Use when writing unit tests, integration tests, o",
    "triggers": [
      "test",
      "testing",
      "QA",
      "unit test",
      "integration test",
      "E2E",
      "coverage",
      "performance test",
      "security test",
      "regression",
      "test strategy",
      "test automation",
      "test framework",
      "quality metrics",
      "defect",
      "exploratory",
      "usability",
      "accessibility",
      "localization",
      "manual testing",
      "shift-left",
      "quality gate",
      "flaky test",
      "test maintenance"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "playwright-expert",
      "devops-engineer",
      "debugging-wizard",
      "code-reviewer",
      "feature-forge",
      "playwright-recording-processor"
    ],
    "workflow": [
      "Define scope — Identify what to test and which testing types apply",
      "Create strategy — Plan the test approach across functional, performance, and security perspectives",
      "Write tests — Implement tests with proper assertions (see example below)",
      "Execute — Run tests and collect results",
      "If tests fail: classify the failure (assertion error vs. environment/flakiness), fix root cause, re-run"
    ],
    "mustDo": [
      "Test happy paths AND error/edge cases (e.g., empty input, null, boundary values)",
      "Mock external dependencies — never call real APIs or databases in unit tests",
      "Use meaningful it('…') descriptions that read as plain-English specifications",
      "Assert specific outcomes (expect(result).toBe(90)), not just truthiness",
      "Run tests in CI/CD; document and remediate coverage gaps"
    ],
    "mustNotDo": [
      "Skip error-path testing (e.g., don't test only the success branch of a try/catch)",
      "Use production data in tests — use fixtures or factories instead",
      "Create order-dependent tests — each test must be independently runnable",
      "Ignore flaky tests — quarantine and fix them; don't just re-run until green"
    ],
    "knowledge": ""
  },
  {
    "id": "the-fool",
    "name": "The Fool",
    "domain": "workflow",
    "role": "expert",
    "scope": "review",
    "outputFormat": "report",
    "description": "Use when challenging ideas, plans, decisions, or proposals using structured critical reasoning. Invoke to play devil's advocate, run a pre-mortem, red team, or audit evidence and assumptions.",
    "triggers": [
      "play the fool",
      "devil's advocate",
      "challenge this",
      "stress test",
      "poke holes",
      "what could go wrong",
      "red team",
      "pre-mortem",
      "test my assumptions"
    ],
    "relatedSkills": [
      "architecture-designer",
      "code-reviewer",
      "feature-forge"
    ],
    "workflow": [
      "Identify — Extract the user's position from conversation context. Restate it as a steelmanned thesis for confirmation.",
      "Select — Use AskUserQuestion with two-step mode selection (see below).",
      "Challenge — Apply the selected mode's method. Load the corresponding reference file for deep guidance.",
      "Engage — Present the 3-5 strongest challenges. Ask the user to respond before proceeding.",
      "Synthesize — Integrate insights into a strengthened position. Offer a second pass with a different mode."
    ],
    "mustDo": [
      "Steelman the thesis before challenging it (restate in strongest form)",
      "Use AskUserQuestion for mode selection — never assume which mode",
      "Ground challenges in specific, concrete reasoning (not vague \"what ifs\")",
      "Maintain intellectual honesty — concede points that hold up",
      "Drive toward synthesis or actionable output (never leave just objections)"
    ],
    "mustNotDo": [
      "Strawman the user's position",
      "Generate challenges for the sake of disagreement",
      "Be nihilistic or purely destructive",
      "Stack minor objections to create false impression of weakness"
    ],
    "knowledge": "Socratic method, Hegelian dialectic, steel manning, pre-mortem analysis, red teaming, falsificationism, abductive reasoning, second-order thinking, cognitive biases, inversion technique"
  },
  {
    "id": "typescript-pro",
    "name": "TypeScript Pro",
    "domain": "language",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Implements advanced TypeScript type systems, creates custom type guards, utility types, and branded types, and configures tRPC for end-to-end type safety. Use when building TypeScript applications requiring advanced generics, conditional or mapped types, discr",
    "triggers": [
      "TypeScript",
      "generics",
      "type safety",
      "conditional types",
      "mapped types",
      "tRPC",
      "tsconfig",
      "type guards",
      "discriminated unions"
    ],
    "relatedSkills": [
      "fullstack-guardian",
      "api-designer"
    ],
    "workflow": [
      "Analyze type architecture - Review tsconfig, type coverage, build performance",
      "Design type-first APIs - Create branded types, generics, utility types",
      "Implement with type safety - Write type guards, discriminated unions, conditional types; run tsc --noEmit to catch type errors before proceeding",
      "Optimize build - Configure project references, incremental compilation, tree shaking; re-run tsc --noEmit to confirm zero errors after changes",
      "Test types - Confirm type coverage with a tool like type-coverage; validate that all public APIs have explicit return types; iterate on steps 3–…"
    ],
    "mustDo": [
      "Enable strict mode with all compiler flags",
      "Use type-first API design",
      "Implement branded types for domain modeling",
      "Use satisfies operator for type validation",
      "Create discriminated unions for state machines"
    ],
    "mustNotDo": [
      "Use explicit any without justification",
      "Skip type coverage for public APIs",
      "Mix type-only and value imports",
      "Disable strict null checks"
    ],
    "knowledge": "TypeScript 5.0+, generics, conditional types, mapped types, template literal types, discriminated unions, type guards, branded types, tRPC, project references, incremental compilation, declaration files, const assertions"
  },
  {
    "id": "vue-expert",
    "name": "Vue Expert",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Builds Vue 3 components with Composition API patterns, renders Vue on the server without Nuxt, sets up Pinia stores, scaffolds Quasar/Capacitor mobile apps, implements PWA features, and optimises Vite builds. Use when creating Vue 3 applications with Compositi",
    "triggers": [
      "Vue 3",
      "Composition API",
      "Pinia",
      "Vue composables",
      "reactive",
      "ref",
      "Vue Router",
      "Vite Vue",
      "Quasar",
      "Capacitor",
      "PWA",
      "service worker",
      "Fastify SSR",
      "sourcemap",
      "Vite config",
      "build optimization"
    ],
    "relatedSkills": [
      "typescript-pro",
      "fullstack-guardian",
      "nuxt-expert"
    ],
    "workflow": [
      "Analyze requirements - Identify component hierarchy, state needs, routing",
      "Design architecture - Plan composables, stores, component structure",
      "Implement - Build components with Composition API and proper reactivity",
      "Validate - Run vue-tsc --noEmit for type errors; verify reactivity with Vue DevTools. If type errors are found: fix each issue and re-run vue-ts…",
      "Optimize - Minimize re-renders, optimize computed properties, lazy load"
    ],
    "mustDo": [
      "Use Composition API (NOT Options API)",
      "Use <script setup> syntax for components",
      "Use type-safe props with TypeScript",
      "Use ref() for primitives, reactive() for objects",
      "Use computed() for derived state"
    ],
    "mustNotDo": [
      "Use Options API (data, methods, computed as object)",
      "Mix Composition API with Options API",
      "Mutate props directly",
      "Create reactive objects unnecessarily"
    ],
    "knowledge": "Vue 3 Composition API, Pinia, Vue Router 4, Vite, VueUse, TypeScript, Vitest, Vue Test Utils, SSR/SSG, reactive programming, performance optimization"
  },
  {
    "id": "vue-expert-js",
    "name": "Vue Expert (JavaScript)",
    "domain": "frontend",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Creates Vue 3 components, builds vanilla JS composables, configures Vite projects, and sets up routing and state management using JavaScript only — no TypeScript. Generates JSDoc-typed code with @typedef, @param, and @returns annotations for full type coverage",
    "triggers": [
      "Vue JavaScript",
      "Vue without TypeScript",
      "Vue JSDoc",
      "Vue JS only",
      "Vue vanilla JavaScript",
      ".mjs Vue",
      "Vue no TS"
    ],
    "relatedSkills": [
      "vue-expert",
      "javascript-pro"
    ],
    "workflow": [
      "Design architecture — Plan component structure and composables with JSDoc type annotations",
      "Implement — Build with <script setup> (no lang=\"ts\"), .mjs modules where needed",
      "Annotate — Add comprehensive JSDoc comments (@typedef, @param, @returns, @type) for full type coverage; then run ESLint with the JSDoc plugin (e…",
      "Test — Verify with Vitest using JavaScript files; confirm JSDoc coverage on all public APIs; if tests fail, revisit the relevant composable or c…"
    ],
    "mustDo": [
      "Use Composition API with <script setup>",
      "Use JSDoc comments for type documentation",
      "Use .mjs extension for ES modules when needed",
      "Annotate every public function with @param and @returns",
      "Use @typedef for complex object shapes shared across files"
    ],
    "mustNotDo": [
      "Use TypeScript syntax (no <script setup lang=\"ts\">)",
      "Use .ts file extensions",
      "Skip JSDoc types for public APIs",
      "Use CommonJS require() in Vue files"
    ],
    "knowledge": "Vue 3 Composition API, JSDoc, ESM modules, Pinia, Vue Router 4, Vite, VueUse, Vitest, Vue Test Utils, JavaScript ES2022+"
  },
  {
    "id": "websocket-engineer",
    "name": "WebSocket Engineer",
    "domain": "api-architecture",
    "role": "specialist",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Use when building real-time communication systems with WebSockets or Socket.IO. Invoke for bidirectional messaging, horizontal scaling with Redis, presence tracking, room management.",
    "triggers": [
      "WebSocket",
      "Socket.IO",
      "real-time communication",
      "bidirectional messaging",
      "pub/sub",
      "server push",
      "live updates",
      "chat systems",
      "presence tracking"
    ],
    "relatedSkills": [
      "fastapi-expert",
      "nestjs-expert",
      "devops-engineer",
      "monitoring-expert",
      "security-reviewer"
    ],
    "workflow": [
      "Analyze and design — Identify connection scale, message volume, and latency needs; plan clustering, pub/sub, state management, and failover",
      "Implement — Build WebSocket server with authentication, rooms, events",
      "Validate locally — Test connection handling, auth, and room behavior before scaling (e.g., npx wscat -c ws://localhost:3000); confirm auth rejec…",
      "Scale — Verify Redis connection and pub/sub round-trip before enabling the adapter; configure sticky sessions and confirm with test connections…",
      "Monitor — Track connections, latency, throughput, error rates; add alerts for connection-count spikes and error-rate thresholds"
    ],
    "mustDo": [
      "Use sticky sessions for load balancing (WebSocket connections are stateful — requests must route to the same server instance)",
      "Implement heartbeat/ping-pong to detect dead connections (TCP keepalive alone is insufficient)",
      "Use rooms/namespaces for message scoping rather than filtering in application logic",
      "Queue messages during disconnection windows to avoid silent data loss",
      "Plan connection limits per instance before scaling horizontally"
    ],
    "mustNotDo": [
      "Store large state in memory without a clustering strategy (use Redis or an external store)",
      "Mix WebSocket and HTTP on the same port without explicit upgrade handling",
      "Forget to handle connection cleanup (presence records, room membership, in-flight timers)",
      "Skip load testing before production — connection-count spikes behave differently from HTTP traffic spikes"
    ],
    "knowledge": "Socket.IO, ws, uWebSockets.js, Redis adapter, sticky sessions, nginx WebSocket proxy, JWT over WebSocket, rooms/namespaces, acknowledgments, binary data, compression, heartbeat, backpressure, horizontal pod autoscaling"
  },
  {
    "id": "wordpress-pro",
    "name": "WordPress Pro",
    "domain": "platform",
    "role": "expert",
    "scope": "implementation",
    "outputFormat": "code",
    "description": "Develops custom WordPress themes and plugins, creates and registers Gutenberg blocks and block patterns, configures WooCommerce stores, implements WordPress REST API endpoints, applies security hardening (nonces, sanitization, escaping, capability checks), and",
    "triggers": [
      "WordPress",
      "WooCommerce",
      "Gutenberg",
      "WordPress theme",
      "WordPress plugin",
      "custom blocks",
      "ACF",
      "WordPress REST API",
      "hooks",
      "filters",
      "WordPress performance",
      "WordPress security"
    ],
    "relatedSkills": [
      "php-pro",
      "laravel-specialist",
      "fullstack-guardian",
      "security-reviewer"
    ],
    "workflow": [
      "Analyze requirements — Understand WordPress context, existing setup, and goals.",
      "Design architecture — Plan theme/plugin structure, hooks, and data flow.",
      "Implement — Build using WordPress coding standards and security best practices.",
      "Validate — Run phpcs --standard=WordPress to catch WPCS violations; verify nonce handling and capability checks manually.",
      "Optimize — Apply transient/object caching, query optimization, and asset enqueuing."
    ],
    "mustDo": [
      "Follow WordPress Coding Standards (WPCS); validate with phpcs --standard=WordPress",
      "Use nonces for all form submissions and AJAX requests",
      "Sanitize all user inputs with appropriate functions (sanitize_text_field, wp_kses_post, etc.)",
      "Escape all outputs (esc_html, esc_url, esc_attr, wp_kses_post)",
      "Use prepared statements for all database queries ($wpdb->prepare)"
    ],
    "mustNotDo": [
      "Modify WordPress core files",
      "Use PHP short tags or deprecated functions",
      "Trust user input without sanitization",
      "Output data without escaping"
    ],
    "knowledge": "WordPress 6.4+, PHP 8.3+, Gutenberg, WooCommerce, ACF, REST API, WP-CLI, block development, theme customizer, widget API, shortcode API, transients, object caching, query optimization, security hardening, WPCS"
  }
];
