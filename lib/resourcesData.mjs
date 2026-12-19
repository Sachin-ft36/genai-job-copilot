// Curated from the user's "Tech with Loki — AI Engineer Resource Directory" PDF + Tracker URLs.
// fastTrack: true = Highest-ROI picks to finish BEFORE the January interview (skip 6-month bloat!).

export const RESOURCES_DATA = [
  // ── JAN FAST-TRACK: PYTHON, GIT & APIS (MONTH 1) ──────────────────────────
  {
    id: 'res-py-1',
    month: 1,
    week: 'W1 · Python Basics',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Learn Python - Full Course for Beginners (freeCodeCamp)',
    url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
    why: 'Covers Python syntax, strings, lists, dicts, loops & functions gently.',
    action: 'Watch first ~2 hrs + code along'
  },
  {
    id: 'res-py-hindi',
    month: 1,
    week: 'W1 · Python Basics',
    type: 'Playlist',
    tier: 'OPTIONAL',
    fastTrack: true,
    hindi: true,
    title: '100 Days of Python Programming (CampusX · Hindi)',
    url: 'https://www.youtube.com/playlist?list=PLKnIA16_Rmvb1RYR-iTA_hzckhdONtSW4',
    why: 'Crystal-clear Hindi explanations if English pace feels fast.',
    action: 'Watch only weak topics'
  },
  {
    id: 'res-py-2',
    month: 1,
    week: 'W2 · Functions & Data Structures',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Python Tutorial 8: Functions (Corey Schafer)',
    url: 'https://www.youtube.com/watch?v=9Os0o3wzS_I',
    why: 'Crisp functions, args, kwargs & return values.',
    action: 'Watch + code along'
  },
  {
    id: 'res-py-3',
    month: 1,
    week: 'W2 · Functions & Data Structures',
    type: 'Interactive',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'HackerRank Python Domain',
    url: 'https://www.hackerrank.com/domains/python',
    why: 'Bite-sized drills for lists, dicts, sets, strings.',
    action: 'Solve 10 easy problems'
  },
  {
    id: 'res-py-4',
    month: 1,
    week: 'W3 · Real Python Code',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'File Objects - Reading & Writing Files (Corey Schafer)',
    url: 'https://www.youtube.com/watch?v=Uh2ebFW8OYM',
    why: 'Teaches `with open()` context managers used in every RAG app.',
    action: 'Watch + code along'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'Try/Except Blocks for Error Handling (Corey Schafer)',
    url: 'https://www.youtube.com/watch?v=NIWwJbo-9_8',
    why: 'Exact error-handling pattern reused in every LLM API call.',
    action: 'Watch (15 min)'
  },
  {
    id: 'res-py-6',
    month: 1,
    week: 'W3 · Real Python Code',
    type: 'Playlist',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Python OOP Tutorials - Classes (Corey Schafer)',
    url: 'https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc',
    why: 'Clearest intro to `class`, `__init__`, `self` (needed for Pydantic/LangChain).',
    action: 'Watch videos 1–2 only'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'Python Requests Tutorial: GET, POST, JSON (Corey Schafer)',
    url: 'https://www.youtube.com/watch?v=tb8gHvYlCFs',
    why: 'EXACT request → JSON pattern used with Gemini/OpenAI APIs.',
    action: 'Watch + code along'
  },
  {
    id: 'res-git-2',
    month: 1,
    week: 'W4 · Git & APIs',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'UV Package Manager (replaces pip + venv) (Corey Schafer)',
    url: 'https://www.youtube.com/watch?v=AMdG7IjgSPM',
    why: 'Modern Python environment manager frequently mentioned in 2026 interviews.',
    action: 'Watch (20 min)'
  },
  {
    id: 'res-git-hindi',
    month: 1,
    week: 'W4 · Git & APIs',
    type: 'Video',
    tier: 'OPTIONAL',
    fastTrack: true,
    hindi: true,
    title: 'Complete Git & GitHub Tutorial (Apna College · Hindi)',
    url: 'https://www.youtube.com/watch?v=Ez8F0nW6S-w',
    why: 'Fastest way to push clean repos to GitHub.',
    action: 'Watch key commands'
  },

  // ── MONTH 2: EMBEDDINGS & SIMILARITY (SKIP HEAVY PANDAS FOR JAN!) ──────────
  {
    
    top10: true,
    hindi: false,
    title: 'Cosine Similarity, Clearly Explained!!! (StatQuest)',
    url: 'https://www.youtube.com/watch?v=e9U0QAFbfLI',
    why: 'Makes vector search similarity click forever in 5 minutes.',
    action: 'Watch once'
  },
  {
    id: 'res-emb-2',
    month: 2,
    week: 'W8 · Embeddings & Similarity',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Transformers Ch. 5 — First 15 min: Embeddings (3Blue1Brown)',
    url: 'https://www.youtube.com/watch?v=wjZofJX0v4M',
    why: 'Best visual intuition of word embeddings on the internet.',
    action: 'Watch first 15 min'
  },
  {
    id: 'res-emb-3',
    month: 2,
    week: 'W8 · Embeddings & Similarity',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Sentence Transformers Quickstart (SBERT)',
    url: 'https://sbert.net/docs/quickstart.html',
    why: 'Run free local embeddings with zero API cost.',
    action: 'Read + implement in DocuMind'
  },
  {
    id: 'res-m2-pandas',
    month: 2,
    week: 'W5 · Pandas (After Job)',
    type: 'Course',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Kaggle Learn: Pandas (free certificate)',
    url: 'https://www.kaggle.com/learn/pandas',
    why: 'Great for data-heavy roles after your GenAI fresher sprint.',
    action: 'Do after Jan interview'
  },

  // ── MONTH 3: TRANSFORMERS INTUITION (SKIP FULL PYTORCH FOR JAN!) ───────────
  {
    id: 'res-m3-llm',
    month: 3,
    week: 'W12 · Transformers',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Large Language Models explained briefly (3Blue1Brown)',
    url: 'https://www.youtube.com/watch?v=LPZh9BOjkQs',
    why: '8-minute crystal-clear big picture before any interview.',
    action: 'Watch (8 min)'
  },
  {
    id: 'res-m3-attn',
    month: 3,
    week: 'W12 · Transformers',
    type: 'Video',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Attention in Transformers step-by-step Ch. 6 (3Blue1Brown)',
    url: 'https://www.youtube.com/watch?v=eMlx5fFNoYc',
    why: 'Deep visual intuition for Self-Attention (Q, K, V).',
    action: 'Watch if time permits'
  },
  {
    id: 'res-m3-hf',
    month: 3,
    week: 'W12 · Transformers',
    type: 'Course',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Hugging Face LLM Course (Ch. 1–3)',
    url: 'https://huggingface.co/learn/llm-course/chapter1/1',
    why: 'Best free course for tokenizers, pipelines, and pretrained models.',
    action: 'Read after Jan sprint'
  },
  {
    id: 'res-m3-ml',
    month: 3,
    week: 'W9 · ML Basics (After Job)',
    type: 'Course',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Google Machine Learning Crash Course',
    url: 'https://developers.google.com/machine-learning/crash-course',
    why: 'Best structured classical ML foundation for long-term growth.',
    action: 'Do after Jan interview'
  },

  // ── MONTH 4: GENAI, PROMPTING, STRUCTURED JSON, FASTAPI & SAFETY ───────────
  {
    
    top10: true,
    hindi: false,
    title: 'OpenAI Tokenizer (Interactive Tool)',
    url: 'https://platform.openai.com/tokenizer',
    why: 'See live how English & Hinglish split into tokens (cost intuition!).',
    action: 'Test 5 prompts (5 min)'
  },
  {
    id: 'res-m4-2',
    month: 4,
    week: 'W13 · LLM Fundamentals',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Intro to Large Language Models [1hr] (Andrej Karpathy)',
    url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
    why: 'Best single 1-hour LLM mental model on YouTube.',
    action: 'Watch at 1.25x'
  },
  {
    id: 'res-m4-3',
    month: 4,
    week: 'W13 · LLM Fundamentals',
    type: 'Video',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Learn Ollama in 15 Min — Free Local LLMs (Tech With Tim)',
    url: 'https://www.youtube.com/watch?v=UtSSMs6ObqY',
    why: 'Run Llama/Qwen locally with zero API bill.',
    action: 'Watch + install Ollama'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'ChatGPT Prompt Engineering for Developers (DeepLearning.AI)',
    url: 'https://www.deeplearning.ai/courses/chatgpt-prompt-eng',
    why: 'Classic free 1-hour developer course with runnable notebooks.',
    action: 'Complete in 1 sitting'
  },
  {
    id: 'res-m4-5',
    month: 4,
    week: 'W14 · Prompt Engineering',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'OpenAI Structured Outputs Guide',
    url: 'https://developers.openai.com/api/docs/guides/structured-outputs',
    why: 'Shows JSON schema guarantees asked in almost every interview.',
    action: 'Read carefully'
  },
  {
    id: 'res-m4-6',
    month: 4,
    week: 'W14 · Prompt Engineering',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Pydantic Official Documentation',
    url: 'https://docs.pydantic.dev/latest/',
    why: 'Standard Python library to validate LLM JSON outputs.',
    action: 'Read quickstart'
  },
  {
    id: 'res-m4-7',
    month: 4,
    week: 'W15 · GenAI APIs & FastAPI',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Gemini API Documentation (Google AI Studio — Free Tier)',
    url: 'https://aistudio.google.com/docs',
    why: 'Get your free API key & power GenAI Job Copilot live!',
    action: 'Get key + run 1 call'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'FastAPI Tutorial: Build a REST API in 15 Min (pixegami)',
    url: 'https://www.youtube.com/watch?v=iWS9ogMPOI0',
    why: 'Fastest way to build a real Python AI backend.',
    action: 'Watch + build /summarize'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'What Is a Prompt Injection Attack? (IBM Technology)',
    url: 'https://www.youtube.com/watch?v=jrHRe9lSqqA',
    why: 'Explains direct & indirect prompt injection in 7 minutes.',
    action: 'Watch before interview'
  },
  {
    id: 'res-m4-10',
    month: 4,
    week: 'W16 · Responsible AI',
    type: 'Article',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'OWASP Top 10 for LLM Applications',
    url: 'https://genai.owasp.org/llm-top-10/',
    why: 'Interviewers drop this name constantly — skim all 10 titles!',
    action: 'Skim the 10 risk names'
  },

  // ── MONTH 5: RAG, VECTOR DBS, LANGGRAPH & AGENTS ───────────────────────────
  {
    
    top10: true,
    hindi: false,
    title: 'What is RAG? (IBM Technology)',
    url: 'https://www.youtube.com/watch?v=T-D1OfcDW1M',
    why: 'Sharp 6-minute explanation you can literally mirror in interviews.',
    action: 'Watch twice!'
  },
  {
    id: 'res-m5-2',
    month: 5,
    week: 'W17 · RAG Fundamentals',
    type: 'Article',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Chunking Strategies for LLM Applications (Pinecone)',
    url: 'https://www.pinecone.io/learn/chunking-strategies/',
    why: 'Answers every "how do you chunk PDFs?" interview question.',
    action: 'Read'
  },
  {
    id: 'res-m5-hindi',
    month: 5,
    week: 'W17 · RAG Fundamentals',
    type: 'Playlist',
    tier: 'OPTIONAL',
    fastTrack: true,
    hindi: true,
    title: 'RAG Playlist (CampusX · Hindi)',
    url: 'https://www.youtube.com/playlist?list=PLKnIA16_Rmva0dRLWEHLznSHKbFD_RJfX',
    why: 'Best detailed RAG explanations in Hindi.',
    action: 'Watch weak concepts'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'Vector Databases Simply Explained (AssemblyAI · 4 min)',
    url: 'https://www.youtube.com/watch?v=dN0lsF2cvm4',
    why: 'Quickest visual clarity on embeddings + ANN/HNSW indexes.',
    action: 'Watch (4 min)'
  },
  {
    id: 'res-m5-4',
    month: 5,
    week: 'W18 · Vector Databases',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'ChromaDB Docs — Getting Started',
    url: 'https://docs.trychroma.com/docs/overview/introduction',
    why: 'Easiest local vector DB to wire into DocuMind.',
    action: 'Read + try 10-line snippet'
  },
  {
    id: 'res-m5-5',
    month: 5,
    week: 'W19 · Production RAG & Evals',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Ragas Documentation (RAG Evaluation)',
    url: 'https://docs.ragas.io/en/stable/',
    why: 'Learn Faithfulness, Answer Relevance, Context Recall/Precision.',
    action: 'Read core metrics page'
  },
  {
    id: 'res-m5-6',
    month: 5,
    week: 'W19 · Production RAG & Evals',
    type: 'Repo',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'RAG_Techniques (Nir Diamant · GitHub)',
    url: 'https://github.com/NirDiamant/RAG_Techniques',
    why: 'Run-ready notebooks for advanced RAG (hybrid, reranking, query rewrite).',
    action: 'Bookmark & explore'
  },
  {
    
    top10: true,
    hindi: false,
    title: 'What are AI Agents? (IBM Technology)',
    url: 'https://www.youtube.com/watch?v=F8NKVhkZZWI',
    why: 'Crisp interview-ready explanation of agents vs workflows.',
    action: 'Watch (10 min)'
  },
  {
    id: 'res-m5-8',
    month: 5,
    week: 'W20 · AI Agents & LangGraph',
    type: 'Course',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Introduction to LangGraph (LangChain Academy)',
    url: 'https://academy.langchain.com/courses/intro-to-langgraph',
    why: 'Official free course for stateful graphs, cycles & human-in-the-loop.',
    action: 'Take Module 0–2'
  },

  // ── MONTH 6: AGENTS, MCP, EVALS & DEPLOY ───────────────────────────────────
  {
    id: 'res-m6-1',
    month: 6,
    week: 'W21 · Agentic Workflows & MCP',
    type: 'Article',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Building Effective Agents (Anthropic)',
    url: 'https://www.anthropic.com/research/building-effective-agents',
    why: 'MOST-CITED article in 2025/26 AI interviews!',
    action: 'Read carefully'
  },
  {
    id: 'res-m6-2',
    month: 6,
    week: 'W21 · Agentic Workflows & MCP',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'What is MCP? (modelcontextprotocol.io)',
    url: 'https://modelcontextprotocol.io/docs/getting-started/intro',
    why: 'Official MCP spec — explain Tools, Resources, Prompts smoothly.',
    action: 'Read intro page'
  },
  {
    id: 'res-m6-hindi',
    month: 6,
    week: 'W21 · Agentic Workflows & MCP',
    type: 'Playlist',
    tier: 'OPTIONAL',
    fastTrack: true,
    hindi: true,
    title: 'Model Context Protocol Playlist (CampusX · Hindi)',
    url: 'https://www.youtube.com/playlist?list=PLKnIA16_Rmva_oZ9F4ayUu9qcWgF7Fyc0',
    why: 'Best Hindi deep dive on MCP.',
    action: 'Watch intro videos'
  },
  {
    id: 'res-m6-3',
    month: 6,
    week: 'W22 · Evals & Optimization',
    type: 'Article',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Your AI Product Needs Evals (Hamel Husain)',
    url: 'https://hamel.dev/blog/posts/evals/',
    why: 'Gold-standard practical guide to testing LLM apps.',
    action: 'Skim sections'
  },
  {
    id: 'res-m6-4',
    month: 6,
    week: 'W22 · Evals & Optimization',
    type: 'Video',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'LoRA & QLoRA Fine-tuning Explained (Mark Hennings)',
    url: 'https://www.youtube.com/watch?v=t1caDsMzWBk',
    why: 'Clear conceptual answer if asked about parameter-efficient fine-tuning.',
    action: 'Watch (15 min)'
  },
  {
    id: 'res-m6-5',
    month: 6,
    week: 'W23 · Deploy & Portfolio',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Hugging Face Spaces (Free AI Demo Hosting)',
    url: 'https://huggingface.co/docs/hub/spaces',
    why: 'Host your DocuMind RAG / Streamlit demo free with a public link!',
    action: 'Deploy Project #1 here'
  },
  {
    id: 'res-m6-6',
    month: 6,
    week: 'W23 · Deploy & Portfolio',
    type: 'Docs',
    tier: 'OPTIONAL',
    fastTrack: false,
    hindi: false,
    title: 'Deploy FastAPI on Render (Free Tier)',
    url: 'https://render.com/docs/deploy-fastapi',
    why: 'Turn your local FastAPI backend into a live URL.',
    action: 'Deploy Project #2 API'
  },
  {
    id: 'res-m6-7',
    month: 6,
    week: 'W23 · Observability',
    type: 'Docs',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'Langfuse Docs (LLM Tracing & Cost Tracking)',
    url: 'https://langfuse.com/docs',
    why: 'Open-source observability tool loved by AI engineering teams.',
    action: 'Know what tracing means'
  },
  {
    id: 'res-m6-8',
    month: 6,
    week: 'W24 · Interview Prep & Repos',
    type: 'Repo',
    tier: 'CORE',
    fastTrack: false,
    hindi: false,
    title: 'microsoft/generative-ai-for-beginners (21 free lessons)',
    url: 'https://github.com/microsoft/generative-ai-for-beginners',
    why: 'Full GenAI app stack reference.',
    action: 'Bookmark'
  },
  {
    id: 'res-m6-9',
    month: 6,
    week: 'W24 · Architecture Diagrams',
    type: 'Tool',
    tier: 'CORE',
    fastTrack: true,
    hindi: false,
    title: 'Excalidraw (Free Architecture Whiteboard)',
    url: 'https://excalidraw.com/',
    why: 'Draw 1 clean RAG diagram for your GitHub README in 5 minutes!',
    action: 'Add diagram to README'
  }
];

export const GITHUB_PORTFOLIO_CHECKLIST = [
  { id: 'gh-1', text: 'Professional GitHub username, photo, and bio ("GenAI Builder | Python • RAG • LLM APIs")' },
  { id: 'gh-2', text: 'Profile README introducing you + your target role + top 3 project links' },
  { id: 'gh-3', text: 'Pin your 3 best repos (DocuMind RAG, GenAI Job Copilot, Python/Agent mini-project)' },
  { id: 'gh-4', text: 'Every pinned repo has: 2-line pitch, demo video/GIF, setup steps, architecture diagram' },
  { id: 'gh-5', text: 'At least 2 projects deployed with live clickable links (HF Spaces / Render / Vercel)' },
  { id: 'gh-6', text: 'Include simple eval notes / failure cases fixed inside your RAG README' },
  { id: 'gh-7', text: 'ZERO API keys or secrets anywhere in Git history (.env + .gitignore checked!)' },
  { id: 'gh-8', text: 'Consistent Git commits (even small daily pushes show hunger & habit)' },
  { id: 'gh-9', text: 'LinkedIn profile headline & Featured section link directly to GitHub + 60s demo' }
];

