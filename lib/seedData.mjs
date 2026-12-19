export const DEFAULT_PROFILE = {
  fullName: 'Your Name',
  headline: 'Generative AI Developer (Fresher) | Python • LLM APIs • RAG • AI Agents',
  email: 'your.email@gmail.com',
  phone: '+91 98765 43210',
  location: 'India (Open to Remote & Relocation)',
  linkedin: 'linkedin.com/in/your-handle',
  github: 'github.com/your-username',
  portfolio: 'your-portfolio.vercel.app',
  targetSalary: '₹10,000 – ₹25,000 / month (Intern / Fresher)',
  degree: 'B.Sc / BCA / B.Tech (Distance Education)',
  college: 'Your University Name',
  graduationYear: '2024',
  isDistanceEd: true,
  gapYears: '2',
  gapReason: 'upskilling',
  gapCustomNote: 'Focused on personal responsibilities while systematically transitioning into applied Python & Generative AI engineering through hands-on deployed projects.',
  summary: 'Self-driven Generative AI fresher focused on building practical LLM-powered web applications using Python, Gemini/OpenAI APIs, RAG pipelines, and structured tool calling. Built and deployed working AI prototypes with clean API design, prompt optimization, and measurable evaluation.',
  skills: [
    'Python',
    'LLM APIs (Gemini / OpenAI)',
    'Prompt Engineering',
    'RAG (Retrieval-Augmented Generation)',
    'Embeddings & Vector Search',
    'FAISS / ChromaDB',
    'FastAPI',
    'Streamlit',
    'Structured JSON Outputs',
    'Function Calling / AI Agents',
    'JavaScript / HTML / CSS',
    'Git & GitHub',
    'REST APIs',
    'SQL Basics',
    'n8n / AI Automation'
  ],
  projects: [
    {
      title: 'DocuMind — RAG Chat with PDF Assistant',
      tech: 'Python, FastAPI, Gemini API, FAISS, Chunking, Embeddings',
      link: 'github.com/your-username/documind-rag',
      bullets: [
        'Built an end-to-end Retrieval-Augmented Generation (RAG) app that ingests PDFs, splits text into overlapping chunks, generates vector embeddings, and answers questions with source citations.',
        'Reduced hallucinated responses by adding strict grounding prompts, similarity threshold filtering, and fallback "not found in document" responses.',
        'Added a clean web interface for drag-and-drop uploads and fast query latency with local vector index caching.'
      ]
    },
    {
      title: 'GenAI Job Copilot — Automated Job Matcher & ATS Resume Tailorer',
      tech: 'Node.js, REST APIs, Gemini API, Prompt Engineering, Structured JSON',
      link: 'github.com/your-username/genai-job-copilot',
      bullets: [
        'Engineered a hybrid AI job-search platform that aggregates public remote/AI listings, scores job descriptions against candidate skills, and highlights missing keywords.',
        'Implemented structured JSON prompt pipelines (with local rule-based fallback) to generate tailored ATS resumes, cover letters, and founder cold DMs.',
        'Built a persistent application tracker and 1-click print-ready single-page PDF resume exporter.'
      ]
    },
    {
      title: 'SupportFlow — AI Workflow & Ticket Triage Automation',
      tech: 'n8n / Python, Webhooks, LLM Structured Output, Google Sheets',
      link: 'github.com/your-username/supportflow-ai',
      bullets: [
        'Automated incoming customer query classification (Billing, Bug, Urgent, Feature) using few-shot prompting and JSON schema validation.',
        'Drafted instant reply suggestions and routed high-priority tickets with structured summaries, cutting manual triage time.'
      ]
    }
  ],
  certifications: [
    'Google / DeepLearning.AI — Prompt Engineering for Developers (add yours)',
    'Python & REST APIs Self-Paced Course / Practice Portfolio'
  ],
  experience: [
    {
      role: 'Independent Generative AI Builder (Self-Directed Projects)',
      company: 'Open Source / GitHub',
      period: '2025 – Present',
      bullets: [
        'Designed, coded, and documented 3 applied Generative AI prototypes covering RAG, structured JSON outputs, API integration, and workflow automation.',
        'Practiced debugging hallucinations, context-window chunking, prompt evaluation, and API error handling.'
      ]
    }
  ],
  geminiApiKey: '',
  geminiModel: 'gemini-3.5-flash-lite'
};

