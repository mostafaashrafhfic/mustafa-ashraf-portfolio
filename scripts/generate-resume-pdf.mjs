// Reproducible single-page A4 ATS Resume PDF builder for Mustafa Ashraf
// Run via: npm run build:resume
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findBrowserExecutable() {
  for (const candidate of BROWSER_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('No local Chrome/Edge executable found to compile Resume PDF.');
}

const RESUME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Mustafa Ashraf — Production AI & ML Systems Engineer Resume</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 8.5mm 11.5mm 8.5mm 11.5mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html, body {
      width: 100%;
      background: #ffffff;
      color: #111827;
      font-family: "Georgia", "Times New Roman", Times, serif;
      font-size: 9.05pt;
      line-height: 1.29;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    a {
      color: #0f3d68;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .header {
      text-align: center;
      margin-bottom: 5.5pt;
    }
    .name {
      font-size: 19pt;
      font-weight: 700;
      color: #091526;
      letter-spacing: 0.2px;
      line-height: 1.1;
    }
    .role-title {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 9.4pt;
      font-weight: 600;
      color: #0f3d68;
      margin-top: 1.5pt;
      letter-spacing: 0.15px;
    }
    .contact-bar {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 8.15pt;
      color: #374151;
      margin-top: 3pt;
      line-height: 1.35;
    }
    .contact-bar .sep {
      color: #9ca3af;
      margin: 0 4pt;
    }
    .section {
      margin-top: 5.8pt;
    }
    .section-title {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 8.9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.65px;
      color: #0f2942;
      border-bottom: 1pt solid #0f2942;
      padding-bottom: 1.2pt;
      margin-bottom: 3.8pt;
    }
    .summary {
      font-size: 8.85pt;
      color: #1f2937;
      text-align: justify;
      line-height: 1.32;
    }
    .entry {
      margin-bottom: 4.2pt;
    }
    .entry:last-child {
      margin-bottom: 0;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
    }
    .entry-title-wrap {
      min-width: 0;
    }
    .entry-title {
      font-size: 9.25pt;
      font-weight: 700;
      color: #091526;
    }
    .entry-tech {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 7.9pt;
      font-weight: 600;
      color: #0f3d68;
    }
    .entry-meta {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 8pt;
      font-weight: 600;
      color: #374151;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .sub-line {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
      font-style: italic;
      font-size: 8.55pt;
      color: #374151;
      margin-bottom: 1.2pt;
    }
    ul.bullets {
      margin-left: 12pt;
      margin-top: 1.2pt;
    }
    ul.bullets li {
      font-size: 8.75pt;
      color: #1f2937;
      margin-bottom: 1.2pt;
      line-height: 1.28;
    }
    ul.bullets li:last-child {
      margin-bottom: 0;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: 110pt 1fr;
      row-gap: 1.8pt;
      column-gap: 8pt;
      font-size: 8.7pt;
      line-height: 1.28;
    }
    .skill-cat {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-weight: 700;
      font-size: 8.3pt;
      color: #091526;
    }
    .skill-items {
      color: #1f2937;
    }
    .repo-link {
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
      font-size: 7.9pt;
      font-weight: 600;
      color: #0f3d68;
      white-space: nowrap;
      flex-shrink: 0;
    }
  </style>
</head>
<body>
  <!-- HEADER -->
  <header class="header">
    <h1 class="name">Mustafa Ashraf</h1>
    <div class="role-title">Production AI &amp; Machine Learning Systems Engineer &nbsp;|&nbsp; Technical AI Trainer</div>
    <div class="contact-bar">
      Cairo, Egypt (On-Site &amp; Global Remote)
      <span class="sep">|</span>
      <a href="tel:+201010635632">+20 101 063 5632</a>
      <span class="sep">|</span>
      <a href="mailto:mostafaashrafhfic@gmail.com">mostafaashrafhfic@gmail.com</a>
      <span class="sep">|</span>
      <a href="https://mustafa-ashraf.com/">mustafa-ashraf.com</a>
      <br />
      <a href="https://github.com/mostafaashrafhfic">github.com/mostafaashrafhfic</a>
      <span class="sep">|</span>
      <a href="https://www.linkedin.com/in/mostafa-abu-ismail-a726a7350/">linkedin.com/in/mostafa-abu-ismail</a>
      <span class="sep">|</span>
      <a href="https://drive.google.com/drive/folders/1sJCDIt3O7ut0yxjdyNBiukWV9XvVXLpF?usp=sharing">Verified Certificates &amp; Credentials</a>
    </div>
  </header>

  <!-- EXECUTIVE PROFILE -->
  <section class="section">
    <h2 class="section-title">Executive Summary</h2>
    <p class="summary">
      Production-focused <strong>AI &amp; ML Systems Engineer</strong> and <strong>Technical Trainer (DEPI, NTI, CREATIVA)</strong> specializing in citation-grounded <strong>RAG architectures</strong>, stateful <strong>LangGraph multi-agent workflows</strong>, and low-latency <strong>FastAPI / ONNX microservices</strong>. Proven track record shipping container-hardened AI systems backed by automated CI test suites (<strong>48/48 PyTests</strong>), systematic multi-architecture benchmarks (<strong>19 NLP models</strong>, <strong>~3.8ms CPU inference</strong>), and large-scale geospatial ML feature stores.
    </p>
  </section>

  <!-- TECHNICAL EXPERIENCE -->
  <section class="section">
    <h2 class="section-title">Technical Experience</h2>
    <div class="entry">
      <div class="entry-head">
        <span class="entry-title">AI &amp; Machine Learning Technical Trainer</span>
        <span class="entry-meta">Cairo, Egypt</span>
      </div>
      <div class="sub-line">
        <span>DEPI (MCIT Digital Egypt Pioneers) &bull; National Telecommunications Institute (NTI) &bull; CREATIVA Hubs</span>
        <span class="entry-meta">Applied AI Cohorts</span>
      </div>
      <ul class="bullets">
        <li>Delivered hands-on AI/ML engineering cohorts and workshops for software developers covering Deep Learning, Transformer NLP, hybrid vector retrieval, and production deployment standards.</li>
        <li>Mentored engineering teams from experimental notebooks to containerized <strong>FastAPI</strong> microservices with <strong>Pydantic v2</strong> validation, deterministic guardrails, and automated testing.</li>
      </ul>
    </div>
  </section>

  <!-- PRODUCTION AI & ML PROJECTS -->
  <section class="section">
    <h2 class="section-title">Selected Production AI &amp; ML Systems</h2>

    <div class="entry">
      <div class="entry-head">
        <div class="entry-title-wrap">
          <span class="entry-title">OncoRAG Ultra — Clinical Oncology Hybrid RAG</span>
          <span class="entry-tech"> &nbsp;|&nbsp; Python, FastAPI, ChromaDB, BM25/RRF, Gemini Vision, Docker</span>
        </div>
        <a class="repo-link" href="https://github.com/mostafaashrafhfic/OncoRAG-ULTRA-RAG">GitHub: OncoRAG-ULTRA-RAG &#8599;</a>
      </div>
      <ul class="bullets">
        <li>Engineered an air-gapped clinical decision-support RAG pipeline across <strong>10 official NCCN oncology guidelines</strong>, combining dense clinical embeddings with sparse BM25 search via Reciprocal Rank Fusion (RRF) for <strong>92.4% guideline recall</strong>.</li>
        <li>Built deterministic <strong>4-factor AJCC TNM staging math calibration</strong>, multimodal histology/pathology PDF OCR, and strict <strong>100% citation-grounding gates</strong> preventing clinical hallucinations at $0 cloud vector cost.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div class="entry-title-wrap">
          <span class="entry-title">Chef AI Pro 2.0 — Stateful Multi-Agent System</span>
          <span class="entry-tech"> &nbsp;|&nbsp; Python, LangGraph, Gemini Flash, Tavily, Redis, Docker</span>
        </div>
        <a class="repo-link" href="https://github.com/mostafaashrafhfic/chef-ai-pro-langchain">GitHub: chef-ai-pro-langchain &#8599;</a>
      </div>
      <ul class="bullets">
        <li>Architected a cyclical <strong>LangGraph</strong> multi-agent state machine integrating multimodal fridge vision OCR, parallel <strong>Tavily + USDA</strong> tool calling, allergen safety loops, and real-time <code>AbortController</code> circuit breakers.</li>
        <li>Hardened with <strong>JWT + Fernet</strong> encryption, PBKDF2 hashing, Redis state caching, and <strong>48/48 passing automated unit &amp; async integration tests (100% CI pass rate)</strong>.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div class="entry-title-wrap">
          <span class="entry-title">UrbanMind AI — Cairo Urban Intelligence ML Twin</span>
          <span class="entry-tech"> &nbsp;|&nbsp; Python, Uber H3, GeoTIFF, Parquet, Scikit-Learn</span>
        </div>
        <span class="entry-meta">Geospatial ML Digital Twin</span>
      </div>
      <ul class="bullets">
        <li>Constructed a metropolitan ML decision-support twin covering <strong>Cairo Governorate (2,887.8 km&sup2;, 10.48M residents)</strong> indexed across <strong>3,488 Uber H3 (Res-8) hexagonal cells</strong> and <strong>250+ engineered spatial features</strong>.</li>
        <li>Unified <strong>19 certified multi-modal geospatial layers</strong> with an ML intelligence engine enforcing 100% population mass conservation for urban infrastructure analytics.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div class="entry-title-wrap">
          <span class="entry-title">E-Commerce Sentiment &amp; 19-Model NLP Benchmark</span>
          <span class="entry-tech"> &nbsp;|&nbsp; PyTorch, DeBERTa-v3, LightGBM, ONNX, FastAPI</span>
        </div>
        <a class="repo-link" href="https://github.com/mostafaashrafhfic/womens-clothing-sentiment">GitHub: womens-clothing-sentiment &#8599;</a>
      </div>
      <ul class="bullets">
        <li>Systematically benchmarked <strong>19 classical, gradient-boosted, and Transformer NLP architectures</strong> across <strong>23,486 reviews</strong>, achieving <strong>95.36% accuracy</strong> with calibrated probability outputs.</li>
        <li>Deployed quantized <strong>ONNX Runtime</strong> / calibrated Linear SVM inference inside a Dockerized FastAPI service achieving <strong>~3.8ms CPU latency</strong> and <strong>$0 cloud token fees</strong>.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-head">
        <div class="entry-title-wrap">
          <span class="entry-title">AI Agent Tooling, MCP Servers &amp; Applied Platforms</span>
          <span class="entry-tech"> &nbsp;|&nbsp; TypeScript, Python, Node.js, MCP SDK, WXT/MV3, Playwright</span>
        </div>
        <a class="repo-link" href="https://mustafa-ashraf.com/">Portfolio: mustafa-ashraf.com &#8599;</a>
      </div>
      <ul class="bullets">
        <li>Developed production <strong>Model Context Protocol (MCP)</strong> servers (<em>AIStudio2API</em>, <em>Social API Publisher</em> — 30+ agent tools with automated verification tests), an AI interview &amp; job-matching platform (<em>CareerPilot AI</em>), and a privacy-first EN/AR Chrome MV3 extension (<em>AI Universal Auto-Fill</em>).</li>
      </ul>
    </div>
  </section>

  <!-- TECHNICAL SKILLS -->
  <section class="section">
    <h2 class="section-title">Technical Skills</h2>
    <div class="skills-grid">
      <div class="skill-cat">LLM &amp; Agentic AI</div>
      <div class="skill-items">LangGraph, LangChain, Hybrid RAG (Dense + BM25 / RRF), Google Gemini Multimodal, MCP Servers, Tool Calling, Guardrails</div>

      <div class="skill-cat">ML, DL &amp; NLP</div>
      <div class="skill-items">Python (3.10/3.11+), PyTorch, Hugging Face Transformers (DeBERTa-v3, RoBERTa), LightGBM, Scikit-Learn, ONNX Quantization, Optuna</div>

      <div class="skill-cat">Data &amp; Vector Stores</div>
      <div class="skill-items">ChromaDB, FAISS, Qdrant, Pandas, NumPy, Parquet, Uber H3 Spatial Indexing, GeoTIFF Processing, SQL (PostgreSQL / SQLite)</div>

      <div class="skill-cat">Backend &amp; DevOps</div>
      <div class="skill-items">FastAPI (Async ASGI), Pydantic v2, SQLAlchemy 2.0, Redis, Docker &amp; Compose, PyTest (Async CI/CD), JWT/Fernet Security, Linux, Git</div>
    </div>
  </section>

  <!-- EDUCATION, FELLOWSHIPS & HONORS -->
  <section class="section">
    <h2 class="section-title">Education, Fellowships &amp; Honors</h2>
    <div class="entry">
      <div class="entry-head">
        <span class="entry-title">B.Sc. in Telecommunications &amp; Electronics Engineering — Al-Azhar University</span>
        <span class="entry-meta">Cairo, Egypt &bull; Expected 2028</span>
      </div>
      <ul class="bullets">
        <li><strong>Information Technology Institute (ITI):</strong> Certified Graduate — Intensive <em>AI Agents Development using Python</em> Track.</li>
        <li><strong>AI Innovation Hackathon Finalist:</strong> Orange Digital Center (ODC) &amp; INSTANT &times; CREATIVA Applied AI Challenge.</li>
        <li><strong>Languages:</strong> Arabic (Native) &bull; English (Upper-Intermediate B2 — Technical Instruction &amp; Documentation).</li>
      </ul>
    </div>
  </section>
</body>
</html>`;

async function buildResume() {
  const executablePath = findBrowserExecutable();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(RESUME_HTML, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });

    const outPaths = [
      path.join(repoRoot, 'public', 'assets', '05_resume', 'Mustafa-Ashraf-Resume.pdf'),
      path.join(repoRoot, 'assets', '05_resume', 'Mustafa-Ashraf-Resume.pdf'),
    ];

    for (const outPath of outPaths) {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, pdfBuffer);
      console.log(`Saved Resume PDF (${Math.round(pdfBuffer.length / 1024)} KB) -> ${outPath}`);
    }
  } finally {
    await browser.close();
  }
}

buildResume().catch((err) => {
  console.error('Resume generation failed:', err);
  process.exit(1);
});
