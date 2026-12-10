import { Project, Experience, Certificate, Volunteering, Skill, Testimonial } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    slug: "referralops",
    title: "ReferralOps",
    description: "Document AI + hybrid search RAG agent for clinical referral packets with eval harness",
    longDescription:
      "ReferralOps turns messy referral PDFs and fax-like scans into structured data and prior-auth checklists. It combines OCR/text load, field extraction, a SQLite context store, hybrid retrieval (BM25 + dense embeddings with RRF fusion), reranking, and HITL approve/reject — shipped as a FastAPI service with a React console and a regression eval harness (golden suites, ClinOCR-Bench, P/R/F1, MRR, nDCG).",
    category: "AI",
    stack: [
      "Python",
      "FastAPI",
      "BM25",
      "Hybrid Search",
      "RAG",
      "OCR",
      "React",
      "pytest",
      "ClinOCR-Bench",
    ],
    duration: "2 months",
    githubUrl: "https://github.com/Kkkiiiirran/referralOps",
    image: "/projects/referralops.jpg",
    problem:
      "Clinics receive messy referral packets (PDF/text/fax-like scans). Staff waste time manually extracting fields and checking prior-auth / policy criteria.",
    solution:
      "Built an end-to-end Document AI + RAG agent: OCR/text load → structured extract → SQLite context store → hybrid search (BM25 + dense, RRF) + rerank → missing-fields checklist with human-in-the-loop review and reproducible evals.",
    architecture:
      "Modular Python package with agent graph, versioned prompts, retrieval (BM25 + dense hashing embeddings), optional cross-encoder rerank, FastAPI API, React UI, and golden YAML eval suites including ClinOCR-Bench integration.",
    challenges: [
      "Reliable extraction from noisy / scanned clinical-style documents",
      "Balancing lexical and dense retrieval with RRF fusion and reranking",
      "Building regression metrics (P/R/F1, MRR, nDCG) that catch retrieval and extraction regressions",
    ],
    results: [
      "Reusable FastAPI + React Document AI service",
      "Hybrid retrieval + checklist workflow with HITL",
      "Eval harness with ClinOCR-Bench and failure mining",
    ],
    screenshots: [
      "/screenshots/referralops-1.jpg",
      "/screenshots/referralops-2.jpg",
    ],
  },
  {
    id: "2",
    slug: "coding-agent",
    title: "Coding Agent (CursorCloneMini)",
    description: "Index-first LangGraph coding agent with Chroma RAG, HITL edits, and VS Code extension",
    longDescription:
      "An index-first coding agent that discovers files, builds an incremental semantic index (Chroma + Gemini embeddings), retrieves with keyword + vector hybrid search, then answers or proposes gated edits via LangGraph multi-agent flows (Groq ReAct coder/tester) with human approve/reject before writes. Shipped as a FastAPI/SSE backend and a Visual Studio Marketplace extension.",
    category: "AI",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "ChromaDB",
      "Gemini Embeddings",
      "Groq",
      "RAG",
      "VS Code Extension",
      "React",
    ],
    duration: "2 months",
    githubUrl: "https://github.com/Kkkiiiirran/CursorCloneMini",
    liveUrl:
      "https://marketplace.visualstudio.com/items?itemName=KiranpreetKaur.coding-agent",
    image: "/projects/coding-agent.jpg",
    problem:
      "Coding assistants either truncate repo context under token limits or apply unsafe edits without review.",
    solution:
      "Built an index-first LangGraph pipeline (intent → discover → incremental Chroma/Gemini RAG → retrieve → answer or gated edit) with HITL before writes and allowlisted post-edit verification (pytest / py_compile).",
    architecture:
      "FastAPI + SSE streams index/retrieve/tool/diff/HITL events; LangGraph multi-agent graph; Chroma incremental upsert by mtime/hash; VS Code extension stores API keys in SecretStorage.",
    challenges: [
      "Keeping semantic index fresh without full rebuilds",
      "Safe, unique-match file edits with human approval",
      "Streaming agent events cleanly to web UI and VS Code",
    ],
    results: [
      "Published on the Visual Studio Marketplace",
      "Answers grounded in retrieved code context",
      "Gated edits with post-edit test verification",
    ],
    screenshots: [
      "/screenshots/coding-agent-1.jpg",
      "/screenshots/coding-agent-2.jpg",
    ],
  },
  {
    id: "3",
    slug: "coding-benchmark-factory",
    title: "Coding Benchmark Factory",
    description:
      "Automated factory that synthesizes fair, hard, diverse coding-agent tasks with Docker-graded evidence reports",
    longDescription:
      "An automated coding-benchmark factory for pallets/click that synthesizes isolated instruction + test suites and oracle patches, then grades them in Docker (nop must fail, oracle must pass). Pre-publish gates cover fairness/hygiene/grounding, weak-LLM difficulty jury with deepening, AST mutation testing, cross-task orthogonality, and Jaccard diversity — with an interactive HTML evidence report of every proof.",
    category: "AI",
    stack: [
      "Python",
      "Docker",
      "pytest",
      "AST / Mutation Testing",
      "LLM Agents",
      "OpenRouter / Groq",
      "Reproducible Eval",
    ],
    duration: "Hackathon (Dec 2026)",
    githubUrl: "https://github.com/Kkkiiiirran/Innodatasub1",
    liveUrl: "https://kkkiiiirran.github.io/Innodatasub1/",
    image: "/projects/innodata-harbor.jpg",
    problem:
      "Coding-agent benchmarks often ship with no proof: tasks can leak answers, be trivially solvable, duplicate each other, or fail to grade reproducibly.",
    solution:
      "Built a staged factory: dual-path synthesis (spec/tests isolated from patch), local fairness gates, Docker nop/oracle validation, weak-model jury for difficulty, mutation kill-rate checks, and orthogonality/diversity reporting — then published an interactive evidence site.",
    architecture:
      "Python task_factory package (planner, synthesizer, gates, packager, validator, jury, mutator, diversity, report) emitting tamper-resistant Docker task bundles plus summary.json / pipeline_run.json / report.html evidence.",
    challenges: [
      "Keeping instruction/tests isolated from the oracle patch (no leakage)",
      "Fairness and nop-leak repairs before Docker grading",
      "Tuning difficulty so weak LLMs fail often enough without invalidating tasks",
    ],
    results: [
      "Docker-validated Click task packages with nop/oracle checks",
      "Mutation kill ~0.93, clean orthogonality, diversity fingerprints",
      "Live interactive evidence report on GitHub Pages",
    ],
    screenshots: [
      "/screenshots/innodata-harbor-1.jpg",
      "/screenshots/innodata-harbor-2.jpg",
    ],
  },
  {
    id: "4",
    slug: "pipingflow-pid-visual-benchmark",
    title: "PipingFlow — P&ID Visual Benchmark",
    description:
      "Synthetic industrial P&ID valve & routing benchmark that isolates VLM perception failures with verifiable answers",
    longDescription:
      "PipingFlow is a seeded visual task factory for chemical/water-treatment Piping & Instrumentation Diagrams (ISA-5.1). It generates synthetic P&IDs and questions that require seeing open vs closed valves, check-valve direction, and true T-junctions vs non-connecting cross-overs — with a pixel-only witness for answers, causal C0/C1/C3 ablations, counterfactual twins, and frontier/open VLM evaluation reports.",
    category: "AI",
    stack: [
      "Python",
      "Synthetic Data",
      "Multimodal Eval",
      "VLM Benchmarking",
      "Pixel Witness",
      "NetworkX",
      "Docker",
    ],
    duration: "Hackathon (Dec 2026)",
    githubUrl: "https://github.com/Kkkiiiirran/Innodatasub2",
    liveUrl: "https://kkkiiiirran.github.io/Innodatasub2/",
    image: "/projects/innodata-visual.jpg",
    problem:
      "Frontier multimodal models often look capable on diagrams while failing basic visual topology — and many benchmarks cannot prove the answer without leaking it in JSON.",
    solution:
      "Built PipingFlow: deterministic P&ID generation + five orthogonal visual skills, zero-JSON pixel-only verification, text-only vs visual causal splits, and scored frontier/open VLM runs with HTML reports.",
    architecture:
      "gen/ (schema, layout, NetworkX solvers, renderer) → validate/ (pixel witness, mutation self-test, audit) → factory/export → eval/ (scoring, baselines, HTML report, RedLite adapter).",
    challenges: [
      "Enforcing vision-required tasks (text-only baselines must fail)",
      "Verifying answers with a pixel-only witness independent of the model",
      "Decomposing perception gaps vs graph reasoning with causal ablations",
    ],
    results: [
      "75 seeded tasks with 100% pixel-mutation self-test catch rate",
      "Measured multimodal gain and perception gaps on Gemini / open VLMs",
      "Live product/report site on GitHub Pages",
    ],
    screenshots: [
      "/screenshots/innodata-visual-1.jpg",
      "/screenshots/innodata-visual-2.jpg",
    ],
  },
  {
    id: "5",
    slug: "multilingual-ocr-translation",
    title: "Multilingual OCR + LLM Translation",
    description: "pytesseract OCR for Hindi and more languages with Gemini LLM translation / Q&A",
    longDescription:
      "A Streamlit app that extracts text from uploaded images using pytesseract (Hindi, English, French, Gujarati, Bengali, Spanish) and translates or answers over the extracted text via Gemini chat sessions with strict translation rules — an end-to-end image → OCR → LLM pipeline for document parsing.",
    category: "AI",
    stack: [
      "Python",
      "pytesseract",
      "Pillow",
      "Streamlit",
      "Google Gemini",
      "OCR",
      "NLP",
    ],
    duration: "1 month",
    githubUrl: "https://github.com/Kkkiiiirran/Text-Recognition-and-Translation",
    image: "/projects/ocr-translation.jpg",
    problem:
      "Scanned documents in Indic and other languages need OCR, translation, and usable answers — not raw image pixels.",
    solution:
      "Combined multilingual Tesseract OCR with Gemini LLM sessions that translate and respond over extracted text while preserving formatting and emitting only the translated content.",
    architecture:
      "Streamlit frontend for multi-image upload and language pickers; pytesseract with custom tessdata packs; Gemini GenerativeModel chat history enforcing translation rules.",
    challenges: [
      "Supporting multiple Tesseract language packs reliably",
      "Keeping LLM outputs exact (no extra commentary)",
      "Handling mixed-language fragments in source text",
    ],
    results: [
      "Working image → OCR → LLM translation pipeline",
      "Hindi + English/French and other language support",
      "Downloadable translation results from the UI",
    ],
    screenshots: [
      "/screenshots/ocr-1.jpg",
      "/screenshots/ocr-2.jpg",
    ],
  },
  {
    id: "6",
    slug: "movielens-hybrid-recommender",
    title: "MovieLens Hybrid Recommender",
    description: "Hybrid SVD + TF-IDF recommender with reproducible evals and a serveable web app",
    longDescription:
      "End-to-end recommendation system on MovieLens 100K combining collaborative filtering (SVD) with content-based TF-IDF/cosine similarity. Hybrid weights tuned by grid search; evaluated with RMSE, MAE, Precision@k, and Recall@k; delivered with a research notebook, report, and recommendation API/web app.",
    category: "AI",
    stack: [
      "Python",
      "scikit-learn",
      "NumPy",
      "Pandas",
      "SVD",
      "TF-IDF",
      "FastAPI",
      "Evaluation Metrics",
    ],
    duration: "1 month",
    githubUrl: "https://github.com/Kkkiiiirran/movielens-hybrid-recommender",
    image: "/projects/movielens.jpg",
    problem:
      "Pure collaborative or content-based recommenders underperform alone on sparse user–item data.",
    solution:
      "Blended SVD collaborative filtering with TF-IDF content similarity; tuned hybrid weights via grid search; measured ranking quality with standard offline metrics.",
    architecture:
      "Notebook-driven experimentation plus a lightweight backend that serves hybrid recommendations to a simple web frontend.",
    challenges: [
      "Sparse ratings and cold-start style gaps",
      "Choosing hybrid weights without overfitting the validation split",
      "Packaging research code into a usable service",
    ],
    results: [
      "Reproducible hybrid ranking experiments",
      "Offline metrics: RMSE, MAE, Precision@k, Recall@k",
      "Serveable recommendation API/web app",
    ],
    screenshots: [
      "/screenshots/movielens-1.jpg",
      "/screenshots/movielens-2.jpg",
    ],
  },
  {
    id: "7",
    slug: "contextual-trpc",
    title: "Contextual tRPC",
    description: "Observability & Audit Infrastructure for APIs - Backend observability library",
    longDescription:
      "A comprehensive backend observability library built with TypeScript and tRPC that provides request-level visibility in backend systems. Delivers scalable request tracing and auditability for modern API architectures.",
    category: "Open Source",
    stack: ["TypeScript", "Node.js", "tRPC", "Observability", "API Design"],
    duration: "3 months",
    githubUrl: "https://github.com/Kkkiiiirran/contextual-trpc",
    liveUrl: "https://github.com/Kkkiiiirran/contextual-trpc#examples",
    image: "/projects/contextual-trpc.jpg",
    problem:
      "Backend systems lack request-level visibility, making it difficult to trace and audit API calls across distributed architectures.",
    solution:
      "Built a TypeScript-based observability library that integrates seamlessly with tRPC to provide comprehensive request tracing, context propagation, and audit logging.",
    architecture:
      "Built on top of tRPC with middleware architecture, enabling context injection and request tracking across the entire API lifecycle.",
    challenges: [
      "Maintaining zero runtime overhead",
      "Ensuring type safety across context propagation",
      "Seamless integration with existing tRPC applications",
    ],
    results: [
      "Delivered scalable request tracing",
      "Enabled comprehensive auditability",
      "Open-sourced with detailed examples",
    ],
    screenshots: ["/screenshots/trpc-1.jpg", "/screenshots/trpc-2.jpg"],
  },
  {
    id: "8",
    slug: "ai-fitness-trainer",
    title: "AI Fitness Trainer",
    description: "Real-Time Pose Tracking with intelligent exercise guidance and form correction",
    longDescription:
      "A browser-based AI fitness trainer that uses computer vision to provide real-time feedback on posture and form during workouts. Combines MediaPipe Pose detection with Google Gemini API for intelligent exercise coaching.",
    category: "AI",
    stack: ["React", "TypeScript", "MediaPipe Pose", "Google Gemini API", "Computer Vision"],
    duration: "2 months",
    githubUrl: "https://github.com/Kkkiiiirran/AI-FITNESS-TRAINER",
    liveUrl: "https://ai-fitness-trainer-tau.vercel.app",
    image: "/projects/ai-fitness.jpg",
    problem:
      "Traditional fitness apps lack real-time feedback on posture and form, making it difficult for users to exercise correctly without a personal trainer.",
    solution:
      "Built a browser-based fitness trainer using MediaPipe Pose for real-time pose detection, React + TypeScript for the UI, and Google Gemini API to provide intelligent exercise guidance and form correction.",
    architecture:
      "Client-side architecture with MediaPipe running in the browser for real-time pose estimation, integrated with Gemini API for intelligent coaching feedback.",
    challenges: [
      "Achieving real-time performance in the browser",
      "Accurate pose detection across different body types",
      "Providing contextual and helpful feedback",
    ],
    results: [
      "Achieved real-time inference at 25–30 FPS",
      "95%+ repetition counting accuracy",
      "Deployed as accessible web application",
    ],
    screenshots: [
      "/screenshots/fitness-1.jpg",
      "/screenshots/fitness-2.jpg",
      "/screenshots/fitness-3.jpg",
    ],
  },
  {
    id: "9",
    slug: "semantic-analysis-support-assistant",
    title: "Semantic Analysis and Support Assistant",
    description: "AI-powered NLP system for large-scale user feedback analysis and response generation",
    longDescription:
      "An intelligent support assistant that analyzes user feedback at scale using advanced NLP techniques. Combines DistilBERT embeddings with classical ML to classify sentiments and generate empathetic, context-aware responses.",
    category: "AI",
    stack: ["Python", "DistilBERT", "Logistic Regression", "Google Gemini API", "NLP", "FastAPI"],
    duration: "2 months",
    githubUrl: "https://github.com/Kkkiiiirran/Semantic-Analysis-and-Review-Assistant-App",
    image: "/projects/semantic-analysis.jpg",
    problem:
      "Large-scale user feedback analysis is time-consuming and requires significant manual effort to categorize and respond to user comments effectively.",
    solution:
      "Developed an AI-powered NLP system using DistilBERT for semantic understanding, Logistic Regression for classification, and Google Gemini API to generate context-aware, empathetic responses to user feedback.",
    architecture:
      "Python-based ML pipeline with DistilBERT embeddings, scikit-learn classification, and Gemini API integration for response generation. Deployed via FastAPI backend.",
    challenges: [
      "Handling diverse user comment formats",
      "Generating empathetic and appropriate responses",
      "Balancing accuracy with inference speed",
    ],
    results: [
      "Achieved 92% classification accuracy",
      "Automated large-scale feedback processing",
      "Reduced response time by 75%",
    ],
    screenshots: ["/screenshots/semantic-1.jpg", "/screenshots/semantic-2.jpg"],
  }
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Cisco Systems",
    position: "Software Engineering Intern – Dev Testing",
    duration: "Jun 2026 – Jul 2026",
    description:
      "Contributing to the development and validation of an AI-powered Subject Matter Expert (SME) assistant for network operations and troubleshooting.",
    achievements: [
      "Developed automated test suites using Python and pytest to validate AI agent workflows",
      "Worked with NetFlow and SPAN for network telemetry analysis",
      "Performed functional, regression, and integration testing for AI-driven network diagnostics",
      "Improved reliability of AI-driven network diagnostics and telemetry analysis systems",
    ],
    technologies: ["Python", "pytest", "NetFlow", "SPAN", "AI Testing", "Network Diagnostics"],
  },
  {
    id: "2",
    company: "D. E. Shaw Group",
    position: "DESIS Ascend Program Mentee",
    duration: "Jan 2025 – Mar 2025",
    description:
      "Designed and developed Contextual tRPC, a backend observability and audit infrastructure library.",
    achievements: [
      "Built Contextual tRPC with TypeScript, Node.js, and tRPC",
      "Integrated structured logging, execution timing, and error tracking",
      "Published library with examples for API observability",
    ],
    technologies: ["TypeScript", "Node.js", "tRPC", "Observability"],
  },
  {
    id: "3",
    company: "SPIN 2027",
    position: "Research Submission — Agentic Adapter Routing for Remote-Sensing VQA",
    duration: "Submitted: Nov 2026 (Paper ID 239)",
    description:
      "Lightweight agentic routing over task-specific LoRA adapters on a shared 4-bit Qwen3-VL-2B for multimodal remote-sensing QA.",
    achievements: [
      "Five task-specific LoRA adapters for single-image, change-detection, and Sentinel-1/2 questions",
      "Framed specialist models as tools with modular orchestration",
      "Submitted research paper (SPIN 2027, Paper ID 239)",
    ],
    technologies: ["Python", "LoRA", "Qwen3-VL", "PyTorch", "VQA", "Remote Sensing"],
  },
  {
    id: "4",
    company: "DoSCI 2026 (Springer LNNS)",
    position: "Research Contributor – Handwritten Gurmukhi Text Recognition",
    duration: "Accepted: DoSCI 2026",
    description:
      "Conducted research on classical machine learning approaches for handwritten character recognition in Gurmukhi script.",
    achievements: [
      "Developed ML pipelines using Support Vector Machines (SVM) with Zoning and PCA",
      "Achieved 91.55% accuracy on dataset of 12,000 character images across 41 classes",
      "Outperformed multiple baseline models through feature engineering",
      "Research accepted for publication in Springer LNNS series",
    ],
    technologies: ["Python", "Scikit-learn", "SVM", "PCA", "Computer Vision", "OpenCV", "OCR"],
  },
];

