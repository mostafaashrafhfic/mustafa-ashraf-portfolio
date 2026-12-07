// Authentic verified profile, stack & credential constants for Mustafa Ashraf's portfolio.

export interface SkillCategory {
  title: string;
  subtitle: string;
  repoProofEn?: string;
  repoProofAr?: string;
  repoSlug?: string;
  skills: { name: string; tag?: string }[];
}

export const PERSONAL_INFO = {
  name: "Mustafa Ashraf",
  arabicName: "مصطفى أشرف",
  title: "Production AI & ML Systems Engineer",
  tagline: "I build AI systems that survive production.",
  subtitle:
    "Citation-grounded Clinical RAG, stateful LangGraph & MCP agent runtimes, geospatial ML twins, and quantized microservices backed by automated tests.",
  location: "Cairo, Egypt",
  email: "mostafaashrafhfic@gmail.com",
  phone: "+20 101 063 5632",
  rawPhone: "201010635632",
  whatsapp: "https://wa.me/201010635632",
  github: "https://github.com/mostafaashrafhfic",
  linkedin: "https://www.linkedin.com/in/mostafa-abu-ismail-a726a7350/",
  resumeUrl: "/assets/05_resume/Mustafa-Ashraf-Resume.pdf",
  certificatesUrl:
    "https://drive.google.com/drive/folders/1sJCDIt3O7ut0yxjdyNBiukWV9XvVXLpF?usp=sharing",
  bio: "Systems engineer and technical AI trainer (DEPI, NTI, CREATIVA) building verifiable ML pipelines, clinical RAG services with deterministic staging math, and multi-process LLM/MCP gateways.",
  humanTouch:
    "Based in Cairo, shipping AI pipelines that hold up under real user traffic, usually with a glass of mint tea on the desk.",
  education: {
    degree: "B.Sc. in Communications & Electronics Engineering",
    institution: "Al-Azhar University, Faculty of Engineering",
    graduation: "Expected 2028",
    focus: "Applied AI, Signal Processing, Machine Learning, and Distributed Systems",
  },
  trainerRoles: [
    {
      organization: "DEPI",
      role: "AI & Machine Learning Trainer",
      fullName: "Digital Egypt Pioneers Initiative (MCIT)",
    },
    {
      organization: "NTI",
      role: "AI & Machine Learning Trainer",
      fullName: "National Telecommunications Institute",
    },
    {
      organization: "CREATIVA",
      role: "Applied AI & Microservices Trainer",
      fullName: "CREATIVA Innovation Hubs",
    },
  ],
  hackathons: [
    {
      name: "DEPI — Digital Egypt Pioneers Initiative",
      issuer: "Ministry of Communications & Information Technology (MCIT)",
      role: "AI & Machine Learning Trainer",
      description:
        "Training cohorts of software engineers in practical deep learning, vector retrieval, and production deployment.",
    },
    {
      name: "NTI — National Telecommunications Institute",
      issuer: "National Telecommunications Institute (NTI)",
      role: "AI & Machine Learning Trainer",
      description:
        "Leading hands-on workshops covering NLP architectures, transformer fine-tuning, and containerized APIs.",
    },
    {
      name: "ITI — Information Technology Institute",
      issuer: "Information Technology Institute (ITI)",
      role: "Certified Graduate — AI Agents Track",
      description:
        "Intensive applied fellowship focused on stateful Python agent graphs, tool execution, and CI testing.",
    },
    {
      name: "CREATIVA Innovation Hub",
      issuer: "CREATIVA Egypt",
      role: "Applied AI Technical Trainer",
      description:
        "Delivering technical tracks on Dockerized AI microservices and cloud deployment patterns.",
    },
    {
      name: "Huawei ICT Academy — HCIA-AI",
      issuer: "Huawei Technologies",
      role: "HCIA-AI Certified",
      description:
        "Certified in deep learning math foundations, neural network architectures, and AI compute engines.",
    },
  ],
};

