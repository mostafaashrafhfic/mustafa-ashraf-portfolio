# 📐 Project Data Schema Specification (JSON)

> **الغرض:** فصل كود الموقع بالكامل عن بيانات المشاريع. لإضافة أي مشروع جديد مستقبلاً، يكفي إنشاء ملف `project-data/<project-slug>.json` دون الحاجة لتعديل أو إعادة بناء كود الواجهة.

---

## 📄 بنية ملف المشروع القياسي (`project-data/<project-slug>.json`)

```json
{
  "$schema": "./schema.json",
  "id": "oncorag",
  "slug": "oncorag",
  "title": "OncoRAG: Clinical Knowledge Retrieval System",
  "category": "RAG Systems",
  "track": "ai", // "ai" | "automation"
  "featured": true,
  "status": "Production-Ready", // "Production-Ready" | "Prototype" | "Research"
  "tagline": "Modular RAG pipeline with dense retrieval and reranking for clinical oncology decision support.",
  "role": "Team Leader & Lead Architect",
  "timeline": "3 Months (2024)",
  
  "links": {
    "github": "https://github.com/your-username/oncorag",
    "liveDemo": null,
    "paperOrArticle": null
  },
  
  "media": {
    "thumbnail": "/assets/03_projects/oncorag/screenshots/01-overview.webp",
    "heroArchitecture": "/assets/03_projects/oncorag/architecture.png",
    "screenshots": [
      "/assets/03_projects/oncorag/screenshots/01-overview.webp",
      "/assets/03_projects/oncorag/screenshots/02-interface.webp",
      "/assets/03_projects/oncorag/screenshots/03-results.webp"
    ],
    "demoVideo": "/assets/03_projects/oncorag/demo/demo.mp4",
    "demoVideoPoster": "/assets/03_projects/oncorag/demo/poster.webp"
  },
  
  "techStack": [
    { "name": "Python", "category": "Language" },
    { "name": "LangChain", "category": "Framework" },
    { "name": "Qdrant", "category": "Vector DB" },
    { "name": "HuggingFace", "category": "Models" },
    { "name": "FastAPI", "category": "Backend" },
    { "name": "Docker", "category": "Deployment" }
  ],
  
  "metrics": [
    { "label": "Retrieval Recall@5", "value": "92.4%", "context": "Evaluated against oncology Q&A benchmark" },
    { "label": "Context Latency", "value": "420ms", "context": "Dense retrieval + ColBERT rerank" },
    { "label": "Citation Accuracy", "value": "98.1%", "context": "Verified against source clinical trials" }
  ],
  
  "caseStudy": {
    "problem": "Clinical oncologists face an overwhelming volume of newly published research papers and trial updates, making evidence-based treatment discovery time-consuming and error-prone during consultations.",
    "solution": "Built an enterprise-grade RAG pipeline that processes PubMed & ASCO oncology corpora, embeds clinical chunks into Qdrant, applies cross-encoder reranking to prioritize high-confidence medical evidence, and generates grounded clinical answers with explicit citations.",
    "pipelineSteps": [
      {
        "step": 1,
        "title": "Ingestion & Semantic Chunking",
        "description": "Medical PDF parsing with layout analysis and clinical token-aware chunking."
      },
      {
        "step": 2,
        "title": "Hybrid Dense-Sparse Retrieval",
        "description": "Bi-encoder semantic search combined with BM25 lexical matching."
      },
      {
        "step": 3,
        "title": "Cross-Encoder Reranking",
        "description": "Filtering top 50 candidates down to top 5 medically relevant chunks."
      },
      {
        "step": 4,
        "title": "Grounded Generation & Citation",
        "description": "Domain-prompted LLM inference with mandatory DOI citations and hallucination checks."
      }
    ],
    "challengesAndLearnings": "Handling contradictory trial findings required a dynamic consensus score module before presenting recommendations to the user.",
    "mySpecificContributions": [
      "Architected the modular retrieval and reranking pipeline.",
      "Led a 4-person engineering team across vector database selection and evaluation.",
      "Optimized query embedding caching reducing redundant vector lookups by 64%."
    ]
  }
}
```

---

## 🛠️ كيفية إضافة مشروع جديد مستقبلاً في 3 خطوات بسيطة:

1. أنشئ مجلداً جديداً داخل `assets/03_projects/<project-name>/` وضع بداخله الصور/الفيديو ومخطط المعمارية.
2. أنشئ ملف `project-data/<project-name>.json` واملأ الحقول السابقة ببيانات مشروعك الحقيقية.
3. افتح الموقع محلياً أو ادفعه إلى GitHub — سيقوم الموقع تلقائياً بإنشاء بطاقة المشروع، وحساب التصنيفات، وإنشاء صفحة دراسة الحالة الكاملة دون أي تعديل في كود الـ React.
