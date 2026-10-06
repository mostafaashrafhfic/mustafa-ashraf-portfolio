# PORTFOLIO IMPROVEMENT SPECIFICATION (60-IMPROVEMENT MASTER SPEC)
## For AI Coding Agents & Engineers: Production-Grade Transformation Plan
### Target Repository: `d:/protoflio`
### Target Engineer: Mustafa Ashraf — AI / Machine Learning & Systems Engineer
### Date: October 2026 | Version: 2.0.0-PROD

---

## Executive Summary & Intent

This specification translates **60 prioritized improvements** into an actionable, rigorous blueprint designed for an **autonomous AI coding agent** (or senior frontend/AI engineer) to implement with zero ambiguity. 

The objective is twofold:
1. **Batch A (IMP-01 to IMP-30): Visual, UI/UX, Performance & Interaction Architecture** — Elevates the portfolio from a standard technical showcase into a top 1% visually stunning, hyper-responsive, dark-engineered digital artifact.
2. **Batch B (IMP-31 to IMP-60): AI Engineering Authority, Business ROI & High-Ticket Client Conversion** — Re-engineers the positioning so that high-ticket enterprise clients, founders, and hiring directors immediately recognize: *"This engineer does not just experiment in Jupyter notebooks; he builds resilient, production-ready AI/Data systems that generate measurable business ROI."*

---

## Repository Technical Context

- **Framework:** React 18.3+ with TypeScript 5.7+
- **Bundler / Dev Server:** Vite 6.0+
- **Styling:** Tailwind CSS 3.4+ with Vanilla CSS custom design tokens in `src/index.css`
- **Iconography:** `lucide-react`
- **Data Architecture:** Decoupled JSON data files in `project-data/*.json` and static assets in `public/assets/`
- **Current Core Components:**
  - `src/components/Navbar.tsx` (Top navigation)
  - `src/components/Hero.tsx` (Hero section with video backdrop)
  - `src/components/About.tsx` (Experience, education, training)
  - `src/components/Pillars.tsx` (Core engineering pillars)
  - `src/components/Projects.tsx` (Projects showcase container)
  - `src/components/ProjectCard.tsx` (Individual project card)
  - `src/components/ProjectModal.tsx` (Case study modal dialog)
  - `src/components/AgenticTrack.tsx` (Chef AI Pro multi-agent pipeline showcase)
  - `src/components/SkillsMatrix.tsx` (Categorized technical stack)
  - `src/components/Contact.tsx` (Inquiry & contact links)
  - `src/components/Footer.tsx` (Copyright & signatures)

---

## Master Improvements Matrix (Index)

| ID | Title | Target File(s) | Category | Priority |
|---|---|---|---|---|
| **IMP-01** | Hero Video Pipeline Optimization & Asset Reorganization | `public/assets/`, `Hero.tsx` | Performance | P0 - Critical |
| **IMP-02** | Project Card Visual Architecture (Thumbnail Preview Layer) | `ProjectCard.tsx` | UI/UX | P0 - Critical |
| **IMP-03** | Full Architecture Flow Diagram in Modal with Lightbox | `ProjectModal.tsx` | UI/UX / Architecture | P0 - Critical |
| **IMP-04** | Deep Linking & URL Hash Routing for Project Modals | `App.tsx`, `Projects.tsx` | UX / Routing | P0 - Critical |
| **IMP-05** | Hero CTA Visual Hierarchy Restructuring | `Hero.tsx` | UI/UX / Conversion | P0 - Critical |
| **IMP-06** | Interactive Visual Graph for Agentic Track | `AgenticTrack.tsx` | UI/UX / Agentic AI | P1 - High |
| **IMP-07** | Baseline vs. Achieved Metric Comparison Grid | `ProjectCard.tsx`, `ProjectModal.tsx` | Technical UI | P1 - High |
| **IMP-08** | Tabbed Case Study Architecture in ProjectModal | `ProjectModal.tsx` | UI/UX | P1 - High |
| **IMP-09** | Embedded Signature Production Code Snippet | `ProjectModal.tsx` | Technical Authority | P1 - High |
| **IMP-10** | Automated Test Coverage & Engineering Discipline Badges | `ProjectCard.tsx`, `ProjectModal.tsx` | Trust & Quality | P1 - High |
| **IMP-11** | Multi-Facet Tech Stack Tag Filtering | `Projects.tsx` | UX / Discovery | P2 - Medium |
| **IMP-12** | Live Interactive Simulator / Terminal Demo Preview | `ProjectCard.tsx`, `SimulatorModal.tsx` | Interaction | P2 - Medium |
| **IMP-13** | Scroll-Spy & Active Section Indicator in Navbar | `Navbar.tsx` | Navigation | P1 - High |
| **IMP-14** | Live System Status Pill in Hero | `Hero.tsx` | Personal Branding | P1 - High |
| **IMP-15** | Fullscreen Glassmorphic Mobile Drawer Navigation | `Navbar.tsx` | Mobile UX | P0 - Critical |
| **IMP-16** | Ambient Cursor Spotlight Glow (Desktop Radial Canvas) | `App.tsx`, `index.css` | Visual Polish | P2 - Medium |
| **IMP-17** | Professional Lighting & Chamfered Frame for Avatar | `About.tsx` | Visual Identity | P2 - Medium |
| **IMP-18** | Strict Accent Color Discipline System | `tailwind.config.js`, `index.css` | Design System | P1 - High |
| **IMP-19** | Fluid Typography with CSS clamp() | `index.css` | Typography / Responsive | P1 - High |
| **IMP-20** | Monospace Hierarchy Balancing | All Components | Typography | P1 - High |
| **IMP-21** | Dynamic Chamfered Border Gradients on Glass Cards | `index.css` | Visual Polish | P2 - Medium |
| **IMP-22** | Terminal Mode / High-Contrast Easter Egg | `Navbar.tsx`, `Footer.tsx` | Brand Personality | P3 - Low |
| **IMP-23** | Skill-to-Project Interactive Cross-Linking | `SkillsMatrix.tsx`, `Projects.tsx` | Navigation / Proof | P2 - Medium |
| **IMP-24** | Dedicated Engineering Services & Delivery Section | `Services.tsx`, `App.tsx` | Commercial Conversion | P0 - Critical |
| **IMP-25** | Hackathon Badges & Verified Technical Proof | `About.tsx` | Social Proof | P2 - Medium |
| **IMP-26** | Live GitHub Activity / Commit Pulse Indicator | `About.tsx`, `Footer.tsx` | Engineering Proof | P2 - Medium |
| **IMP-27** | Integrated Zero-Backend Interactive Contact Form | `Contact.tsx` | Conversion | P0 - Critical |
| **IMP-28** | WCAG 2.1 AA Accessibility & Contrast Compliance | `index.css`, All Components | Accessibility | P1 - High |
| **IMP-29** | Rich OpenGraph & JSON-LD Structured Data | `index.html` | SEO / Branding | P1 - High |
| **IMP-30** | Top Reading Scroll Progress Bar | `App.tsx` | Navigation / Polish | P2 - Medium |
| **IMP-31** | Hero Value Proposition: Problem-to-Solution Positioning | `Hero.tsx` | High-Ticket Conversion | P0 - Critical |
| **IMP-32** | Client Problem Framing Blocks on Project Cards | `ProjectCard.tsx` | Commercial Framing | P0 - Critical |
| **IMP-33** | "Problems I Solve" Dedicated Diagnostic Section | `ProblemsSolved.tsx`, `App.tsx` | Client Positioning | P0 - Critical |
| **IMP-34** | "What Clients Actually Get" Deliverables Checklist | `Services.tsx`, `Contact.tsx` | Commercial Trust | P1 - High |
| **IMP-35** | Dual Metric Formatting (Technical + Business Value ROI) | `ProjectCard.tsx`, `ProjectModal.tsx` | Business ROI | P1 - High |
| **IMP-36** | Downloadable AI System Architecture Blueprints | `ProjectCard.tsx`, `ProjectModal.tsx` | Lead Magnet / Proof | P1 - High |
| **IMP-37** | Real-Time Consulting Availability & Discovery Scheduler | `Hero.tsx`, `Contact.tsx` | Scarcity / Inbound | P1 - High |
| **IMP-38** | "The AI Engineering Process" Step-by-Step Delivery Roadmap | `ProcessTimeline.tsx`, `App.tsx` | Client Trust | P0 - Critical |
| **IMP-39** | Architectural Trade-off & Technology Selection Rationale | `ProjectModal.tsx` | Senior Authority | P1 - High |
| **IMP-40** | Interactive AI ROI Calculator Widget | `RoiCalculator.tsx`, `Projects.tsx` | Sales Enablement | P1 - High |
| **IMP-41** | Industry-Specific Use Case Mapping Matrix | `SkillsMatrix.tsx`, `Services.tsx` | Domain Expertise | P2 - Medium |
| **IMP-42** | Downloadable Case Study One-Pagers | `ProjectModal.tsx` | Enterprise Sales | P2 - Medium |
| **IMP-43** | Project Complexity & Scope Signals (Scope Bar) | `ProjectCard.tsx` | Senior Engineering | P1 - High |
| **IMP-44** | Multi-Persona Audience Segmenter ("I am a...") | `Hero.tsx`, `App.tsx` | Audience Tailoring | P1 - High |
| **IMP-45** | Aggregate Impact Numbers Ticker | `MetricsBanner.tsx`, `App.tsx` | Instant Credibility | P1 - High |
| **IMP-46** | Commercial Engagement Models / Service Packages Teaser | `Services.tsx` | High-Ticket Sales | P1 - High |
| **IMP-47** | Interactive "AI Readiness Audit" Questionnaire Modal | `AiAuditModal.tsx`, `Navbar.tsx` | Inbound Lead Gen | P1 - High |
| **IMP-48** | Total Cost of Ownership (TCO) & Economics Breakdown | `ProjectModal.tsx` | Financial Feasibility | P2 - Medium |
| **IMP-49** | "What I Don't Do" Engineering Standards Manifesto | `Services.tsx`, `About.tsx` | High-Value Signaling | P2 - Medium |
| **IMP-50** | Production Readiness Maturity Checklist | `ProjectModal.tsx` | DevOps / Prod Proof | P1 - High |
| **IMP-51** | Industry Context & Pain Point Prelude | `ProjectModal.tsx` | Strategic Thinking | P2 - Medium |
| **IMP-52** | Before/After AI Transformation Workflow Diagram | `ProblemsSolved.tsx` | Visual Storytelling | P1 - High |
| **IMP-53** | "Hardest Engineering Decision" & Trade-off Logs | `ProjectModal.tsx` | Senior Problem-Solving | P1 - High |
| **IMP-54** | Interactive Technology Radar (Adopt/Trial/Assess/Hold) | `TechRadar.tsx`, `SkillsMatrix.tsx` | Technology Leadership | P2 - Medium |
| **IMP-55** | Retrospective & Lessons Learned Log ("What I'd Do Differently") | `ProjectModal.tsx` | Intellectual Honesty | P2 - Medium |
| **IMP-56** | Interactive Project Brief Generator for Inbound Clients | `BriefGeneratorModal.tsx` | High-Ticket Inbound | P1 - High |
| **IMP-57** | Async-First Collaboration & SLA Expectations Statement | `Contact.tsx` | Client Management | P2 - Medium |
| **IMP-58** | Depth-over-Breadth Production Proof Matrix | `About.tsx`, `SkillsMatrix.tsx` | Verified Competence | P1 - High |
| **IMP-59** | 30-Day Value Delivery Sprint Timeline | `Services.tsx`, `ProcessTimeline.tsx` | Risk Reduction | P1 - High |
| **IMP-60** | "The Engineering Guarantee" (Quality Handoff Promise) | `Contact.tsx`, `App.tsx` | Risk Reversal | P1 - High |

---



## BATCH A: UI/UX, Performance, Layout & Interaction Architecture (IMP-01 to IMP-30)

---

### IMP-01: Hero Video Pipeline Optimization & Asset Reorganization
- **Priority:** P0 - Critical
- **Category:** Performance & Core Web Vitals (LCP)
- **Target Files:**
  - `public/assets/06_hero_video/hero-background.mp4`
  - `public/assets/06_hero_video/hero-background.webm`
  - `public/assets/06_hero_video/hero-poster.webp`
  - `src/components/Hero.tsx`