export const TECHNICAL_PILLARS = [
  {
    id: "rag",
    number: "01",
    title: "Hybrid RAG & Clinical Grounding",
    description:
      "BM25 + dense vector search (ChromaDB / Qdrant), Reciprocal Rank Fusion (RRF), layout-aware PDF parsing, and strict citation verification.",
    metrics: "100% Traceable Citations • 0% Cloud Egress",
    iconName: "Database",
  },
  {
    id: "agents",
    number: "02",
    title: "Stateful Agents & MCP Gateways",
    description:
      "LangGraph cyclical state machines, FastMCP servers, multi-process Go/Node LLM gateways, consent HUDs, and AbortController circuit breakers.",
    metrics: "48/48 CI Tests • <250ms Local OCR",
    iconName: "Bot",
  },
  {
    id: "ml-benchmarks",
    number: "03",
    title: "Empirical ML & Geospatial Twins",
    description:
      "19-model side-by-side NLP evaluation, INT8 ONNX quantization, H3 spatial hexagonal indexing, GeoTIFF rasters, and Parquet pipelines.",
    metrics: "<4ms CPU Inference • 19 Evaluated Models",
    iconName: "Cpu",
  },
  {
    id: "systems",
    number: "04",
    title: "Full-Stack & Offline-First Delivery",
    description:
      "Async FastAPI microservices, Docker Compose, Windows Electron EXE + Android APK offline-first sync with WebCrypto, and WXT Chrome MV3 extensions.",
    metrics: "Dockerized APIs • Multi-Platform Shipped",
    iconName: "Server",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "RAG & Multimodal AI",
    subtitle: "Retrieval & Grounding",
    repoProofEn: "OncoRAG Ultra • CareerPilot AI",
    repoProofAr: "OncoRAG Ultra • CareerPilot AI",
    repoSlug: "oncorag",
    skills: [
      { name: "LangChain & RRF", tag: "Hybrid RAG" },
      { name: "ChromaDB / Qdrant", tag: "Vector Store" },
      { name: "Gemini Multimodal", tag: "Vision & TTS" },
      { name: "PyMuPDF Layout OCR", tag: "Ingestion" },
      { name: "BM25 + Cross-Encoder", tag: "Reranking" },
      { name: "Whisper Alignment", tag: "Audio/ASR" },
    ],
  },
  {
    title: "Agents, MCP & Gateways",
    subtitle: "Orchestration & Runtimes",
    repoProofEn: "AIStudio2API v3 • Desktop Pilot • Chef AI",
    repoProofAr: "AIStudio2API v3 • Desktop Pilot • Chef AI",
    repoSlug: "aistudio-gateway",
    skills: [
      { name: "LangGraph", tag: "State Graphs" },
      { name: "FastMCP / MCP Tools", tag: "13+ Tools" },
      { name: "Go + Node.js Gateways", tag: "Multi-Process" },
      { name: "Windows UIA & OCR", tag: "<250ms HUD" },
      { name: "Pydantic v2 Contracts", tag: "Guardrails" },
      { name: "WXT Chrome MV3", tag: "Browser Ext" },
    ],
  },
  {
    title: "ML, Geospatial & Inference",
    subtitle: "Evaluation & Quantization",
    repoProofEn: "UrbanMind AI • 19-Model ONNX",
    repoProofAr: "UrbanMind AI • مصفوفة ONNX",
    repoSlug: "urbanmind-ai",
    skills: [
      { name: "ONNX Runtime (INT8)", tag: "<4ms CPU" },
      { name: "PyTorch & Transformers", tag: "DeBERTa-v3" },
      { name: "LightGBM & Linear SVM", tag: "Calibrated" },
      { name: "Uber H3 & GeoTIFF", tag: "Geospatial" },
      { name: "Apache Parquet / Pandas", tag: "Data Pipelines" },
      { name: "Scikit-Learn", tag: "19-Model Eval" },
    ],
  },
  {
    title: "Systems, Apps & QA",
    subtitle: "Production Packaging",
    repoProofEn: "Smart Ledger v6 • MoMation Studio",
    repoProofAr: "دفتر التقسيط الذكي v6 • MoMation",
    repoSlug: "smart-ledger-v6",
    skills: [
      { name: "Python & FastAPI", tag: "Async ASGI" },
      { name: "TypeScript & React 18", tag: "RTL / LTR SPA" },
      { name: "Electron EXE & Android APK", tag: "Offline-First" },
      { name: "SQLAlchemy / Alembic", tag: "Migrations" },
      { name: "WebCrypto & TLS 1.3", tag: "Security" },
      { name: "Docker & PyTest CI", tag: "48/48 Tests" },
    ],
  },
];
