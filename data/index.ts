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
    image: "/images/projects/referralops/01.png",
    problemIntro:
      "Referral packets arrive as PDFs, text dumps, and fax-like scans. Ops teams still read them by hand before prior-auth work can start.",
    problemPoints: [
      "Staff re-key patient, provider, and clinical fields from noisy multi-page packets",
      "Prior-auth and policy checks depend on finding the right clause across fragmented docs",
      "Pure keyword search misses paraphrases; pure vector search misses exact codes and IDs",
      "Without regression evals, OCR and retrieval changes silently break production quality",
    ],
    solutionSummary:
      "An end-to-end Document AI + RAG agent that loads packets, extracts structured fields, stores context in SQLite, retrieves with hybrid BM25 + dense search (RRF) and reranking, then produces a missing-fields / prior-auth checklist with human-in-the-loop review — backed by golden YAML suites and ClinOCR-Bench metrics.",
    features: [
      "OCR / text ingest for PDF and fax-style referral packets",
      "Structured field extraction into a versioned context store",
      "Hybrid retrieval: BM25 + dense embeddings fused with RRF, optional cross-encoder rerank",
      "Missing-fields and prior-auth checklist with HITL approve / reject",
      "FastAPI service API plus React ops console",
      "Eval harness: golden suites, ClinOCR-Bench, P/R/F1, MRR, nDCG, failure mining",
    ],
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
      "/images/projects/referralops/01.png",
      "/images/projects/referralops/02.png",
      "/images/projects/referralops/03.png",
      "/images/projects/referralops/04.png",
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
    image: "/images/projects/coding-agent/01.png",
    problemIntro:
      "Repo-aware coding assistants either truncate context under token limits or write files without a safe review loop.",
    problemPoints: [
      "Large codebases do not fit in a single prompt window",
      "Blind file edits can break builds without human gates",
      "Full re-indexing on every change is too slow for interactive use",
      "Web UI and IDE extension need the same streaming agent events",
    ],
    solutionSummary:
      "An index-first LangGraph pipeline (intent → discover → incremental Chroma/Gemini RAG → retrieve → answer or gated edit) with HITL before writes and allowlisted post-edit verification (pytest / py_compile), exposed over FastAPI/SSE and a VS Code Marketplace extension.",
    features: [
      "Incremental semantic index with Chroma + Gemini embeddings (mtime/hash upserts)",
      "Hybrid keyword + vector retrieval over the local repo",
      "LangGraph multi-agent flows for answer vs gated edit paths",
      "Human approve / reject before any file write",
      "Post-edit verification via allowlisted pytest / py_compile",
      "FastAPI + SSE event stream for web UI and VS Code extension",
      "Published Visual Studio Marketplace extension with SecretStorage for API keys",
    ],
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
      "/images/projects/coding-agent/01.png",
      "/images/projects/coding-agent/02.png",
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
    image: "/images/projects/coding-benchmark-factory/01.png",
    problemIntro:
      "Coding-agent benchmarks often ship without proof that tasks are fair, hard, diverse, and reproducibly graded.",
    problemPoints: [
      "Instructions or tests can leak the oracle patch",
      "Tasks may be trivially solvable by weak models or duplicates of each other",
      "Without Docker nop/oracle checks, grading is not reproducible",
      "Difficulty and diversity claims lack measurable evidence",
    ],
    solutionSummary:
      "A staged factory with dual-path synthesis (spec/tests isolated from the patch), local fairness gates, Docker nop/oracle validation, a weak-model jury for difficulty, mutation kill-rate checks, and orthogonality/diversity reporting — published as an interactive evidence site.",
    features: [
      "Dual-path synthesis keeping instruction/tests isolated from the oracle patch",
      "Fairness, hygiene, and grounding gates before publish",
      "Docker grading: nop must fail, oracle must pass",
      "Weak-LLM difficulty jury with automatic deepening",
      "AST mutation testing with kill-rate reporting",
      "Cross-task orthogonality and Jaccard diversity fingerprints",
      "Interactive HTML evidence report (summary.json / pipeline_run.json)",
    ],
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
      "/images/projects/coding-benchmark-factory/01.png",
      "/images/projects/coding-benchmark-factory/02.png",
      "/images/projects/coding-benchmark-factory/03.png",
      "/images/projects/coding-benchmark-factory/04.png",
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
    image: "/images/projects/pipingflow-pid-visual-benchmark/01.png",
    problemIntro:
      "Frontier VLMs often look strong on diagrams while failing basic visual topology — and many benchmarks cannot prove the answer without leaking it in JSON.",
    problemPoints: [
      "Open vs closed valves, check-valve direction, and true T-junctions require pixel-level perception",
      "Text-only shortcuts let models score without looking at the diagram",
      "JSON side-channels can leak the ground-truth answer",
      "Perception gaps vs graph reasoning are hard to separate without causal ablations",
    ],
    solutionSummary:
      "PipingFlow generates seeded ISA-5.1 P&IDs and five orthogonal visual skills, verifies answers with a zero-JSON pixel-only witness, runs text-only vs visual causal splits, and scores frontier/open VLMs with HTML evidence reports.",
    features: [
      "Deterministic synthetic P&ID generation (ISA-5.1 style)",
      "Five orthogonal visual skills: valves, check direction, T-junctions, routing, ablations",
      "Pixel-only witness independent of model output / JSON",
      "Causal C0/C1/C3 ablations and counterfactual twins",
      "Text-only baseline that must fail when vision is required",
      "Frontier and open VLM scoring with live HTML reports",
    ],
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
      "/images/projects/pipingflow-pid-visual-benchmark/01.png",
      "/images/projects/pipingflow-pid-visual-benchmark/02.png",
      "/images/projects/pipingflow-pid-visual-benchmark/03.png",
      "/images/projects/pipingflow-pid-visual-benchmark/04.png",
      "/images/projects/pipingflow-pid-visual-benchmark/05.png",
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
    image: "/images/projects/multilingual-ocr-translation/01.png",
    problemIntro:
      "Scanned documents in Indic and other languages need usable text, translation, and answers — not raw image pixels.",
    problemPoints: [
      "Multi-language scans (Hindi, Gujarati, Bengali, and more) break single-language OCR setups",
      "Raw OCR output still needs translation and Q&A for non-native readers",
      "LLMs often add commentary instead of returning clean translations",
      "Mixed-language fragments in one page confuse naïve pipelines",
    ],
    solutionSummary:
      "A Streamlit app that runs multilingual Tesseract OCR, then Gemini chat sessions that translate or answer over the extracted text under strict formatting rules — an image → OCR → LLM pipeline with downloadable results.",
    features: [
      "Multi-image upload with language pickers in Streamlit",
      "pytesseract OCR for Hindi, English, French, Gujarati, Bengali, Spanish",
      "Gemini GenerativeModel chat with strict translation-only rules",
      "Q&A over extracted document text",
      "Downloadable translation outputs from the UI",
    ],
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
      "/images/projects/multilingual-ocr-translation/01.png",
      "/images/projects/multilingual-ocr-translation/02.png",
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
    image: "/images/projects/movielens-hybrid-recommender/01.png",
    problemIntro:
      "Pure collaborative or content-based recommenders underperform alone on sparse user–item data like MovieLens 100K.",
    problemPoints: [
      "Sparse ratings leave collaborative filters cold on unseen pairs",
      "Content-only models ignore community preference signals",
      "Hybrid weights need validation without overfitting a single split",
      "Research notebooks rarely ship as a usable recommendation service",
    ],
    solutionSummary:
      "A hybrid of SVD collaborative filtering and TF-IDF content similarity with grid-searched blend weights, offline ranking metrics (RMSE, MAE, Precision@k, Recall@k), and a lightweight API/web app that serves recommendations.",
    features: [
      "SVD collaborative filtering on MovieLens 100K",
      "TF-IDF / cosine content similarity over movie metadata",
      "Grid search over hybrid blend weights",
      "Offline evals: RMSE, MAE, Precision@k, Recall@k",
      "Research notebook + report for reproducibility",
      "Serveable recommendation API and simple web frontend",
    ],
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
      "/images/projects/movielens-hybrid-recommender/01.png",
      "/images/projects/movielens-hybrid-recommender/02.png",
      "/images/projects/movielens-hybrid-recommender/03.png",
      "/images/projects/movielens-hybrid-recommender/04.png",
      "/images/projects/movielens-hybrid-recommender/05.png",
      "/images/projects/movielens-hybrid-recommender/06.png",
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
    image: "/images/projects/contextual-trpc/01.png",
    problemIntro:
      "Backend APIs often lack request-level visibility, which makes tracing and auditing hard across procedures.",
    problemPoints: [
      "Distributed or multi-procedure calls lose request context",
      "Ad-hoc logging is not type-safe or consistently structured",
      "Audit trails need timing and error metadata without heavy runtime cost",
      "Libraries must drop into existing tRPC apps without rewrite",
    ],
    solutionSummary:
      "A TypeScript observability library for tRPC that injects context, traces requests, and records structured audit logs through middleware — with examples for modern API stacks.",
    features: [
      "tRPC middleware for context injection and request tracking",
      "Structured logging with execution timing and error tracking",
      "Type-safe context propagation across procedures",
      "Low-overhead design aimed at production APIs",
      "Open-source package with documented examples",
    ],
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
    screenshots: ["/images/projects/contextual-trpc/01.png"],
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
    image: "/images/projects/ai-fitness-trainer/01.png",
    problemIntro:
      "Most fitness apps track workouts after the fact — they do not correct posture while you move.",
    problemPoints: [
      "Users cannot see form mistakes without a trainer in the room",
      "Rep counting and posture feedback need real-time, on-device vision",
      "Generic tips are not tied to the exercise the camera sees",
      "Desktop/mobile browsers need usable FPS without a native app",
    ],
    solutionSummary:
      "A browser fitness trainer that runs MediaPipe Pose client-side for live skeleton tracking, counts reps, and uses Gemini for exercise-aware coaching — deployed as a React + TypeScript web app.",
    features: [
      "Real-time MediaPipe Pose tracking in the browser",
      "Rep counting and form feedback during workouts",
      "Gemini-powered coaching and exercise guidance",
      "Exercise library with guided instructions",
      "React + TypeScript UI with live webcam session",
      "Deployed on Vercel for instant access",
    ],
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
      "/images/projects/ai-fitness-trainer/01.png",
      "/images/projects/ai-fitness-trainer/02.png",
      "/images/projects/ai-fitness-trainer/03.png",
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
    image: "/images/projects/semantic-analysis-support-assistant/01.png",
    problemIntro:
      "Large feedback streams are slow to triage manually, and canned replies rarely match the user’s tone.",
    problemPoints: [
      "Support teams drown in unstructured reviews and comments",
      "Sentiment and topic labels are inconsistent without a model",
      "Generic auto-replies feel tone-deaf on negative feedback",
      "Batch analysis needs an API, not just a notebook",
    ],
    solutionSummary:
      "An NLP pipeline that embeds feedback with DistilBERT, classifies sentiment with logistic regression, and drafts empathetic replies via Gemini — served through a FastAPI backend for scale.",
    features: [
      "DistilBERT embeddings for semantic understanding of feedback",
      "Logistic Regression sentiment / category classification",
      "Gemini-generated context-aware, empathetic responses",
      "Batch processing for large feedback corpora",
      "FastAPI backend for inference and response generation",
    ],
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
    screenshots: [
      "/images/projects/semantic-analysis-support-assistant/01.png",
      "/images/projects/semantic-analysis-support-assistant/02.png",
    ],
  },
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
