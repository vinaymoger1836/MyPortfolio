import { defineContent, projectsSchema } from "./schema";

// Source: docs/content.md §5. Featured order: Automiq, Lumina, AskDB, URLGen.
// Grid order: Map.io, Imagify, TaskFlow. Covers (P5) come from docs/cover-capture:
// framed screenshots for live apps, a sketch of `diagram` for the rest. Gallery
// images (P3) are real screenshots of the live apps, from docs/gallery-capture.mjs.
export const projects = defineContent(
  projectsSchema,
  [
    {
      slug: "automiq",
      title: "Automiq",
      tagline:
        "Draw a workflow, publish it, and run it durably on Temporal, with bounded AI agents and human approvals.",
      year: 2026,
      status: "live",
      featured: true,
      order: 1,
      tags: ["GenAI", "Backend", "Full-stack"],
      stack: [
        "Python",
        "FastAPI",
        "Temporal",
        "LangGraph",
        "PostgreSQL",
        "Redis",
        "Next.js",
        "React Flow",
        "Docker Compose",
        "Playwright",
      ],
      role: "Solo: design, backend, frontend, ops",
      cover: {
        src: "/images/projects/automiq/cover.jpg",
        alt: "Automiq cover: a screenshot of the workflow studio with a published Incident triage workflow on the canvas, framed with the project title and stack.",
      },
      diagram: [
        ["React Flow editor", "FastAPI", "Temporal"],
        ["Temporal worker", "LangGraph agent", "Allowlisted tools"],
      ],
      links: {
        live: "https://automiq.duckdns.org/",
        repo: "https://github.com/vinaymoger1836/Automiq",
      },
      gallery: [
        {
          src: "/images/projects/automiq/01.jpg",
          alt: "Automiq's workflow studio in the public demo: the Incident triage workflow just published as version 1, with seven nodes on the canvas (manual trigger, AI agent, condition, approval, Slack message and two ends) and the inspector open on the condition node.",
          caption: "Workflow builder: draw the graph, validate it, and publish an immutable version.",
        },
        {
          src: "/images/projects/automiq/02.jpg",
          alt: "The same canvas after a run, with every node marked succeeded except the skipped false branch, and the inspector showing the AI agent's limits: no tools, at most 1 tool call, 30 seconds, a 2000-token input budget and a 300-token output budget.",
          caption: "A bounded agent node: tool, time and token limits on every step.",
        },
        {
          src: "/images/projects/automiq/03.jpg",
          alt: "The Run & inspect panel for a run started from a manual trigger: the start, agent and condition steps succeeded, the false branch was skipped, and the approval step is awaiting approval, with the live event timeline below.",
          caption: "A run paused durably on a human approval step.",
        },
      ],
      problem:
        "Automation tools either lose the run when a step crashes, or let AI agents act without limits. Teams need workflows that survive restarts, stay auditable, and keep a human in the loop for risky steps.",
      approach: [
        "Workflows are drawn in a visual graph editor (React Flow), published as immutable versions, and run on Temporal with inspectable step histories.",
        "Bounded LangGraph agent nodes: tool allowlists, iteration and budget limits, and structured outputs.",
        "Durable human-approval steps that survive worker restarts.",
        "Hardened with run admission limits, retention jobs, and fault-injection checks that restart the API and worker mid-run.",
      ],
      features: [
        "Multi-tenant workspaces",
        "Manual, signed-webhook and scheduled triggers",
        "GitHub and Slack integrations with encrypted credentials",
        "Approval inbox",
        "Custom app connections via signed CloudEvents 1.0",
        "Zoho Projects connector (US/EU/India data centres)",
        "Restricted HTTPS GET connector with DNS/TLS/redirect safeguards",
      ],
      outcomes: [
        {
          label: "Phase gates",
          value:
            "All pass locally against fake providers: workflows, durable runs, fault injection, integrations, agents + approvals, operations.",
        },
      ],
    },
    {
      slug: "lumina",
      title: "Lumina",
      tagline:
        "RAG over your PDFs and URLs, with hybrid retrieval, reranking, an agent mode, and an eval harness to prove it works.",
      year: 2026,
      status: "live",
      featured: true,
      order: 2,
      tags: ["GenAI", "Backend", "Cloud"],
      stack: [
        "Python",
        "FastAPI",
        "LangChain",
        "LangGraph",
        "Qdrant",
        "Groq (Llama 3.3 70B)",
        "sentence-transformers",
        "Tavily",
        "n8n",
        "Streamlit",
        "Docker",
        "AWS EC2",
      ],
      role: "Solo",
      cover: {
        src: "/images/projects/lumina/cover.jpg",
        alt: "Lumina cover: a screenshot of the Q&A view with a cited answer and its sources, framed with the project title and stack.",
      },
      diagram: [
        ["Hugging Face Spaces UI", "FastAPI on AWS EC2", ["Qdrant Cloud", "Groq", "Tavily"]],
        ["n8n on the same EC2", ["Drive auto-ingest", "Gmail digest"]],
      ],
      links: {
        live: "https://huggingface.co/spaces/vinnu18/lumina",
        repo: "https://github.com/vinaymoger1836/Lumina",
      },
      gallery: [
        {
          src: "/images/projects/lumina/01.jpg",
          alt: "Lumina's Q&A view: a question about how Lumina finds relevant passages, a cited answer, and the expanded sources list with page numbers and similarity scores, all from one scoped PDF.",
          caption: "Q&A scoped to one document, with inline citations and sources.",
        },
      ],
      problem:
        "Plain vector search misses exact strings like error codes, version numbers and rare names, and most RAG demos never measure whether answers are actually grounded.",
      approach: [
        "Hybrid retrieval: dense and sparse vectors fused with Reciprocal Rank Fusion in Qdrant, then a cross-encoder reranker.",
        "Conversational query rewriting, so follow-ups resolve correctly, plus document-scoped search.",
        "LangGraph agent mode that routes between document search, web search and summarization.",
        "n8n automations: auto-ingest PDFs dropped into a Google Drive folder, and a daily Gmail digest.",
      ],
      architecture: {
        src: "/images/projects/lumina/architecture.png",
        alt: "Lumina architecture diagram: the Hugging Face Spaces UI calls FastAPI on AWS EC2, which uses Qdrant Cloud, Groq and Tavily; n8n on the same EC2 runs Drive auto-ingest and a Gmail digest.",
      },
      architectureNote:
        "UI on Hugging Face Spaces → FastAPI on AWS EC2 → Qdrant Cloud + Groq + Tavily; n8n runs on the same EC2 via Docker Compose.",
      features: [
        "PDF/URL ingest with citations",
        "Knowledge-base management",
        "Agent mode",
        "Retrieval evals: hit rate, precision, MRR",
        "Generation evals (LLM-as-judge): faithfulness, relevance, correctness",
      ],
      outcomes: [
        { label: "Precision", value: "0.90 → 0.98" },
        { label: "Top-1 correctness", value: "0.82 → 0.91" },
        { label: "MRR", value: "0.96 → 1.00" },
        {
          label: "Exact-string probes",
          value: "Dense-only missed; hybrid ranked them #1",
        },
      ],
      note: "Measured on a 12-question golden set, hybrid + rerank vs dense-only. On its own, fusion didn't improve top-1 and needed the reranker to pay off; with 12 cases, one flipped answer moves correctness by ~0.09.",
    },
    {
      slug: "askdb",
      title: "AskDB",
      tagline:
        "Ask in plain English and get safe, validated SQL, a results table, an auto-chart and a one-line answer.",
      year: 2026,
      status: "live",
      featured: true,
      order: 3,
      tags: ["GenAI", "Backend"],
      stack: [
        "Python",
        "FastAPI",
        "sqlglot",
        "SQLite",
        "Groq (Llama 3.3 70B)",
        "Streamlit",
        "Plotly",
        "pandas",
        "pytest",
        "ruff",
        "Docker",
      ],
      role: "Solo",
      cover: {
        src: "/images/projects/askdb/cover.jpg",
        alt: "AskDB cover: a screenshot of an answered question with its results table and an auto-generated bar chart of orders per country, framed with the project title and stack.",
      },
      diagram: [["Question", "LLM → SQL", "sqlglot validation", "Read-only SQLite"]],
      links: {
        live: "https://huggingface.co/spaces/vinnu18/AskDB",
        repo: "https://github.com/vinaymoger1836/AskDB",
      },
      gallery: [
        {
          src: "/images/projects/askdb/01.jpg",
          alt: "AskDB's start screen: a sidebar to upload a CSV or Excel file or use the demo e-commerce database, and five sample questions such as “Show monthly revenue in 2023”.",
          caption: "Start screen: bring your own CSV/Excel or query the demo database.",
        },
        {
          src: "/images/projects/askdb/02.jpg",
          alt: "AskDB answering “How many orders were placed per country?” with a one-line answer, a note that it was served from cache, Show SQL, an at-a-glance summary (600 orders across 7 countries, UK top with 126) and the results table.",
          caption: "A plain-English question answered with a summary and the result rows.",
        },
        {
          src: "/images/projects/askdb/03.jpg",
          alt: "The same answer further down: CSV and Excel export buttons, the chart-type picker set to Auto, and a bar chart of order counts by country from UK (126) down to Germany (61).",
          caption: "Auto-chart and CSV/Excel export for every result.",
        },
      ],
      problem:
        "Letting an LLM write SQL against real data is risky, because one bad query can write, drop or scan everything.",
      approach: [
        "Generated SQL is treated as untrusted input: sqlglot AST validation (SELECT-only, single statement, enforced LIMIT), a read-only connection and a statement timeout.",
        "Self-correcting retries: a SQL error is fed back to the model.",
        "Multi-turn follow-ups such as “now break that down by month”.",
      ],
      features: [
        "Bring your own CSV/Excel",
        "“Explain this query”",
        "Auto-chart picker",
        "CSV/Excel export",
        "LRU result cache that skips both LLM calls on repeats",
      ],
      outcomes: [
        {
          label: "Tests",
          value: "pytest suite runs on a mocked LLM; no API key needed.",
        },
        {
          label: "Deploy",
          value: "Docker Space on Hugging Face",
        },
      ],
    },
    {
      slug: "urlgen",
      title: "URLGen",
      tagline:
        "Redirects served from Cloudflare's edge, with click analytics kept off the critical path.",
      year: 2026,
      status: "live",
      featured: true,
      order: 4,
      tags: ["Backend", "Cloud", "Full-stack"],
      stack: [
        "Cloudflare Workers + KV",
        "Node",
        "Fastify",
        "TypeScript",
        "DynamoDB",
        "Redis",
        "ClickHouse",
        "Next.js",
        "Zod",
        "Vitest",
        "pnpm workspaces",
      ],
      role: "Solo",
      cover: {
        src: "/images/projects/urlgen/cover.jpg",
        alt: "URLGen cover: a screenshot of the analytics page for a demo short link, with click and visitor counts and a clicks-over-time chart, framed with the project title and stack.",
      },
      diagram: [
        ["Workers KV (edge)", "DynamoDB"],
        ["Click", "Redis buffer", "ClickHouse"],
      ],
      links: {
        live: "https://urlgen-nine.vercel.app",
        repo: "https://github.com/vinaymoger1836/URLgen",
      },
      gallery: [
        {
          src: "/images/projects/urlgen/01.jpg",
          alt: "URLGen's live demo page: a Shorten box, a note that links live in a private 24-hour sandbox and no IP address is stored, a showcase of three short links (/automiq, /warboard, /hotstar) with their clicks and visitors, and one sandbox link to the URLGen GitHub repo with 2 clicks.",
          caption: "The live demo: shorten a URL, open it, and watch the click arrive.",
        },
        {
          src: "/images/projects/urlgen/02.jpg",
          alt: "URLGen's analytics page for a demo short link pointing at the URLGen GitHub repo, after two test clicks: 2 clicks, 2 unique visitors (“Salted daily hash, never an IP”), top country India, a clicks-over-time chart, and country and device breakdowns.",
          caption: "Per-link analytics: test clicks show up within seconds, with no IP stored.",
        },
        {
          src: "/images/projects/urlgen/03.jpg",
          alt: "The How it works page: an introduction, four headline figures (26 ms redirect p50 at the Mumbai edge, 0 origin calls on a cache-hit redirect, 757 automated tests, $0 per month) and a three-step guide to trying the demo.",
          caption: "How it works: the demo explains itself in three steps.",
        },
        {
          src: "/images/projects/urlgen/04.jpg",
          alt: "Three request paths drawn as box-and-arrow rows: a click answered by a Cloudflare Worker from Workers KV with a 302 redirect; the click recorded fire-and-forget through the API on AWS EC2 into a Redis buffer and batch-inserted into ClickHouse; and the Next.js dashboard reading the Fastify API, DynamoDB and ClickHouse rollups.",
          caption: "Three paths: fast redirects, reliable click recording, and the dashboard.",
        },
      ],
      problem:
        "A shortener has to redirect fast everywhere in the world and record every click, without the tracking slowing the redirect or blowing past free-tier limits.",
      approach: [
        "Redirects resolve from Workers KV at the edge, with DynamoDB as the single source of truth and each tier a cache of the one below it.",
        "Clicks go fire-and-forget into a Redis buffer, then batch-insert into ClickHouse (it degrades badly on single-row inserts).",
        "Random base62 slugs with DynamoDB conditional writes: lock-free allocation, no enumerable IDs.",
        "Rejection sampling keeps the slug keyspace uniform, avoiding the byte % 62 bias.",
      ],
      features: [
        "Per-owner dedup (no cross-user leaks)",
        "Canonicalisation used for dedup only, never for the redirect",
        "Privacy-first analytics (salted, daily-rotating IP hash, coarse geography)",
        "Documented threat model",
      ],
      outcomes: [
        {
          label: "Cost",
          value: "Designed to run entirely within free-tier limits.",
        },
      ],
    },
    {
      slug: "map-io",
      title: "Map.io",
      tagline:
        "An interactive map of Europe, Russia and the Arctic, with a war-games sandbox and a real-time combat simulation engine.",
      year: 2026,
      status: "live",
      featured: false,
      order: 1,
      tags: ["Frontend", "Full-stack"],
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "MapLibre GL",
        "Three.js",
        "GeoJSON",
        "Vitest",
        "Playwright",
        "Vercel",
      ],
      role: "Solo",
      cover: {
        src: "/images/projects/map-io/cover.jpg",
        alt: "Map.io cover: a screenshot of the map app, framed with the project title and stack.",
      },
      diagram: [["GeoJSON layers", "MapLibre GL", ["Situation Map", "War Games", "WarSim"]]],
      links: {
        live: "https://mapio-xi.vercel.app/",
        repo: "https://github.com/vinaymoger1836/Map.io",
      },
      gallery: [
        {
          src: "/images/projects/map-io/01.jpg",
          alt: "Map.io's Situation Map: a dark map of Europe and western Asia with capitals marked, and a layer panel for borders, alliances, energy, military, Arctic, places and waters.",
          caption: "Situation Map with the layer panel.",
        },
        {
          src: "/images/projects/map-io/02.jpg",
          alt: "Map.io zoomed in on eastern Ukraine and the Sea of Azov at national detail, with city labels from Kharkiv to Crimea.",
          caption: "“The Front” view at national detail.",
        },
        {
          src: "/images/projects/map-io/03.jpg",
          alt: "Map.io's War Games sandbox: a world map with three nations painted in colour, unit markers near Taiwan, and a console of ground, air, naval and other unit types to deploy.",
          caption: "War Games sandbox: paint nations and deploy units.",
        },
      ],
      approach: [
        "Zoom-tiered rendering: rank-based detail so hidden labels don't block visible ones.",
        "Data-driven GeoJSON layers for borders, energy and military.",
        "Three modes: Situation Map, War Games sandbox (paint countries, deploy and drag units) and WarSim.",
      ],
      features: [
        "WarSim engine: kinematic movement and After-Action Reports",
        "Physics-based radar detection (radar cross-section, radar range equation)",
        "Fog-of-war and multi-layer air defence",
        "No API keys needed",
      ],
      outcomes: [],
      note: "The conflict data is a hand-drawn approximation for orientation only. This is a mapping and simulation engineering project.",
    },
    {
      slug: "imagify",
      title: "Imagify",
      tagline:
        "Upload images, get AI labels via Rekognition, follow people, and browse personalised feeds served as CDN-cached WebP.",
      year: 2026,
      status: "in-progress",
      featured: false,
      order: 2,
      tags: ["Cloud", "Full-stack"],
      stack: [
        "React",
        "Vite",
        "Node.js",
        "Express",
        "AWS (S3, CloudFront, API Gateway, Cognito, EC2, SQS + DLQ, Lambda, DynamoDB, Rekognition, CodePipeline/CodeBuild)",
        "Sharp",
      ],
      role: "Solo. An end-to-end AWS project covering compute, storage, serverless, queues, CDN, auth and CI/CD.",
      cover: {
        src: "/images/projects/imagify/cover.jpg",
        alt: "Imagify cover: the project title and stack with an architecture sketch of presigned S3 uploads queued through SQS to Lambda, Rekognition and Sharp, served from CloudFront.",
      },
      diagram: [
        ["Presigned S3 upload", "SQS", "Lambda"],
        ["Lambda", "Rekognition + Sharp WebP", "CloudFront"],
      ],
      links: {
        live: "coming-soon",
        repo: "https://github.com/vinaymoger1836/Imagify",
      },
      approach: [
        "Presigned-URL uploads to S3 trigger SQS, then Lambda runs Rekognition labels plus Sharp WebP derivatives (thumb/medium) served from CloudFront.",
        "A DLQ catches failures after 3 attempts, and hash-based duplicate detection blocks repeat uploads.",
      ],
      features: [
        "Cognito auth",
        "Follow graph",
        "Like/dislike",
        "Personalised feeds",
        "Per-post engagement analytics",
        "Label filters",
        "Push-to-deploy CI/CD",
      ],
      outcomes: [],
    },
    {
      slug: "taskflow",
      title: "TaskFlow",
      tagline:
        "Manage your tasks by chatting: add, reschedule, filter and bulk-clear through an AI sidebar.",
      year: 2026,
      status: "in-progress",
      featured: false,
      order: 3,
      tags: ["GenAI", "Frontend"],
      stack: [
        "Next.js",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "CopilotKit",
        "Groq / Gemini / OpenRouter",
      ],
      role: "Solo",
      cover: {
        src: "/images/projects/taskflow/cover.jpg",
        alt: "TaskFlow cover: the project title and stack with an architecture sketch of the AI sidebar driving task actions through CopilotKit.",
      },
      diagram: [["AI sidebar", "CopilotKit agent", "Task actions", "localStorage"]],
      links: {
        live: "coming-soon",
        repo: "https://github.com/vinaymoger1836/TaskFlow",
      },
      approach: [],
      features: [
        "Conversational task control via CopilotKit actions",
        "Past-date guardrails in both the AI and the forms",
        "Overdue highlighting",
        "Smart presets",
        "Filter, search and sort",
        "localStorage persistence",
      ],
      outcomes: [],
    },
  ],
  "projects.ts",
);

/** Home display order: featured first, then the grid. */
export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export const gridProjects = projects
  .filter((p) => !p.featured)
  .sort((a, b) => a.order - b.order);

/** Every project in home display order (case-study prev/next follows it). */
export const orderedProjects = [...featuredProjects, ...gridProjects];

export function getProject(slug: string) {
  return orderedProjects.find((p) => p.slug === slug);
}

/** Previous and next project, wrapping around at both ends. */
export function getNeighbours(slug: string) {
  const i = orderedProjects.findIndex((p) => p.slug === slug);
  const n = orderedProjects.length;
  if (i < 0 || n < 2) return null;
  return {
    previous: orderedProjects[(i - 1 + n) % n]!,
    next: orderedProjects[(i + 1) % n]!,
  };
}