export const certificates: Certificate[] = [
  {
    id: "1",
    name: "Engineer AI Agents with Agent Development Kit (ADK)",
    issuer: "Google Cloud (Credly)",
    date: "Nov 2026",
    credentialId: "ADK-2026",
    verificationUrl:
      "https://www.credly.com/badges/6c8a6b3d-a2ee-45ce-b003-6f3dc575831e/public_url",
  },
  {
    id: "2",
    name: "AgentOps: Operationalize AI Agents on Google Cloud",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "AGENTOPS-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "3",
    name: "Build AI Agents with Enterprise Databases",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "ENTERPRISE-DB-AGENTS-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "4",
    name: "Model Armor: Securing AI Deployments",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "MODEL-ARMOR-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "5",
    name: "Build Agent Skills with Google",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "AGENT-SKILLS-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "6",
    name: "Optimize Agent Behavior",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "OPTIMIZE-AGENT-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "7",
    name: "Agentic Strategy: Discover, Design, and Prototype",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "AGENTIC-STRATEGY-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "8",
    name: "Understand Google Cloud Agents",
    issuer: "Google Skills",
    date: "Nov 2026",
    credentialId: "GC-AGENTS-2026",
    verificationUrl:
      "https://www.skills.google/public_profiles/33d9836e-e493-4250-954e-63ebc68b9a8a",
  },
  {
    id: "9",
    name: "DESIS Ascend Program",
    issuer: "D. E. Shaw India",
    date: "Jan 2025 – Mar 2025",
    credentialId: "DESIS-2025",
    verificationUrl: "https://www.deshawindia.com/desis-ascend",
  },
];

