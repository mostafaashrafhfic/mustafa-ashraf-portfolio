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
  rawPhone: "201010635632",
  whatsapp: "https://wa.me/201010635632",
  telegramBot: "https://t.me/Mostafa_servantsbot",
  telegramBotUsername: "Mostafa_servantsbot",
  telegramBotToken: "8778468048:AAHyrHLqXhu5cA2iDUUlWaMmCNmKUck04zo",
  github: "https://github.com/mostafaashrafhfic",
  linkedin: "https://www.linkedin.com/in/mostafa-abu-ismail-a726a7350/",
  resumeUrl: "/assets/05_resume/Mustafa-Ashraf-Resume.pdf",
  certificatesUrl: "https://drive.google.com/drive/folders/1sJCDIt3O7ut0yxjdyNBiukWV9XvVXLpF?usp=sharing",
  bio: "Systems engineer, AI developer, and technical trainer (DEPI, NTI, CREATIVA) focused on building end-to-end Machine Learning pipelines, clinical RAG architectures with strict guardrails, and stateful agent orchestration. Committed to verifiable proof of work, honest benchmarks, and resilient microservices that survive production.",
  humanTouch: "Based in Cairo, engineering AI systems that don't break when real users touch them — usually over a glass of strong mint tea.",
  education: {
    degree: "B.Sc. in Telecommunications & Electronics Engineering",
    institution: "Al-Azhar University, Egypt",
    graduation: "Expected 2028",
    focus: "Applied AI, Machine Learning, Signal Processing, and Systems Integration"
  },
  trainerRoles: [
    { organization: "DEPI", role: "AI & Machine Learning Trainer", fullName: "Digital Egypt Pioneers Initiative" },
    { organization: "NTI", role: "AI & Machine Learning Trainer", fullName: "National Telecommunications Institute" },
    { organization: "CREATIVA", role: "AI & Machine Learning Trainer", fullName: "CREATIVA Innovation Hub" }
  ],
  hackathons: [
    {
      name: "DEPI — Digital Egypt Pioneers Initiative",
      issuer: "Ministry of Communications and Information Technology (MCIT)",
      role: "AI & Machine Learning Trainer",
      description: "Delivered AI/ML training sessions to cohorts of software engineers and developers as part of Egypt's national digital transformation initiative."
    },
    {
      name: "NTI — National Telecommunications Institute",
      issuer: "National Telecommunications Institute (NTI)",
      role: "AI & Machine Learning Trainer",
      description: "Conducted structured AI & ML workshops for engineers and professionals, covering practical deep learning, NLP, and production deployment."
    },
    {
      name: "CREATIVA Innovation Hub",
      issuer: "CREATIVA Innovation Hubs",
      role: "AI Trainer & Applied AI Program",
      description: "Delivered AI training and advanced sessions in containerized microservice architectures, enterprise cloud deployments, and applied AI systems."
    },
    {
      name: "ITI — AI Agents Development using Python",
      issuer: "Information Technology Institute (ITI)",
      role: "Certified Graduate",
      description: "Intensive applied program focused on autonomous agentic workflows, function calling, state orchestration, and production deployments."
    },
    {
      name: "Orange AI Hackathon",
      issuer: "Orange Egypt & Partners",
      role: "Hackathon Finalist",
      description: "Applied artificial intelligence challenge developing intelligent predictive models for real-world enterprise constraints."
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