export const FALLBACK_JOBS = [
  {
    id: 'curated-1',
    title: 'Generative AI Intern (Python + LLM APIs)',
    company: 'Early-Stage AI SaaS Startup (Sample Match)',
    location: 'India · Remote',
    salary: '₹12,000 – ₹20,000 / mo',
    type: 'Internship / Fresher',
    source: 'Curated Sample',
    url: 'https://internshala.com/internships/artificial-intelligence-ai-internship/',
    postedAt: '2026-12-17',
    tags: ['Python', 'LLM APIs', 'RAG', 'Prompt Engineering', 'FastAPI'],
    description: `We are looking for a hungry Generative AI Intern / Fresher to help build LLM-powered features for our SaaS product. No strict degree pedigree required — show us working projects on GitHub!

Responsibilities:
- Integrate Gemini / OpenAI APIs using Python and FastAPI.
- Build and improve RAG pipelines with embeddings, chunking, and vector databases (Chroma / FAISS).
- Craft reliable system prompts and structured JSON outputs.
- Evaluate outputs, reduce hallucinations, and document experiments.

Requirements:
- Good Python basics and REST API understanding.
- At least 1–2 deployed GenAI projects (RAG chatbot, agent, or automation).
- Curiosity, fast learning, and clear written communication.`
  },
  {
    id: 'curated-2',
    title: 'Prompt Engineer & AI Workflow Intern',
    company: 'Digital Automation Agency (Sample Match)',
    location: 'India · Remote / Hybrid',
    salary: '₹10,000 – ₹18,000 / mo',
    type: 'Internship',
    source: 'Curated Sample',
    url: 'https://wellfound.com/jobs',
    postedAt: '2026-12-16',
    tags: ['Prompt Engineering', 'n8n', 'AI Agents', 'Structured JSON', 'Automation'],
    description: `Help automate client workflows using modern LLMs, n8n/Make, webhooks, and smart prompting. Great entry role for freshers who love building fast.

What you will do:
- Design few-shot prompts and JSON output schemas for chatbots and lead qualification.
- Connect AI models with Google Sheets, Slack, Gmail, and REST APIs using n8n or Python.
- Run structured test suites to compare prompt quality and latency.
- Create short Loom demos explaining your workflow.`
  },
  {
    id: 'curated-3',
    title: 'Junior AI App Developer (Fresher)',
    company: 'Product Studio (Sample Match)',
    location: 'Bengaluru / Remote India',
    salary: '₹15,000 – ₹25,000 / mo',
    type: 'Full-Time / Fresher',
    source: 'Curated Sample',
    url: 'https://www.linkedin.com/jobs/search/?keywords=Generative%20AI%20Intern%20OR%20Fresher&location=India',
    postedAt: '2026-12-18',
    tags: ['Python', 'JavaScript', 'FastAPI', 'Streamlit', 'LLM APIs', 'Git'],
    description: `Join our small engineering team building rapid AI prototypes for global clients. We hire based on proof of work, GitHub commits, and problem-solving attitude.

Requirements:
- Comfort with Python, Git/GitHub, and REST APIs.
- Hands-on experience calling Gemini, OpenAI, or open-source LLM APIs.
- Familiarity with function calling, RAG, or Streamlit/web UIs.
- Bonus: basic SQL and HTML/CSS/JavaScript.`
  },
  {
    id: 'curated-4',
    title: 'AI Quality Analyst & LLM Evaluator (Fresher)',
    company: 'AI Data & Evaluation Startup (Sample Match)',
    location: 'India · Remote',
    salary: '₹10,000 – ₹16,000 / mo',
    type: 'Entry Level',
    source: 'Curated Sample',
    url: 'https://internshala.com/internships/work-from-home-artificial-intelligence-ai-internships/',
    postedAt: '2026-12-15',
    tags: ['Prompt Engineering', 'Evaluation', 'Hallucinations', 'Python', 'Documentation'],
    description: `Evaluate LLM outputs for accuracy, grounding, tone, and safety. Write test prompts, detect hallucinations, and collaborate with engineers to improve system prompts.

Good fit for:
- Freshers and career starters with strong attention to detail and clear English.
- Basic knowledge of how LLMs, temperature, tokens, and RAG work.
- Bonus: basic Python scripts to automate evaluation checks.`
  }
];

