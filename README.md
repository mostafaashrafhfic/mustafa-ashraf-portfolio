# Mustafa Ashraf — Production AI & ML Systems Engineer Portfolio

Live Domain: **https://mustafa-ashraf.com/**

Bilingual (`English LTR` / `Arabic RTL`) engineering portfolio showcasing verifiable Clinical RAG systems, cyclical LangGraph multi-agent workflows, and low-latency quantized NLP microservices.

---

## 1. What It Is

- **Featured Production Repositories**:
  1. **OncoRAG Ultra**: Citation-grounded clinical oncology RAG platform (ChromaDB + BM25 RRF + 4-factor AJCC staging).
  2. **Chef AI Pro 2.0**: Cyclical LangGraph multi-agent system with Gemini Flash Vision OCR and `48/48` passing PyTests.
  3. **Women's Clothing Sentiment Matrix**: Empirical benchmark of `19` ML/NLP architectures on `23,486` reviews with `<4ms` ONNX CPU inference.
- **Interactive Engineering Modules**:
  - Visitor Role Mode Switcher (`Full View`, `Recruiter / Hiring`, `Client / Project`)
  - 60-Second AI Architecture Readiness Audit & Guided Project Brief Builder
  - Interactive Pipeline Trace Simulator, Live Agent DAG Inspector, & Team ROI Estimator
  - Quick Command Palette (`Ctrl+K` / `⌘K`), Digital Business Card (`.vcf`), & Retro CRT Terminal Mode
  - **Portfolio Studio Dashboard** (`/#studio` or `Ctrl+Shift+E`) for live bilingual content & project management
- **AI & Search Discovery**: Ships `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `Schema.org @graph` JSON-LD, and `manifest.webmanifest`.

---

## 2. How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure serverless Telegram inquiry notifications
cp .env.example .env.local
# Populate TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env.local (server-only, never VITE_*)

# 3. Start Vite development server
npm run dev
```

While `npm run dev` is running, open `/#studio` (or press `Ctrl+Shift+E`) to edit hero copy, contact links, or projects and click **Save Directly to Repo Disk** to update `public/portfolio-config.json`.

---

## 3. How to Type-Check & Build

```bash
# Run strict TypeScript check
npm run typecheck

# Run full production TypeScript + Vite bundle build
npm run build

# Preview production build locally
npm run preview
```

---

## 4. Repository Structure

```text
├── api/
│   └── telegram.ts                 # Vercel serverless inquiry endpoint (HTML-escaped, IP rate-limited, 8s timeout)
├── project-data/                   # Structured JSON case studies (oncorag, chef_ai, womens_clothing_nlp)
├── public/
│   ├── assets/                     # WebP screenshots, resume PDF, profile media, & optimized H.264 MP4 hero videos
│   ├── llms.txt                    # Structured summary for AI search & coding agents
│   ├── portfolio-config.json       # Published Owner Studio CMS configuration
│   ├── manifest.webmanifest        # PWA manifest
│   ├── robots.txt                  # Search & LLM crawler directives
│   └── sitemap.xml                 # Bilingual EN/AR XML sitemap
├── src/
│   ├── components/                 # Modular UI sections, modals, simulators, & PortfolioStudioDashboard
│   ├── context/                    # Bilingual LanguageContext & dynamic PortfolioConfigContext
│   ├── data/                       # Personal profile constants, bilingual translations, & project loader
│   ├── hooks/                      # Intersection reveal & accessible modal focus-trap hooks
│   └── utils/                      # Validated inquiry submission & channel URL builders
├── index.html                      # Entry HTML, OpenGraph metadata, & Schema.org @graph JSON-LD
├── vercel.json                     # Security headers, cache policies, & SPA routing rules
└── vite.config.ts                  # Vite bundler + localhost-only Studio disk-persistence plugin
```
