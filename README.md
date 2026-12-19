# GenAI Job Copilot — Fresher Job Hunter, ATS Resume Tailorer & Interview War-Room

A zero-dependency local full-stack platform designed for **Generative AI freshers & interns** to discover real job feeds, tailor single-page ATS resumes, draft founder outreach, and prepare systematically for technical interviews.

> **Double Win:** Use this platform daily to apply smarter **and** push it to your GitHub as a portfolio project demonstrating REST API aggregation, RSS/Atom parsing, structured JSON prompting with the Gemini API, graceful offline fallbacks, webhook ingestion, and security hygiene.

## Key Features

1. **Job Hunter + Live Feeds Hub (100% Legal, Zero-Ban Connectors)**
   - Aggregates live public remote/AI jobs from **Remotive API**, **Arbeitnow API**, **Jobicy API**, and **Himalayas API** (plus curated Indian GenAI fresher fallback samples when offline).
   - Supports **Direct Company ATS Boards** (Greenhouse & Lever public JSON feeds — no API key required).
   - Built-in **RSS 2.0 / Atom XML parser** for Google Alerts RSS (`"hiring" "generative ai" "intern" India`) and remote boards.
   - Optional **JSearch (RapidAPI)** bridge (Google-for-Jobs indexed LinkedIn/Naukri/Indeed results).
   - **Auto-Ingest Webhook (`POST /api/ingest/webhook`)** with optional secret token (`x-webhook-token`) to accept Gmail job alerts parsed via n8n, Make, Zapier, or Google Apps Script.
   - Scores every listing against candidate skills, deduplicates by URL/title+company, and links to **8 direct India/startup job boards**.
2. **ATS Resume Builder (Projects-First)**
   - Paste any JD to get match score, matched/missing skills, role-fit summary, and gap-screening risk flag.
   - Outputs a crisp **1-page Harvard/ATS-safe PDF resume** (`@media print` prints only the resume sheet) with **Generative AI Projects placed above Education**.
3. **Apply Copilot**
   - Generates tailored **Founder Cold DMs** (under 320 chars), **Cold Emails** (Subject + Body), **Cover Letters**, and a confident **2-Year Gap + Distance Education Interview Answer** with 1-click Copy.
4. **Application Tracker**
   - Persistent local pipeline (`Saved → Tailored → Applied → Follow-Up → Interview → Offer`) with follow-up dates and notes (`data/applications.json`).
5. **Interview Brain — A-to-Z Prep (86 Questions · 9 Categories)**
   - Covers HR & Gap, LLM Basics, Prompt & Context, RAG (incl. BM25, RRF, HNSW, Contextual Retrieval, Multimodal PDFs), Agents & MCP (incl. LangGraph, HITL, A2A), Safety & Evals (OWASP Top 10, RBAC filtering, Precision/Recall/F1, QA testing), Production & Cost (LLMOps, Quantization, `uv`, DPO), Python Basics, and Backend/SQL (FastAPI, SQLAlchemy pooling, async vs sync).
   - Every card has a **Hinglish Memory Hook**, **3–4 trigger keywords**, a **20–30s spoken answer**, and optional **Python code snippet**.
   - **Active Recall Drill** with a 20-second speak timer and spaced-repetition ratings (`Forgot`, `Shaky`, `Locked In`).
   - Standalone sheet: [`GENAI_INTERVIEW_CHEATSHEET.md`](GENAI_INTERVIEW_CHEATSHEET.md).
6. **Python Live-Coding Lab (13 Practical Tasks)**
   - Real 5-minute fresher coding tasks: RAG Chunker, Word Frequency, Order-Preserving Dedupe, Safe LLM JSON Parser, Retry/Backoff API Caller, FastAPI + Pydantic Endpoint, Cosine Similarity, Safe Tool Dispatcher, Token Counter, Streaming Generator, **RRF Fusion**, **Kadane's Algorithm**, and **Even/Odd + Prime Check**.
   - Standalone sheet: [`PYTHON_FOR_GENAI_CHEATSHEET.md`](PYTHON_FOR_GENAI_CHEATSHEET.md).
7. **Jan Fast-Track Resources (47 Free Links · 35 Fast-Track · 4 Hindi)**
   - Curated free videos, official docs, tools, and Hindi playlists with persistent completion checkboxes + a **9-item GitHub Portfolio Checklist**.
8. **30-Day Sprint + Live Interview Readiness Meter**
   - Combines **MUST Q&As (40%) + Python Lab (25%) + Fast-Track Links (15%) + Sprint & GitHub Checklist (20%)** into a single readiness score targeting **80%+**.
9. **Hybrid AI Engine**
   - Works **100% offline** using the deterministic local ATS engine.
   - Optional upgrade: add a free Google AI Studio **Gemini API Key** in **Profile & AI Key** for live structured JSON generation (`responseMimeType: "application/json"`, `temperature: 0.2`) with automatic local fallback on timeout/rate-limit.

## Architecture

```mermaid
flowchart LR
  UI["Single-Page Web UI (public/)"] --> API["Node HTTP Server (server.mjs)"]
  API --> FEEDS["Live Feed Aggregator (jobFeeds.mjs)"]
  FEEDS --> PUB["Remotive / Arbeitnow / Jobicy / Himalayas / Greenhouse / Lever / RSS / JSearch"]
  HOOK["Gmail Alerts via n8n / Apps Script"] -->|"POST /api/ingest/webhook"| API
  API --> ATS["Local ATS Engine (atsEngine.mjs)"]
  API --> GEM["Gemini API Client (geminiClient.mjs)"]
  GEM -.->|"fallback on timeout/429"| ATS
  API --> DATA["Local JSON Storage (data/ — git-ignored)"]
```

## Run Locally

Requires Node.js >= 18 (**zero `npm install` needed**).

```bash
npm start
```

Open **http://localhost:3000** in your browser.

*(Note: Keep `PORT=3001 npm start` handy if port 3000 is already in use.)*

## Security Hygiene

- All local user state and optional secrets (`geminiApiKey`, `rapidApiKey`, `webhookToken`) stay inside git-ignored `data/*.json` files and are **masked** before returning to the browser.
- Third-party reference `*.pdf` files in the workspace are also ignored via `.gitignore`.
- Never commit `.env` or API keys to Git history.

## How to Explain This Project in Your Interview

- **Problem:** Generic mass-applying fails; freshers with gaps need proof-of-work, JD-specific resumes, and structured preparation.
- **GenAI Concepts Demonstrated:** System instructions, constrained JSON output (`responseMimeType: "application/json"`), low temperature (`0.2`), timeout handling, graceful deterministic fallback, webhook ingestion, and server-side API-key masking.
- **One Trade-off / Bug Fixed:** External portals like LinkedIn/Naukri don't allow scraping or blind auto-apply bots — so the architecture uses legal public APIs, Greenhouse/Lever boards, RSS feeds, and an email-alert webhook instead.