- **Current State:** 
  The video `assets/06_hero_video/hero-background.mp4` is 14.8MB, residing in a non-public folder, lacks a poster placeholder, lacks WebM compression, and drastically harms LCP (Largest Contentful Paint) on mobile and throttled connections.
- **Agent Implementation Guide:**
  1. Relocate all assets from root `assets/` into `public/assets/`.
  2. In `Hero.tsx`, replace the single `<video>` source with a dual-format `<video>` element prioritizing WebM, with MP4 as fallback, and a tiny WebP poster `<video poster="/assets/06_hero_video/hero-poster.webp" playsInline autoPlay loop muted preload="auto">`.
  3. Apply CSS `object-cover opacity-35 mix-blend-screen filter brightness-90 contrast-125` to maintain the dark engineering aesthetic while keeping CPU/GPU compositing low.
  4. Implement an `onLoadedData` handler in React state to smoothly fade in the video from opacity 0 to full opacity once decoded, avoiding black flicker.
- **Acceptance Criteria:**
  - Video loads from `public/assets/...`.
  - Poster image renders immediately before video frame arrives.
  - Video plays muted, looped, inline on iOS/Android without fullscreen hijack.

---

### IMP-02: Project Card Visual Architecture (Thumbnail Preview Layer)
- **Priority:** P0 - Critical
- **Category:** UI/UX & Information Scent
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/types/index.ts`
  - `project-data/*.json`
- **Current State:**
  Project cards in `ProjectCard.tsx` are text-heavy cards with no visual preview image, despite `thumbnail` fields existing in the project data JSONs. The projects feel like abstract theoretical notes rather than tangible software.
- **Agent Implementation Guide:**
  1. In `ProjectCard.tsx`, add a 16:9 aspect ratio media header above the project title: `<div className="relative w-full h-48 sm:h-52 overflow-hidden rounded-t-xl bg-zinc-900 border-b border-zinc-800/80 group">`.
  2. Render the project thumbnail image with `loading="lazy"`, `object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105`.
  3. Overlay a subtle linear gradient `bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent` to blend seamlessly into the card body.
  4. Include an interactive "Architecture Preview" hover button on top of the image: a quick-glance icon that triggers the modal or expands an inline thumbnail popover.
- **Acceptance Criteria:**
  - Every project card displays its thumbnail image with a smooth hover zoom.
  - Missing image fallback displays an abstract SVG data grid with the project's primary badge.
  - Zero layout shift (CLS) by enforcing fixed aspect ratios.

---

### IMP-03: Full Architecture Flow Diagram in Modal with Lightbox
- **Priority:** P0 - Critical
- **Category:** Technical Authority & Architecture
- **Target Files:**
  - `src/components/ProjectModal.tsx`
  - `src/types/index.ts`
- **Current State:**
  The `ProjectModal.tsx` shows narrative text and test badges, but leaves out the complete high-resolution architecture diagram (`architectureDiagram` field in JSON). Technical leads and recruiters want to see system architecture first.
- **Agent Implementation Guide:**
  1. Add a dedicated "System Architecture Diagram" container directly beneath the modal title and metrics banner.
  2. Implement an interactive diagram viewport with:
     - Expand/Zoom toggle button (`lucide-react` `Maximize2` / `ZoomIn`).
     - Zoom state (`isZoomed: boolean`) opening a full-screen Lightbox overlay with pan/reset controls.
     - Dark-themed framing: `border border-cyan-500/20 rounded-lg p-2 bg-zinc-950/80 backdrop-blur-sm shadow-inner shadow-cyan-950/30`.
  3. Provide an interactive caption bar beneath the diagram detailing the data flow: e.g., `Input -> Ingestion -> Preprocessing -> ChromaDB Vector Store -> DeBERTa-v3 -> FastAPI Response`.
- **Acceptance Criteria:**
  - Clicking on the diagram opens a high-res lightbox view.
  - Escape key or backdrop click closes the lightbox without closing the parent modal.
  - Diagram is fully responsive on mobile viewports.

---

### IMP-04: Deep Linking & URL Hash Routing for Project Modals
- **Priority:** P0 - Critical
- **Category:** UX & Shareability
- **Target Files:**
  - `src/App.tsx`
  - `src/components/Projects.tsx`
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Project modals are controlled solely via local React state (`activeModalProject: string | null`). If an engineer or recruiter wants to share or bookmark "OncoRAG", they cannot copy a direct link.
- **Agent Implementation Guide:**
  1. In `App.tsx` or `Projects.tsx`, synchronize modal state with `window.location.hash`:
     - When opening a project modal with id `oncorag`, set `window.location.hash = '#project-oncorag'`.
     - When closing the modal, clean the hash with `history.pushState("", document.title, window.location.pathname + window.location.search)`.
  2. Add a `useEffect` on initial mount that parses `window.location.hash`. If it matches `#project-[id]`, automatically open the corresponding project modal.
  3. Inside `ProjectModal.tsx`, add a `[ Copy Direct Link ]` button using `navigator.clipboard.writeText(window.location.href)` with a temporary "Copied!" checkmark toast.
- **Acceptance Criteria:**
  - Navigating directly to `http://localhost:5173/#project-oncorag` automatically opens the OncoRAG modal.
  - Browser Back button cleanly closes the modal without leaving the page.
  - Clicking "Copy Link" copies the valid deep link to clipboard.

---

### IMP-05: Hero CTA Visual Hierarchy Restructuring
- **Priority:** P0 - Critical
- **Category:** UI/UX & Conversion
- **Target Files:**
  - `src/components/Hero.tsx`
- **Current State:**
  In `Hero.tsx`, three buttons (`Explore Work`, `GitHub`, `Resume`) sit side-by-side with almost identical visual weights, creating choice paralysis.
- **Agent Implementation Guide:**
  1. Designate **ONE dominant Primary CTA**:
     - Label: `Explore Clinical & AI Systems` or `View Production Solutions`
     - Classes: `bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2`.
     - Anchor target: `#projects`.
  2. Format the remaining two buttons as **Secondary Outlined / Ghost CTAs**:
     - `GitHub`: `border border-zinc-700/80 hover:border-zinc-500 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 hover:text-white px-5 py-3 rounded-xl transition-all duration-200 flex items-center gap-2`.
     - `Resume`: Same outlined style with an external download icon.
  3. Add an optional direct booking secondary button: `[ Schedule Discovery Call ]` with a subtle pulsing emerald status dot.
- **Acceptance Criteria:**
  - The Primary CTA is visually dominant and draws immediate eye focus.
  - Secondary buttons do not compete with the primary cyan glow.
  - Clear micro-interactions on hover and active states.

---

### IMP-06: Interactive Visual Graph for Agentic Track (Chef AI Pro)
- **Priority:** P1 - High
- **Category:** UI/UX & Agentic AI
- **Target Files:**
  - `src/components/AgenticTrack.tsx`
- **Current State:**
  `AgenticTrack.tsx` presents Chef AI Pro's multi-agent workflow as a linear vertical list of cards. It fails to convey the true agentic power (loops, state router, tool calls, fallback cycles).
- **Agent Implementation Guide:**
  1. Build an SVG/HTML interactive node-graph pipeline component:
     - Nodes: `[User Input / Multimodal Vision]` -> `[Gemini 1.5 Flash Vision Agent]` -> `[LangGraph State Router]` -> `[Parallel Tool Calling: Tavily Search + USDA Nutrition]` -> `[Recipe Synthesizer]` -> `[Safety Guardrail & Schema Validation]`.
  2. Include bidirectional conditional edges (e.g., feedback loop from Safety Guardrail back to Synthesizer if hallucination detected).
  3. Add animated pulse beacons (`animate-ping`, `animate-pulse`) along the connecting paths to simulate real-time state traversal.
  4. Clicking any node expands an inspector drawer displaying that node's state schema, prompt template snippet, and fallback strategy.
- **Acceptance Criteria:**
  - Pipeline renders as a clear visual DAG (Directed Acyclic Graph) with loops.
  - Responsive: on small screens, gracefully transitions to a vertical connected stepper with line connectors.
  - Interactive clicks reveal node inspection metadata.

---

### IMP-07: Baseline vs. Achieved Metric Comparison Grid
- **Priority:** P1 - High
- **Category:** Technical UI & Engineering Rigor
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Metrics show isolated numbers (`Inference: ~4ms`, `Recall@5: 92.4%`). Recruiters and clients cannot gauge how impressive the metric is without a baseline reference.
- **Agent Implementation Guide:**
  1. Update project metric items to support an optional `baseline` and `delta` structure:
     ```ts
     interface MetricWithBaseline {
       label: string;
       achieved: string;
       baseline: string;
       improvement: string; // e.g., "+21.5% accuracy", "11.2x faster"
     }
     ```
  2. In `ProjectCard.tsx`, render the metric box with:
     - Main achieved value in bold (`text-emerald-400 font-mono text-base font-bold`).
     - Tiny baseline tag directly below: `<span className="text-[11px] text-zinc-500 font-mono">vs {metric.baseline} ({metric.improvement})</span>`.
  3. In `ProjectModal.tsx`, render a comparative visual bar chart comparison for key benchmarks (e.g. Model Accuracy vs Standard Baseline).
- **Acceptance Criteria:**
  - Metrics clearly demonstrate the engineering value delivered compared to standard baselines.
  - Emerald green highlights positive delta; mono fonts format the quantitative values.

---

### IMP-08: Tabbed Case Study Architecture in ProjectModal
- **Priority:** P1 - High
- **Category:** UI/UX & Information Architecture
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  `ProjectModal.tsx` currently dumps all information into a long scrolling container. Readers must scroll through paragraphs of text to find code or benchmarks.
- **Agent Implementation Guide:**
  1. Introduce a tab bar at the top of the modal body with 4 structured tabs:
     - Tab 1: `[ Architecture & Pipeline ]` (System Diagram, Tech Rationale, Data Flow)
     - Tab 2: `[ Problem & Clinical/Business Impact ]` (Domain Context, Problem Framing, Business Value)
     - Tab 3: `[ Production Code & Schema ]` (Key Code Snippets, State Machine, API Contracts)
     - Tab 4: `[ Benchmarks, Tests & Reliability ]` (Test Suite Pass Rate, Model Comparison Table, Edge Cases)
  2. Implement keyboard accessibility (`ArrowLeft`, `ArrowRight`, `Tab`, `Enter`).
  3. Maintain active tab state in component, with smooth fade-in transition (`opacity-0 animate-fadeIn`) on tab change.
- **Acceptance Criteria:**
  - Modal content is segmented into clean tabs, reducing vertical scroll.
  - Tab state persists while modal remains open.
  - Mobile view wraps tabs smoothly into a scrollable horizontal pill list.

---

### IMP-09: Embedded Signature Production Code Snippet
- **Priority:** P1 - High
- **Category:** Technical Authority & Seniority
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  The modal describes code in words but contains no syntax-highlighted production code blocks.
- **Agent Implementation Guide:**
  1. Add an embedded signature code block inside Tab 3 (`Production Code`) of `ProjectModal.tsx`.
  2. Display actual production patterns:
     - For Chef AI: LangGraph state graph setup with `AbortController` cancellation signal and structured output parser.
     - For OncoRAG: ChromaDB hybrid search query with reciprocal rank fusion (RRF) and confidence threshold filtering.
     - For Sentiment Analyzer: PyTorch inference pipeline with quantized DeBERTa-v3 and ONNX runtime integration.
  3. Frame the code inside a sleek Mac/Terminal window mockup with traffic-light dots (`bg-red-500/80`, `bg-amber-500/80`, `bg-emerald-500/80`), filename tab (e.g., `workflow.py`), and a `[ Copy Code ]` button with clipboard feedback.
- **Acceptance Criteria:**
  - Clean syntax presentation using monospace font (`font-mono text-xs sm:text-sm`).
  - Working copy-to-clipboard functionality with visual feedback.
  - Window frame styling fits the dark glassmorphic design system.

---

### IMP-10: Automated Test Coverage & Engineering Discipline Badges
- **Priority:** P1 - High
- **Category:** Trust & Engineering Discipline
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Chef AI Pro has a remarkable `48/48 Unit & Integration Tests Passed` suite, but this critical proof of production quality is buried in a plain text bullet.
- **Agent Implementation Guide:**
  1. Create an `EngineeringBadge` component rendering verified test metrics:
     - Icon: `CheckCircle2` in emerald.
     - Badge text: `48/48 Tests Passed (100% CI/CD Verified)`.
     - Classes: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 shadow-sm shadow-emerald-950/50`.
  2. In `ProjectModal.tsx`, expand this into a detailed test breakdown:
     - `Unit Tests: 28 passing`
     - `Integration Tests: 14 passing`
     - `Async Timeout & Abort Tests: 6 passing`
     - `Test Framework: PyTest + AsyncIO`
- **Acceptance Criteria:**
  - Test badge is immediately visible on the project card header or footer.
  - Modal provides full test suite categories and framework details.

---

### IMP-11: Multi-Facet Tech Stack Tag Filtering
- **Priority:** P2 - Medium
- **Category:** UX & Discoverability
- **Target Files:**
  - `src/components/Projects.tsx`
- **Current State:**
  Filter buttons only support broad categories (`All`, `AI/ML Systems`, `Automation & Analytics`). Recruiters looking specifically for "LangChain", "FastAPI", or "PyTorch" must scan every card manually.
- **Agent Implementation Guide:**
  1. Add a secondary filter row below the primary category tabs featuring clickable technology tag pills:
     - Tags: `All Tech`, `LangGraph / LangChain`, `FastAPI`, `ChromaDB / RAG`, `PyTorch / DeBERTa`, `Docker`, `Computer Vision`.
  2. Support active tag filtering: selecting a tag filters the visible project cards to only those matching that technology.
  3. Include project counts on each pill (e.g., `FastAPI (3)`, `LangGraph (1)`).
  4. Animate the transition of project cards entering and exiting the grid smoothly using CSS transitions or layout shifts.
- **Acceptance Criteria:**
  - Clicking any tech pill filters cards instantaneously.
  - Selecting "All Tech" resets the filter.
  - Clear visual indicator for the active pill (`bg-cyan-500/20 border-cyan-500 text-cyan-300`).

---

### IMP-12: Live Interactive Simulator / Terminal Demo Preview
- **Priority:** P2 - Medium
- **Category:** Interaction & WOW Factor
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/components/InteractiveSimulator.tsx` (new component)
- **Current State:**
  Project demos are external links. If a third-party server is down or slow, the visitor sees nothing.
- **Agent Implementation Guide:**
  1. Create a lightweight `InteractiveSimulator.tsx` component that runs a pre-recorded mock terminal simulation for each project:
     - OncoRAG: Simulates entering a clinical oncology query (e.g. `Stage III Colorectal Cancer FOLFOX regimen`), displays instant streaming retrieval from ChromaDB, confidence score calculation, and final referenced guidance.
     - Chef AI: Simulates uploading an image of pantry ingredients, displays Gemini Vision bounding boxes, LangGraph state transitions, and generated recipe schema.
  2. Add a `[ ▶ Test Live Simulation ]` button on the project card.
  3. Clicking it opens a mini-terminal drawer embedded in the card or a focused modal window with play/pause/reset controls and step-by-step console logs.
- **Acceptance Criteria:**
  - Fast, client-side, zero-latency simulation runs without needing external backend APIs.
  - Realistic console logs with color-coded log levels (`[INFO]`, `[RETRIEVAL]`, `[VALIDATION]`).
  - Close button and interactive controls work smoothly.

---

### IMP-13: Scroll-Spy & Active Section Indicator in Navbar
- **Priority:** P1 - High
- **Category:** Navigation & Polish
- **Target Files:**
  - `src/components/Navbar.tsx`
- **Current State:**
  Nav links are static `<a>` tags. As the user scrolls through the portfolio, the navbar gives no indication of the current section.
- **Agent Implementation Guide:**
  1. Use `IntersectionObserver` in `Navbar.tsx` to observe section elements (`#hero`, `#about`, `#pillars`, `#projects`, `#agentic`, `#skills`, `#contact`).
  2. Track `activeSection` in React state.
  3. Apply active visual styling to the corresponding link:
     - `text-cyan-400 font-medium`.
     - A subtle bottom glow line or dot: `<span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent">`.
  4. Ensure smooth scrolling on click: `element.scrollIntoView({ behavior: 'smooth' })`.
- **Acceptance Criteria:**
  - Active section link updates automatically as user scrolls up or down.
  - Direct clicks on links scroll smoothly to the target section and immediately update the indicator.

---

### IMP-14: Live System Status Pill in Hero
- **Priority:** P1 - High
- **Category:** Personal Branding & Engineering Persona
- **Target Files:**
  - `src/components/Hero.tsx`
- **Current State:**
  The top pill says `Verified Technical Portfolio`, which sounds generic.
- **Agent Implementation Guide:**
  1. Replace the generic badge with a live telemetry status capsule:
     - Markup:
       ```tsx
       <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs font-mono text-zinc-300 shadow-inner">
         <span className="relative flex h-2 w-2">
           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
           <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
         </span>
         <span className="text-zinc-400">SYSTEM:</span>
         <span className="text-emerald-400 font-semibold">PRODUCTION-READY</span>
         <span className="text-zinc-600">|</span>
         <span className="text-zinc-400">STATUS:</span>
         <span className="text-cyan-300">OPEN FOR HIGH-TICKET ROLES</span>
       </div>
       ```
  2. Include an optional tooltip showing time zone / location: `Cairo (UTC+2) • Remote / Worldwide Deployment`.
- **Acceptance Criteria:**
  - Dynamic telemetry badge with animated pulsing green dot.
  - Perfectly styled in monospace with crisp typography.

---

### IMP-15: Fullscreen Glassmorphic Mobile Drawer Navigation
- **Priority:** P0 - Critical
- **Category:** Mobile UX & Responsiveness
- **Target Files:**
  - `src/components/Navbar.tsx`
- **Current State:**
  The mobile menu in `Navbar.tsx` is an accordion dropdown that shifts the hero section downward abruptly when opened.
- **Agent Implementation Guide:**
  1. Replace the accordion menu with a fixed overlay slide-over drawer:
     - `<div className="fixed inset-0 z-50 lg:hidden">`
     - Backdrop: `fixed inset-0 bg-zinc-950/80 backdrop-blur-md transition-opacity duration-300`.
     - Drawer container: `fixed top-0 right-0 bottom-0 w-3/4 max-w-xs bg-zinc-900/95 border-l border-zinc-800 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300`.
  2. Include an explicit close `X` button at the top right.
  3. Display nav items with comfortable touch targets (`py-3 text-lg font-medium text-zinc-200 border-b border-zinc-800/60 flex items-center justify-between`).
  4. Automatically close the drawer when any navigation link is tapped or when clicking outside on the backdrop.
  5. Prevent body scrolling when the drawer is open (`document.body.style.overflow = 'hidden'`).
- **Acceptance Criteria:**
  - Smooth slide-in from right on mobile burger click.
  - Backdrop tap or X click closes drawer.
  - Zero layout shift on the underlying page content.



---

### IMP-16: Ambient Cursor Spotlight Glow (Desktop Radial Canvas)
- **Priority:** P2 - Medium
- **Category:** Visual Polish & Interactive Atmosphere
- **Target Files:**
  - `src/App.tsx`
  - `src/index.css`
- **Current State:**
  The background is static black (`bg-zinc-950`). While clean, it misses the cutting-edge interactive tactile feel of modern top-tier developer portfolios (like Linear, Vercel, or Stripe).
- **Agent Implementation Guide:**
  1. In `App.tsx`, implement a lightweight mouse listener tracking client `(x, y)` coordinates via `requestAnimationFrame` to avoid UI thread lag.
  2. Render a fixed, non-blocking spotlight layer:
     ```tsx
     <div 
       className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
       style={{
         background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.05), transparent 80%)`
       }}
     />
     ```
  3. Ensure it is disabled on touch devices (`hidden md:block`) to conserve mobile battery and GPU cycles.
- **Acceptance Criteria:**
  - Smooth cyan radial gradient follows cursor on desktop.
  - Zero performance degradation; 60fps scrolling verified.
  - Automatically hidden on touch screens.

---

### IMP-17: Professional Lighting & Chamfered Frame for Avatar
- **Priority:** P2 - Medium
- **Category:** Personal Branding & Visual Identity
- **Target Files:**
  - `src/components/About.tsx`
- **Current State:**
  In `About.tsx`, the profile photo uses a full grayscale filter that turns colored only on hover. Full grayscale photos can look morbid or dated.
- **Agent Implementation Guide:**
  1. Remove the harsh full grayscale filter (`grayscale hover:grayscale-0`).
  2. Implement a high-tech frame with cybernetic chamfered corners:
     - Wrap avatar in an outer frame with subtle cyan neon edge: `p-1 rounded-2xl bg-gradient-to-b from-cyan-500/40 via-zinc-800 to-zinc-900 shadow-xl shadow-cyan-950/20`.
     - Inner image container with `rounded-xl overflow-hidden`.
  3. Apply subtle cinematic color grading: `contrast-110 brightness-95 saturate-95 hover:saturate-105 transition-all duration-500`.
  4. Add a subtle corner tech accent (e.g. four corner ticks in cyan: `<span className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-cyan-400"></span>`).
- **Acceptance Criteria:**
  - Avatar image renders with warm, clear, professional lighting by default.
  - High-tech frame with corner accents elevates the engineering aesthetic.

---

### IMP-18: Strict Accent Color Discipline System
- **Priority:** P1 - High
- **Category:** Design System & Cohesion
- **Target Files:**
  - `tailwind.config.js`
  - `src/index.css`
  - All component files
- **Current State:**
  Multiple accent colors (cyan, purple in Agentic track, emerald, amber) are applied haphazardly, diluting the brand signature.
- **Agent Implementation Guide:**
  1. Codify strict semantic color roles in `src/index.css` and `tailwind.config.js`:
     - **Primary Accent (`cyan-400` / `#22d3ee`):** Used for interactive triggers, primary buttons, links, active tab lines, and cursor highlights.
     - **Success / Verified (`emerald-400` / `#34d399`):** Reserved strictly for passed tests, positive metrics, production status indicators, and SLA confirmations.
     - **Warning / Trade-off (`amber-400` / `#fbbf24`):** Used strictly for problem framing, trade-offs, baseline comparisons, and cautionary notes.
     - **Base Canvas:** `zinc-950` (#09090b) background, `zinc-900` (#18181b) surface cards, `zinc-800` (#27272a) borders.
  2. Remove scattered purple gradients in `AgenticTrack.tsx` and align them with the cyan/emerald palette for consistent visual identity.
- **Acceptance Criteria:**
  - Color palette is unified across all sections.
  - No orphaned purple or random accent colors without semantic justification.

---

### IMP-19: Fluid Typography with CSS clamp()
- **Priority:** P1 - High
- **Category:** Typography & Responsive Design
- **Target Files:**
  - `src/index.css`
  - `tailwind.config.js`
- **Current State:**
  Heading font sizes jump sharply between breakpoints (e.g. `text-4xl sm:text-6xl md:text-7xl`), causing awkward text wrapping on intermediate viewports (tablets, small laptops between 768px and 1100px).
- **Agent Implementation Guide:**
  1. Define fluid typography utility classes in `src/index.css`:
     ```css
     .heading-hero {
       font-size: clamp(2.5rem, 5.5vw + 1rem, 4.75rem);
       line-height: 1.08;
       letter-spacing: -0.03em;
     }
     .heading-section {
       font-size: clamp(1.75rem, 3vw + 0.5rem, 2.75rem);
       line-height: 1.15;
       letter-spacing: -0.025em;
     }
     .text-fluid-body {
       font-size: clamp(0.95rem, 1vw + 0.25rem, 1.125rem);
       line-height: 1.6;
     }
     ```
  2. Apply `.heading-hero` to `Hero.tsx` and `.heading-section` to all section headers across the portfolio.
- **Acceptance Criteria:**
  - Headings scale smoothly as viewport resizes without abrupt line breaks.
  - Verified on 375px (mobile), 768px (tablet), 1024px (small laptop), and 1440px (desktop).

---

### IMP-20: Monospace Hierarchy Balancing
- **Priority:** P1 - High
- **Category:** Typography & Readability
- **Target Files:**
  - All component files (`Hero.tsx`, `Projects.tsx`, `About.tsx`, `SkillsMatrix.tsx`)
- **Current State:**
  `font-mono` (`JetBrains Mono`) is overused on entire descriptive sentences, subtitles, and button text, causing visual fatigue and slower reading speed.
- **Agent Implementation Guide:**
  1. Enforce strict typography boundaries:
     - **Use `font-mono` ONLY for:** Numeric metrics, telemetry badges, code snippets, timestamps, status codes, and terminal output.
     - **Use `font-sans` (`Inter` / system sans) for:** All body copy, project descriptions, value propositions, section headings, and main CTA text.
  2. Audit all instances of `font-mono` across the codebase and replace narrative text with clean sans-serif text (`text-zinc-300` or `text-zinc-400`).
- **Acceptance Criteria:**
  - Body text is easily legible in sans-serif font.
  - Monospace font is retained for data-driven tokens and telemetry, accentuating technical authority.

---

### IMP-21: Dynamic Chamfered Border Gradients on Glass Cards
- **Priority:** P2 - Medium
- **Category:** Visual Polish & Micro-Aesthetics
- **Target Files:**
  - `src/index.css`
- **Current State:**
  Cards currently use uniform flat borders (`border border-zinc-800`), making them look flat and boxy.
- **Agent Implementation Guide:**
  1. In `src/index.css`, upgrade the `.glass-card` class:
     ```css
     .glass-card {
       background: rgba(18, 18, 22, 0.75);
       backdrop-filter: blur(12px);
       border: 1px solid rgba(255, 255, 255, 0.07);
       border-top: 1px solid rgba(255, 255, 255, 0.15);
       box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(255, 255, 255, 0.05);
       transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
     }
     .glass-card:hover {
       border-color: rgba(6, 182, 212, 0.3);
       border-top-color: rgba(6, 182, 212, 0.6);
       box-shadow: 0 12px 32px -4px rgba(0, 0, 0, 0.7), 0 0 20px 0 rgba(6, 182, 212, 0.12);
     }
     ```
  2. This creates an optical top-light reflection simulation that gives physical depth to the dark cards.
- **Acceptance Criteria:**
  - Subtle top-edge light highlight on all glass cards.
  - Hover states glow smoothly with a cyan halo.

---

### IMP-22: Terminal Mode / High-Contrast Easter Egg
- **Priority:** P3 - Low
- **Category:** Brand Personality & Viral Engineering Proof
- **Target Files:**
  - `src/components/Navbar.tsx`
  - `src/components/Footer.tsx`
  - `src/index.css`
- **Current State:**
  No interactive developer easter eggs. AI engineers appreciate playful, deeply technical touches.
- **Agent Implementation Guide:**
  1. Add a small terminal icon button in the navbar/footer: `<button title="Toggle Hacker Terminal Mode" aria-label="Toggle Terminal Mode">`.
  2. Toggling adds a class `theme-crt-terminal` to `document.documentElement`:
     ```css
     .theme-crt-terminal {
       filter: sepia(100%) hue-rotate(85deg) saturate(250%) contrast(110%);
     }
     .theme-crt-terminal::before {
       content: " ";
       display: block;
       position: fixed;
       top: 0; left: 0; bottom: 0; right: 0;
       background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
       z-index: 9999;
       background-size: 100% 2px, 3px 100%;
       pointer-events: none;
     }
     ```
  3. Clicking again smoothly removes the class.
- **Acceptance Criteria:**
  - Clicking terminal toggle transforms view into green phosphor CRT terminal look with scanlines.
  - Second click restores default sleek modern theme.

---

### IMP-23: Skill-to-Project Interactive Cross-Linking
- **Priority:** P2 - Medium
- **Category:** UX & Verification
- **Target Files:**
  - `src/components/SkillsMatrix.tsx`
  - `src/components/Projects.tsx`
- **Current State:**
  In `SkillsMatrix.tsx`, skills are presented as static chips. Visitors cannot easily verify where Mustafa actually utilized LangGraph, ChromaDB, or DeBERTa.
- **Agent Implementation Guide:**
  1. In `SkillsMatrix.tsx`, attach a project link metadata to key skills:
     ```ts
     interface SkillItem {
       name: string;
       relatedProjectId?: string; // e.g. "chef-ai", "oncorag"
     }
     ```
  2. Render a subtle external-link or project-jump indicator icon on skills that have linked projects.
  3. Clicking the skill chip:
     - Scrolls smoothly to the `#projects` section.
     - Temporarily flashes a cyan highlight border on the relevant project card (`animate-pulse ring-2 ring-cyan-400`).
     - Optionally opens that project's modal directly.
- **Acceptance Criteria:**
  - Clicking "ChromaDB" smoothly navigates to and pulses the OncoRAG card.
  - Clicking "LangGraph" navigates to Chef AI Pro.

---

### IMP-24: Dedicated Engineering Services & Delivery Section
- **Priority:** P0 - Critical
- **Category:** Commercial Conversion & High-Ticket Freelance
- **Target Files:**
  - `src/components/Services.tsx` (new component)
  - `src/App.tsx`
  - `src/components/Navbar.tsx`
- **Current State:**
  Defined in `PORTFOLIO_MASTER_SPEC.md` (Section 06), but completely missing from `App.tsx`. Freelance clients and founders visit the site with budgets to build an AI system, but find no explicit services section.
- **Agent Implementation Guide:**
  1. Create `src/components/Services.tsx` offering 3 core client solutions:
     - **Service 1: Enterprise RAG & Knowledge Retrieval Systems**
       - Deliverables: Custom Chunking & Embedding Pipeline, Vector Database Setup, Re-ranking Engine, Hallucination Guardrails, Dockerized API.
       - Best For: Companies with massive internal documentation, clinics, legal firms.
     - **Service 2: Autonomous AI Agents & Multi-Agent Workflows**
       - Deliverables: LangGraph State Machine Architecture, Tool Calling Integrations, Fallback Handling, Multimodal Vision, Full Async Test Suite.
       - Best For: Workflow automation, intelligent assistants, repetitive operations.
     - **Service 3: Custom ML Pipelines & Model Benchmarking**
       - Deliverables: End-to-end Data Processing, Multi-Model Evaluation Matrix, Fine-Tuning & Quantization, Low-Latency FastAPI Deployment.
       - Best For: Domain-specific classification, predictive analytics, edge deployment.
  2. Each service card includes:
     - Outcome-focused headline.
     - 4-5 bulleted concrete deliverables.
     - Tech stack badges.
     - A direct `[ Inquire About This Solution ]` CTA linking to contact with prepopulated service type.
  3. Register `<Services />` in `App.tsx` between `Projects` and `AgenticTrack` or `SkillsMatrix`.
  4. Add `#services` link to `Navbar.tsx`.
- **Acceptance Criteria:**
  - Services section renders 3 polished solution cards with deliverables.
  - Responsive grid (1 col mobile, 3 cols desktop).
  - Clear CTAs linking to Contact section.

---

### IMP-25: Hackathon Badges & Verified Technical Proof
- **Priority:** P2 - Medium
- **Category:** Social Proof & Fast Prototyping Proof
- **Target Files:**
  - `src/components/About.tsx`
- **Current State:**
  In `About.tsx`, prestigious training programs and hackathons (ITI, Orange Digital Center, CREATIVA) are listed as plain text bullets.
- **Agent Implementation Guide:**
  1. Design a visual `Training & Hackathons` sub-card grid in `About.tsx`:
     - Organization badges with stylized brand markers.
     - Badge tags: `Intensive 3-Month AI Track`, `48h Hackathon Finalist`.
     - 1-sentence technical achievement: "Engineered real-time computer vision prototype under 48-hour deadline."
     - Verifiable certificate or repo link button where available.
- **Acceptance Criteria:**
  - Professional visual badge styling for ITI, Orange, and CREATIVA.
  - Highlights fast-paced execution and competitive engineering capabilities.

---

### IMP-26: Live GitHub Activity / Commit Pulse Indicator
- **Priority:** P2 - Medium
- **Category:** Continuous Engineering Discipline
- **Target Files:**
  - `src/components/About.tsx` or `src/components/Footer.tsx`
- **Current State:**
  Visitors must leave the site to visit GitHub to see if Mustafa is actively coding.
- **Agent Implementation Guide:**
  1. Build a mini `GitHubActivityPulse` component:
     - Fetches recent public commits or renders a curated recent activity feed from GitHub API (`https://api.github.com/users/Mustafa-Ashraf74/events/public`) with graceful fallback to cached static stats.
     - Displays an active commit frequency sparkline or green activity matrix.
     - Telemetry pill: `<span className="text-emerald-400">● 100+ Commits in Last 90 Days</span>`.
- **Acceptance Criteria:**
  - Renders commit telemetry badge without blocking page render.
  - Cached fallback prevents rate-limiting errors.

---

### IMP-27: Integrated Zero-Backend Interactive Contact Form
- **Priority:** P0 - Critical
- **Category:** Inbound Lead Conversion
- **Target Files:**
  - `src/components/Contact.tsx`
- **Current State:**
  `Contact.tsx` only offers `mailto:` and LinkedIn links. Over 40% of inbound clients and recruiters dislike switching to a native desktop mail app and leave without reaching out.
- **Agent Implementation Guide:**
  1. Build an inline interactive contact form with 4 sleek input fields:
     - `Client Name` (text)
     - `Work Email` (email)
     - `Project / Role Type` (dropdown: "Build AI System", "Hire AI Engineer", "Consulting / Architecture", "Other")
     - `Project Scope / Message` (textarea)
  2. Hook up to free zero-backend webhook service (e.g. Web3Forms or Formspree):
     - Asynchronous submission using `fetch()`.
     - State handling: `idle`, `submitting`, `success`, `error`.
     - On submit: Displays an in-page animated confirmation message with a guaranteed response SLA: *"Thank you! I respond to all inquiries within 24 hours with preliminary architecture notes."*
  3. Retain direct email and LinkedIn buttons as secondary options.
- **Acceptance Criteria:**
  - Form validates inputs client-side before submission.
  - Submits asynchronously without full page reload.
  - Shows clear success toast/message.

---

### IMP-28: WCAG 2.1 AA Accessibility & Contrast Compliance
- **Priority:** P1 - High
- **Category:** Accessibility & Professionalism
- **Target Files:**
  - `src/index.css`
  - All component files
- **Current State:**
  Several labels use `text-zinc-500` or `text-[10px]`, failing WCAG 2.1 AA 4.5:1 contrast ratios on dark backgrounds, causing readability issues on low-brightness displays.
- **Agent Implementation Guide:**
  1. Replace low-contrast `text-zinc-500` for readable text with `text-zinc-400` (which has >5.2:1 contrast against `#09090b`).
  2. Enforce minimum font size of `text-xs` (12px) for any content intended to be read by users; restrict `text-[10px]` exclusively to decorative brackets or machine code markers.
  3. Ensure all interactive elements (`<button>`, `<a>`, `<input>`) have visible focus rings:
     `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950`.
  4. Add missing `aria-label` tags to icon-only buttons (GitHub icon, Modal close button, external link icons).
- **Acceptance Criteria:**
  - Lighthouse Accessibility score reaches 95+.
  - Fully navigable via keyboard `Tab` and `Enter` with distinct cyan focus rings.

---

### IMP-29: Rich OpenGraph & JSON-LD Structured Data
- **Priority:** P1 - High
- **Category:** SEO, Social Sharing & Recruiter CTR
- **Target Files:**
  - `index.html`
- **Current State:**
  `index.html` has basic title and meta tags, but lacks OpenGraph image tags (`og:image`), Twitter Cards, and Schema.org JSON-LD structured data.
- **Agent Implementation Guide:**
  1. In `index.html`, add full social sharing meta tags:
     - `og:title`: "Mustafa Ashraf | Production AI & ML Systems Engineer"
     - `og:description`: "Specializing in Clinical RAG Systems, Multi-Agent LangGraph Architectures, and Production Machine Learning Pipelines."
     - `og:image`: Direct URL to a 1200x630 branded social card.
     - `twitter:card`: "summary_large_image".
  2. Inject JSON-LD Schema.org markup:
     ```html
     <script type="application/ld+json">
     {
       "@context": "https://schema.org",
       "@type": "Person",
       "name": "Mustafa Ashraf",
       "jobTitle": "AI & Machine Learning Engineer",
       "knowsAbout": ["Artificial Intelligence", "Retrieval-Augmented Generation", "LangGraph", "Deep Learning", "FastAPI"],
       "sameAs": [
         "https://github.com/Mustafa-Ashraf74",
         "https://www.linkedin.com/in/mustafa-ashraf74"
       ]
     }
     </script>
     ```
- **Acceptance Criteria:**
  - Links shared on LinkedIn/Slack/Twitter render high-resolution branded preview card.
  - Valid Schema.org structured data verified via Google Rich Results test.

---

### IMP-30: Top Reading Scroll Progress Bar
- **Priority:** P2 - Medium
- **Category:** Navigation Polish & Reading Experience
- **Target Files:**
  - `src/App.tsx` or `src/components/Navbar.tsx`
- **Current State:**
  No visual cue of how deep the user is within the portfolio.
- **Agent Implementation Guide:**
  1. Add an ultra-thin (2px) reading progress bar fixed to the very top edge of the browser:
     ```tsx
     <div 
       className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 z-50 transition-all duration-75"
       style={{ width: `${scrollProgress}%` }}
     />
     ```
  2. Calculate `scrollProgress` via throttled window scroll listener:
     `const progress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100`.
- **Acceptance Criteria:**
  - Seamless 0% to 100% fill rate synchronized with page scroll.
  - Zero jitter or layout thrashing.



## BATCH B: AI Engineering Authority, Business ROI & High-Ticket Client Conversion (IMP-31 to IMP-60)

---

### IMP-31: Hero Value Proposition: Problem-to-Solution Positioning
- **Priority:** P0 - Critical
- **Category:** High-Ticket Conversion & Positioning
- **Target Files:**
  - `src/components/Hero.tsx`
- **Current State:**
  Tagline currently says `Data → Intelligence → Systems`. While poetic, it is too abstract for non-technical enterprise buyers or hiring managers looking to solve concrete operational bottlenecks.
- **Agent Implementation Guide:**
  1. In `Hero.tsx`, add an explicit Problem-to-Solution Value Statement directly beneath the name and role title:
     ```tsx
     <p className="max-w-2xl text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed mb-6">
       I turn raw enterprise data and complex AI ambitions into{' '}
       <span className="text-cyan-300 font-medium underline decoration-cyan-500/40 underline-offset-4">
         deployed, production-ready systems
       </span>{' '}
       — custom RAG pipelines, autonomous AI agents, and high-throughput ML microservices with zero downtime.
     </p>
     ```
  2. Maintain the crisp subtitle badge beneath it as a secondary telemetry layer.
- **Acceptance Criteria:**
  - Value proposition articulates clear business solutions (RAG, agents, production ML).
  - Key business outcomes are visually highlighted in cyan.

---

### IMP-32: Client Problem Framing Blocks on Project Cards
- **Priority:** P0 - Critical
- **Category:** Commercial Framing & Value Selling
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/types/index.ts`
- **Current State:**
  Cards jump straight from title to technical stack tags and generic bullets. Clients don't see their own problem reflected in the project.
- **Agent Implementation Guide:**
  1. Add a `businessProblem` and `businessSolution` field to each project schema:
     ```ts
     interface ProjectProblemFraming {
       problem: string; // e.g. "Oncologists lose 3-4 hours daily manually scanning unstructured cancer literature."
       solution: string; // e.g. "Sub-second RAG retrieval across 10 cancer types with 92.4% recall and zero hallucination guardrails."
     }
     ```
  2. Render a 2-column or stacked "Diagnostic Block" inside `ProjectCard.tsx`:
     ```tsx
     <div className="my-3 p-3 rounded-lg bg-zinc-900/60 border border-zinc-800/80 text-xs space-y-1.5 font-sans">
       <div className="flex items-start gap-2 text-zinc-400">
         <span className="text-amber-400 font-mono font-semibold shrink-0">PROBLEM:</span>
         <span>{project.problem}</span>
       </div>
       <div className="flex items-start gap-2 text-zinc-200">
         <span className="text-emerald-400 font-mono font-semibold shrink-0">SOLUTION:</span>
         <span>{project.solution}</span>
       </div>
     </div>
     ```
- **Acceptance Criteria:**
  - Every project card leads with a concrete commercial problem and engineered solution.
  - Distinct amber (problem) and emerald (solution) indicators anchor the contrast.

---

### IMP-33: "Problems I Solve" Dedicated Diagnostic Section
- **Priority:** P0 - Critical
- **Category:** Client Problem Diagnosis & Strategy
- **Target Files:**
  - `src/components/ProblemsSolved.tsx` (new component)
  - `src/App.tsx`
- **Current State:**
  No section currently addresses prospective clients directly with their symptoms before showing solutions.
- **Agent Implementation Guide:**
  1. Create `src/components/ProblemsSolved.tsx` placed between `Hero` and `Projects`.
  2. Implement a 2x2 grid of "Client Diagnostic Cards":
     - **Card 1: "Your team drowns in unsearchable private documents"**
       - Engineering Solution: Enterprise RAG with hybrid semantic retrieval, private vector DBs (no cloud data leaks), and strict citation traceability.
     - **Card 2: "Your ML model works in Jupyter but fails in production"**
       - Engineering Solution: End-to-end productionization — FastAPI containerization, input schema sanitization, Docker orchestration, and automated regression testing.
     - **Card 3: "Repetitive manual workflows cost hundreds of engineer hours"**
       - Engineering Solution: Multi-agent LangGraph workflows with deterministic tool calling, circuit-breaker fallbacks, and human-in-the-loop escalation.
     - **Card 4: "You have massive data but zero predictive intelligence"**
       - Engineering Solution: 19-model systematic benchmarking pipeline to select and deploy the optimal cost/latency/accuracy architecture for your dataset.
  3. Style each card with an amber symptom header transitioning into a cyan engineering architecture tag.
- **Acceptance Criteria:**
  - 4 diagnostic cards clearly articulating enterprise pain points.
  - Placed prominently to hook business decision makers immediately after the Hero.

---

### IMP-34: "What Clients Actually Get" Deliverables Checklist
- **Priority:** P1 - High
- **Category:** Commercial Trust & Clarity
- **Target Files:**
  - `src/components/Services.tsx` or `src/components/Contact.tsx`
- **Current State:**
  The portfolio does not explicitly detail the exact artifacts a paying client receives at the end of an engagement.
- **Agent Implementation Guide:**
  1. Add a dedicated "Client Deliverables Standard" box:
     - `✓ Production-Ready API Endpoints` (FastAPI / Dockerized with OpenAPI Swagger docs).
     - `✓ 100% Automated Test Suite` (PyTest unit + integration tests with CI coverage reports).
     - `✓ Complete System Architecture Blueprints` (Data flow, ER diagrams, vector store schema).
     - `✓ Deployment & Environment Runbooks` (Step-by-step zero-downtime deployment instructions).
     - `✓ Post-Delivery Warranty Window` (14-to-30 day SLA bugfix and monitoring handoff).
  2. Frame with emerald checkmarks in a sleek glassmorphic container: `border border-emerald-500/20 bg-emerald-950/10 p-5 rounded-xl`.
- **Acceptance Criteria:**
  - Prominent deliverables checklist provides tangible reassurance of engineering rigor.
  - Clear contrast with low-quality developers who deliver unmaintainable scripts.

---

### IMP-35: Dual Metric Formatting (Technical + Business Value ROI)
- **Priority:** P1 - High
- **Category:** Executive ROI & Decision-Maker Conversion
- **Target Files:**
  - `src/components/ProjectCard.tsx`
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Metrics like `~4ms Inference` or `Recall@5: 92.4%` impress machine learning researchers, but mean little to a CEO, CTO, or hospital director.
- **Agent Implementation Guide:**
  1. In project data schemas, pair every technical metric with a `businessRoi` property:
     - `~4ms Inference` → **"Enables 250,000 requests/day on a single $6 VPS without scaling costs"**
     - `Recall@5: 92.4%` → **"Ensures zero clinically critical oncology trials are omitted during search"**
     - `48/48 Tests Passed` → **"Zero reported runtime crashes across thousands of asynchronous recipe tool cycles"**
     - `19 Models Benchmarked` → **"Saved 40% in monthly API compute costs by avoiding unnecessary giant LLMs"**
  2. In `ProjectCard.tsx` and `ProjectModal.tsx`, display the technical stat in bold monospace, immediately followed by the ROI translation in italicized high-contrast sans-serif.
- **Acceptance Criteria:**
  - Every project metric explains its direct financial, operational, or safety consequence.
  - Decision-makers can immediately calculate the value of hiring Mustafa.

---

### IMP-36: Downloadable AI System Architecture Blueprints (PDF/SVG)
- **Priority:** P1 - High
- **Category:** Lead Magnet & Technical Authority
- **Target Files:**
  - `src/components/ProjectModal.tsx`
  - `src/components/ProjectCard.tsx`
  - `public/blueprints/`
- **Current State:**
  Architecture diagrams are only viewable on-screen; enterprise architects cannot download them to discuss internally with their engineering leadership.
- **Agent Implementation Guide:**
  1. Add clean SVG/PDF export downloads for each project architecture:
     - `OncoRAG Clinical System Blueprint (SVG)`
     - `Chef AI Pro LangGraph Multi-Agent Architecture (SVG)`
     - `19-Model Benchmark Pipeline Architecture (SVG)`
  2. In `ProjectModal.tsx`, add an action button:
     `<a href="/blueprints/oncorag-architecture.svg" download className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-cyan-300 border border-zinc-700">`
     `<Download className="w-3.5 h-3.5" /> Download System Blueprint</a>`
- **Acceptance Criteria:**
  - Download buttons trigger instant file save.
  - High-res SVG files present legible, production-grade node flows with labels.

---

### IMP-37: Real-Time Consulting Availability & Discovery Scheduler
- **Priority:** P1 - High
- **Category:** High-Ticket Inbound & Scarcity
- **Target Files:**
  - `src/components/Hero.tsx`
  - `src/components/Contact.tsx`
- **Current State:**
  No availability indicator or quick discovery booking link. Clients are unsure if Mustafa is currently available or booked out.
- **Agent Implementation Guide:**
  1. In `Hero.tsx` and `Contact.tsx`, add a scarcity & availability capsule:
     - `● Currently Available for Q4 Projects: 2 Engagement Slots Open`
     - Action link: `[ Book a 20-Min AI Discovery Call ]`
  2. Embed or link a clean Cal.com / Calendly popup or direct calendar link (e.g. `https://cal.com/mustafa-ashraf` or configured booking URL).
  3. Include a reassurance note: *"Free technical scope review. No obligation. Direct engineer-to-client consultation."*
- **Acceptance Criteria:**
  - Availability status with pulsing green indicator is visible in Hero and Contact.
  - Clicking opens the discovery call booking interface.

---

### IMP-38: "The AI Engineering Process" Step-by-Step Delivery Roadmap
- **Priority:** P0 - Critical
- **Category:** Client Trust & Process Transparency
- **Target Files:**
  - `src/components/ProcessTimeline.tsx` (new component)
  - `src/App.tsx`
- **Current State:**
  Potential clients fear that hiring an AI engineer leads to an endless black hole of unguided research.
- **Agent Implementation Guide:**
  1. Build `ProcessTimeline.tsx` detailing Mustafa's standard 5-stage engineering sprint:
     - **Stage 1: Discovery & Data Audit (Hours 0-48)** — Deep dive into commercial objectives, data format validation, edge case identification.
     - **Stage 2: Architecture Proposal (Day 3-4)** — Deliverable: Complete system diagram, tech stack trade-off document, cost projections.
     - **Stage 3: Functional Prototype Sprint (Week 1-2)** — Deliverable: Working end-to-end MVP with live test inputs.
     - **Stage 4: Production Hardening & Benchmarking (Week 3)** — Deliverable: Containerization, rate limiting, automated test suite, error boundary fallbacks.
     - **Stage 5: Deployment & Handoff (Week 4)** — Deliverable: CI/CD deployment, API documentation, 14-day warranty support.
  2. Style as an interactive horizontal timeline on desktop and vertical stepper on mobile with numbered cyan badges.
- **Acceptance Criteria:**
  - 5-stage timeline demystifying the client engagement lifecycle.
  - Replaces client anxiety with confident expectations.

---

### IMP-39: Architectural Trade-off & Technology Selection Rationale
- **Priority:** P1 - High
- **Category:** Senior Authority & Critical Thinking
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Projects list technologies without explaining *why* they were chosen over alternatives. Senior engineers are defined by understanding trade-offs.
- **Agent Implementation Guide:**
  1. Inside `ProjectModal.tsx`, add a dedicated "Why This Stack? (Trade-offs)" block:
     - **OncoRAG:** `ChromaDB (Selected) vs. Pinecone (Rejected)`
       - *Rationale:* Medical clinical data cannot leave local infrastructure without severe HIPAA/GDPR liabilities. ChromaDB runs locally in-container with zero cloud egress cost and zero privacy breach risk.
     - **Chef AI Pro:** `LangGraph (Selected) vs. AutoGen / CrewAI (Rejected)`
       - *Rationale:* LangGraph provides deterministic cyclical state management and explicit abort controller capabilities, avoiding unbounded agent loop runaway costs.
     - **Sentiment Analyzer:** `DeBERTa-v3 (Selected) vs. GPT-4o API (Rejected)`
       - *Rationale:* Analyzing 23,000+ reviews via GPT-4o would cost $300+ in API tokens and take hours; local DeBERTa-v3 runs in ~4ms with zero API cost and 89.2% accuracy.
  2. Format as a clean comparison card with green checkmarks for selected and red crossmarks for rejected alternatives.
- **Acceptance Criteria:**
  - Every project modal includes clear trade-off rationale.
  - Validates commercial and technical maturity to prospective enterprise clients.

---

### IMP-40: Interactive AI ROI Calculator Widget
- **Priority:** P1 - High
- **Category:** Sales Enablement & Interactive Conversion
- **Target Files:**
  - `src/components/RoiCalculator.tsx` (new component)
  - `src/components/Projects.tsx`
- **Current State:**
  Clients must guess how much time or money an AI system will save them.
- **Agent Implementation Guide:**
  1. Build an interactive calculator component:
     - **Inputs (Sliders):**
       - Number of researchers / clinicians / analysts (Range: 1 - 50, default: 5).
       - Average hours spent on manual document search per day (Range: 1 - 8, default: 3).
       - Average hourly rate per professional (Range: $30 - $250, default: $80).
     - **Real-Time Dynamic Calculations:**
       - Hours saved per month: `staff * hours * 22 * 0.75` (assuming 75% automation efficiency).
       - Monthly cost savings: `hours_saved * hourly_rate`.
       - Annual projected ROI.
     - **CTA Button:** `[ Build This System For Your Team ]` linking directly to contact form with pre-filled calculator values.
- **Acceptance Criteria:**
  - Real-time reactive calculation without lag.
  - Clear visual charts/counters highlighting annual savings.

---

### IMP-41: Industry-Specific Use Case Mapping Matrix
- **Priority:** P2 - Medium
- **Category:** Domain Adaptability & Vertical Selling
- **Target Files:**
  - `src/components/SkillsMatrix.tsx` or `src/components/Services.tsx`
- **Current State:**
  AI skills are grouped by technical category (NLP, Agents, Data). Clients from specific industries (Fintech, Health, E-commerce) don't immediately know how these apply to them.
- **Agent Implementation Guide:**
  1. Add an "Industry Applications" toggle or sub-matrix:
     - **Healthcare & Biotech:** Clinical guideline RAG, automated EHR patient history extraction, multi-modal diagnostic triage.
     - **Fintech & Banking:** High-throughput sentiment scoring for market news, regulatory compliance document QA, predictive risk models.
     - **E-Commerce & Retail:** Autonomous multimodal customer support agents, demand forecasting pipelines, personalized recommendation engines.
     - **Legal & Operations:** Multi-contract clause comparison RAG, automated workflow dispatch agents.
  2. Include industry icon pills with hover tooltips showing the exact architecture used.
- **Acceptance Criteria:**
  - Clear mapping between core technical strengths and enterprise industry verticals.

---

### IMP-42: Downloadable Case Study One-Pagers
- **Priority:** P2 - Medium
- **Category:** Enterprise B2B Sales Collateral
- **Target Files:**
  - `src/components/ProjectModal.tsx`
  - `public/case-studies/`
- **Current State:**
  Corporate champions who want to pitch hiring Mustafa to their CTO have nothing easy to email or print out.
- **Agent Implementation Guide:**
  1. Generate printable/downloadable 1-page executive summary PDFs for each project in `public/case-studies/`:
     - `OncoRAG-Executive-Summary.pdf`
     - `ChefAI-Pro-Executive-Summary.pdf`
     - `Sentiment-Benchmark-Executive-Summary.pdf`
  2. Include: Problem statement, high-level architecture diagram, benchmark results table, and contact info.
  3. Add a `[ Download 1-Page Case Study PDF ]` button inside each modal.
- **Acceptance Criteria:**
  - Download button triggers instant file save.
  - PDF is formatted cleanly for standard A4 printing.

---

### IMP-43: Project Complexity & Scope Signals (Scope Bar)
- **Priority:** P1 - High
- **Category:** Senior Engineering & Scope Signal
- **Target Files:**
  - `src/components/ProjectCard.tsx`
- **Current State:**
  A 4-week weekend hobby project looks visually identical to an enterprise 3-tier RAG system with 48 automated tests.
- **Agent Implementation Guide:**
  1. Add a "System Scope Bar" across the top or bottom of each card:
     ```tsx
     <div className="flex flex-wrap items-center justify-between text-[11px] font-mono py-1.5 px-3 bg-zinc-900/90 border-b border-zinc-800/80 text-zinc-400">
       <span>SCALE: <strong className="text-zinc-200">PRODUCTION ARCHITECTURE</strong></span>
       <span>TESTS: <strong className="text-emerald-400">48 PASSING</strong></span>
       <span>PIPELINE: <strong className="text-cyan-300">MULTI-STAGE ASYNC</strong></span>
     </div>
     ```
  2. Highlights the technical engineering scope and separates toy demos from industrial software.
- **Acceptance Criteria:**
  - Scope bar clearly conveys engineering weight at first glance.

---

### IMP-44: Multi-Persona Audience Segmenter ("I am a...")
- **Priority:** P1 - High
- **Category:** Audience Personalization & UX
- **Target Files:**
  - `src/components/Hero.tsx`
  - `src/App.tsx`
- **Current State:**
  Recruiters, startup founders, and technical architects all look for different things, but see the exact same page order.
- **Agent Implementation Guide:**
  1. In `Hero.tsx` (or directly underneath), place 3 audience selector pills:
     - `[ I am Hiring an AI Engineer ]` -> Prioritizes verified test coverage, GitHub commits, production code snippets, and Resume.
     - `[ I Need an AI System Built ]` -> Prioritizes "Problems I Solve", "The AI Engineering Process", ROI Calculator, and Discovery Call Booking.
     - `[ I am a Fellow Engineer / Tech Lead ]` -> Prioritizes Architecture Diagrams, LangGraph State Schemas, Benchmarks, and Trade-offs.
  2. Clicking a persona:
     - Highlights relevant sections with a subtle glowing border.
     - Smoothly scrolls to the most pertinent starting section for that persona.
- **Acceptance Criteria:**
  - Instant personalization giving each visitor the exact data they need to make a decision.

---

### IMP-45: Aggregate Impact Numbers Ticker ("The Numbers Behind My Work")
- **Priority:** P1 - High
- **Category:** Instant Social Proof & Metrics
- **Target Files:**
  - `src/components/MetricsBanner.tsx` (new component)
  - `src/App.tsx`
- **Current State:**
  Metrics are fragmented across individual cards; visitors don't see the cumulative volume of Mustafa's engineering output.
- **Agent Implementation Guide:**
  1. Build a horizontal animated counter banner `MetricsBanner.tsx`:
     - `3` Production-Grade AI Systems
     - `23,486+` Real-World Reviews Benchmarked
     - `19` Deep Learning Architectures Evaluated
     - `48/48` Automated Unit & Integration Tests Maintained
     - `10` Oncology Cancer Guidelines Clinical Knowledge Base
     - `<4ms` Fastest Production Inference Latency
  2. Implement a smooth number count-up animation when scrolled into view using an `IntersectionObserver`.
  3. Frame in high-contrast dark card with cyan numbers and subtle grid background.
- **Acceptance Criteria:**
  - 6 cumulative metrics displayed in responsive 2x3 or 6x1 layout.
  - Count-up animation triggers smoothly once on viewport entry.



---

### IMP-46: Commercial Engagement Models / Service Packages Teaser
- **Priority:** P1 - High
- **Category:** High-Ticket Freelance & Engagement Structuring
- **Target Files:**
  - `src/components/Services.tsx`
- **Current State:**
  Clients don't know how Mustafa structures engagements (hourly vs project vs retainer).
- **Agent Implementation Guide:**
  1. In `Services.tsx`, present 3 clear Engagement Models (without fixed price tags to avoid anchoring too low):
     - **Model 1: Architecture Audit & Proof-of-Concept Sprint (1-2 Weeks)**
       - Scope: Code review of existing ML/RAG pipeline, data audit, preliminary architecture blueprint, and working benchmarked prototype.
       - Best For: Companies validating an AI idea before committing significant budget.
     - **Model 2: End-to-End Production System Build (3-6 Weeks)**
       - Scope: Full custom engineering — data ingestion, vector indexing, multi-agent orchestration, FastAPI microservice, Docker, 100% tests, and production deployment.
       - Best For: Startups and enterprise teams needing a turnkey AI solution.
     - **Model 3: Fractional AI Engineering Partnership (Retainer / Ongoing)**
       - Scope: Continuous model evaluation, prompt optimization, new tool integrations, latency reduction, and monthly SLA support.
       - Best For: Fast-growing teams needing dedicated senior AI leadership without full-time overhead.
  2. Each tier includes a `[ Discuss This Model ]` button linking to Contact.
- **Acceptance Criteria:**
  - Clearly structures engagement models so clients ask "which model fits us?" instead of "should we hire him?".

---

### IMP-47: Interactive "AI Readiness Audit" Questionnaire Modal
- **Priority:** P1 - High
- **Category:** Interactive Lead Magnet & Qualification
- **Target Files:**
  - `src/components/AiAuditModal.tsx` (new component)
  - `src/components/Navbar.tsx`
- **Current State:**
  Visitors who aren't sure if their company is ready for AI leave without engaging.
- **Agent Implementation Guide:**
  1. Build an interactive 6-question quiz modal `AiAuditModal.tsx`:
     - Q1: Data format (Unstructured PDFs / SQL Databases / API streams / Paper documents).
     - Q2: Target problem (Search & retrieval / Automation / Classification / Customer chat).
     - Q3: Data volume (Under 10K docs / 10K - 1M docs / Real-time streaming).
     - Q4: Privacy constraints (Strict on-prem HIPAA/GDPR / Hybrid / Cloud-acceptable).
     - Q5: Deployment target (Docker VPS / AWS/GCP / Local edge).
     - Q6: Timeline expectation (Under 2 weeks / 1 month / 3+ months).
  2. The system calculates an "AI Feasibility & Architecture Recommendation":
     - Generates recommended stack: e.g. "Local ChromaDB + Hybrid Dense Retrieval + Quantized Small LLM (HIPAA Safe)".
     - Action button: `[ Send This Audit to Mustafa for 24h Review ]`.
  3. Triggered via a navbar button: `[ Free AI Readiness Audit ]`.
- **Acceptance Criteria:**
  - Fast, responsive 6-step questionnaire with dynamic recommendation summary.
  - Automatically prepopulates contact form message with audit answers.

---

### IMP-48: Total Cost of Ownership (TCO) & Economics Breakdown
- **Priority:** P2 - Medium
- **Category:** Financial Feasibility & Cost Control
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Clients fear unpredictable monthly cloud/API bills from AI systems.
- **Agent Implementation Guide:**
  1. In `ProjectModal.tsx` under a new tab or drawer "Operational Economics":
     - Provide a transparent monthly infrastructure cost sheet:
       - **OncoRAG:** Vector DB: $0 (Local ChromaDB) | Embeddings: $0 (Local HuggingFace model) | Compute: $6/mo (DigitalOcean / Hetzner VPS) | Total: **~$6/month**.
       - **Chef AI Pro:** Gemini 1.5 Flash Vision: ~$0.002 / request | Tavily Search API: Free tier (1,000 queries/mo) | Total: **<$15/month for 5,000 active user sessions**.
       - **Sentiment Analyzer:** Local ONNX DeBERTa: $0 API costs | High-throughput throughput: 250 req/sec | Total: **$0 marginal per-token cost**.
  2. Contrast with naive architectures that cost $500+/mo in cloud API credits.
- **Acceptance Criteria:**
  - Demonstrates fiscal responsibility and engineering cost optimization.

---

### IMP-49: "What I Don't Do" Engineering Standards Manifesto
- **Priority:** P2 - Medium
- **Category:** High-Value Signaling & Professional Integrity
- **Target Files:**
  - `src/components/About.tsx` or `src/components/Services.tsx`
- **Current State:**
  Nothing distinguishes Mustafa from developers who make unrealistic promises.
- **Agent Implementation Guide:**
  1. Add an explicit "My Engineering Standards / What I Won't Do" section:
     - ❌ **I don't deliver throwaway Jupyter notebooks:** Everything is packaged into clean, versioned, containerized microservices.
     - ❌ **I don't build unconstrained agents in production:** Every agent workflow has strict state boundaries, recursion limits, and fallback schemas.
     - ❌ **I don't use high-cost LLMs where a fine-tuned model works:** I benchmark cost vs. latency first to save clients thousands in API bills.
     - ❌ **I don't ship untested AI:** Automated regression tests and hallucination guardrails are mandatory deliverables.
  2. Style with clean red crosses and crisp monospace borders.
- **Acceptance Criteria:**
  - Highlights intellectual honesty and uncompromising production standards.

---

### IMP-50: Production Readiness Maturity Checklist
- **Priority:** P1 - High
- **Category:** DevOps & Production Hardening Proof
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Recruiters cannot easily verify if projects adhere to enterprise deployment practices.
- **Agent Implementation Guide:**
  1. Inside `ProjectModal.tsx`, render a 8-point "Production Readiness Checklist":
     - `[x] Docker Containerization & Healthcheck endpoints`
     - `[x] Strict Pydantic Schema Input Validation & Sanitization`
     - `[x] Asynchronous Non-blocking I/O (FastAPI / AsyncIO)`
     - `[x] AbortController & Client Timeout Circuit Breakers`
     - `[x] Automated Unit & Integration Tests (100% Pass Rate)`
     - `[x] Environment Variable & Secret Isolation (.env / Docker Secrets)`
     - `[x] Structured JSON Error Logging & Tracing`
     - `[ ] Kubernetes Helm Chart (Roadmap)`
  2. Completed items show emerald checkmarks; planned items show clean outline dots.
- **Acceptance Criteria:**
  - Clear DevOps audit matrix confirming enterprise-grade maturity.

---

### IMP-51: Industry Context & Pain Point Prelude
- **Priority:** P2 - Medium
- **Category:** Strategic Thinking & Real-World Grounding
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Case studies jump immediately into technical steps without painting the industry reality.
- **Agent Implementation Guide:**
  1. Add a 50-word "Industry Reality" header block at the top of each case study:
     - **OncoRAG:** *"Over 500,000 biomedical papers are published annually. In developing countries, oncologists face overwhelming patient loads with only minutes to review novel clinical trials. Manual literature review fails when precision oncology demands immediate evidence."*
     - **Chef AI Pro:** *"Global households waste 30% of edible food due to pantry disorganization. Existing recipe apps require tedious manual ingredient typing and lack nutritional awareness or real-time allergy guardrails."*
  2. Render with a muted zinc background, left amber border line, and subtle italicized text.
- **Acceptance Criteria:**
  - Sets deep domain context before any technical diagrams or code snippets appear.

---

### IMP-52: Before/After AI Transformation Workflow Diagram
- **Priority:** P1 - High
- **Category:** Visual Storytelling & Transformation Proof
- **Target Files:**
  - `src/components/ProblemsSolved.tsx` or `src/components/ProjectModal.tsx`
- **Current State:**
  The transformation from manual chaos to AI precision is only described in text.
- **Agent Implementation Guide:**
  1. Create a 3-column visual diagram:
     - **Column 1 (Legacy / Manual):** Fragmented PDFs, human manual search, 4 hours/day, 18% error rate, unmonitored.
     - **Column 2 (Engineered System):** Automated Ingestion -> Hybrid Chunking -> ChromaDB Vector Store -> Guardrailed Agent.
     - **Column 3 (Automated Outcome):** <420ms retrieval, verified NCCN citations, zero hallucinations, fully audited logs.
  2. Include arrow transition connectors between columns.
- **Acceptance Criteria:**
  - Instantly communicates the before-and-after business transformation visually.

---

### IMP-53: "Hardest Engineering Decision" & Trade-off Logs
- **Priority:** P1 - High
- **Category:** Senior Problem-Solving & Architecture
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Case studies read as if everything was simple, failing to show how Mustafa navigates severe technical roadblocks.
- **Agent Implementation Guide:**
  1. Add a "Hardest Engineering Hurdle & Resolution" block inside each project modal:
     - **OncoRAG Decision:** Handling sparse clinical terminology vs. dense semantic vector mismatch.
       - *Challenge:* Pure dense embeddings failed on acronyms like `FOLFOX4` or `EGFR T790M`.
       - *Solution:* Engineered a custom hybrid retrieval pipeline combining BM25 keyword matching with sentence-transformer embeddings using Reciprocal Rank Fusion (RRF), improving specific trial recall from 76% to 92.4%.
     - **Chef AI Pro Decision:** Preventing streaming LLM connection lockups during external tool calling.
       - *Challenge:* If the external USDA nutrition API timed out, the FastAPI streaming generator hung indefinitely.
       - *Solution:* Implemented an explicit `AbortController` signal wired into the LangGraph state router, ensuring graceful fallback responses within 800ms.
- **Acceptance Criteria:**
  - Proves deep debugging skills and algorithmic problem-solving capabilities.

---

### IMP-54: Interactive Technology Radar (Adopt/Trial/Assess/Hold)
- **Priority:** P2 - Medium
- **Category:** Technology Leadership & Curation
- **Target Files:**
  - `src/components/TechRadar.tsx` (new component)
  - `src/components/SkillsMatrix.tsx`
- **Current State:**
  Skills are static lists; visitors cannot tell which tools Mustafa actively recommends for production vs. which he advises against.
- **Agent Implementation Guide:**
  1. Build a simplified 4-quadrant / 4-tier Tech Radar:
     - **ADOPT (Production-Proven):** FastAPI, LangGraph, ChromaDB, PyTorch, Docker, DeBERTa-v3, Tailscale.
     - **TRIAL (Tested in Solutions):** LlamaIndex, Weaviate, Gemini 1.5 Flash Vision, Tavily Search.
     - **ASSESS (Monitoring for Enterprise):** Anthropic Model Context Protocol (MCP), PydanticAI, DSPy.
     - **HOLD (Avoid in Production):** Unbounded Autonomous Agents without state machines, RAG without Re-ranking, Raw prompt chaining without validation schemas.
  2. Provide interactive filters to toggle by category (LLM, Data, Infra).
- **Acceptance Criteria:**
  - Demonstrates technology curation and strategic advisory acumen.

---

### IMP-55: Retrospective & Lessons Learned Log ("What I'd Do Differently")
- **Priority:** P2 - Medium
- **Category:** Intellectual Honesty & Engineering Maturity
- **Target Files:**
  - `src/components/ProjectModal.tsx`
- **Current State:**
  Everything is presented as flawless. True senior engineers openly discuss what they learned and how they would refactor for v2.
- **Agent Implementation Guide:**
  1. Add a "Engineering Retrospective (v2 Roadmap)" at the conclusion of each modal:
     - *OncoRAG:* "In v2, I would implement multi-vector parent-child document chunking from day one to preserve full table context in medical guidelines rather than relying solely on sliding window chunks."
     - *Chef AI Pro:* "In v2, I would migrate from raw REST tool calls to an event-driven message queue (RabbitMQ / Redis Streams) to allow long-running agent tool operations without holding client HTTP connections open."
  2. Frame in a subtle warm amber/zinc block: `border-l-2 border-amber-500/60 bg-zinc-900/40 p-4 text-xs`.
- **Acceptance Criteria:**
  - Signals humility, self-awareness, and relentless continuous improvement.

---

### IMP-56: Interactive Project Brief Generator for Inbound Clients
- **Priority:** P1 - High
- **Category:** High-Ticket Inbound & Friction Reduction
- **Target Files:**
  - `src/components/BriefGeneratorModal.tsx` (new component)
  - `src/components/Contact.tsx`
- **Current State:**
  Inbound clients often send vague one-sentence emails ("Can you build AI for my app?"), requiring multiple back-and-forth emails to clarify scope.
- **Agent Implementation Guide:**
  1. Add a `[ Generate Project Brief Template ]` button in the Contact section.
  2. Opens a modal with 5 quick structured fields:
     - Problem to Solve (1 sentence)
     - Data Type & Estimated Volume
     - Expected Interface (REST API / Dashboard / Slackbot / Mobile App)
     - Preferred Deployment (Cloud / On-Premise / Edge)
     - Timeline & Budget Range
  3. Clicking `[ Generate Brief ]` compiles the answers into a pristine Markdown document.
  4. Features a `[ Copy to Clipboard ]` button and a direct `[ Email Brief to Mustafa ]` button that auto-populates the email client with the structured brief.
- **Acceptance Criteria:**
  - Educates prospective clients on how to specify an AI project professionally.
  - Elevates inbound inquiries to enterprise RFP quality.

---

### IMP-57: Async-First Collaboration & SLA Expectations Statement
- **Priority:** P2 - Medium
- **Category:** Professional Client Management
- **Target Files:**
  - `src/components/Contact.tsx`
- **Current State:**
  No clear policy on how Mustafa communicates with clients, leading to uncertain expectations.
- **Agent Implementation Guide:**
  1. In `Contact.tsx`, add an "Engineering Collaboration Policy":
     - **Async-First:** "I respect your time and mine. I document architectures in shared Notion/GitHub repos and communicate primarily via async Loom walkthroughs and clear written specs."
     - **Rapid Turnaround SLA:** "Initial architecture feedback delivered within 24 business hours for all project briefs."
     - **Weekly Demo Sprints:** "Every Friday, clients receive a working live preview link or screen recording of the sprint's progress."
  2. Frame with clean minimal icons in a subtle glass card.
- **Acceptance Criteria:**
  - Establishes a premium, structured freelance agency dynamic.

---

### IMP-58: Depth-over-Breadth Production Proof Matrix
- **Priority:** P1 - High
- **Category:** Technical Depth Verification
- **Target Files:**
  - `src/components/About.tsx` or `src/components/SkillsMatrix.tsx`
- **Current State:**
  Generic skill lists look identical to junior resumes with 50 buzzwords.
- **Agent Implementation Guide:**
  1. Build a "Production Proof Matrix" table:
     | Technology Domain | Engineering Depth Level | Verifiable Production Artifact |
     |---|---|---|
     | **RAG Systems** | Production-Hardened | OncoRAG: Hybrid dense/sparse retrieval with clinical oncology guardrails |
     | **Multi-Agent Systems** | Production-Hardened | Chef AI Pro: LangGraph cyclical state machine with 48/48 automated tests |
     | **NLP Benchmarking** | Research-Grade | 19-Model Architecture Matrix: 23,486 reviews evaluated, DeBERTa-v3 optimized |
     | **API & Microservices** | Production-Hardened | FastAPI: Async endpoints, Pydantic validation, Docker containerization |
     | **Clinical AI Safety** | Specialized | AJCC TNM Staging citation guardrails & hallucination prevention |
  2. Styled as an elite, high-density data table with glowing status pills.
- **Acceptance Criteria:**
  - Distinguishes Mustafa's verified deep capabilities from superficial keyword stuffing.

---

### IMP-59: 30-Day Value Delivery Sprint Timeline
- **Priority:** P1 - High
- **Category:** Risk Reduction & Sales Conversion
- **Target Files:**
  - `src/components/Services.tsx` or `src/components/ProcessTimeline.tsx`
- **Current State:**
  Clients perceive software development as slow and unpredictable.
- **Agent Implementation Guide:**
  1. Add a visual "30-Day Sprint Roadmap" showing exact milestones:
     - **Days 1-3:** Problem Discovery & Architecture Blueprint
     - **Days 4-10:** Data Ingestion Pipeline & First Working MVP
     - **Days 11-20:** Core AI / RAG Logic & Multi-Model Benchmarking
     - **Days 21-26:** Containerization, Error Hardening & Automated Tests
     - **Days 27-30:** Production Deployment, Runbook Documentation & Live Handoff
  2. Emphasize that the client has a working prototype in hand by Day 10.
- **Acceptance Criteria:**
  - Makes hiring Mustafa feel safe, predictable, and exceptionally rapid.

---

### IMP-60: "The Engineering Guarantee" (Quality Handoff Promise)
- **Priority:** P1 - High
- **Category:** Risk Reversal & Final Conversion Anchor
- **Target Files:**
  - `src/components/Contact.tsx` or `src/App.tsx`
- **Current State:**
  No final reassurance or guarantee before the visitor leaves the site.
- **Agent Implementation Guide:**
  1. Place a prominent "Quality Assurance Guarantee" box immediately preceding the footer:
     ```tsx
     <div className="max-w-4xl mx-auto my-16 p-8 rounded-2xl bg-zinc-900/90 border border-cyan-500/30 shadow-2xl shadow-cyan-950/20 text-center relative overflow-hidden">
       <div className="absolute -right-12 -top-12 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
       <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-4">
         <ShieldCheck className="w-4 h-4 text-cyan-400" />
         PRODUCTION ENGINEERING GUARANTEE
       </div>
       <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
         Built For Production, Guaranteed In Writing.
       </h3>
       <p className="text-zinc-300 text-base max-w-2xl mx-auto mb-6 leading-relaxed">
         Every system I deliver includes 100% automated test coverage, OpenAPI documentation, complete Docker containerization runbooks, and a complimentary 14-day post-launch support window. If a bug appears in my code during the warranty period, I fix it at zero additional cost.
       </p>
       <a 
         href="#contact" 
         className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold shadow-lg shadow-cyan-500/25 transition-all"
       >
         Initiate Your Project With Confidence
         <ArrowRight className="w-4 h-4" />
       </a>
     </div>
     ```
- **Acceptance Criteria:**
  - Serves as the ultimate psychological risk-reversal before the visitor leaves.
  - Leaves zero doubt that Mustafa is an elite, responsible, enterprise-ready professional.



---

## 🚀 Autonomous Agent Execution Roadmap & Phased Implementation Plan

An AI coding agent executing this specification should strictly follow this **6-Phase Sequence** to prevent dependency conflicts and ensure each step compiles cleanly before moving to the next:

```
[ Phase 1: Core Foundation & Assets ]
       │
       ▼
[ Phase 2: Navigation, Layout & Hero Architecture ]
       │
       ▼
[ Phase 3: Project Cards, Modals & Visual Engineering ]
       │
       ▼
[ Phase 4: Dedicated Conversional & Authority Sections ]
       │
       ▼
[ Phase 5: Interactive Engines & High-Ticket Lead Magnets ]
       │
       ▼
[ Phase 6: Build Verification, Typecheck & Performance Audit ]
```

---

### Phase 1: Core Foundation & Design System (Tokens & Performance)
*Goal: Establish asset structure, CSS tokens, fluid typography, and accessibility baseline.*
- **IMP-01:** Reorganize video assets to `public/assets/`, compress to WebM with WebP poster.
- **IMP-18:** Enforce strict color tokens (Cyan-400 primary, Emerald-400 success, Amber-400 warning, Zinc base).
- **IMP-19:** Implement fluid typography utility classes with CSS `clamp()` in `src/index.css`.
- **IMP-20:** Audit and balance monospace font usage, reserving `font-mono` for metrics/code/telemetry.
- **IMP-21:** Upgrade `.glass-card` borders with top-down reflection gradients.
- **IMP-28:** Perform WCAG 2.1 AA contrast audit, fix low-contrast text and add visible cyan focus rings.
- **IMP-29:** Inject OpenGraph 1200x630 tags and Schema.org JSON-LD in `index.html`.
- **IMP-30:** Add the 2px reading scroll progress bar in `App.tsx` or `Navbar.tsx`.

---

### Phase 2: Navigation, Layout & Hero Restructuring
*Goal: Transform first impression, value proposition, and mobile responsiveness.*
- **IMP-04:** Implement URL hash synchronization (`#project-[id]`) with history state and clipboard link sharing.
- **IMP-05:** Establish dominant primary CTA vs. secondary ghost buttons in `Hero.tsx`.
- **IMP-13:** Implement scroll-spy active link indicator in `Navbar.tsx` using `IntersectionObserver`.
- **IMP-14:** Upgrade hero top badge to live telemetry status capsule (`SYSTEM: PRODUCTION-READY`).
- **IMP-15:** Replace mobile accordion with fixed slide-over glass drawer.
- **IMP-16:** Add desktop-only ambient cursor spotlight radial glow.
- **IMP-31:** Update hero value proposition with explicit problem-to-solution positioning.
- **IMP-37:** Add consulting availability status and 20-minute discovery booking CTA.
- **IMP-44:** Add 3-persona audience selector tabs (`Hiring AI Engineer`, `Need System Built`, `Fellow Engineer`).

---

### Phase 3: Project Architecture & Visual Engineering Overhaul
*Goal: Turn project showcases into production engineering case studies.*
- **IMP-02:** Add 16:9 thumbnail preview layer with hover zoom on all project cards.
- **IMP-03:** Integrate full system architecture diagram into modal with lightbox zoom.
- **IMP-07:** Implement baseline vs. achieved metric comparison tags.
- **IMP-08:** Restructure modal body into 4 fast tabs (Architecture, Problem/Impact, Code, Benchmarks).
- **IMP-09:** Add embedded signature production code snippet with Mac terminal frame and copy button.
- **IMP-10:** Render verified 48/48 test suite badge in emerald styling.
- **IMP-11:** Add multi-tag tech stack filter pills in `Projects.tsx`.
- **IMP-32:** Add client problem framing blocks (`PROBLEM` vs `SOLUTION`) to every project card.
- **IMP-35:** Dual-format all metrics with technical figures and commercial ROI translations.
- **IMP-36:** Add downloadable system architecture blueprints (SVG/PDF).
- **IMP-39:** Add "Why This Stack?" trade-off rationale comparison pills.
- **IMP-43:** Add top system scope bar to project cards.
- **IMP-48:** Add total cost of ownership (TCO) monthly economics breakdown to modal.
- **IMP-50:** Add 8-point production readiness maturity checklist.
- **IMP-51:** Add 50-word industry reality prelude block to each case study.
- **IMP-53:** Add "Hardest Engineering Decision & Resolution" case study blocks.
- **IMP-55:** Add candid retrospective & lessons learned log ("What I'd Do Differently").

---

### Phase 4: Dedicated Conversional & Authority Sections
*Goal: Introduce missing commercial sections that convert high-ticket clients.*
- **IMP-24:** Build `src/components/Services.tsx` detailing Enterprise RAG, AI Agents, and ML Benchmarking.
- **IMP-33:** Build `src/components/ProblemsSolved.tsx` with 2x2 client diagnostic cards.
- **IMP-34:** Add "What Clients Actually Get" commercial deliverables checklist.
- **IMP-38:** Build `src/components/ProcessTimeline.tsx` detailing the 5-stage client delivery roadmap.
- **IMP-45:** Build `src/components/MetricsBanner.tsx` animated impact numbers counter ticker.
- **IMP-46:** Add 3 commercial engagement models (PoC Sprint, Production Build, Fractional Partnership).
- **IMP-49:** Add "My Engineering Standards / What I Won't Do" manifesto block.
- **IMP-52:** Add Before/After visual transformation workflow diagram.
- **IMP-54:** Build `src/components/TechRadar.tsx` (Adopt, Trial, Assess, Hold).
- **IMP-58:** Add depth-over-breadth production proof matrix table.
- **IMP-59:** Add visual 30-day sprint delivery roadmap.
- **IMP-60:** Add "The Engineering Guarantee" handoff promise card before footer.

---

### Phase 5: Interactive Engines, Polish & High-Ticket Lead Magnets
*Goal: Add interactive tools that engage visitors and capture high-intent leads.*
- **IMP-06:** Build interactive visual node-graph for Chef AI Pro in `AgenticTrack.tsx`.
- **IMP-12:** Build interactive live terminal simulation drawer in `ProjectCard.tsx`.
- **IMP-17:** Polish avatar photo with cinematic lighting and cybernetic chamfered frame in `About.tsx`.
- **IMP-22:** Implement CRT terminal mode easter egg toggle.
- **IMP-23:** Implement skill-to-project interactive cross-linking with pulse highlight.
- **IMP-25:** Add hackathon and training visual proof badges (ITI, Orange, CREATIVA) in `About.tsx`.
- **IMP-26:** Add live GitHub commit pulse indicator.
- **IMP-27:** Build integrated zero-backend interactive contact form with toast notification in `Contact.tsx`.
- **IMP-40:** Build interactive AI ROI calculator widget.
- **IMP-41:** Add industry-specific vertical use case mapping matrix.
- **IMP-42:** Add downloadable 1-page case study executive summary PDFs.
- **IMP-47:** Build interactive "AI Readiness Audit" questionnaire modal.
- **IMP-56:** Build interactive project brief generator for inbound clients.
- **IMP-57:** Add async-first collaboration and 24h SLA statement in `Contact.tsx`.

---

### Phase 6: Automated Verification, Build & Typecheck Protocol
*Goal: Validate complete system stability, bundle size, and rendering performance.*
1. **TypeScript Typecheck:**
   ```bash
   npx tsc --noEmit
   ```
   *Must exit with code 0 and zero type errors.*
2. **Production Build Compilation:**
   ```bash
   npm run build
   ```
   *Vite bundle must build successfully without missing modules or circular dependencies.*
3. **Local Preview & Visual Inspection:**
   ```bash
   npm run preview
   ```
   *Verify mobile drawer, project modals, deep links (`/#project-oncorag`), and contact form.*
4. **Lighthouse / Web Vitals Audit:**
   *Verify Performance > 90, Accessibility > 95, Best Practices > 95, SEO > 95.*

---

## 📌 Instructions for Coding Agents Executing this Specification

1. **Work In Batches:** Do NOT attempt to implement all 60 items in a single prompt. Execute phase-by-phase (Phases 1 through 6).
2. **Preserve Decoupled Data:** Always update TypeScript interfaces in `src/types/` first, update `project-data/*.json` second, and update React components third.
3. **Zero Breakage Rule:** Never remove existing working features. Enhance them incrementally.
4. **Design Aesthetic Rule:** Maintain the dark-engineered aesthetic (deep zinc background `#09090b`, cyan glow accents, emerald metrics, monospace telemetry). Avoid light mode, generic flat colors, or unstyled default HTML.
5. **Always Verify:** Run `tsc --noEmit` after editing components to catch missing imports or type mismatches immediately.
