// Guided 21-Day Journey (Day 1 -> Day 21) linking exact Resources, Interview Q&As, Python Lab tasks, and Job Actions.
// Every ID references real items in resourcesData.mjs, interviewBank.mjs, and pythonLab.mjs.

export const DAILY_PLAN = [
  {
    day: 1,
    phase: 'Week 1 · Python & API Basics',
    title: 'Python Data Types (List, Tuple, Set, Dict)',
    goal: 'Learn list, tuple, set & dict first — then immediately recall and code with them!',
    steps: [
      { id: 'd1-s1', kind: 'resource', label: 'Watch: Lists, Tuples & Sets (29 min)', refId: 'res-py-ds' },
      { id: 'd1-s2', kind: 'qa', label: 'Lock Q&A: List vs Tuple vs Set vs Dict', qaIds: ['pyb-1'] },
      { id: 'd1-s3', kind: 'code', label: 'Solve Code #3: Remove Duplicates (uses Set + List!)', refId: 'code-3' }
    ]
  },
  {
    day: 2,
    phase: 'Week 1 · Python & API Basics',
    title: 'Try/Except Error Handling & Safe JSON',
    goal: 'Learn try/except first — then use it immediately to parse LLM JSON safely.',
    steps: [
      { id: 'd2-s1', kind: 'resource', label: 'Watch: Try/Except Blocks (15 min)', refId: 'res-py-5' },
      { id: 'd2-s2', kind: 'qa', label: 'Lock 2 Q&As: Try/Except + json.loads/dumps', qaIds: ['pyb-8', 'pyb-9'] },
      { id: 'd2-s3', kind: 'code', label: 'Solve Code #4: Safe Nested JSON Parser (uses try/except!)', refId: 'code-4' }
    ]
  },
  {
    day: 3,
    phase: 'Week 1 · Python & API Basics',
    title: 'REST APIs (Requests), FastAPI & Prime Warmup',
    goal: 'Learn Python API calls + FastAPI, then solve KPMG Round-1 coding warmup.',
    steps: [
      { id: 'd3-s1', kind: 'resource', label: 'Watch: Python Requests GET/POST/JSON', refId: 'res-git-1' },
      { id: 'd3-s2', kind: 'resource', label: 'Watch: FastAPI REST API in 15 Min', refId: 'res-m4-8' },
      { id: 'd3-s3', kind: 'qa', label: 'Lock 2 Q&As: FastAPI + Async vs Sync', qaIds: ['py-3', 'py-4'] },
      { id: 'd3-s4', kind: 'code', label: 'Solve Code #13: Even/Odd Split & Prime Check', refId: 'code-13' }
    ]
  },
  {
    day: 4,
    phase: 'Week 1 · LLM & Prompt Core',
    title: 'Tokens, Context Window & Sampling',
    goal: 'Understand how LLMs read tokens, why limits break, and how Temperature works.',
    steps: [
      { id: 'd4-s1', kind: 'resource', label: 'Try: OpenAI Tokenizer (5 min)', refId: 'res-m4-1' },
      { id: 'd4-s2', kind: 'qa', label: 'Lock 3 Q&As: Token, Context Window, Temp/Top-p', qaIds: ['llm-2', 'llm-3', 'llm-4'] },
      { id: 'd4-s3', kind: 'code', label: 'Solve Code #2: Word Frequency Counter', refId: 'code-2' }
    ]
  },
  {
    day: 5,
    phase: 'Week 1 · LLM & Prompt Core',
    title: 'Prompt Engineering & Hallucinations',
    goal: 'Learn Zero-shot, Few-shot, CoT, and the 4 fixes for hallucinations.',
    steps: [
      { id: 'd5-s1', kind: 'resource', label: 'Complete: ChatGPT Prompt Engineering (1 hr)', refId: 'res-m4-4' },
      { id: 'd5-s2', kind: 'qa', label: 'Lock 2 Q&As: Prompt Techniques + Hallucination Fixes', qaIds: ['prm-2', 'prm-5'] },
      { id: 'd5-s3', kind: 'action', label: 'Test Live Gemini: Tailor 1 Resume in Resume Builder', targetTab: 'resume' }
    ]
  },
  {
    day: 6,
    phase: 'Week 2 · RAG Mastery (50% of Interview!)',
    title: 'RAG Pipeline & Chunking Strategy',
    goal: 'Explain the full RAG flow clearly + code a text chunker with overlap.',
    steps: [
      { id: 'd6-s1', kind: 'resource', label: 'Watch: What is RAG? (IBM · 6 min)', refId: 'res-m5-1' },
      { id: 'd6-s2', kind: 'qa', label: 'Lock 2 Q&As: RAG Pipeline + Chunk Size/Overlap', qaIds: ['rag-1', 'rag-3'] },
      { id: 'd6-s3', kind: 'code', label: 'Solve Code #1: Text Chunker with Overlap', refId: 'code-1' }
    ]
  },
  {
    day: 7,
    phase: 'Week 2 · RAG Mastery (50% of Interview!)',
    title: 'Embeddings, Vector DBs & Cosine Similarity',
    goal: 'Make semantic search click visually and explain Vector DBs confidently.',
    steps: [
      { id: 'd7-s1', kind: 'resource', label: 'Watch: Vector DBs (4 min) + Cosine (5 min)', refId: 'res-m5-3' },
      { id: 'd7-s2', kind: 'resource', label: 'Watch: Cosine Similarity Clearly Explained', refId: 'res-emb-1' },
      { id: 'd7-s3', kind: 'qa', label: 'Lock Q&A: Embeddings & Cosine Similarity', qaIds: ['rag-2'] }
    ]
  },
  {
    day: 8,
    phase: 'Week 2 · RAG Mastery (50% of Interview!)',
    title: 'RAG vs Fine-Tuning & Hybrid Search',
    goal: 'Answer the #1 decision question + why BM25 + Vector beats Vector alone.',
    steps: [
      { id: 'd8-s1', kind: 'qa', label: 'Lock 2 Q&As: RAG vs Fine-Tune + Hybrid Search', qaIds: ['rag-4', 'rag-5'] },
      { id: 'd8-s2', kind: 'qa', label: 'Lock Q&A: Debugging Wrong RAG Answers', qaIds: ['rag-10'] },
      { id: 'd8-s3', kind: 'action', label: 'Review Code #11: Reciprocal Rank Fusion (RRF)', targetTab: 'pylab' }
    ]
  },
  {
    day: 9,
    phase: 'Week 2 · Agents, Safety & Evals',
    title: 'Structured JSON, Function Calling & AI Agents',
    goal: 'Explain how LLMs return tool JSON while your backend runs the code safely.',
    steps: [
      { id: 'd9-s1', kind: 'resource', label: 'Watch: What are AI Agents? (IBM · 10 min)', refId: 'res-m5-7' },
      { id: 'd9-s2', kind: 'qa', label: 'Lock 3 Q&As: Structured JSON, Tool Use, Agent vs Bot', qaIds: ['agt-1', 'agt-2', 'agt-3'] },
      { id: 'd9-s3', kind: 'action', label: 'Inspect Code #8: Mini Tool Dispatcher', targetTab: 'pylab' }
    ]
  },
  {
    day: 10,
    phase: 'Week 2 · Agents, Safety & Evals',
    title: 'Prompt Injection & RAG Evaluation (Ragas)',
    goal: 'Protect LLM apps from injection and evaluate with Faithfulness & Recall.',
    steps: [
      { id: 'd10-s1', kind: 'resource', label: 'Watch: Prompt Injection Attack (IBM · 7 min)', refId: 'res-m4-9' },
      { id: 'd10-s2', kind: 'qa', label: 'Lock 2 Q&As: Prompt Injection + Ragas Evals', qaIds: ['eval-1', 'eval-2'] },
      { id: 'd10-s3', kind: 'action', label: 'Check Sprint Readiness Score (aim 50%+ today!)', targetTab: 'sprint' }
    ]
  },
  {
    day: 11,
    phase: 'Week 3 · HR, Gap & Story Mastery',
    title: 'Your 60s Intro, 1-Year Gap & Project Bug Story',
    goal: 'Lock your 3 most important HR & project answers so you never blank out.',
    steps: [
      { id: 'd11-s1', kind: 'qa', label: 'Speak Out Loud 3x: Gap Answer + 60s Intro + Project Bug', qaIds: ['hr-1', 'hr-2', 'hr-3'] },
      { id: 'd11-s2', kind: 'action', label: 'Verify Profile & Export 1-Page ATS PDF Resume', targetTab: 'resume' },
      { id: 'd11-s3', kind: 'action', label: 'Copy & Practice Your Gap Answer in Apply Copilot', targetTab: 'copilot' }
    ]
  },
  {
    day: 12,
    phase: 'Week 3 · Portfolio & Proof of Work',
    title: 'Polish GitHub Profile & Pin Your Repos',
    goal: 'Make sure every link on your resume opens a real, clean GitHub repo (no 404!).',
    steps: [
      { id: 'd12-s1', kind: 'action', label: 'Check Top 5 Items in GitHub Portfolio Checklist', targetTab: 'resources' },
      { id: 'd12-s2', kind: 'action', label: 'Record 60-sec Loom Demo of GenAI Job Copilot', targetTab: 'jobs' },
      { id: 'd12-s3', kind: 'qa', label: 'Quick Recall: Revise any Forgot/Shaky Q&As', qaIds: ['rag-1', 'agt-2', 'pyb-8'] }
    ]
  },
  {
    day: 13,
    phase: 'Week 3 · Project #1 (RAG Proof)',
    title: 'Build / Push DocuMind RAG Mini-App to GitHub',
    goal: 'Have a live RAG repo at github.com/Sachin-ft36/documind-rag to demo in interviews.',
    steps: [
      { id: 'd13-s1', kind: 'action', label: 'Review Code #1 (Chunker) & Code #7 (Cosine) as building blocks', targetTab: 'pylab' },
      { id: 'd13-s2', kind: 'action', label: 'Push DocuMind RAG code + README + screenshot to GitHub', targetTab: 'resources' },
      { id: 'd13-s3', kind: 'qa', label: 'Practice Explaining DocuMind Bug & Fix (HR #3)', qaIds: ['hr-3'] }
    ]
  },
  {
    day: 14,
    phase: 'Week 3 · First Outreach Wave',
    title: 'Sync Live Jobs & Send First 10 Targeted Applications',
    goal: 'Start applying smart with tailored resumes and short Founder Cold DMs.',
    steps: [
      { id: 'd14-s1', kind: 'action', label: 'Sync All Feeds Now in Live Feeds', targetTab: 'feeds' },
      { id: 'd14-s2', kind: 'action', label: 'Apply to 5 Fresher/Intern Matches in Job Hunter', targetTab: 'jobs' },
      { id: 'd14-s3', kind: 'action', label: 'Log all 5 in Application Tracker with Follow-Up Dates', targetTab: 'tracker' }
    ]
  },
  {
    day: 15,
    phase: 'Week 3 · Revision & Coding Polish',
    title: 'Full Jan Core Drill + Retry/Cosine Bonus',
    goal: 'Bring Forgot count to 0 across all 24 Jan Core questions.',
    steps: [
      { id: 'd15-s1', kind: 'action', label: 'Run Interview Brain -> Need Revision (Forgot/Shaky)', targetTab: 'interview' },
      { id: 'd15-s2', kind: 'action', label: 'Practice Code #5 (API Retry) & Code #6 (FastAPI)', targetTab: 'pylab' },
      { id: 'd15-s3', kind: 'action', label: 'Apply to 5 More Startups on Internshala / Wellfound', targetTab: 'jobs' }
    ]
  },
  {
    day: 16,
    phase: 'Week 4 · Daily Apply + Mock Sprint',
    title: '10 Tailored Applications + 5 Founder Cold DMs',
    goal: 'Direct DMs to founders on LinkedIn/Wellfound get 5x faster replies.',
    steps: [
      { id: 'd16-s1', kind: 'action', label: 'Generate 5 Cold DMs in Apply Copilot', targetTab: 'copilot' },
      { id: 'd16-s2', kind: 'action', label: 'Open LinkedIn Hiring Posts from Job Hunter Boards', targetTab: 'jobs' },
      { id: 'd16-s3', kind: 'qa', label: '20s Timer Drill: 3 Random Core Q&As', qaIds: ['rag-4', 'eval-1', 'py-4'] }
    ]
  },
  {
    day: 17,
    phase: 'Week 4 · Daily Apply + Mock Sprint',
    title: 'MNC / KPMG Coding & SQL Polish',
    goal: 'Be ready for Kadane, RRF, and SQL duplicate removal if an MNC round comes.',
    steps: [
      { id: 'd17-s1', kind: 'action', label: 'Review Code #12 (Kadane) & Code #11 (RRF)', targetTab: 'pylab' },
      { id: 'd17-s2', kind: 'qa', label: 'Lock Q&As: SQL Duplicates + Deterministic LLM + Memory Cost', qaIds: ['py-5', 'prm-6', 'prm-7'] },
      { id: 'd17-s3', kind: 'action', label: 'Follow Up on Day 14 Applications in Tracker', targetTab: 'tracker' }
    ]
  },
  {
    day: 18,
    phase: 'Week 4 · Daily Apply + Mock Sprint',
    title: '2025/26 Differentiators: MCP, LangGraph & Reranking',
    goal: 'Stand out from 90% freshers by dropping modern production terms naturally.',
    steps: [
      { id: 'd18-s1', kind: 'qa', label: 'Lock Q&As: MCP + LangGraph + Cross-Encoder Reranker', qaIds: ['agt-5', 'agt-6', 'rag-6'] },
      { id: 'd18-s2', kind: 'action', label: 'Apply to 5 Fresh Listings in Job Hunter', targetTab: 'jobs' },
      { id: 'd18-s3', kind: 'action', label: 'Check Readiness Meter (should cross 80%!)', targetTab: 'sprint' }
    ]
  },
  {
    day: 19,
    phase: 'Week 4 · Final Interview Polish',
    title: 'Full 24-Question Timed Mock Round',
    goal: 'Speak every Jan Core answer within 20 seconds without peeking.',
    steps: [
      { id: 'd19-s1', kind: 'action', label: 'Complete Full Jan Core (24) Drill -> 0 Forgot', targetTab: 'interview' },
      { id: 'd19-s2', kind: 'action', label: 'Dry-run Your Live Demo (Job Copilot + DocuMind)', targetTab: 'resume' },
      { id: 'd19-s3', kind: 'action', label: 'Apply + Follow Up on All Pending Tracker Leads', targetTab: 'tracker' }
    ]
  },
  {
    day: 20,
    phase: 'Week 4 · Final Interview Polish',
    title: 'Top-5 Coding Speed Check + Weak Spot Cleanup',
    goal: 'Write all Top-5 Python snippets cleanly from memory.',
    steps: [
      { id: 'd20-s1', kind: 'action', label: 'Verify Top 5 Python Lab Tasks Solved (5/5)', targetTab: 'pylab' },
      { id: 'd20-s2', kind: 'qa', label: 'Final Check: EY Hallucination Follow-Up + Agent Debug', qaIds: ['rag-17', 'agt-9'] },
      { id: 'd20-s3', kind: 'action', label: 'Update Tracker & Send Polite Follow-Ups', targetTab: 'tracker' }
    ]
  },
  {
    day: 21,
    phase: 'Day 21 · Interview Ready!',
    title: '15-Min Memory-Hook Revision & Walk In Confident',
    goal: 'No cramming today — read only Memory Hooks, test your demo links, and crush it!',
    steps: [
      { id: 'd21-s1', kind: 'action', label: 'Skim Memory Hooks in Interview Brain Cheat Sheet', targetTab: 'interview' },
      { id: 'd21-s2', kind: 'qa', label: '1 Final Out-Loud Run of Your 60s Intro & Gap Answer', qaIds: ['hr-1', 'hr-2'] },
      { id: 'd21-s3', kind: 'action', label: 'Confirm 80%+ Readiness Score & Show Up Confident 🚀', targetTab: 'sprint' }
    ]
  }
];

