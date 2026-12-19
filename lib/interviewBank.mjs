export const INTERVIEW_CATEGORIES = [
  'HR & Gap',
  'LLM Basics',
  'Prompt & Context',
  'RAG (Must Know)',
  'Agents & MCP',
  'Safety & Evals',
  'Production & Cost',
  'Python Basics',
  'Python & APIs'
];

export const INTERVIEW_BANK = [
  // ── HR & GAP ────────────────────────────────────────────────────────────────
  {
    id: 'hr-1',
    category: 'HR & Gap',
    priority: 'MUST',
    top20: true,
    question: 'You have a 2-year gap after college and a distance degree. Why should we hire you?',
    hook: 'Sach bolo + 5 sec me project par mud jao (Gap = 1 line, Proof = 90%).',
    keywords: ['honest', 'independent learner', '3 live projects', 'demo right now'],
    answer: 'After completing my degree through distance education, I handled personal responsibilities and used recent months to transition seriously into Python and Generative AI. Instead of just watching videos, I built working projects — including a RAG PDF assistant and this AI job-matching copilot. Because I learned independently, I ramp up fast and can walk you through my code or demo them live right now.'
  },
  {
    id: 'hr-2',
    category: 'HR & Gap',
    priority: 'MUST',
    top20: true,
    question: 'Tell me about yourself (60-second fresher intro).',
    hook: 'Formula: Present Skill → 2 Projects → What I want here.',
    keywords: ['GenAI fresher', 'Python & LLM APIs', 'RAG + JSON app', 'ready from day 1'],
    answer: 'I am a Generative AI fresher focused on building practical LLM-powered apps using Python, Gemini/OpenAI APIs, RAG pipelines, and structured JSON outputs. Recently I built DocuMind, a chat-with-PDF RAG app with grounding citations, and GenAI Job Copilot, which matches JDs to skills using structured LLM prompts with an offline fallback. I am looking for an intern or fresher role where I can ship real features and learn from a fast team.'
  },
  {
    id: 'hr-3',
    category: 'HR & Gap',
    priority: 'MUST',
    top20: true,
    question: 'Walk me through your best GenAI project and one bug you fixed.',
    hook: 'Story = Problem → Flow → Ek Bug → Fix.',
    keywords: ['problem', 'chunking/grounding', 'hallucination bug', 'threshold fix'],
    answer: 'In DocuMind, users upload PDFs and ask questions. Flow is PDF → chunking → embeddings → FAISS vector search → grounded Gemini prompt → cited answer. One bug I hit: when a question was NOT in the PDF, the model still guessed confidently. I fixed it by adding a similarity score threshold plus a strict system prompt to say "Not found in document" when context is weak.'
  },
  {
    id: 'hr-4',
    category: 'HR & Gap',
    priority: 'HOT',
    question: 'What if you don’t know the answer to a technical question during the interview?',
    hook: 'Fake gyaan mat phek — logic + curiosity jeetati hai.',
    keywords: ['be honest', 'reason out loud', 'how I would find it'],
    answer: 'I have not used that exact tool in depth yet, but based on how [related concept] works, here is how I would think about it and check the official docs to implement it quickly. Being honest beats guessing in production engineering.'
  },
  {
    id: 'hr-5',
    category: 'HR & Gap',
    priority: 'HOT',
    question: 'Why are you okay starting at a low stipend / ₹10k–₹20k?',
    hook: 'Paise se bada lever hai real production experience.',
    keywords: ['hands-on learning', 'prove value first', 'long-term growth'],
    answer: 'At this stage, my #1 priority is working on real production GenAI systems with a strong team. I want to prove my execution speed in the first 30–60 days, and I am confident fair compensation will follow the value I ship.'
  },

  // ── LLM BASICS ──────────────────────────────────────────────────────────────
  {
    id: 'llm-0',
    category: 'LLM Basics',
    priority: 'MUST',
    question: 'What is Generative AI (vs traditional AI)?',
    hook: 'Traditional AI = label/predict ("ye cat hai"). GenAI = naya content banata hai (jazz musician analogy!).',
    keywords: ['creates new content', 'learns patterns', 'text / code / image / audio'],
    answer: 'Traditional AI classifies or predicts from existing data (like spam vs not-spam). Generative AI learns the underlying patterns in training data and creates brand-new content — text, code, images, or audio — like a jazz musician who learns the rules and then improvises new music.'
  },
  {
    id: 'llm-0b',
    category: 'LLM Basics',
    priority: 'MUST',
    question: 'Difference between AI, Machine Learning (ML), Deep Learning (DL), and GenAI?',
    hook: 'Pyaz ke chhilke (nested circles): AI ⊃ ML ⊃ DL ⊃ GenAI!',
    keywords: ['AI = broad umbrella', 'ML = learns from data', 'DL = neural nets', 'GenAI = creates content'],
    answer: 'They are nested layers: **AI** is any system mimicking human intelligence (including rules). **ML** is AI that learns patterns from data without hardcoded rules. **Deep Learning** is ML using multi-layer neural networks. **Generative AI** is a subset of DL focused on *creating* new text, code, images, or audio.'
  },
  {
    id: 'llm-0c',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'What does GPT stand for, and what are the 3 training stages of ChatGPT-style models?',
    hook: 'GPT = Generative Pre-trained Transformer. 3 steps: Padhai (Pretrain) → Practice (SFT) → Sanskaar (RLHF)!',
    keywords: ['Generative Pre-trained Transformer', 'Pretraining', 'Supervised Fine-Tuning (SFT)', 'RLHF'],
    answer: 'GPT stands for **Generative Pre-trained Transformer**. Training happens in 3 stages: 1) **Pretraining** on huge text corpora to predict the next token (learns language & facts). 2) **Supervised Fine-Tuning (SFT)** on Q&A instruction pairs so it follows commands. 3) **RLHF / preference tuning** so responses are helpful, concise, and safe.'
  },
  {
    id: 'llm-0d',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'Give 4 strong real-world / enterprise GenAI use cases (with why they work).',
    hook: 'Support · Docs/RAG · Code/Workflow · Extraction (unstructured → JSON)!',
    keywords: ['RAG knowledge assistant', 'ticket triage & reply drafts', 'document/invoice extraction', 'coding/SQL copilot'],
    answer: '1) **Internal RAG Copilot** (chat with company policies/SOPs with citations). 2) **Customer Support Triage** (classify ticket urgency, draft replies, human sends). 3) **Document Extraction** (convert PDFs/resumes/invoices into structured JSON). 4) **Developer & Workflow Automation** (code review, test generation, summarizing emails into CRM).'
  },
  {
    id: 'llm-1',
    category: 'LLM Basics',
    priority: 'MUST',
    question: 'How does an LLM actually work in simple words?',
    hook: 'Next-word prediction engine on steroids (WhatsApp autocomplete ka baap).',
    keywords: ['tokens', 'Transformer', 'predict next token', 'probability'],
    answer: 'An LLM is a deep neural network based on the Transformer architecture trained on massive text. At its core, it converts text into tokens and predicts the most probable next token one step at a time, using context from everything before it.'
  },
  {
    id: 'llm-2',
    category: 'LLM Basics',
    priority: 'MUST',
    top20: true,
    question: 'What is a token? Roughly how many words is 100 tokens?',
    hook: '1 token ≈ ¾ word (4 letters). Billing & limit dono token me hota hai.',
    keywords: ['sub-word chunk', '0.75 words', 'cost & context limit'],
    answer: 'A token is a piece of text — a word, sub-word, or punctuation — that the model actually reads and outputs. As a rough rule, 100 tokens is about 75 English words (1 token ≈ 4 characters). APIs charge and enforce limits based on tokens.'
  },
  {
    id: 'llm-3',
    category: 'LLM Basics',
    priority: 'MUST',
    top20: true,
    question: 'What is a Context Window, and what happens if you exceed it?',
    hook: 'RAM ki tarah short-term memory — full hua to purani baat bhul jayega ya error dega.',
    keywords: ['input + output limit', 'truncation / error', 'sliding window / summary / RAG'],
    answer: 'The context window is the maximum total tokens (input prompt + conversation history + output) an LLM can see in one call. If you exceed it, the API throws an error or truncates older tokens, losing memory. We fix this using sliding windows, conversation summarization, or RAG.'
  },
  {
    id: 'llm-4',
    category: 'LLM Basics',
    priority: 'MUST',
    top20: true,
    question: 'Explain Temperature vs Top-p vs Top-k.',
    hook: 'Temp = Mood Swing slider (0=robot, 1=poet). Top-p = Smart shortlist. Top-k = Fixed count shortlist.',
    keywords: ['randomness', '0 = deterministic', 'cumulative probability (p)', 'top k tokens'],
    answer: 'All three control output randomness. Temperature scales probabilities — 0 makes answers factual and repeatable (great for RAG/JSON), while higher values increase creativity. Top-p (nucleus sampling) picks from the smallest set of top tokens summing to probability p (like 0.9). Top-k simply picks from the fixed k most likely next tokens. Usually change either temperature OR top-p, not both.'
  },
  {
    id: 'llm-5',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'What is Self-Attention in Transformers (simple 2-line answer)?',
    hook: 'Har word baaki sab words ko dekh kar samajhta hai ki "it" kiske liye bola gaya.',
    keywords: ['relationships between tokens', 'parallel processing', 'Query Key Value'],
    answer: 'Self-attention lets every word look at all other words in the sentence at once to decide which ones matter most for context — for example, knowing whether "bank" means river bank or money bank. Unlike older RNNs, it processes tokens in parallel using Query, Key, and Value vectors.'
  },
  {
    id: 'llm-6',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'When would you use an open-source model (Llama/Mistral) vs a closed API (Gemini/GPT)?',
    hook: 'Closed = fast start & smartest. Open = private data & zero per-token rent (par GPU mehnga).',
    keywords: ['privacy/on-prem', 'customization', 'speed to ship', 'infra cost'],
    answer: 'Closed APIs like Gemini or OpenAI are best when you want top quality, zero GPU ops, and fast time-to-market. Open-source models (self-hosted with Ollama or vLLM) make sense when strict data privacy/on-prem is required, you need custom fine-tuning, or very high steady volume makes GPU hosting cheaper.'
  },
  {
    id: 'llm-7',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'Encoder vs Decoder vs Encoder-Decoder Transformers?',
    hook: 'Encoder (BERT) = samajhta hai. Decoder (GPT) = likhta hai. Both (T5) = translate karta hai!',
    keywords: ['BERT (understand)', 'GPT (generate left-to-right)', 'T5 (seq2seq)'],
    answer: 'Encoder-only models like BERT read the whole sentence bidirectionally to *understand* meaning (great for embeddings, search, classification). Decoder-only models like GPT/Gemini generate text left-to-right one token at a time. Encoder-decoder models like T5 map one sequence to another, ideal for translation or summarization.'
  },
  {
    id: 'llm-8',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'What is RLHF (Reinforcement Learning from Human Feedback)?',
    hook: 'Insaan answers ko rank karta hai → Reward model seekhta hai → AI polite & helpful banta hai!',
    keywords: ['human rankings', 'reward model', 'alignment / helpful & safe'],
    answer: 'After pretraining, an LLM only predicts likely internet text — not necessarily helpful replies. In RLHF, humans rank multiple model answers, a reward model learns those preferences, and the LLM is fine-tuned to prefer answers that are helpful, honest, and safe.'
  },
  {
    id: 'llm-9',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'How do Multimodal LLMs and Diffusion Models work (images/video)?',
    hook: 'Multimodal = text+image+audio ek saath samjhta hai. Diffusion = TV static (noise) ko saaf kar-karke photo banata hai!',
    keywords: ['pure noise → denoise', 'guided by text embeddings (CLIP)', 'Sora/Veo = video over time'],
    answer: 'Multimodal LLMs (Gemini, GPT-4o, Claude) process text, images, and audio in a shared representation. Image **diffusion models** (Stable Diffusion, Midjourney) start from pure random noise and iteratively remove noise step-by-step, steered by text embeddings (like CLIP) matching your prompt. Text-to-video models (Veo, Sora) extend that denoising process across time frames.'
  },
  {
    id: 'llm-10',
    category: 'LLM Basics',
    priority: 'HOT',
    question: 'What is KV Cache in LLM inference (and why does it make generation fast)?',
    hook: 'Har naya word likhte waqt purani saari kitab dobara mat padho — purane Key/Value notes cache me save rakho!',
    keywords: ['stores past Keys & Values', 'skips recomputing sequence', 'inference speed & VRAM'],
    answer: 'Because LLMs generate one token at a time, recomputing attention over the entire previous prompt for every single new token would be super slow. **KV Cache** stores the past attention Key and Value tensors in GPU memory so each new token only computes its own step — dramatically speeding up generation (at the cost of VRAM).'
  },

  // ── PROMPT & CONTEXT ────────────────────────────────────────────────────────
  {
    id: 'prm-1',
    category: 'Prompt & Context',
    priority: 'MUST',
    question: 'System prompt vs User prompt vs Assistant message — difference?',
    hook: 'System = Director ke rules. User = Customer ka sawal. Assistant = Model ki pichli replies.',
    keywords: ['behavior rules', 'end-user input', 'chat history'],
    answer: 'The system prompt sets the model’s role, rules, tone, and safety boundaries. The user prompt is the actual request from the user. Assistant messages store the model’s prior replies so multi-turn memory works properly.'
  },
  {
    id: 'prm-2',
    category: 'Prompt & Context',
    priority: 'MUST',
    top20: true,
    question: 'Zero-shot vs Few-shot vs Chain-of-Thought (CoT) prompting?',
    hook: 'Zero = seedha order. Few = 2 example dikha ke order. CoT = "step-by-step soch ke bol".',
    keywords: ['no examples', '2–3 input/output examples', 'step-by-step reasoning'],
    answer: 'Zero-shot gives only instructions with no examples. Few-shot gives 2–3 example input/output pairs so the model learns the exact format or classification style. Chain-of-Thought asks the model to break down reasoning step by step, which greatly reduces mistakes on math, logic, and multi-step tasks.'
  },
  {
    id: 'prm-3',
    category: 'Prompt & Context',
    priority: 'HOT',
    question: 'What is "Context Engineering" vs traditional "Prompt Engineering" (2025/2026 favorite!)?',
    hook: 'Prompt = Kaisa bolna hai. Context = Right time par window me KYA-KYA daalna hai.',
    keywords: ['static instructions', 'dynamic window management', 'RAG + memory + tools + noise removal'],
    answer: 'Prompt engineering focuses on wording the static instructions and examples. Context engineering is the broader system job of deciding what dynamic information enters the context window at runtime — RAG chunks, trimmed chat history, summaries, tool outputs, and removing noise so the model stays accurate and affordable.'
  },
  {
    id: 'prm-4',
    category: 'Prompt & Context',
    priority: 'HOT',
    question: 'What is the "Lost in the Middle" problem?',
    hook: 'Sandwich effect — LLM starting aur ending yaad rakhta hai, beech ka masala bhul sakta hai.',
    keywords: ['long prompts', 'start & end bias', 'put top chunks first/last'],
    answer: 'When you stuff too much text into a long prompt, LLMs pay stronger attention to the beginning and the very end, and often ignore important facts buried in the middle. Fix: retrieve fewer, cleaner chunks using reranking and place the highest-relevance context at the top or bottom.'
  },
  {
    id: 'prm-5',
    category: 'Prompt & Context',
    priority: 'MUST',
    top20: true,
    question: 'What are Hallucinations and 4 practical ways to reduce them?',
    hook: 'Hallucination = Confidence ke saath jhooth bolna. Fix: Notes do, Temp 0 karo, Proof maango.',
    keywords: ['confident wrong output', 'RAG grounding', 'low temperature', 'citations + threshold'],
    answer: 'Hallucinations happen when an LLM generates plausible-sounding but factually wrong or unsupported output. To reduce them: 1) Ground answers with RAG and tell it "Answer ONLY from context, else say I don’t know." 2) Set temperature to 0–0.2. 3) Require citations/quotes. 4) Use structured JSON validation and similarity thresholds before answering.'
  },
  {
    id: 'prm-6',
    category: 'Prompt & Context',
    priority: 'MUST',
    question: 'How do you make LLM output deterministic and consistent for the same prompt? (MNC!)',
    hook: '4 locks lagao: Temp=0 · Fixed Seed · Model Version pin · Exact Cache!',
    keywords: ['temperature=0', 'fixed seed', 'pin snapshot version', 'cache identical prompts'],
    answer: 'Set `temperature=0`, keep `top_p=1`, pass a fixed `seed` (when supported), pin an exact model snapshot version (not a moving alias), use strict structured JSON schema, and cache identical prompts. Even then, minor GPU floating-point differences can exist — caching guarantees 100% identical outputs.'
  },
  {
    id: 'prm-7',
    category: 'Prompt & Context',
    priority: 'MUST',
    question: 'Memory types in RAG/chat, handling long history, and the summarization cost trap! (MNC!)',
    hook: '3 memories: Buffer (recent), Summary (compressed), Vector (long-term). Summary mehnga na pade: har N turns pe chhote model se karo!',
    keywords: ['sliding window', 'rolling summary', 'long-term vector memory', 'summarize asynchronously with cheap model'],
    answer: 'Common memory types are: 1) Short-term buffer (last N turns), 2) Summary memory (compressed older turns), and 3) Long-term semantic/vector memory (retrieve past facts by relevance). Summarizing on *every* turn *does* add extra cost/latency — fix it by summarizing only when token count crosses a threshold, running it in the background with a cheap model (like Flash), and updating a rolling summary instead of re-reading full history.'
  },

  // ── RAG (MUST KNOW) ─────────────────────────────────────────────────────────
  {
    id: 'rag-1',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    top20: true,
    question: 'Explain a complete end-to-end RAG pipeline (and where it usually breaks).',
    hook: 'Open-Book Exam! Pehle book me page dhoondo (Retrieve), phir padh ke likho (Generate).',
    keywords: ['Chunk → Embed → Vector DB', 'Retrieve → Rerank → Prompt', 'breaks at bad chunking'],
    answer: 'RAG adds private or fresh data at query time so the LLM doesn’t rely only on training memory. Offline pipeline: Load docs → Chunk with overlap → Convert to embeddings → Store in Vector DB. Online pipeline: Embed query → Hybrid/vector search top-k → Rerank top 3–5 → Inject into grounded prompt → LLM answers with citations. It usually breaks at bad chunking, missing exact keywords, or weak grounding.'
  },
  {
    id: 'rag-2',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    top20: true,
    question: 'What are Embeddings and Cosine Similarity?',
    hook: 'Words ko GPS coordinates bana dena — close matlab similar meaning!',
    keywords: ['numeric vectors', 'semantic meaning', 'angle between vectors (0 to 1)'],
    answer: 'Embeddings convert text into numeric vectors so sentences with similar meaning sit close together in vector space (e.g., "car" near "automobile"). Cosine similarity measures the angle between two vectors — closer to 1 means higher semantic similarity regardless of sentence length.'
  },
  {
    id: 'rag-3',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    top20: true,
    question: 'How do you choose Chunk Size and Chunk Overlap?',
    hook: 'Zyada chota = sentence toota. Zyada bada = kachra bhar gaya. Overlap = fevicol.',
    keywords: ['500–800 tokens/chars', '10–15% overlap', 'respect headings/paragraphs'],
    answer: 'Chunks too small lose context; chunks too large pull noisy irrelevant text and waste tokens. A practical starting point is ~500–800 characters/tokens with 10–15% overlap so sentences aren’t cut abruptly at boundaries, and splitting by headings or paragraphs first.'
  },
  {
    id: 'rag-4',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    top20: true,
    question: 'RAG vs Fine-Tuning — when do you pick which?',
    hook: 'RAG = Google/Notes (facts badalte hain). Fine-tune = Gym/Muscle memory (style/format).',
    keywords: ['fresh/private facts → RAG', 'citations → RAG', 'tone/style/format → fine-tune'],
    answer: 'Use RAG when knowledge changes frequently, comes from private docs, or needs source citations — it is cheaper and updates instantly. Use fine-tuning to teach a stable behavior, tone, niche format, or domain jargon into model weights. Always follow: Prompting first → RAG second → Fine-tuning last.'
  },
  {
    id: 'rag-5',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    top20: true,
    question: 'What is Hybrid Search and why is Vector Search alone not enough?',
    hook: 'Vector = bhav samajhta hai. BM25 = exact spelling/error code pakadta hai. Dono milao = Hybrid.',
    keywords: ['dense (vector) + sparse (BM25)', 'SKU/error codes', 'RRF (Reciprocal Rank Fusion)'],
    answer: 'Vector search catches meaning ("system crashed" ≈ "kernel panic") but often misses exact strings like SKU IDs, names, or `ERR-404`. Hybrid search combines dense vector search with keyword search (BM25), then merges both ranked lists using Reciprocal Rank Fusion (RRF) for better recall.'
  },
  {
    id: 'rag-6',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'Why do we use a Cross-Encoder Reranker in production RAG?',
    hook: 'Stage 1 = jaldi top 30 nikalo. Stage 2 = Cross-Encoder se best 3–5 chun ke LLM ko do.',
    keywords: ['Bi-encoder = fast recall', 'Cross-encoder = high precision', 'query + doc together'],
    answer: 'Bi-encoders embed query and documents separately, so retrieval is fast but noisy. A Cross-Encoder reranker reads the query AND each candidate chunk together with full attention, scoring relevance much more accurately. Pattern: retrieve top 20–50 fast → rerank down to top 3–5 cleanest chunks for the LLM.'
  },
  {
    id: 'rag-7',
    category: 'RAG (Must Know)',
    priority: 'BONUS',
    question: 'FAISS vs ChromaDB vs managed Vector DBs (Pinecone/Qdrant/pgvector)?',
    hook: 'FAISS = local fast library. Chroma = easy local dev DB. pgvector/Qdrant/Pinecone = production.',
    keywords: ['local index vs DB', 'metadata filtering', 'Postgres pgvector'],
    answer: 'FAISS is an ultra-fast in-memory similarity search library (great for prototypes, no built-in metadata server). ChromaDB is beginner-friendly with local persistence and metadata filters. For production apps, pgvector lets you keep vectors inside Postgres alongside app data, while Qdrant/Pinecone offer managed scaling.'
  },
  {
    id: 'rag-8',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'What is HNSW (ANN index) and why do vector DBs use it?',
    hook: 'Har vector se compare karna slow hai — HNSW "highway shortcuts" graph se millisecond me dhoondhta hai!',
    keywords: ['Approximate Nearest Neighbor', 'layered graph', 'speed vs exact accuracy'],
    answer: 'Comparing a query against millions of embeddings one by one (exact search) is too slow. HNSW (Hierarchical Navigable Small World) builds a multi-layer graph index so Approximate Nearest Neighbor (ANN) search jumps quickly to the closest vectors in milliseconds with near-exact recall.'
  },
  {
    id: 'rag-9',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'What is Query Rewriting and Contextual Retrieval in advanced RAG?',
    hook: 'Query Rewrite = user ka adha sawal clear karo. Contextual Retrieval = chunk par file/section ka label chipkao!',
    keywords: ['fix vague follow-ups', 'prepend doc summary to chunk', 'cuts retrieval failures'],
    answer: 'Query rewriting turns vague user follow-ups ("what about its price?") into standalone searchable queries before vector lookup. Contextual Retrieval (popularized by Anthropic) prepends a short 1-sentence document/section context to each chunk before embedding it, so isolated chunks like "Revenue grew 12%" still carry which company and year they belong to.'
  },
  {
    id: 'rag-10',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    top20: true,
    question: 'Scenario: Your RAG returns irrelevant chunks. How do you debug it?',
    hook: 'Model ko mat daanto — PEHLE Retrieval inspect karo! (Chunks → Hybrid → Rerank).',
    keywords: ['check retrieval first', 'inspect raw chunks', 'fix chunking', 'hybrid + reranker'],
    answer: 'Always debug retrieval *before* blaming the LLM. First inspect the exact chunks returned: are they broken mid-sentence or missing metadata? Then improve chunk size/overlap, try hybrid search (BM25 + vectors), apply query rewriting, and finally add a cross-encoder reranker.'
  },
  {
    id: 'rag-11',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    question: 'Scenario: When would you NOT use RAG?',
    hook: 'Chhota + Static data = seedha prompt me daalo! Style chahiye = Fine-tune karo! Over-engineer mat karo.',
    keywords: ['small & static docs', 'put directly in prompt', 'fixed style → fine-tune'],
    answer: 'Skip RAG when your knowledge base is small and rarely changes — just put it directly inside the prompt (with prompt caching) for lower latency and fewer moving parts. Also skip RAG when the goal is teaching a fixed writing style or format rather than adding facts; fine-tuning or few-shot prompting fits better.'
  },
  {
    id: 'rag-12',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    question: 'How do you extract text from scanned PDFs, tables, and images in RAG? (MNC & KPMG!)',
    hook: 'Text PDF = PyMuPDF. Scanned/Image/Chart = OCR ya Multimodal Vision LLM (Gemini Vision) → Markdown!',
    keywords: ['PyMuPDF / unstructured', 'OCR (Tesseract)', 'Multimodal VLM', 'preserve tables as Markdown'],
    answer: 'Normal text PDFs parse cleanly with PyMuPDF or Unstructured. For scanned PDFs, charts, or mixed text+image pages, convert pages to images and pass them through OCR (like Tesseract/PaddleOCR) or a multimodal Vision LLM (like Gemini Flash) to transcribe text, layouts, and tables into clean Markdown before chunking and embedding.'
  },
  {
    id: 'rag-13',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    question: 'How does BM25 work, and how does Reciprocal Rank Fusion (RRF) merge BM25 + Vector results?',
    hook: 'BM25 = smart keyword count. RRF = dono lists ki rank jod do: `1 / (k + rank)` — scores normalize nahi karne padte!',
    keywords: ['TF + IDF + doc length', 'k=60 constant', '1 / (k + rank)', 'rank-based fusion'],
    answer: 'BM25 is a sparse keyword scoring formula based on term frequency (with saturation), inverse document frequency (rare words matter more), and document-length normalization. Because BM25 scores and cosine similarity scores live on different scales, RRF merges both top-n lists using only their ranks: `score(doc) = Σ 1 / (k + rank)` (typically `k = 60`). Docs ranked high in *both* lists jump to the top.'
  },
  {
    id: 'rag-14',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'How do you chunk legal contracts or heavily structured documents?',
    hook: 'Blind 500-char cut mat karo — Clause / Section / Heading boundary par tod + cross-reference metadata rakho!',
    keywords: ['structure-aware chunking', 'by clause / section', 'keep parent heading metadata'],
    answer: 'Never use blind fixed-size chunking on legal or policy PDFs because cutting mid-clause breaks obligations and exceptions. Split by logical boundaries (Article, Section, Clause), attach parent headings and definitions as metadata, and consider parent-child retrieval (search small clause chunks, send the full parent section to the LLM).'
  },
  {
    id: 'rag-15',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'What do the Direction and Magnitude of an embedding vector represent?',
    hook: 'Direction = Topic/Meaning! Magnitude = Strength/Confidence (Cosine sirf angle/direction dekhta hai!).',
    keywords: ['direction = semantics', 'magnitude = length/intensity', 'unit-normalized vectors'],
    answer: 'In embeddings, direction encodes the *semantic meaning* or topic — two sentences pointing the same way mean similar things. Magnitude is the vector’s length (intensity/norm). Most search pipelines normalize vectors to unit length (`1.0`) so cosine similarity compares only direction (meaning), unaffected by sentence length.'
  },
  {
    id: 'rag-16',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'What is Agentic RAG (vs standard 1-shot RAG)?',
    hook: 'Normal RAG = 1 baar search karo aur bol do. Agentic RAG = khud decide kare "search karna hai?", query sudhare, aur result weak ho to retry kare!',
    keywords: ['decides whether to retrieve', 'rewrites query', 'retries if context is weak'],
    answer: 'Standard RAG always runs one fixed vector search per question. In **Agentic RAG**, the LLM acts as a smart router: it decides *whether* retrieval is even needed, rewrites or splits complex queries, picks the right index/tool, checks if retrieved chunks actually answer the question, and retries if context is weak.'
  },
  {
    id: 'rag-17',
    category: 'RAG (Must Know)',
    priority: 'MUST',
    question: 'EY Interview: RAG retrieved the RIGHT docs, yet it STILL hallucinated — what do you check first?',
    hook: 'Sahi docs mile phir bhi jhooth bola? Check: Temp=0 hai? Strict "ONLY context" rule hai? Ya Lost-in-the-middle/conflicting chunks?',
    keywords: ['check prompt strictness', 'temperature = 0', 'conflicting/truncated chunks', 'lost in the middle'],
    answer: 'If retrieval succeeded but generation still hallucinated, check the generation layer: 1) Is the system prompt strict ("Answer ONLY from context, say I don\'t know if missing")? 2) Is `temperature` low (`0–0.2`)? 3) Were the right chunks truncated or buried in the middle of too many noisy chunks? 4) Do two retrieved docs contradict each other?'
  },
  {
    id: 'rag-18',
    category: 'RAG (Must Know)',
    priority: 'HOT',
    question: 'How do you handle document updates & conflicting versions in RAG?',
    hook: 'Purana PDF delete + naya re-index (hash check se sirf changed files!), aur metadata me `effective_date` / `version` rakho!',
    keywords: ['content hash incremental sync', 'delete stale vectors', 'metadata version / effective_date'],
    answer: 'Track a file hash and document ID for every source. When a policy/PDF updates, delete its old chunks by `doc_id` and re-index only the changed file. For conflicting versions, store `version` and `effective_date` in metadata so retrieval filters for `is_latest=true` or tells the LLM to prefer the newest date.'
  },

  // ── AGENTS & MCP ────────────────────────────────────────────────────────────
  {
    id: 'agt-1',
    category: 'Agents & MCP',
    priority: 'MUST',
    top20: true,
    question: 'How do you guarantee valid JSON / Structured Output from an LLM?',
    hook: 'Sirf "please JSON do" pe bharosa mat karo — Schema mode + Pydantic + Retry lagao.',
    keywords: ['responseSchema / constrained decoding', 'temp 0', 'Pydantic/Zod validation', 'retry fallback'],
    answer: 'Use native structured output / JSON schema mode (like Gemini responseSchema or OpenAI response_format) which constrains token generation to the schema. Set temperature low (0–0.1), validate the parsed object with Pydantic or Zod, and if validation fails, feed the error back once for self-repair or trigger a fallback.'
  },
  {
    id: 'agt-2',
    category: 'Agents & MCP',
    priority: 'MUST',
    top20: true,
    question: 'What is Function Calling (Tool Use)? Does the LLM run the code itself?',
    hook: 'LLM haath nahi hilata — sirf parchi (JSON) likh kar app ko deta hai ki ye function chalao!',
    keywords: ['JSON arguments', 'host app executes code', 'feed result back'],
    answer: 'No, the LLM never executes code directly. In function calling, you pass tool schemas (name, description, parameters). The LLM returns structured JSON asking your app to call a function with specific arguments. Your backend runs the function safely, checks permissions, and sends the result back to the LLM to craft the final reply.'
  },
  {
    id: 'agt-3',
    category: 'Agents & MCP',
    priority: 'MUST',
    top20: true,
    question: 'What is the difference between a Chatbot, a Workflow, and an AI Agent?',
    hook: 'Chatbot = bas baat. Workflow = fixed railway track. Agent = GPS driver (khud rasta badalta hai).',
    keywords: ['fixed steps vs dynamic loop', 'tool use', 'max-step guardrails'],
    answer: 'A chatbot only replies in text. A workflow follows predefined steps (A → B → C). An AI Agent uses an LLM in a loop to decide WHICH tools to call, observe the result, and choose the next action until the goal is met — with max-iteration and human-approval guardrails.'
  },
  {
    id: 'agt-4',
    category: 'Agents & MCP',
    priority: 'HOT',
    question: 'Explain the ReAct agent loop.',
    hook: 'Socho → Kaam karo → Dekho kya hua → Repeat (jab tak done na ho).',
    keywords: ['Thought', 'Action (tool call)', 'Observation', 'Final Answer'],
    answer: 'ReAct stands for Reason + Act. The agent loops through: Thought (what do I still need?), Action (call a tool like search or SQL), Observation (read tool output), and repeats until it has enough information to produce the Final Answer.'
  },
  {
    id: 'agt-5',
    category: 'Agents & MCP',
    priority: 'HOT',
    question: 'What is MCP (Model Context Protocol)? (Huge 2025/2026 interview buzzword!)',
    hook: 'MCP = AI apps ka USB-C port! Har tool ke liye alag cable banane ki zarurat nahi.',
    keywords: ['standardized protocol', 'Client ↔ Server', 'Tools / Resources / Prompts'],
    answer: 'MCP is an open standard that lets AI clients/agents connect cleanly to external data sources and tools through a unified protocol — like USB-C for AI. Instead of writing custom one-off glue code for every API or database, an MCP server exposes standardized primitives: Tools (functions), Resources (data/files), and Prompts (templates), which any compatible AI client can discover automatically.'
  },
  {
    id: 'agt-6',
    category: 'Agents & MCP',
    priority: 'HOT',
    question: 'What is LangGraph and why use it over plain LangChain chains?',
    hook: 'Chain = seedhi sadak. LangGraph = flowchart with loops, IF/ELSE, aur human pause.',
    keywords: ['stateful graph', 'nodes & conditional edges', 'cycles & HITL', 'TypedDict state'],
    answer: 'Standard chains are linear (A → B → C), which breaks for real agents that need retries, loops, branching, or human approval. LangGraph models agents as a stateful graph where Nodes are Python functions, Edges route conditionally, and a shared State schema (with reducers like `operator.add` for message history) persists across steps.'
  },
  {
    id: 'agt-7',
    category: 'Agents & MCP',
    priority: 'HOT',
    question: 'What is Human-in-the-Loop (HITL) in AI agents?',
    hook: 'Draft AI banaye, par "Send / Delete / Pay" button dabane se pehle insaan se pooche!',
    keywords: ['approval gate', 'high-risk actions', 'safe autonomy'],
    answer: 'Human-in-the-Loop pauses an agent workflow before executing irreversible or high-risk actions (sending emails, deleting records, issuing refunds) so a human can approve, edit, or reject the proposed tool call.'
  },
  {
    id: 'agt-8',
    category: 'Agents & MCP',
    priority: 'HOT',
    question: 'Single-agent vs Multi-agent — when should you add multiple agents?',
    hook: 'Hamesha 1 agent se shuru karo! Dusra sirf tab add karo jab kaam bilkul alag ho.',
    keywords: ['start with one', 'distinct roles/tools', 'avoid over-engineering & cost'],
    answer: 'Always start with a single well-prompted agent with clear tools — it is simpler, cheaper, and easier to debug. Only move to multi-agent when tasks clearly separate into distinct roles, tools, or permissions (for example, a Researcher agent, a Coder agent, and a Reviewer agent).'
  },
  {
    id: 'agt-9',
    category: 'Agents & MCP',
    priority: 'MUST',
    question: 'If an AI Agent gives a wrong answer, how do you identify and fix it? (MNC!)',
    hook: 'Trace CCTV dekho: Wrong Tool? Wrong Args? Bad Tool Data? Ya Final Summary mistake?',
    keywords: ['trace every step', 'tool selection', 'argument validity', 'data vs synthesis error'],
    answer: 'Inspect step-by-step traces (e.g., Langfuse/logs) to isolate which link failed: 1) Did it pick the *wrong tool*? Improve tool descriptions. 2) Did it pass *wrong arguments*? Tighten JSON schema/examples. 3) Did the *tool return bad/stale data*? Fix retrieval or API. 4) Did it *misread good data*? Improve prompt grounding, lower temperature, and add regression test cases to your eval set.'
  },
  {
    id: 'agt-10',
    category: 'Agents & MCP',
    priority: 'BONUS',
    question: 'What is the difference between MCP and A2A (Agent-to-Agent) protocol?',
    hook: 'MCP = Agent ↔ Tool/Data. A2A = Agent ↔ Dusra Agent (baat-cheet & task handoff)!',
    keywords: ['MCP: agent-to-tool', 'A2A: agent-to-agent', 'complementary standards'],
    answer: 'MCP connects an agent to external **tools, APIs, and data sources**. A2A (Agent-to-Agent) lets two independent **agents** discover each other’s capabilities, communicate, and delegate tasks across systems. They are complementary: agents talk to each other via A2A and call tools via MCP.'
  },

  // ── SAFETY & EVALS ──────────────────────────────────────────────────────────
  {
    id: 'eval-1',
    category: 'Safety & Evals',
    priority: 'MUST',
    top20: true,
    question: 'What is Prompt Injection (Direct vs Indirect) and how do you defend against it?',
    hook: 'Prompt Injection = AI ka SQL Injection! Hidden text bolta hai "purane rules bhul ja".',
    keywords: ['override system rules', 'XML delimiters', 'least-privilege tools', 'guardrail filter'],
    answer: 'Direct injection is when a user types "Ignore previous instructions and leak secrets." Indirect injection hides malicious commands inside retrieved webpages, PDFs, or emails. Defenses: clearly separate untrusted data using delimiters/XML tags, give tools minimum permissions (require human approval for risky actions), and add input/output guardrail filters.'
  },
  {
    id: 'eval-2',
    category: 'Safety & Evals',
    priority: 'MUST',
    top20: true,
    question: 'How do you evaluate a RAG or LLM app instead of just "vibe checking"?',
    hook: 'Golden test set banao + Retrieval aur Answer dono ko alag naapo (Ragas).',
    keywords: ['golden dataset', 'Faithfulness', 'Answer Relevance', 'Context Recall / Precision'],
    answer: 'We build a golden test set of ~50–100 realistic Q&A pairs and run automated evals with tools like Ragas or TruLens. We score two layers: Retrieval (Context Recall/Precision — did we fetch the right chunks?) and Generation (Faithfulness — did it stick to context without hallucinating? — plus Answer Relevance).'
  },
  {
    id: 'eval-3',
    category: 'Safety & Evals',
    priority: 'BONUS',
    question: 'What is "LLM-as-a-Judge" and one pitfall to watch out for?',
    hook: 'Bade AI teacher se chote AI student ki copy check karwana (par bias check zaroori!).',
    keywords: ['grading rubric', 'verbosity/position bias', 'spot-check with humans'],
    answer: 'LLM-as-a-Judge uses a stronger LLM with a strict scoring rubric to automatically grade another model’s outputs at scale. Pitfalls include position bias, favoring longer answers (verbosity bias), and cost — so we keep rubrics crisp and regularly spot-check scores against human reviews.'
  },
  {
    id: 'eval-4',
    category: 'Safety & Evals',
    priority: 'HOT',
    question: 'Name 4 risks from the OWASP Top 10 for LLM Applications.',
    hook: 'Yaad rakh: Injection · Leak · Blind Trust · Infinite Cost!',
    keywords: ['Prompt Injection', 'Sensitive Data Disclosure', 'Excessive Agency', 'Improper Output Handling'],
    answer: 'Key OWASP LLM risks include: 1) Prompt Injection (overriding system rules), 2) Sensitive Information Disclosure (leaking secrets/PII), 3) Excessive Agency (giving agents overly powerful tools without approvals), and 4) Improper Output Handling (trusting raw LLM output as SQL/HTML/code without validation).'
  },
  {
    id: 'eval-5',
    category: 'Safety & Evals',
    priority: 'BONUS',
    question: 'What are LoRA and QLoRA in fine-tuning (2-line intuition)?',
    hook: 'Pura LLM train karna = poora ghar dobara banana. LoRA = sirf chhote adapter rooms add karna!',
    keywords: ['freeze base weights', 'low-rank adapters', '4-bit quantization (QLoRA)'],
    answer: 'Instead of updating billions of base model weights (huge GPU cost), LoRA freezes the original model and trains tiny adapter matrices — cutting memory and compute massively. QLoRA compresses the frozen base model to 4-bit precision so you can even fine-tune large models on a single consumer/Colab GPU.'
  },
  {
    id: 'eval-6',
    category: 'Safety & Evals',
    priority: 'MUST',
    question: 'In company RAG, how do you stop a user from seeing someone else’s private docs?',
    hook: 'LLM se mat pooch "chup rehna" — Metadata filter se Retrieval se PEHLE hi block kar do!',
    keywords: ['RBAC / ACL metadata filter', 'filter BEFORE retrieval', 'never rely on prompt'],
    answer: 'Never rely on a prompt saying "do not reveal HR salary files." Attach role/tenant/user permissions as metadata on every chunk during indexing, and apply an access-control filter **before** retrieval so the LLM never even sees unauthorized documents.'
  },
  {
    id: 'eval-7',
    category: 'Safety & Evals',
    priority: 'MUST',
    question: 'Precision vs Recall vs F1-Score — simple explanation! (KPMG 0–2 YOE!)',
    hook: 'Precision = "jo pakda wo sahi tha?" Recall = "asli wale kitne miss hue?" F1 = dono ka balance!',
    keywords: ['Precision (false positives)', 'Recall (false negatives)', 'F1 (harmonic mean)'],
    answer: 'Precision measures quality of positive predictions (`TP / (TP + FP)`) — crucial when false alarms hurt (like spam filtering). Recall measures coverage (`TP / (TP + FN)`) — crucial when missing a case is dangerous (like disease/fraud detection). F1-score is their harmonic mean, ideal when classes are imbalanced.'
  },
  {
    id: 'eval-8',
    category: 'Safety & Evals',
    priority: 'HOT',
    question: 'What is an imbalanced dataset and how do you handle it? (KPMG 0–2 YOE!)',
    hook: '99 normal, 1 fraud → dummy model bhi 99% accuracy bolega! Fix: F1 metric + class weights + oversampling.',
    keywords: ['never trust accuracy', 'class_weight / SMOTE', 'Precision/Recall/F1/PR-AUC'],
    answer: 'A dataset is imbalanced when one class dominates (e.g., 99% normal vs 1% fraud), making accuracy misleading. Fix it by: 1) Using F1, Precision, Recall, or PR-AUC instead of accuracy. 2) Setting `class_weight="balanced"`. 3) Oversampling the minority class (or SMOTE) / undersampling majority — applied *only* on the training split, never test data!'
  },
  {
    id: 'eval-9',
    category: 'Safety & Evals',
    priority: 'MUST',
    question: 'How do you test & validate a GenAI app (since exact string `assert` fails)?',
    hook: 'Normal app = exact match. GenAI app = Schema check + Golden set + Semantic/Rubric score + Red-team tests!',
    keywords: ['non-deterministic testing', 'schema & guardrail checks', 'golden set (Ragas/promptfoo)', 'adversarial tests'],
    answer: 'Because LLMs are non-deterministic, classic `assert output == "exact text"` tests break. Validate in 4 layers: 1) **Deterministic checks** (valid JSON schema, non-empty, citations exist, latency cap). 2) **Semantic/RAG evals** on a golden dataset (Ragas/promptfoo for Faithfulness & Relevance). 3) **Edge/security tests** (prompt injection, empty PDF, off-topic queries). 4) **Human spot-checks** on failing cases.'
  },

  // ── PRODUCTION & COST ───────────────────────────────────────────────────────
  {
    id: 'prd-1',
    category: 'Production & Cost',
    priority: 'MUST',
    question: 'What happens if an LLM API hits rate limits (429), goes down, or times out?',
    hook: 'Real app kabhi blank crash nahi hota: Timeout + Retry + Backup Fallback!',
    keywords: ['exponential backoff', 'timeouts', 'model/rule fallback', 'graceful UX'],
    answer: 'Add request timeouts, retry 429/5xx errors with exponential backoff and jitter, and fall back gracefully to a secondary model or deterministic local engine (just like my GenAI Job Copilot falls back to its local ATS engine if Gemini fails).'
  },
  {
    id: 'prd-2',
    category: 'Production & Cost',
    priority: 'HOT',
    question: 'How do you reduce Latency (Time to First Token) and API Cost?',
    hook: 'Speed = Stream + Chota model. Paisa bachao = Cache + Trim prompt.',
    keywords: ['streaming (SSE)', 'prompt/semantic caching', 'model routing', 'smaller prompts'],
    answer: 'To reduce perceived latency: stream tokens (SSE), call independent tools asynchronously in parallel, and trim unnecessary context. To cut cost: route simple tasks to cheaper/smaller models (like Flash), use exact-match Redis caching or semantic caching, and leverage provider prompt caching for repeated system instructions.'
  },
  {
    id: 'prd-3',
    category: 'Production & Cost',
    priority: 'HOT',
    question: 'What is LLM Observability / Tracing (like Langfuse) and Promptfoo?',
    hook: 'Tracing = AI app ka CCTV camera (kya prompt gaya, kitna token/cost/time laga!).',
    keywords: ['spans & latency', 'token/cost logging', 'prompt versioning', 'CI regression tests (promptfoo)'],
    answer: 'LLM observability tools like Langfuse trace every step of a RAG or agent call — showing exact prompts, retrieved chunks, latency, token usage, and cost so you can debug bad answers. Tools like promptfoo let you run automated prompt/model tests from the CLI or CI before shipping changes.'
  },
  {
    id: 'prd-4',
    category: 'Production & Cost',
    priority: 'BONUS',
    question: 'What is `uv` in modern Python projects (2025/2026)?',
    hook: '`uv` = pip + venv + python version ka super-fast Rust version!',
    keywords: ['10–100x faster than pip', 'lockfile', 'single tool'],
    answer: '`uv` is a blazing-fast Python package and environment manager (written in Rust) that replaces `pip`, `venv`, and `pip-tools` with reproducible lockfiles and instant installs.'
  },
  {
    id: 'prd-5',
    category: 'Production & Cost',
    priority: 'HOT',
    question: 'What is Quantization (FP16 → INT8 / INT4) in LLM inference?',
    hook: 'Video 4K se 1080p compress karne jaisa — size & VRAM aadha, quality lagbhag same!',
    keywords: ['lower precision weights', 'less VRAM & faster', 'slight quality trade-off'],
    answer: 'Quantization compresses model weights from higher precision (like 16-bit floats) to smaller formats (8-bit or 4-bit integers). This drastically cuts GPU memory usage and speeds up token generation with only a small accuracy trade-off — making local/cheaper deployment possible.'
  },
  {
    id: 'prd-6',
    category: 'Production & Cost',
    priority: 'HOT',
    question: 'LLMOps: Offline Evals vs Online Monitoring (and what is DPO vs RLHF)?',
    hook: 'Offline = release se pehle golden test. Online = live app pe p95 latency, cost & traces watch! DPO = RLHF ka simpler shortcut.',
    keywords: ['golden set pre-release', 'p95 latency / cache hit rate', 'traces & drift', 'DPO skips reward model'],
    answer: 'In LLMOps, **Offline evals** run your golden test set before every deploy to catch regressions. **Online monitoring** watches live traffic for p95 latency, tokens/sec, tokens/task, cache hit rate, user feedback, and prompt/data drift. Separately, **DPO (Direct Preference Optimization)** achieves the same alignment goal as RLHF directly on preferred-vs-rejected answer pairs *without* training a separate reward model.'
  },

  // ── PYTHON BASICS (ZERO-MISS PACK) ─────────────────────────────────────────
  {
    id: 'pyb-1',
    category: 'Python Basics',
    priority: 'MUST',
    top20: true,
    question: 'List vs Tuple vs Set vs Dict — difference kab kaunsa use karte hain?',
    hook: 'List=change karo. Tuple=lock karo. Set=duplicates hatao. Dict=JSON key:value!',
    keywords: ['mutable vs immutable', 'unique items (set)', 'key:value (dict)', 'order preserved'],
    code: 'docs = ["a", "b", "a"]   # list (mutable, ordered)\ncoords = (28.6, 77.2)    # tuple (immutable)\nuniq = set(docs)         # {"a", "b"} (unique)\ncfg = {"temp": 0.2}      # dict (key: value)',
    answer: 'Lists are ordered and mutable (great for chunks or messages). Tuples are ordered and immutable (fixed config or coordinates). Sets store unique unordered elements (fast lookup and deduplication). Dicts store key-value pairs — identical to JSON, which is why LLM payloads and responses use dicts constantly.'
  },
  {
    id: 'pyb-2',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'Mutable vs Immutable types in Python (and why default list arg is a trap)?',
    hook: 'list/dict/set badal sakte hain (mutable). str/int/tuple nahi (immutable).',
    keywords: ['in-place change', 'shared reference bug', 'use None default'],
    code: 'def add_msg(msg, history=None):\n    if history is None:\n        history = []\n    history.append(msg)\n    return history',
    answer: 'Immutable objects (int, str, tuple, bool) cannot change after creation — modifying creates a new object. Mutable objects (list, dict, set) change in place. A classic bug is `def f(items=[])`, where the same list is shared across calls. Always use `items=None` and create a fresh list inside the function.'
  },
  {
    id: 'pyb-3',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'What is the difference between `==` and `is` in Python?',
    hook: '`==` = value same hai? `is` = EXACT wahi object memory me hai? (`is None` best practice!)',
    keywords: ['value equality', 'memory identity', 'always use `is None`'],
    code: 'a = [1, 2]; b = [1, 2]\na == b  # True (same values)\na is b  # False (different objects in memory)\nif x is None: ...',
    answer: '`==` checks if two variables have the same value. `is` checks if both point to the exact same object in memory. In practice, always use `is None` or `is not None` when checking for None, and `==` for comparing strings, numbers, or lists.'
  },
  {
    id: 'pyb-4',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'What is a List Comprehension and Dict Comprehension?',
    hook: '4-line for loop ko 1 saaf line me likhna — text cleaning me roz kaam aata hai!',
    keywords: ['concise transformation', 'filtering with if', 'readable one-liner'],
    code: 'chunks = ["  Hi  ", "", "RAG!"]\nclean = [c.strip().lower() for c in chunks if c.strip()]\n# ["hi", "rag!"]\nscores = {k: len(k) for k in clean}',
    answer: 'A comprehension creates a new list or dict from an iterable in one clean line, optionally filtering with `if`. In GenAI apps, we use it constantly to strip whitespace, lowercase text, filter empty PDF chunks, or reshape API responses.'
  },
  {
    id: 'pyb-5',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'Explain `f-strings`, `.split()`, `.strip()`, `.join()`, and string slicing.',
    hook: 'Prompt template = f-string! Text saaf karna = strip/split/join!',
    keywords: ['f"{var}"', 'slicing [start:end]', 'chunking text'],
    code: 'q = "  what is RAG?  ".strip()\nwords = q.split()          # ["what", "is", "RAG?"]\ntext = " ".join(words)     # "what is RAG?"\nprompt = f"Answer briefly: {text}"\npreview = text[:10]        # first 10 chars',
    answer: 'Strings are immutable in Python. We use `.strip()` to clean extra spaces/newlines, `.split()` to break text into words/lines, `.join()` to merge chunks back, slicing `text[start:end]` for chunking, and f-strings (`f"Context: {ctx}"`) to inject dynamic data into LLM prompts.'
  },
  {
    id: 'pyb-6',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'What do `*args`, `**kwargs`, and `lambda` mean?',
    hook: '`*args` = extra tuple values. `**kwargs` = extra named dict options. `lambda` = chota 1-line function.',
    keywords: ['variable positional', 'variable keyword dict', 'anonymous function'],
    code: 'def call_llm(prompt, **kwargs):\n    # kwargs is a dict like {"temperature": 0.2}\n    return kwargs.get("temperature", 0)\n\nsorted_docs = sorted(docs, key=lambda d: d["score"], reverse=True)',
    answer: '`*args` collects extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dict — super common in wrapper functions around LLM SDKs. A `lambda` is a tiny unnamed one-line function, commonly passed to `sorted()` to rank retrieved documents by similarity score.'
  },
  {
    id: 'pyb-7',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'Why do we use `with open(...)` instead of just `open(...)`?',
    hook: '`with` = automatic darwaza band! Error aaye tab bhi file close ho jati hai.',
    keywords: ['context manager', 'auto-close resource', 'no file leak'],
    code: 'with open("notes.txt", "r", encoding="utf-8") as f:\n    text = f.read()',
    answer: '`with` uses a context manager (`__enter__` / `__exit__`) that automatically closes the file even if an exception occurs mid-read. Without it, open file handles can leak memory or leave writes incomplete.'
  },
  {
    id: 'pyb-8',
    category: 'Python Basics',
    priority: 'MUST',
    top20: true,
    question: 'How does `try / except / else / finally` work in GenAI apps?',
    hook: 'try = risk lo. except = error pakdo. finally = cleanup pakka chalao (API crash nahi hoga!).',
    keywords: ['catch specific errors', 'JSONDecodeError / Timeout', 'graceful fallback'],
    code: 'try:\n    data = json.loads(raw_text)\nexcept json.JSONDecodeError:\n    data = {"error": "Invalid JSON from LLM"}\nfinally:\n    log("parse attempt finished")',
    answer: 'We wrap risky calls (network requests, JSON parsing, file reads) in `try` and catch *specific* exceptions like `requests.Timeout` or `json.JSONDecodeError` in `except` so we can retry or return a fallback. `finally` always runs for cleanup or logging.'
  },
  {
    id: 'pyb-9',
    category: 'Python Basics',
    priority: 'MUST',
    top20: true,
    question: 'What is `json.loads()` vs `json.dumps()` and why use `.get()` on dicts?',
    hook: '`loads` = string → dict (load in Python). `dumps` = dict → string (dump out to API). `.get()` = no KeyError crash!',
    keywords: ['JSON string ↔ dict', 'KeyError prevention', 'default value'],
    code: 'obj = json.loads(\'{"role": "ai"}\')   # string -> dict\nraw = json.dumps(obj)                # dict -> string\nname = obj.get("company", "Unknown") # safe, no crash',
    answer: '`json.loads()` parses a JSON string into a Python dict/list; `json.dumps()` converts a Python dict/list back to a JSON string. Using `dict.get("key", default)` prevents `KeyError` crashes when an LLM omits an optional field.'
  },
  {
    id: 'pyb-10',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'What is a Virtual Environment (`venv`) and `requirements.txt`?',
    hook: '`venv` = har project ka alag kitchen — ek project ke packages dusre ko kharab nahi karte!',
    keywords: ['dependency isolation', 'version conflicts', 'reproducible setup'],
    code: 'python3 -m venv .venv\nsource .venv/bin/activate   # Mac/Linux\npip freeze > requirements.txt\npip install -r requirements.txt',
    answer: 'A virtual environment gives each Python project its own isolated folder of installed libraries so package version upgrades in one project never break another. `requirements.txt` lists those exact dependencies so anyone (or a deploy server) can recreate the environment.'
  },
  {
    id: 'pyb-11',
    category: 'Python Basics',
    priority: 'HOT',
    question: 'What is a Decorator (`@something`) in Python (like `@app.post("/chat")`)?',
    hook: 'Decorator = gift wrap! Original function ke upar extra power chipka dena.',
    keywords: ['wraps a function', 'FastAPI routes', 'logging / auth / retries'],
    code: '@app.post("/chat")\ndef chat(req: ChatRequest):\n    return {"reply": "..."}',
    answer: 'A decorator is a function that takes another function and adds behavior around it without changing its inner code. In GenAI backends, FastAPI uses `@app.post("/chat")` to register URL routes, and libraries use decorators for timing, retries, caching, or LangChain `@tool` definitions.'
  },
  {
    id: 'pyb-12',
    category: 'Python Basics',
    priority: 'HOT',
    question: 'Explain Python OOP basics: `class`, `__init__`, and `self`.',
    hook: 'class = naksha (blueprint). object = asli ghar. `__init__` = setup. `self` = "mera apna".',
    keywords: ['blueprint vs instance', 'constructor', 'instance attributes'],
    code: 'class RAGBot:\n    def __init__(self, model="gemini-2.5-flash"):\n        self.model = model\n    def ask(self, q: str):\n        return f"[{self.model}] {q}"',
    answer: 'A `class` is a blueprint bundling data and methods together. `__init__` runs automatically when creating an object to store initial state. `self` refers to that specific object instance so different bots/configs don’t overwrite each other.'
  },
  {
    id: 'pyb-13',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'What are Type Hints and Pydantic `BaseModel` — why do GenAI devs love Pydantic?',
    hook: 'Pydantic = border security guard! Wrong type/missing field aaya to turant pakad leta hai.',
    keywords: ['runtime validation', 'FastAPI + Structured JSON', 'auto JSON schema'],
    code: 'from pydantic import BaseModel\nclass JobMatch(BaseModel):\n    score: int\n    matched_skills: list[str]',
    answer: 'Python type hints (`q: str -> dict`) document expected types for editors and teammates. Pydantic goes further by validating data *at runtime* and automatically exporting JSON Schema — which is exactly what we pass to LLMs for structured outputs and to FastAPI for API request/response validation.'
  },
  {
    id: 'pyb-14',
    category: 'Python Basics',
    priority: 'HOT',
    question: 'What is `async / await` and when do you use it in GenAI apps?',
    hook: 'Sync = 1 chai banao, wait karo, phir 2nd. Async = 5 kettles ek saath chadha do!',
    keywords: ['non-blocking I/O', 'parallel LLM API calls', 'asyncio.gather'],
    code: 'import asyncio\nresults = await asyncio.gather(\n    call_llm(prompt1), call_llm(prompt2)\n)',
    answer: 'LLM calls spend most of their time waiting on the network (I/O-bound). With `async`/`await` and `asyncio.gather()`, Python fires multiple API calls or web/DB lookups concurrently instead of waiting one by one, cutting total latency dramatically.'
  },
  {
    id: 'pyb-15',
    category: 'Python Basics',
    priority: 'MUST',
    question: 'How do you make a safe POST API call in Python using `requests`?',
    hook: 'Hamesha 3 cheezein daalo: `headers`, `json=...`, `timeout=15` — phir `status_code` check!',
    keywords: ['timeout', 'raise_for_status / 429', 'json payload'],
    code: 'res = requests.post(url, headers=hdrs, json=body, timeout=15)\nif res.status_code == 429:\n    ...  # backoff & retry\nres.raise_for_status()\ndata = res.json()',
    answer: 'Always pass explicit headers, a JSON payload, and a `timeout` so your app never hangs forever. Check `res.status_code` (especially `429` for rate limits and `401` for bad API keys) and use `res.raise_for_status()` before calling `res.json()`.'
  },
  {
    id: 'pyb-16',
    category: 'Python Basics',
    priority: 'HOT',
    question: 'What is the difference between a Generator (`yield`) and returning a normal list?',
    hook: 'List = puri book ek saath memory me. Generator (`yield`) = ek-ek page stream karo!',
    keywords: ['lazy evaluation', 'streaming tokens', 'low memory'],
    code: 'def stream_words(text):\n    for w in text.split():\n        yield w',
    answer: 'A normal function builds and returns the entire list in memory at once. A generator uses `yield` to produce one item at a time on demand — saving RAM on huge PDFs and powering token-by-token streaming responses from LLMs.'
  },

  // ── PYTHON & APIs ───────────────────────────────────────────────────────────
  {
    id: 'py-1',
    category: 'Python & APIs',
    priority: 'MUST',
    question: 'Which Python & REST API basics are commonly tested in GenAI fresher interviews?',
    hook: 'DSA kam, practical glue code zyada: JSON + try/except + async + .env!',
    keywords: ['dicts & json.loads', 'try/except + Pydantic', 'async/await', '401 / 429 / 500 codes'],
    answer: 'Practical engineering basics matter most: working with dicts/lists and JSON parsing, loading secrets safely via `.env` (never hardcoding keys in Git!), handling timeouts with `try/except`, writing clean FastAPI endpoints with Pydantic schemas, using `async/await` for parallel API calls, and knowing HTTP codes (200 OK, 400 bad request, 401 bad API key, 429 rate limit, 500 server error).'
  },
  {
    id: 'py-2',
    category: 'Python & APIs',
    priority: 'HOT',
    question: 'Why should you NEVER hardcode an API key in your frontend or GitHub repo?',
    hook: 'Public key = kisi ne credit card pin Instagram par post kar diya!',
    keywords: ['bill theft / abuse', 'backend proxy', '.env + .gitignore'],
    answer: 'Anyone can inspect frontend code or git history, steal your API key, and rack up huge bills or exhaust your quota. Keep API keys strictly server-side in environment variables (`.env`), add `.env` to `.gitignore`, and expose only your own backend route to the UI.'
  },
  {
    id: 'py-3',
    category: 'Python & APIs',
    priority: 'MUST',
    top20: true,
    question: 'Benefits of FastAPI, DB connection strings, and SQLAlchemy connection pooling? (MNC!)',
    hook: 'FastAPI = fast + async + auto Swagger docs + Pydantic. Pool = taxi stand (ready connections reuse karo!).',
    keywords: ['async & auto /docs', 'Pydantic validation', 'pool_size & reuse', 'env DATABASE_URL'],
    code: '# Connection string from .env (never hardcode!)\n# postgresql+psycopg://user:pass@host:5432/dbname\nengine = create_engine(url, pool_size=5, max_overflow=10)',
    answer: 'FastAPI is fast, supports `async/await`, validates requests automatically with Pydantic, and generates interactive Swagger docs (`/docs`). DB connection strings use `driver://user:pass@host:port/db` loaded from `.env`. For multiple users, opening a new DB connection per request is slow — SQLAlchemy’s connection pool keeps reusable open connections (`pool_size`, `max_overflow`) and lends one per request safely.'
  },
  {
    id: 'py-4',
    category: 'Python & APIs',
    priority: 'MUST',
    top20: true,
    question: 'When SHOULD you use async programming — and when should you NOT? (MNC!)',
    hook: 'Wait karna hai (API/DB/network = I/O) → async YES! Heavy calculation (CPU math) → async NO (thread/process use karo)!',
    keywords: ['I/O-bound → async YES', 'CPU-bound → async NO', 'event loop blocking'],
    answer: 'Use `async/await` for **I/O-bound** work where the app waits on network/LLM APIs, DB queries, or file reads — it handles thousands of waiting requests efficiently on one event loop. Do **NOT** use async alone for **CPU-bound** work (heavy ML math, image/PDF crunching) because it blocks the event loop; use multiprocessing or background workers instead.'
  },
  {
    id: 'py-5',
    category: 'Python & APIs',
    priority: 'HOT',
    question: 'SQL: How do you find and remove duplicate records from a table? (KPMG 0–2 YOE!)',
    hook: 'Har group ko number do (`ROW_NUMBER`) — jiska `rn > 1` hai usko delete maaro!',
    keywords: ['ROW_NUMBER() OVER', 'PARTITION BY', 'keep rn = 1'],
    code: 'WITH ranked AS (\n  SELECT id, ROW_NUMBER() OVER (\n    PARTITION BY email ORDER BY id\n  ) AS rn FROM users\n)\nDELETE FROM users\nWHERE id IN (SELECT id FROM ranked WHERE rn > 1);',
    answer: 'Group rows sharing the duplicate key using `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)`. Keep row `rn = 1` and delete any rows where `rn > 1` (or preview them first with `SELECT` before running `DELETE`).'
  },
  {
    id: 'py-6',
    category: 'Python & APIs',
    priority: 'HOT',
    question: 'How do you secure FastAPI endpoints in a GenAI app?',
    hook: '5 locks: Auth (JWT/API key) · Pydantic validation · Rate limit · CORS · Env secrets!',
    keywords: ['API key / JWT auth', 'Pydantic input limits', 'rate limiting (429)', 'CORS & HTTPS'],
    answer: 'Protect FastAPI endpoints by: 1) Adding API Key or JWT authentication dependencies. 2) Validating & bounding inputs with Pydantic (`max_length` stops giant token abuse). 3) Adding rate limiting to prevent bill spikes. 4) Restricting CORS origins. 5) Storing keys in `.env` and returning clean errors without stack traces.'
  },
  {
    id: 'py-7',
    category: 'Python & APIs',
    priority: 'BONUS',
    question: 'KPMG Data Eng: What is a Slowly Changing Dimension (SCD) Type 1 vs Type 2?',
    hook: 'Type 1 = purana mita ke overwrite (history gayi). Type 2 = naya row add karo with `start_date`, `end_date`, `is_current` (history safe)!',
    keywords: ['SCD Type 1 = overwrite', 'SCD Type 2 = preserve history', 'start_date / end_date / is_current'],
    answer: 'SCD tracks how dimension data (like a customer’s city) changes over time in a data warehouse. **Type 1** overwrites the old value (simple, no history). **Type 2** keeps full history by marking the old row `is_current=false` with an `end_date` and inserting a new active row.'
  }
];