export const SEARCH_BOARDS = [
  {
    name: 'Internshala — AI / GenAI Internships (WFH)',
    url: 'https://internshala.com/internships/work-from-home-artificial-intelligence-ai-internships/',
    tip: 'Highest reply rate for ₹10k–₹20k freshers in India. Apply with a 2-line project link.'
  },
  {
    name: 'Internshala — Python & AI Internships',
    url: 'https://internshala.com/internships/python-django-internship/',
    tip: 'Many startups post GenAI roles under Python + API internships.'
  },
  {
    name: 'Wellfound — AI Startup Jobs (India + Remote)',
    url: 'https://wellfound.com/role/r/artificial-intelligence-engineer',
    tip: 'Direct message to founder works 5x better than generic portals.'
  },
  {
    name: 'LinkedIn — GenAI Intern / Fresher (Last 7 Days)',
    url: 'https://www.linkedin.com/jobs/search/?keywords=%22Generative%20AI%22%20(intern%20OR%20fresher)&location=India&f_TPR=r604800',
    tip: 'Filter "Past 24 hours" and message the hiring person immediately.'
  },
  {
    name: 'LinkedIn — Posts Hiring GenAI Interns',
    url: 'https://www.linkedin.com/search/results/content/?keywords=%22hiring%22%20%22generative%20ai%22%20%22intern%22&datePosted=%22past-week%22',
    tip: 'Hidden gem: founders posting directly on feed rarely care about 2-year gap!'
  },
  {
    name: 'Y Combinator — Work at a Startup (AI)',
    url: 'https://www.workatastartup.com/jobs?query=AI',
    tip: 'Send a short Loom demo + GitHub link directly to founders.'
  },
  {
    name: 'Naukri — Generative AI Fresher',
    url: 'https://www.naukri.com/generative-ai-fresher-jobs',
    tip: 'Keep Naukri profile headline updated daily so recruiters see active status.'
  },
  {
    name: 'Cutshort — GenAI / LLM Roles',
    url: 'https://cutshort.io/jobs/artificial-intelligence-jobs',
    tip: 'Startup-heavy platform that values skills over regular-vs-distance degree.'
  }
];