export const volunteering: Volunteering[] = [
  // Add your volunteering experiences here when available
];

export const skills: Skill[] = [
  // Languages
  { id: "1", name: "Python", category: "Languages", level: 95 },
  { id: "2", name: "TypeScript", category: "Languages", level: 90 },
  { id: "3", name: "JavaScript", category: "Languages", level: 90 },
  { id: "4", name: "HTML/CSS", category: "Languages", level: 90 },
  { id: "5", name: "SQL", category: "Languages", level: 80 },

  // Frontend
  { id: "6", name: "React.js", category: "Frontend", level: 90 },
  { id: "7", name: "Next.js", category: "Frontend", level: 85 },
  { id: "8", name: "TailwindCSS", category: "Frontend", level: 90 },
  { id: "9", name: "Node.js", category: "Frontend", level: 85 },

  // Backend
  { id: "10", name: "FastAPI", category: "Backend", level: 90 },
  { id: "11", name: "tRPC", category: "Backend", level: 85 },
  { id: "12", name: "REST APIs", category: "Backend", level: 90 },

  // Database
  { id: "13", name: "PostgreSQL", category: "Database", level: 80 },
  { id: "14", name: "Redis", category: "Database", level: 75 },
  { id: "15", name: "ChromaDB", category: "Database", level: 85 },
  { id: "16", name: "MongoDB", category: "Database", level: 80 },

  // AI/ML
  { id: "17", name: "LangGraph", category: "AI", level: 85 },
  { id: "18", name: "LangChain", category: "AI", level: 80 },
  { id: "19", name: "RAG / Hybrid Search", category: "AI", level: 90 },
  { id: "20", name: "PyTorch", category: "AI", level: 75 },
  { id: "21", name: "Transformers", category: "AI", level: 80 },
  { id: "22", name: "LoRA", category: "AI", level: 80 },
  { id: "23", name: "OCR / pytesseract", category: "AI", level: 85 },
  { id: "24", name: "Scikit-learn", category: "AI", level: 90 },
  { id: "25", name: "Google ADK", category: "AI", level: 80 },
  { id: "26", name: "Gemini API", category: "AI", level: 85 },
  { id: "27", name: "OpenCV", category: "AI", level: 85 },
  { id: "28", name: "MediaPipe", category: "AI", level: 85 },

  // Cloud
  { id: "29", name: "GCP Cloud Run", category: "Cloud", level: 75 },
  { id: "30", name: "Cloud SQL", category: "Cloud", level: 70 },

  // Tools
  { id: "31", name: "Git", category: "Tools", level: 90 },
  { id: "32", name: "pytest", category: "Tools", level: 85 },
  { id: "33", name: "VS Code", category: "Tools", level: 95 },
  { id: "34", name: "Docker", category: "DevOps", level: 70 },
];

export const testimonials: Testimonial[] = [
  // Add testimonials when available
];

export const stats = [
  { label: "Projects Completed", value: 9 },
  { label: "LeetCode Rating", value: 1994 },
  { label: "CGPA", value: 9.79 },
  { label: "Technologies", value: 34 },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Kkkiiiirran", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/kiranpreet-kaur-/", icon: "linkedin" },
  { name: "LeetCode", url: "https://leetcode.com/u/itskkirran/", icon: "code" },
  { name: "Email", url: "mailto:itskkirran@gmail.com", icon: "mail" },
];
