export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: { name: string; tag?: string }[];
}

export const PERSONAL_INFO = {
  name: "Mustafa Ashraf",
  arabicName: "مصطفى أشرف",
  title: "Production AI & ML Systems Engineer",
  tagline: "I build AI systems that survive production.",
  subtitle: "Clinical RAG with cited answers, agent workflows with guardrails, and ML APIs backed by tests and measurable performance.",
  location: "Cairo, Egypt",
  email: "mostafaashrafhfic@gmail.com",
  phone: "+20 101 063 5632",
  github: "https://github.com/mostafaashrafhfic",
  linkedin: "https://www.linkedin.com/in/mostafa-abu-ismail-a726a7350/",
  resumeUrl: "/assets/05_resume/Mustafa-Ashraf-Resume.pdf",
  bio: "Systems engineer and AI developer focused on building end-to-end Machine Learning pipelines, clinical RAG architectures with strict guardrails, and stateful agent orchestration. Committed to verifiable proof of work, honest benchmarks, and resilient microservices that survive production.",
  humanTouch: "Based in Cairo, engineering AI systems that don't break when real users touch them — usually over a glass of strong mint tea.",
  education: {
    degree: "B.Sc. in Telecommunications & Electronics Engineering",
    institution: "Al-Azhar University, Egypt",
    graduation: "Expected 2028",
    focus: "Applied AI, Machine Learning, Signal Processing, and Systems Integration"
  },
  hackathons: [
    {
      name: "ITI — AI Agents Development using Python",
      issuer: "Information Technology Institute (ITI)",
      description: "Intensive applied program focused on autonomous agentic workflows, function calling, state orchestration, and production deployments."
    },
    {
      name: "Orange AI Hackathon",
      issuer: "Orange Egypt & Partners",
      description: "Applied artificial intelligence challenge developing intelligent predictive models for real-world enterprise constraints."
    },
    {
      name: "INSTANT x ODC x CREATIVA AI Hackathon",
      issuer: "Orange Digital Center & CREATIVA",
      description: "Collaborative technical hackathon engineering software solutions powered by domain-tuned AI and machine learning."
    }
  ]
};

export const TECHNICAL_PILLARS = [
  {
    id: "rag",
    number: "01",
    title: "RAG & Information Retrieval",
    description: "Enterprise dense retrieval, hybrid vector search (ChromaDB / Qdrant), cross-encoder reranking, and citation-grounded generation.",
    metrics: "Sub-second Latency • Multi-Source Citations",
    iconName: "Database"
  },
  {
    id: "agents",
    number: "02",
    title: "Agentic Systems & Automation",
    description: "Stateful agent graphs using LangGraph, Google Gemini multimodal tool-calling, runtime safety fallbacks, and real-time abort control.",
    metrics: "48/48 Passed Tests • Dynamic Tool Use",
    iconName: "Bot"
  },
  {
    id: "ml-benchmarks",
    number: "03",
    title: "Machine Learning & Benchmarking",
    description: "Systematic model evaluation across classical ML, gradient-boosted trees (LightGBM), and transformers (DeBERTa / RoBERTa).",
    metrics: "19 Evaluated Architectures • Calibrated Probabilities",
    iconName: "Cpu"
  },
  {
    id: "systems",
    number: "04",
    title: "Production AI Microservices",
    description: "FastAPI async endpoints, Docker containerization, thread-safe model caching, telemetry logging, and enterprise security.",
    metrics: "~4ms Inference Time • High Throughput",
    iconName: "Server"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core AI & Frameworks",
    subtitle: "Orchestration & Architectures",
    skills: [
      { name: "LangChain", tag: "RAG" },
      { name: "LangGraph", tag: "Agents" },
      { name: "Google Gemini", tag: "Multimodal" },
      { name: "ChromaDB", tag: "Vector DB" },
      { name: "FAISS / Qdrant", tag: "Embeddings" },
      { name: "Hugging Face", tag: "Transformers" }
    ]
  },
  {
    title: "Machine Learning & Data",
    subtitle: "Modeling & Evaluation",
    skills: [
      { name: "Python", tag: "3.10 / 3.11+" },
      { name: "Scikit-Learn", tag: "Classical ML" },
      { name: "LightGBM", tag: "Boosted Trees" },
      { name: "PyTorch", tag: "Deep Learning" },
      { name: "Pandas & NumPy", tag: "Data Processing" },
      { name: "NLTK", tag: "NLP" }
    ]
  },
  {
    title: "Backend & Systems",
    subtitle: "APIs & Data Layers",
    skills: [
      { name: "FastAPI", tag: "Async ASGI" },
      { name: "SQLAlchemy 2.0", tag: "ORM" },
      { name: "Redis", tag: "Caching" },
      { name: "REST APIs", tag: "Endpoints" },
      { name: "SQL / SQLite / PG", tag: "Databases" },
      { name: "JWT & PBKDF2", tag: "Security" }
    ]
  },
  {
    title: "DevOps & Engineering Tools",
    subtitle: "Infrastructure & Quality",
    skills: [
      { name: "Docker & Compose", tag: "Containers" },
      { name: "Git & GitHub", tag: "Version Control" },
      { name: "Linux / Bash", tag: "Environment" },
      { name: "Unit & Integration Testing", tag: "QA" },
      { name: "VS Code", tag: "Tooling" },
      { name: "Rate Limiting", tag: "Resilience" }
    ]
  }
];