export const ROADMAP_TASKS = [
  {
    id: 'w1-d1',
    week: 'Week 1 (Dec 19–25) · Foundations & APIs',
    day: 'Day 1–2',
    title: 'Python Refresher for GenAI',
    detail: 'Practice dicts, lists, JSON parsing, functions, virtual envs, .env secrets, and requests/httpx API calls.'
  },
  {
    id: 'w1-d3',
    week: 'Week 1 (Dec 19–25) · Foundations & APIs',
    day: 'Day 3–4',
    title: 'LLM Fundamentals & Prompt Engineering',
    detail: 'Learn tokens, context window, temperature/top-p, system vs user prompts, few-shot prompting, and structured JSON output.'
  },
  {
    id: 'w1-d5',
    week: 'Week 1 (Dec 19–25) · Foundations & APIs',
    day: 'Day 5–7',
    title: 'First Live Gemini / OpenAI API Mini-App',
    detail: 'Build a simple FastAPI or Streamlit app that takes text and returns clean structured JSON (e.g., email classifier or resume reviewer). Push to GitHub.'
  },
  {
    id: 'w2-d1',
    week: 'Week 2 (Dec 26–Jan 1) · Project 1: RAG App',
    day: 'Day 8–9',
    title: 'Learn Embeddings, Chunking & Vector Search',
    detail: 'Understand how text becomes vectors, why overlap matters in chunking, cosine similarity, and ChromaDB/FAISS basics.'
  },
  {
    id: 'w2-d3',
    week: 'Week 2 (Dec 26–Jan 1) · Project 1: RAG App',
    day: 'Day 10–12',
    title: 'Build DocuMind (Chat with PDF RAG App)',
    detail: 'Upload PDF → chunk → embed → store in FAISS/Chroma → retrieve top-k → answer with page citations + "I don\'t know" guardrails.'
  },
  {
    id: 'w2-d6',
    week: 'Week 2 (Dec 26–Jan 1) · Project 1: RAG App',
    day: 'Day 13–14',
    title: 'Deploy + Record 60-Second Demo Video',
    detail: 'Deploy on Render/Streamlit Cloud/Vercel and record a 60s Loom video showing it working. Put both links at the top of GitHub README.'
  },
  {
    id: 'w3-d1',
    week: 'Week 3 (Jan 2–8) · Project 2: Agents + This App',
    day: 'Day 15–17',
    title: 'Customize & Push GenAI Job Copilot to GitHub',
    detail: 'Fill your real profile, add your Gemini API key to test live structured JSON output, push this platform to your GitHub as Project #2.'
  },
  {
    id: 'w3-d4',
    week: 'Week 3 (Jan 2–8) · Project 2: Agents + This App',
    day: 'Day 18–20',
    title: 'Build 1 Workflow / Agent Mini-Project (n8n or Python)',
    detail: 'Implement simple function calling (tool use) or an n8n webhook automation (e.g., auto-triage emails / summarize leads to Google Sheets).'
  },
  {
    id: 'w3-d7',
    week: 'Week 3 (Jan 2–8) · Project 2: Agents + This App',
    day: 'Day 21',
    title: 'Polish GitHub Profile & LinkedIn Headline',
    detail: 'Pin your top 3 repos, add clean screenshots/architecture diagrams, update LinkedIn headline to "Generative AI Builder | Python • RAG • LLM APIs".'
  },
  {
    id: 'w4-d1',
    week: 'Week 4 (Jan 9–18) · Interviews & Daily Outreach',
    day: 'Day 22–23',
    title: 'Lock Your 1-Page ATS Resume + Gap Answer',
    detail: 'Export a crisp 1-page PDF resume with Projects BEFORE Education. Rehearse your 20-second gap & distance-ed answer out loud.'
  },
  {
    id: 'w4-d3',
    week: 'Week 4 (Jan 9–18) · Interviews & Daily Outreach',
    day: 'Day 24–28',
    title: 'Daily Sprint: 15 Tailored Applications + 5 Cold DMs',
    detail: 'Focus on Internshala, Wellfound, LinkedIn hiring posts, and AI agencies. Attach your 60s demo video + GitHub link in every DM.'
  },
  {
    id: 'w4-d8',
    week: 'Week 4 (Jan 9–18) · Interviews & Daily Outreach',
    day: 'Day 29–30',
    title: 'Mock Interviews + Follow-Up Round',
    detail: 'Drill the 15 interview Q&As below, follow up with every application older than 4 days, and review your own project code line-by-line.'
  }
];

export const INTERVIEW_QA = [
  {
    category: 'HR & Background',
    question: 'You have a 2-year gap after college and a distance degree. Why should we hire you?',
    answer: 'Be calm, honest, and pivot fast to proof of work: "After completing my degree through distance education, I took time for personal responsibilities and used the recent period to build focused, practical skills in Python and Generative AI. Rather than just watching courses, I built and deployed 3 working projects — including a RAG PDF assistant and an AI job-matching copilot — and I can walk you through the code or demo them right now. Because I had to learn independently, I ramp up quickly and take ownership without needing hand-holding."'
  },
  {
    category: 'Core GenAI',
    question: 'What is RAG (Retrieval-Augmented Generation) and why do we use it?',
    answer: 'LLMs only know their training data and can hallucinate on private or recent facts. RAG fixes this by retrieving relevant snippets from your own documents (PDFs, DB, web) at query time and injecting them into the LLM prompt. Flow: Document → Chunking → Embeddings → Vector DB → Similarity Search (top-k) → Grounded Prompt → Answer with citations.'
  },
  {
    category: 'Core GenAI',
    question: 'How do you reduce hallucinations in an LLM application?',
    answer: '1) Use RAG with grounded context and strict system prompt ("Answer ONLY from context, else say I don\'t know"). 2) Lower temperature (0.0–0.2 for factual tasks). 3) Enforce structured JSON outputs and schema validation. 4) Add similarity threshold checks before calling the LLM. 5) Require citations/source quotes and evaluate against a golden test set.'
  },
  {
    category: 'Core GenAI',
    question: 'What is the difference between temperature and top-p?',
    answer: 'Both control randomness. Temperature scales the token probabilities (0 = deterministic/factual, 0.7–1.0 = creative/diverse). Top-p (nucleus sampling) only samples from the smallest set of top tokens whose cumulative probability sums to p (e.g., 0.9 cuts off the weird long tail). Best practice: adjust one at a time; use low temperature for RAG/JSON extraction.'
  },
  {
    category: 'Core GenAI',
    question: 'What are embeddings and how does chunking affect RAG quality?',
    answer: 'Embeddings convert text into numeric vectors so semantically similar sentences sit close together (measured via cosine similarity). If chunks are too small, context gets broken; if too large, irrelevant noise enters the prompt and wastes tokens. A solid starting point is ~500–800 characters/tokens with 10–15% overlap, preserving headings or paragraph boundaries.'
  },
  {
    category: 'Core GenAI',
    question: 'What is the difference between Fine-Tuning and RAG?',
    answer: 'RAG gives the model fresh/private knowledge at inference time — cheaper, updatable instantly, and traceable with citations. Fine-tuning updates model weights to teach style, format, tone, or domain-specific behavior — costlier and slower to update. In practice, start with Prompting → RAG → only Fine-tune if prompting + RAG cannot hit the behavior you need.'
  },
  {
    category: 'APIs & Agents',
    question: 'What is Function Calling (Tool Use) vs an AI Agent?',
    answer: 'Function calling lets an LLM return structured arguments (JSON) asking your code to run a specific function (like search_jobs, query_db, or send_email) — your app executes the tool and feeds the result back. An AI Agent loops that capability: Plan → Pick Tool → Observe Result → Decide next step until the goal is complete (with max-step guardrails).'
  },
  {
    category: 'APIs & Agents',
    question: 'How do you guarantee valid JSON output from an LLM?',
    answer: 'Use native structured-output / JSON schema mode (e.g., Gemini responseSchema or OpenAI json_schema), specify exact keys and types in the prompt, set temperature low (0–0.1), validate with Pydantic/Zod or JSON parser, and add a retry + fallback path if parsing fails.'
  },
  {
    category: 'Practical / System',
    question: 'What happens if an LLM API goes down, hits rate limits, or costs too much?',
    answer: 'Handle 429/5xx errors with exponential backoff retries, timeouts, and graceful fallbacks (like a smaller cheaper model or rule-based engine — which is exactly what my GenAI Job Copilot does!). Reduce cost via caching, concise prompts, smaller models for classification, and token-limit caps.'
  },
  {
    category: 'Project Deep Dive',
    question: 'Walk me through your best GenAI project and one bug you fixed.',
    answer: 'Pick your RAG app or GenAI Job Copilot: explain Problem → Architecture (input → prompt/RAG → JSON validation → UI) → Demo → One real problem you fixed (e.g., "Initially my RAG gave confident wrong answers when the PDF didn\'t contain the info. I added a similarity score check + strict grounding prompt + citation output, which made failures obvious and safe.").'
  }
];

