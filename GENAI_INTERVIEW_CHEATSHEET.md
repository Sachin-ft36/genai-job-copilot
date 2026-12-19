# GenAI + Python Fresher Interview A-to-Z Cheat Sheet (2025/2026)

> **Anti-Bhulna Formula:** Pehle sirf **🧠 Memory Hook** + **⚡ 3–4 Keywords** yaad karo. Pura paragraph ratna band karo!

**Total Questions:** 92 · **Jan Core:** 24 · **MUST Know:** 48

## HR & Gap (5)

### [JAN CORE] You have a 2-year gap after college and a distance degree. Why should we hire you?
- **🧠 Memory Hook:** Sach bolo + 5 sec me project par mud jao (Gap = 1 line, Proof = 90%).
- **⚡ 3–4 Keywords:** `honest` · `independent learner` · `3 live projects` · `demo right now`
- **🎤 Spoken Answer:** After completing my degree through distance education, I handled personal responsibilities and used recent months to transition seriously into Python and Generative AI. Instead of just watching videos, I built working projects — including a RAG PDF assistant and this AI job-matching copilot. Because I learned independently, I ramp up fast and can walk you through my code or demo them live right now.

### [JAN CORE] Tell me about yourself (60-second fresher intro).
- **🧠 Memory Hook:** Formula: Present Skill → 2 Projects → What I want here.
- **⚡ 3–4 Keywords:** `GenAI fresher` · `Python & LLM APIs` · `RAG + JSON app` · `ready from day 1`
- **🎤 Spoken Answer:** I am a Generative AI fresher focused on building practical LLM-powered apps using Python, Gemini/OpenAI APIs, RAG pipelines, and structured JSON outputs. Recently I built DocuMind, a chat-with-PDF RAG app with grounding citations, and GenAI Job Copilot, which matches JDs to skills using structured LLM prompts with an offline fallback. I am looking for an intern or fresher role where I can ship real features and learn from a fast team.

### [JAN CORE] Walk me through your best GenAI project and one bug you fixed.
- **🧠 Memory Hook:** Story = Problem → Flow → Ek Bug → Fix.
- **⚡ 3–4 Keywords:** `problem` · `chunking/grounding` · `hallucination bug` · `threshold fix`
- **🎤 Spoken Answer:** In DocuMind, users upload PDFs and ask questions. Flow is PDF → chunking → embeddings → FAISS vector search → grounded Gemini prompt → cited answer. One bug I hit: when a question was NOT in the PDF, the model still guessed confidently. I fixed it by adding a similarity score threshold plus a strict system prompt to say "Not found in document" when context is weak.

### [HOT] What if you don’t know the answer to a technical question during the interview?
- **🧠 Memory Hook:** Fake gyaan mat phek — logic + curiosity jeetati hai.
- **⚡ 3–4 Keywords:** `be honest` · `reason out loud` · `how I would find it`
- **🎤 Spoken Answer:** I have not used that exact tool in depth yet, but based on how [related concept] works, here is how I would think about it and check the official docs to implement it quickly. Being honest beats guessing in production engineering.

### [HOT] Why are you okay starting at a low stipend / ₹10k–₹20k?
- **🧠 Memory Hook:** Paise se bada lever hai real production experience.
- **⚡ 3–4 Keywords:** `hands-on learning` · `prove value first` · `long-term growth`
- **🎤 Spoken Answer:** At this stage, my #1 priority is working on real production GenAI systems with a strong team. I want to prove my execution speed in the first 30–60 days, and I am confident fair compensation will follow the value I ship.

## LLM Basics (14)

### [MUST] What is Generative AI (vs traditional AI)?
- **🧠 Memory Hook:** Traditional AI = label/predict ("ye cat hai"). GenAI = naya content banata hai (jazz musician analogy!).
- **⚡ 3–4 Keywords:** `creates new content` · `learns patterns` · `text / code / image / audio`
- **🎤 Spoken Answer:** Traditional AI classifies or predicts from existing data (like spam vs not-spam). Generative AI learns the underlying patterns in training data and creates brand-new content — text, code, images, or audio — like a jazz musician who learns the rules and then improvises new music.

### [MUST] Difference between AI, Machine Learning (ML), Deep Learning (DL), and GenAI?
- **🧠 Memory Hook:** Pyaz ke chhilke (nested circles): AI ⊃ ML ⊃ DL ⊃ GenAI!
- **⚡ 3–4 Keywords:** `AI = broad umbrella` · `ML = learns from data` · `DL = neural nets` · `GenAI = creates content`
- **🎤 Spoken Answer:** They are nested layers: **AI** is any system mimicking human intelligence (including rules). **ML** is AI that learns patterns from data without hardcoded rules. **Deep Learning** is ML using multi-layer neural networks. **Generative AI** is a subset of DL focused on *creating* new text, code, images, or audio.

### [HOT] What does GPT stand for, and what are the 3 training stages of ChatGPT-style models?
- **🧠 Memory Hook:** GPT = Generative Pre-trained Transformer. 3 steps: Padhai (Pretrain) → Practice (SFT) → Sanskaar (RLHF)!
- **⚡ 3–4 Keywords:** `Generative Pre-trained Transformer` · `Pretraining` · `Supervised Fine-Tuning (SFT)` · `RLHF`
- **🎤 Spoken Answer:** GPT stands for **Generative Pre-trained Transformer**. Training happens in 3 stages: 1) **Pretraining** on huge text corpora to predict the next token (learns language & facts). 2) **Supervised Fine-Tuning (SFT)** on Q&A instruction pairs so it follows commands. 3) **RLHF / preference tuning** so responses are helpful, concise, and safe.

### [HOT] Give 4 strong real-world / enterprise GenAI use cases (with why they work).
- **🧠 Memory Hook:** Support · Docs/RAG · Code/Workflow · Extraction (unstructured → JSON)!
- **⚡ 3–4 Keywords:** `RAG knowledge assistant` · `ticket triage & reply drafts` · `document/invoice extraction` · `coding/SQL copilot`
- **🎤 Spoken Answer:** 1) **Internal RAG Copilot** (chat with company policies/SOPs with citations). 2) **Customer Support Triage** (classify ticket urgency, draft replies, human sends). 3) **Document Extraction** (convert PDFs/resumes/invoices into structured JSON). 4) **Developer & Workflow Automation** (code review, test generation, summarizing emails into CRM).

### [MUST] How does an LLM actually work in simple words?
- **🧠 Memory Hook:** Next-word prediction engine on steroids (WhatsApp autocomplete ka baap).
- **⚡ 3–4 Keywords:** `tokens` · `Transformer` · `predict next token` · `probability`
- **🎤 Spoken Answer:** An LLM is a deep neural network based on the Transformer architecture trained on massive text. At its core, it converts text into tokens and predicts the most probable next token one step at a time, using context from everything before it.

### [JAN CORE] What is a token? Roughly how many words is 100 tokens?
- **🧠 Memory Hook:** 1 token ≈ ¾ word (4 letters). Billing & limit dono token me hota hai.
- **⚡ 3–4 Keywords:** `sub-word chunk` · `0.75 words` · `cost & context limit`
- **🎤 Spoken Answer:** A token is a piece of text — a word, sub-word, or punctuation — that the model actually reads and outputs. As a rough rule, 100 tokens is about 75 English words (1 token ≈ 4 characters). APIs charge and enforce limits based on tokens.

### [JAN CORE] What is a Context Window, and what happens if you exceed it?
- **🧠 Memory Hook:** RAM ki tarah short-term memory — full hua to purani baat bhul jayega ya error dega.
- **⚡ 3–4 Keywords:** `input + output limit` · `truncation / error` · `sliding window / summary / RAG`
- **🎤 Spoken Answer:** The context window is the maximum total tokens (input prompt + conversation history + output) an LLM can see in one call. If you exceed it, the API throws an error or truncates older tokens, losing memory. We fix this using sliding windows, conversation summarization, or RAG.

### [JAN CORE] Explain Temperature vs Top-p vs Top-k.
- **🧠 Memory Hook:** Temp = Mood Swing slider (0=robot, 1=poet). Top-p = Smart shortlist. Top-k = Fixed count shortlist.
- **⚡ 3–4 Keywords:** `randomness` · `0 = deterministic` · `cumulative probability (p)` · `top k tokens`
- **🎤 Spoken Answer:** All three control output randomness. Temperature scales probabilities — 0 makes answers factual and repeatable (great for RAG/JSON), while higher values increase creativity. Top-p (nucleus sampling) picks from the smallest set of top tokens summing to probability p (like 0.9). Top-k simply picks from the fixed k most likely next tokens. Usually change either temperature OR top-p, not both.

### [HOT] What is Self-Attention in Transformers (simple 2-line answer)?
- **🧠 Memory Hook:** Har word baaki sab words ko dekh kar samajhta hai ki "it" kiske liye bola gaya.
- **⚡ 3–4 Keywords:** `relationships between tokens` · `parallel processing` · `Query Key Value`
- **🎤 Spoken Answer:** Self-attention lets every word look at all other words in the sentence at once to decide which ones matter most for context — for example, knowing whether "bank" means river bank or money bank. Unlike older RNNs, it processes tokens in parallel using Query, Key, and Value vectors.

### [HOT] When would you use an open-source model (Llama/Mistral) vs a closed API (Gemini/GPT)?
- **🧠 Memory Hook:** Closed = fast start & smartest. Open = private data & zero per-token rent (par GPU mehnga).
- **⚡ 3–4 Keywords:** `privacy/on-prem` · `customization` · `speed to ship` · `infra cost`
- **🎤 Spoken Answer:** Closed APIs like Gemini or OpenAI are best when you want top quality, zero GPU ops, and fast time-to-market. Open-source models (self-hosted with Ollama or vLLM) make sense when strict data privacy/on-prem is required, you need custom fine-tuning, or very high steady volume makes GPU hosting cheaper.

### [HOT] Encoder vs Decoder vs Encoder-Decoder Transformers?
- **🧠 Memory Hook:** Encoder (BERT) = samajhta hai. Decoder (GPT) = likhta hai. Both (T5) = translate karta hai!
- **⚡ 3–4 Keywords:** `BERT (understand)` · `GPT (generate left-to-right)` · `T5 (seq2seq)`
- **🎤 Spoken Answer:** Encoder-only models like BERT read the whole sentence bidirectionally to *understand* meaning (great for embeddings, search, classification). Decoder-only models like GPT/Gemini generate text left-to-right one token at a time. Encoder-decoder models like T5 map one sequence to another, ideal for translation or summarization.

### [HOT] What is RLHF (Reinforcement Learning from Human Feedback)?
- **🧠 Memory Hook:** Insaan answers ko rank karta hai → Reward model seekhta hai → AI polite & helpful banta hai!
- **⚡ 3–4 Keywords:** `human rankings` · `reward model` · `alignment / helpful & safe`
- **🎤 Spoken Answer:** After pretraining, an LLM only predicts likely internet text — not necessarily helpful replies. In RLHF, humans rank multiple model answers, a reward model learns those preferences, and the LLM is fine-tuned to prefer answers that are helpful, honest, and safe.

### [HOT] How do Multimodal LLMs and Diffusion Models work (images/video)?
- **🧠 Memory Hook:** Multimodal = text+image+audio ek saath samjhta hai. Diffusion = TV static (noise) ko saaf kar-karke photo banata hai!
- **⚡ 3–4 Keywords:** `pure noise → denoise` · `guided by text embeddings (CLIP)` · `Sora/Veo = video over time`
- **🎤 Spoken Answer:** Multimodal LLMs (Gemini, GPT-4o, Claude) process text, images, and audio in a shared representation. Image **diffusion models** (Stable Diffusion, Midjourney) start from pure random noise and iteratively remove noise step-by-step, steered by text embeddings (like CLIP) matching your prompt. Text-to-video models (Veo, Sora) extend that denoising process across time frames.

### [HOT] What is KV Cache in LLM inference (and why does it make generation fast)?
- **🧠 Memory Hook:** Har naya word likhte waqt purani saari kitab dobara mat padho — purane Key/Value notes cache me save rakho!
- **⚡ 3–4 Keywords:** `stores past Keys & Values` · `skips recomputing sequence` · `inference speed & VRAM`
- **🎤 Spoken Answer:** Because LLMs generate one token at a time, recomputing attention over the entire previous prompt for every single new token would be super slow. **KV Cache** stores the past attention Key and Value tensors in GPU memory so each new token only computes its own step — dramatically speeding up generation (at the cost of VRAM).

## Prompt & Context (7)

### [MUST] System prompt vs User prompt vs Assistant message — difference?
- **🧠 Memory Hook:** System = Director ke rules. User = Customer ka sawal. Assistant = Model ki pichli replies.
- **⚡ 3–4 Keywords:** `behavior rules` · `end-user input` · `chat history`
- **🎤 Spoken Answer:** The system prompt sets the model’s role, rules, tone, and safety boundaries. The user prompt is the actual request from the user. Assistant messages store the model’s prior replies so multi-turn memory works properly.

### [JAN CORE] Zero-shot vs Few-shot vs Chain-of-Thought (CoT) prompting?
- **🧠 Memory Hook:** Zero = seedha order. Few = 2 example dikha ke order. CoT = "step-by-step soch ke bol".
- **⚡ 3–4 Keywords:** `no examples` · `2–3 input/output examples` · `step-by-step reasoning`
- **🎤 Spoken Answer:** Zero-shot gives only instructions with no examples. Few-shot gives 2–3 example input/output pairs so the model learns the exact format or classification style. Chain-of-Thought asks the model to break down reasoning step by step, which greatly reduces mistakes on math, logic, and multi-step tasks.

### [HOT] What is "Context Engineering" vs traditional "Prompt Engineering" (2025/2026 favorite!)?
- **🧠 Memory Hook:** Prompt = Kaisa bolna hai. Context = Right time par window me KYA-KYA daalna hai.
- **⚡ 3–4 Keywords:** `static instructions` · `dynamic window management` · `RAG + memory + tools + noise removal`
- **🎤 Spoken Answer:** Prompt engineering focuses on wording the static instructions and examples. Context engineering is the broader system job of deciding what dynamic information enters the context window at runtime — RAG chunks, trimmed chat history, summaries, tool outputs, and removing noise so the model stays accurate and affordable.

### [HOT] What is the "Lost in the Middle" problem?
- **🧠 Memory Hook:** Sandwich effect — LLM starting aur ending yaad rakhta hai, beech ka masala bhul sakta hai.
- **⚡ 3–4 Keywords:** `long prompts` · `start & end bias` · `put top chunks first/last`
- **🎤 Spoken Answer:** When you stuff too much text into a long prompt, LLMs pay stronger attention to the beginning and the very end, and often ignore important facts buried in the middle. Fix: retrieve fewer, cleaner chunks using reranking and place the highest-relevance context at the top or bottom.

### [JAN CORE] What are Hallucinations and 4 practical ways to reduce them?
- **🧠 Memory Hook:** Hallucination = Confidence ke saath jhooth bolna. Fix: Notes do, Temp 0 karo, Proof maango.
- **⚡ 3–4 Keywords:** `confident wrong output` · `RAG grounding` · `low temperature` · `citations + threshold`
- **🎤 Spoken Answer:** Hallucinations happen when an LLM generates plausible-sounding but factually wrong or unsupported output. To reduce them: 1) Ground answers with RAG and tell it "Answer ONLY from context, else say I don’t know." 2) Set temperature to 0–0.2. 3) Require citations/quotes. 4) Use structured JSON validation and similarity thresholds before answering.

### [MUST] How do you make LLM output deterministic and consistent for the same prompt? (MNC!)
- **🧠 Memory Hook:** 4 locks lagao: Temp=0 · Fixed Seed · Model Version pin · Exact Cache!
- **⚡ 3–4 Keywords:** `temperature=0` · `fixed seed` · `pin snapshot version` · `cache identical prompts`
- **🎤 Spoken Answer:** Set `temperature=0`, keep `top_p=1`, pass a fixed `seed` (when supported), pin an exact model snapshot version (not a moving alias), use strict structured JSON schema, and cache identical prompts. Even then, minor GPU floating-point differences can exist — caching guarantees 100% identical outputs.

### [MUST] Memory types in RAG/chat, handling long history, and the summarization cost trap! (MNC!)
- **🧠 Memory Hook:** 3 memories: Buffer (recent), Summary (compressed), Vector (long-term). Summary mehnga na pade: har N turns pe chhote model se karo!
- **⚡ 3–4 Keywords:** `sliding window` · `rolling summary` · `long-term vector memory` · `summarize asynchronously with cheap model`
- **🎤 Spoken Answer:** Common memory types are: 1) Short-term buffer (last N turns), 2) Summary memory (compressed older turns), and 3) Long-term semantic/vector memory (retrieve past facts by relevance). Summarizing on *every* turn *does* add extra cost/latency — fix it by summarizing only when token count crosses a threshold, running it in the background with a cheap model (like Flash), and updating a rolling summary instead of re-reading full history.

## RAG (Must Know) (18)

### [JAN CORE] Explain a complete end-to-end RAG pipeline (and where it usually breaks).
- **🧠 Memory Hook:** Open-Book Exam! Pehle book me page dhoondo (Retrieve), phir padh ke likho (Generate).
- **⚡ 3–4 Keywords:** `Chunk → Embed → Vector DB` · `Retrieve → Rerank → Prompt` · `breaks at bad chunking`
- **🎤 Spoken Answer:** RAG adds private or fresh data at query time so the LLM doesn’t rely only on training memory. Offline pipeline: Load docs → Chunk with overlap → Convert to embeddings → Store in Vector DB. Online pipeline: Embed query → Hybrid/vector search top-k → Rerank top 3–5 → Inject into grounded prompt → LLM answers with citations. It usually breaks at bad chunking, missing exact keywords, or weak grounding.

### [JAN CORE] What are Embeddings and Cosine Similarity?
- **🧠 Memory Hook:** Words ko GPS coordinates bana dena — close matlab similar meaning!
- **⚡ 3–4 Keywords:** `numeric vectors` · `semantic meaning` · `angle between vectors (0 to 1)`
- **🎤 Spoken Answer:** Embeddings convert text into numeric vectors so sentences with similar meaning sit close together in vector space (e.g., "car" near "automobile"). Cosine similarity measures the angle between two vectors — closer to 1 means higher semantic similarity regardless of sentence length.

### [JAN CORE] How do you choose Chunk Size and Chunk Overlap?
- **🧠 Memory Hook:** Zyada chota = sentence toota. Zyada bada = kachra bhar gaya. Overlap = fevicol.
- **⚡ 3–4 Keywords:** `500–800 tokens/chars` · `10–15% overlap` · `respect headings/paragraphs`
- **🎤 Spoken Answer:** Chunks too small lose context; chunks too large pull noisy irrelevant text and waste tokens. A practical starting point is ~500–800 characters/tokens with 10–15% overlap so sentences aren’t cut abruptly at boundaries, and splitting by headings or paragraphs first.

### [JAN CORE] RAG vs Fine-Tuning — when do you pick which?
- **🧠 Memory Hook:** RAG = Google/Notes (facts badalte hain). Fine-tune = Gym/Muscle memory (style/format).
- **⚡ 3–4 Keywords:** `fresh/private facts → RAG` · `citations → RAG` · `tone/style/format → fine-tune`
- **🎤 Spoken Answer:** Use RAG when knowledge changes frequently, comes from private docs, or needs source citations — it is cheaper and updates instantly. Use fine-tuning to teach a stable behavior, tone, niche format, or domain jargon into model weights. Always follow: Prompting first → RAG second → Fine-tuning last.

### [JAN CORE] What is Hybrid Search and why is Vector Search alone not enough?
- **🧠 Memory Hook:** Vector = bhav samajhta hai. BM25 = exact spelling/error code pakadta hai. Dono milao = Hybrid.
- **⚡ 3–4 Keywords:** `dense (vector) + sparse (BM25)` · `SKU/error codes` · `RRF (Reciprocal Rank Fusion)`
- **🎤 Spoken Answer:** Vector search catches meaning ("system crashed" ≈ "kernel panic") but often misses exact strings like SKU IDs, names, or `ERR-404`. Hybrid search combines dense vector search with keyword search (BM25), then merges both ranked lists using Reciprocal Rank Fusion (RRF) for better recall.

### [HOT] Why do we use a Cross-Encoder Reranker in production RAG?
- **🧠 Memory Hook:** Stage 1 = jaldi top 30 nikalo. Stage 2 = Cross-Encoder se best 3–5 chun ke LLM ko do.
- **⚡ 3–4 Keywords:** `Bi-encoder = fast recall` · `Cross-encoder = high precision` · `query + doc together`
- **🎤 Spoken Answer:** Bi-encoders embed query and documents separately, so retrieval is fast but noisy. A Cross-Encoder reranker reads the query AND each candidate chunk together with full attention, scoring relevance much more accurately. Pattern: retrieve top 20–50 fast → rerank down to top 3–5 cleanest chunks for the LLM.

### [BONUS] FAISS vs ChromaDB vs managed Vector DBs (Pinecone/Qdrant/pgvector)?
- **🧠 Memory Hook:** FAISS = local fast library. Chroma = easy local dev DB. pgvector/Qdrant/Pinecone = production.
- **⚡ 3–4 Keywords:** `local index vs DB` · `metadata filtering` · `Postgres pgvector`
- **🎤 Spoken Answer:** FAISS is an ultra-fast in-memory similarity search library (great for prototypes, no built-in metadata server). ChromaDB is beginner-friendly with local persistence and metadata filters. For production apps, pgvector lets you keep vectors inside Postgres alongside app data, while Qdrant/Pinecone offer managed scaling.

### [HOT] What is HNSW (ANN index) and why do vector DBs use it?
- **🧠 Memory Hook:** Har vector se compare karna slow hai — HNSW "highway shortcuts" graph se millisecond me dhoondhta hai!
- **⚡ 3–4 Keywords:** `Approximate Nearest Neighbor` · `layered graph` · `speed vs exact accuracy`
- **🎤 Spoken Answer:** Comparing a query against millions of embeddings one by one (exact search) is too slow. HNSW (Hierarchical Navigable Small World) builds a multi-layer graph index so Approximate Nearest Neighbor (ANN) search jumps quickly to the closest vectors in milliseconds with near-exact recall.

### [HOT] What is Query Rewriting and Contextual Retrieval in advanced RAG?
- **🧠 Memory Hook:** Query Rewrite = user ka adha sawal clear karo. Contextual Retrieval = chunk par file/section ka label chipkao!
- **⚡ 3–4 Keywords:** `fix vague follow-ups` · `prepend doc summary to chunk` · `cuts retrieval failures`
- **🎤 Spoken Answer:** Query rewriting turns vague user follow-ups ("what about its price?") into standalone searchable queries before vector lookup. Contextual Retrieval (popularized by Anthropic) prepends a short 1-sentence document/section context to each chunk before embedding it, so isolated chunks like "Revenue grew 12%" still carry which company and year they belong to.

### [JAN CORE] Scenario: Your RAG returns irrelevant chunks. How do you debug it?
- **🧠 Memory Hook:** Model ko mat daanto — PEHLE Retrieval inspect karo! (Chunks → Hybrid → Rerank).
- **⚡ 3–4 Keywords:** `check retrieval first` · `inspect raw chunks` · `fix chunking` · `hybrid + reranker`
- **🎤 Spoken Answer:** Always debug retrieval *before* blaming the LLM. First inspect the exact chunks returned: are they broken mid-sentence or missing metadata? Then improve chunk size/overlap, try hybrid search (BM25 + vectors), apply query rewriting, and finally add a cross-encoder reranker.

### [MUST] Scenario: When would you NOT use RAG?
- **🧠 Memory Hook:** Chhota + Static data = seedha prompt me daalo! Style chahiye = Fine-tune karo! Over-engineer mat karo.
- **⚡ 3–4 Keywords:** `small & static docs` · `put directly in prompt` · `fixed style → fine-tune`
- **🎤 Spoken Answer:** Skip RAG when your knowledge base is small and rarely changes — just put it directly inside the prompt (with prompt caching) for lower latency and fewer moving parts. Also skip RAG when the goal is teaching a fixed writing style or format rather than adding facts; fine-tuning or few-shot prompting fits better.

### [MUST] How do you extract text from scanned PDFs, tables, and images in RAG? (MNC & KPMG!)
- **🧠 Memory Hook:** Text PDF = PyMuPDF. Scanned/Image/Chart = OCR ya Multimodal Vision LLM (Gemini Vision) → Markdown!
- **⚡ 3–4 Keywords:** `PyMuPDF / unstructured` · `OCR (Tesseract)` · `Multimodal VLM` · `preserve tables as Markdown`
- **🎤 Spoken Answer:** Normal text PDFs parse cleanly with PyMuPDF or Unstructured. For scanned PDFs, charts, or mixed text+image pages, convert pages to images and pass them through OCR (like Tesseract/PaddleOCR) or a multimodal Vision LLM (like Gemini Flash) to transcribe text, layouts, and tables into clean Markdown before chunking and embedding.

### [MUST] How does BM25 work, and how does Reciprocal Rank Fusion (RRF) merge BM25 + Vector results?
- **🧠 Memory Hook:** BM25 = smart keyword count. RRF = dono lists ki rank jod do: `1 / (k + rank)` — scores normalize nahi karne padte!
- **⚡ 3–4 Keywords:** `TF + IDF + doc length` · `k=60 constant` · `1 / (k + rank)` · `rank-based fusion`
- **🎤 Spoken Answer:** BM25 is a sparse keyword scoring formula based on term frequency (with saturation), inverse document frequency (rare words matter more), and document-length normalization. Because BM25 scores and cosine similarity scores live on different scales, RRF merges both top-n lists using only their ranks: `score(doc) = Σ 1 / (k + rank)` (typically `k = 60`). Docs ranked high in *both* lists jump to the top.

### [HOT] How do you chunk legal contracts or heavily structured documents?
- **🧠 Memory Hook:** Blind 500-char cut mat karo — Clause / Section / Heading boundary par tod + cross-reference metadata rakho!
- **⚡ 3–4 Keywords:** `structure-aware chunking` · `by clause / section` · `keep parent heading metadata`
- **🎤 Spoken Answer:** Never use blind fixed-size chunking on legal or policy PDFs because cutting mid-clause breaks obligations and exceptions. Split by logical boundaries (Article, Section, Clause), attach parent headings and definitions as metadata, and consider parent-child retrieval (search small clause chunks, send the full parent section to the LLM).

### [HOT] What do the Direction and Magnitude of an embedding vector represent?
- **🧠 Memory Hook:** Direction = Topic/Meaning! Magnitude = Strength/Confidence (Cosine sirf angle/direction dekhta hai!).
- **⚡ 3–4 Keywords:** `direction = semantics` · `magnitude = length/intensity` · `unit-normalized vectors`
- **🎤 Spoken Answer:** In embeddings, direction encodes the *semantic meaning* or topic — two sentences pointing the same way mean similar things. Magnitude is the vector’s length (intensity/norm). Most search pipelines normalize vectors to unit length (`1.0`) so cosine similarity compares only direction (meaning), unaffected by sentence length.

### [HOT] What is Agentic RAG (vs standard 1-shot RAG)?
- **🧠 Memory Hook:** Normal RAG = 1 baar search karo aur bol do. Agentic RAG = khud decide kare "search karna hai?", query sudhare, aur result weak ho to retry kare!
- **⚡ 3–4 Keywords:** `decides whether to retrieve` · `rewrites query` · `retries if context is weak`
- **🎤 Spoken Answer:** Standard RAG always runs one fixed vector search per question. In **Agentic RAG**, the LLM acts as a smart router: it decides *whether* retrieval is even needed, rewrites or splits complex queries, picks the right index/tool, checks if retrieved chunks actually answer the question, and retries if context is weak.

### [MUST] EY Interview: RAG retrieved the RIGHT docs, yet it STILL hallucinated — what do you check first?
- **🧠 Memory Hook:** Sahi docs mile phir bhi jhooth bola? Check: Temp=0 hai? Strict "ONLY context" rule hai? Ya Lost-in-the-middle/conflicting chunks?
- **⚡ 3–4 Keywords:** `check prompt strictness` · `temperature = 0` · `conflicting/truncated chunks` · `lost in the middle`
- **🎤 Spoken Answer:** If retrieval succeeded but generation still hallucinated, check the generation layer: 1) Is the system prompt strict ("Answer ONLY from context, say I don't know if missing")? 2) Is `temperature` low (`0–0.2`)? 3) Were the right chunks truncated or buried in the middle of too many noisy chunks? 4) Do two retrieved docs contradict each other?

### [HOT] How do you handle document updates & conflicting versions in RAG?
- **🧠 Memory Hook:** Purana PDF delete + naya re-index (hash check se sirf changed files!), aur metadata me `effective_date` / `version` rakho!
- **⚡ 3–4 Keywords:** `content hash incremental sync` · `delete stale vectors` · `metadata version / effective_date`
- **🎤 Spoken Answer:** Track a file hash and document ID for every source. When a policy/PDF updates, delete its old chunks by `doc_id` and re-index only the changed file. For conflicting versions, store `version` and `effective_date` in metadata so retrieval filters for `is_latest=true` or tells the LLM to prefer the newest date.

## Agents & MCP (10)

### [JAN CORE] How do you guarantee valid JSON / Structured Output from an LLM?
- **🧠 Memory Hook:** Sirf "please JSON do" pe bharosa mat karo — Schema mode + Pydantic + Retry lagao.
- **⚡ 3–4 Keywords:** `responseSchema / constrained decoding` · `temp 0` · `Pydantic/Zod validation` · `retry fallback`
- **🎤 Spoken Answer:** Use native structured output / JSON schema mode (like Gemini responseSchema or OpenAI response_format) which constrains token generation to the schema. Set temperature low (0–0.1), validate the parsed object with Pydantic or Zod, and if validation fails, feed the error back once for self-repair or trigger a fallback.

### [JAN CORE] What is Function Calling (Tool Use)? Does the LLM run the code itself?
- **🧠 Memory Hook:** LLM haath nahi hilata — sirf parchi (JSON) likh kar app ko deta hai ki ye function chalao!
- **⚡ 3–4 Keywords:** `JSON arguments` · `host app executes code` · `feed result back`
- **🎤 Spoken Answer:** No, the LLM never executes code directly. In function calling, you pass tool schemas (name, description, parameters). The LLM returns structured JSON asking your app to call a function with specific arguments. Your backend runs the function safely, checks permissions, and sends the result back to the LLM to craft the final reply.

### [JAN CORE] What is the difference between a Chatbot, a Workflow, and an AI Agent?
- **🧠 Memory Hook:** Chatbot = bas baat. Workflow = fixed railway track. Agent = GPS driver (khud rasta badalta hai).
- **⚡ 3–4 Keywords:** `fixed steps vs dynamic loop` · `tool use` · `max-step guardrails`
- **🎤 Spoken Answer:** A chatbot only replies in text. A workflow follows predefined steps (A → B → C). An AI Agent uses an LLM in a loop to decide WHICH tools to call, observe the result, and choose the next action until the goal is met — with max-iteration and human-approval guardrails.

### [HOT] Explain the ReAct agent loop.
- **🧠 Memory Hook:** Socho → Kaam karo → Dekho kya hua → Repeat (jab tak done na ho).
- **⚡ 3–4 Keywords:** `Thought` · `Action (tool call)` · `Observation` · `Final Answer`
- **🎤 Spoken Answer:** ReAct stands for Reason + Act. The agent loops through: Thought (what do I still need?), Action (call a tool like search or SQL), Observation (read tool output), and repeats until it has enough information to produce the Final Answer.

### [HOT] What is MCP (Model Context Protocol)? (Huge 2025/2026 interview buzzword!)
- **🧠 Memory Hook:** MCP = AI apps ka USB-C port! Har tool ke liye alag cable banane ki zarurat nahi.
- **⚡ 3–4 Keywords:** `standardized protocol` · `Client ↔ Server` · `Tools / Resources / Prompts`
- **🎤 Spoken Answer:** MCP is an open standard that lets AI clients/agents connect cleanly to external data sources and tools through a unified protocol — like USB-C for AI. Instead of writing custom one-off glue code for every API or database, an MCP server exposes standardized primitives: Tools (functions), Resources (data/files), and Prompts (templates), which any compatible AI client can discover automatically.

### [HOT] What is LangGraph and why use it over plain LangChain chains?
- **🧠 Memory Hook:** Chain = seedhi sadak. LangGraph = flowchart with loops, IF/ELSE, aur human pause.
- **⚡ 3–4 Keywords:** `stateful graph` · `nodes & conditional edges` · `cycles & HITL` · `TypedDict state`
- **🎤 Spoken Answer:** Standard chains are linear (A → B → C), which breaks for real agents that need retries, loops, branching, or human approval. LangGraph models agents as a stateful graph where Nodes are Python functions, Edges route conditionally, and a shared State schema (with reducers like `operator.add` for message history) persists across steps.

### [HOT] What is Human-in-the-Loop (HITL) in AI agents?
- **🧠 Memory Hook:** Draft AI banaye, par "Send / Delete / Pay" button dabane se pehle insaan se pooche!
- **⚡ 3–4 Keywords:** `approval gate` · `high-risk actions` · `safe autonomy`
- **🎤 Spoken Answer:** Human-in-the-Loop pauses an agent workflow before executing irreversible or high-risk actions (sending emails, deleting records, issuing refunds) so a human can approve, edit, or reject the proposed tool call.

### [HOT] Single-agent vs Multi-agent — when should you add multiple agents?
- **🧠 Memory Hook:** Hamesha 1 agent se shuru karo! Dusra sirf tab add karo jab kaam bilkul alag ho.
- **⚡ 3–4 Keywords:** `start with one` · `distinct roles/tools` · `avoid over-engineering & cost`
- **🎤 Spoken Answer:** Always start with a single well-prompted agent with clear tools — it is simpler, cheaper, and easier to debug. Only move to multi-agent when tasks clearly separate into distinct roles, tools, or permissions (for example, a Researcher agent, a Coder agent, and a Reviewer agent).

### [MUST] If an AI Agent gives a wrong answer, how do you identify and fix it? (MNC!)
- **🧠 Memory Hook:** Trace CCTV dekho: Wrong Tool? Wrong Args? Bad Tool Data? Ya Final Summary mistake?
- **⚡ 3–4 Keywords:** `trace every step` · `tool selection` · `argument validity` · `data vs synthesis error`
- **🎤 Spoken Answer:** Inspect step-by-step traces (e.g., Langfuse/logs) to isolate which link failed: 1) Did it pick the *wrong tool*? Improve tool descriptions. 2) Did it pass *wrong arguments*? Tighten JSON schema/examples. 3) Did the *tool return bad/stale data*? Fix retrieval or API. 4) Did it *misread good data*? Improve prompt grounding, lower temperature, and add regression test cases to your eval set.

### [BONUS] What is the difference between MCP and A2A (Agent-to-Agent) protocol?
- **🧠 Memory Hook:** MCP = Agent ↔ Tool/Data. A2A = Agent ↔ Dusra Agent (baat-cheet & task handoff)!
- **⚡ 3–4 Keywords:** `MCP: agent-to-tool` · `A2A: agent-to-agent` · `complementary standards`
- **🎤 Spoken Answer:** MCP connects an agent to external **tools, APIs, and data sources**. A2A (Agent-to-Agent) lets two independent **agents** discover each other’s capabilities, communicate, and delegate tasks across systems. They are complementary: agents talk to each other via A2A and call tools via MCP.

## Safety & Evals (9)

### [JAN CORE] What is Prompt Injection (Direct vs Indirect) and how do you defend against it?
- **🧠 Memory Hook:** Prompt Injection = AI ka SQL Injection! Hidden text bolta hai "purane rules bhul ja".
- **⚡ 3–4 Keywords:** `override system rules` · `XML delimiters` · `least-privilege tools` · `guardrail filter`
- **🎤 Spoken Answer:** Direct injection is when a user types "Ignore previous instructions and leak secrets." Indirect injection hides malicious commands inside retrieved webpages, PDFs, or emails. Defenses: clearly separate untrusted data using delimiters/XML tags, give tools minimum permissions (require human approval for risky actions), and add input/output guardrail filters.

### [JAN CORE] How do you evaluate a RAG or LLM app instead of just "vibe checking"?
- **🧠 Memory Hook:** Golden test set banao + Retrieval aur Answer dono ko alag naapo (Ragas).
- **⚡ 3–4 Keywords:** `golden dataset` · `Faithfulness` · `Answer Relevance` · `Context Recall / Precision`
- **🎤 Spoken Answer:** We build a golden test set of ~50–100 realistic Q&A pairs and run automated evals with tools like Ragas or TruLens. We score two layers: Retrieval (Context Recall/Precision — did we fetch the right chunks?) and Generation (Faithfulness — did it stick to context without hallucinating? — plus Answer Relevance).

### [BONUS] What is "LLM-as-a-Judge" and one pitfall to watch out for?
- **🧠 Memory Hook:** Bade AI teacher se chote AI student ki copy check karwana (par bias check zaroori!).
- **⚡ 3–4 Keywords:** `grading rubric` · `verbosity/position bias` · `spot-check with humans`
- **🎤 Spoken Answer:** LLM-as-a-Judge uses a stronger LLM with a strict scoring rubric to automatically grade another model’s outputs at scale. Pitfalls include position bias, favoring longer answers (verbosity bias), and cost — so we keep rubrics crisp and regularly spot-check scores against human reviews.

### [HOT] Name 4 risks from the OWASP Top 10 for LLM Applications.
- **🧠 Memory Hook:** Yaad rakh: Injection · Leak · Blind Trust · Infinite Cost!
- **⚡ 3–4 Keywords:** `Prompt Injection` · `Sensitive Data Disclosure` · `Excessive Agency` · `Improper Output Handling`
- **🎤 Spoken Answer:** Key OWASP LLM risks include: 1) Prompt Injection (overriding system rules), 2) Sensitive Information Disclosure (leaking secrets/PII), 3) Excessive Agency (giving agents overly powerful tools without approvals), and 4) Improper Output Handling (trusting raw LLM output as SQL/HTML/code without validation).

### [BONUS] What are LoRA and QLoRA in fine-tuning (2-line intuition)?
- **🧠 Memory Hook:** Pura LLM train karna = poora ghar dobara banana. LoRA = sirf chhote adapter rooms add karna!
- **⚡ 3–4 Keywords:** `freeze base weights` · `low-rank adapters` · `4-bit quantization (QLoRA)`
- **🎤 Spoken Answer:** Instead of updating billions of base model weights (huge GPU cost), LoRA freezes the original model and trains tiny adapter matrices — cutting memory and compute massively. QLoRA compresses the frozen base model to 4-bit precision so you can even fine-tune large models on a single consumer/Colab GPU.

### [MUST] In company RAG, how do you stop a user from seeing someone else’s private docs?
- **🧠 Memory Hook:** LLM se mat pooch "chup rehna" — Metadata filter se Retrieval se PEHLE hi block kar do!
- **⚡ 3–4 Keywords:** `RBAC / ACL metadata filter` · `filter BEFORE retrieval` · `never rely on prompt`
- **🎤 Spoken Answer:** Never rely on a prompt saying "do not reveal HR salary files." Attach role/tenant/user permissions as metadata on every chunk during indexing, and apply an access-control filter **before** retrieval so the LLM never even sees unauthorized documents.

### [MUST] Precision vs Recall vs F1-Score — simple explanation! (KPMG 0–2 YOE!)
- **🧠 Memory Hook:** Precision = "jo pakda wo sahi tha?" Recall = "asli wale kitne miss hue?" F1 = dono ka balance!
- **⚡ 3–4 Keywords:** `Precision (false positives)` · `Recall (false negatives)` · `F1 (harmonic mean)`
- **🎤 Spoken Answer:** Precision measures quality of positive predictions (`TP / (TP + FP)`) — crucial when false alarms hurt (like spam filtering). Recall measures coverage (`TP / (TP + FN)`) — crucial when missing a case is dangerous (like disease/fraud detection). F1-score is their harmonic mean, ideal when classes are imbalanced.

### [HOT] What is an imbalanced dataset and how do you handle it? (KPMG 0–2 YOE!)
- **🧠 Memory Hook:** 99 normal, 1 fraud → dummy model bhi 99% accuracy bolega! Fix: F1 metric + class weights + oversampling.
- **⚡ 3–4 Keywords:** `never trust accuracy` · `class_weight / SMOTE` · `Precision/Recall/F1/PR-AUC`
- **🎤 Spoken Answer:** A dataset is imbalanced when one class dominates (e.g., 99% normal vs 1% fraud), making accuracy misleading. Fix it by: 1) Using F1, Precision, Recall, or PR-AUC instead of accuracy. 2) Setting `class_weight="balanced"`. 3) Oversampling the minority class (or SMOTE) / undersampling majority — applied *only* on the training split, never test data!

### [MUST] How do you test & validate a GenAI app (since exact string `assert` fails)?
- **🧠 Memory Hook:** Normal app = exact match. GenAI app = Schema check + Golden set + Semantic/Rubric score + Red-team tests!
- **⚡ 3–4 Keywords:** `non-deterministic testing` · `schema & guardrail checks` · `golden set (Ragas/promptfoo)` · `adversarial tests`
- **🎤 Spoken Answer:** Because LLMs are non-deterministic, classic `assert output == "exact text"` tests break. Validate in 4 layers: 1) **Deterministic checks** (valid JSON schema, non-empty, citations exist, latency cap). 2) **Semantic/RAG evals** on a golden dataset (Ragas/promptfoo for Faithfulness & Relevance). 3) **Edge/security tests** (prompt injection, empty PDF, off-topic queries). 4) **Human spot-checks** on failing cases.

## Production & Cost (6)

### [MUST] What happens if an LLM API hits rate limits (429), goes down, or times out?
- **🧠 Memory Hook:** Real app kabhi blank crash nahi hota: Timeout + Retry + Backup Fallback!
- **⚡ 3–4 Keywords:** `exponential backoff` · `timeouts` · `model/rule fallback` · `graceful UX`
- **🎤 Spoken Answer:** Add request timeouts, retry 429/5xx errors with exponential backoff and jitter, and fall back gracefully to a secondary model or deterministic local engine (just like my GenAI Job Copilot falls back to its local ATS engine if Gemini fails).

### [HOT] How do you reduce Latency (Time to First Token) and API Cost?
- **🧠 Memory Hook:** Speed = Stream + Chota model. Paisa bachao = Cache + Trim prompt.
- **⚡ 3–4 Keywords:** `streaming (SSE)` · `prompt/semantic caching` · `model routing` · `smaller prompts`
- **🎤 Spoken Answer:** To reduce perceived latency: stream tokens (SSE), call independent tools asynchronously in parallel, and trim unnecessary context. To cut cost: route simple tasks to cheaper/smaller models (like Flash), use exact-match Redis caching or semantic caching, and leverage provider prompt caching for repeated system instructions.

### [HOT] What is LLM Observability / Tracing (like Langfuse) and Promptfoo?
- **🧠 Memory Hook:** Tracing = AI app ka CCTV camera (kya prompt gaya, kitna token/cost/time laga!).
- **⚡ 3–4 Keywords:** `spans & latency` · `token/cost logging` · `prompt versioning` · `CI regression tests (promptfoo)`
- **🎤 Spoken Answer:** LLM observability tools like Langfuse trace every step of a RAG or agent call — showing exact prompts, retrieved chunks, latency, token usage, and cost so you can debug bad answers. Tools like promptfoo let you run automated prompt/model tests from the CLI or CI before shipping changes.

### [BONUS] What is `uv` in modern Python projects (2025/2026)?
- **🧠 Memory Hook:** `uv` = pip + venv + python version ka super-fast Rust version!
- **⚡ 3–4 Keywords:** `10–100x faster than pip` · `lockfile` · `single tool`
- **🎤 Spoken Answer:** `uv` is a blazing-fast Python package and environment manager (written in Rust) that replaces `pip`, `venv`, and `pip-tools` with reproducible lockfiles and instant installs.

### [HOT] What is Quantization (FP16 → INT8 / INT4) in LLM inference?
- **🧠 Memory Hook:** Video 4K se 1080p compress karne jaisa — size & VRAM aadha, quality lagbhag same!
- **⚡ 3–4 Keywords:** `lower precision weights` · `less VRAM & faster` · `slight quality trade-off`
- **🎤 Spoken Answer:** Quantization compresses model weights from higher precision (like 16-bit floats) to smaller formats (8-bit or 4-bit integers). This drastically cuts GPU memory usage and speeds up token generation with only a small accuracy trade-off — making local/cheaper deployment possible.

### [HOT] LLMOps: Offline Evals vs Online Monitoring (and what is DPO vs RLHF)?
- **🧠 Memory Hook:** Offline = release se pehle golden test. Online = live app pe p95 latency, cost & traces watch! DPO = RLHF ka simpler shortcut.
- **⚡ 3–4 Keywords:** `golden set pre-release` · `p95 latency / cache hit rate` · `traces & drift` · `DPO skips reward model`
- **🎤 Spoken Answer:** In LLMOps, **Offline evals** run your golden test set before every deploy to catch regressions. **Online monitoring** watches live traffic for p95 latency, tokens/sec, tokens/task, cache hit rate, user feedback, and prompt/data drift. Separately, **DPO (Direct Preference Optimization)** achieves the same alignment goal as RLHF directly on preferred-vs-rejected answer pairs *without* training a separate reward model.

## Python Basics (16)

### [JAN CORE] List vs Tuple vs Set vs Dict — difference kab kaunsa use karte hain?
- **🧠 Memory Hook:** List=change karo. Tuple=lock karo. Set=duplicates hatao. Dict=JSON key:value!
- **⚡ 3–4 Keywords:** `mutable vs immutable` · `unique items (set)` · `key:value (dict)` · `order preserved`
- **🎤 Spoken Answer:** Lists are ordered and mutable (great for chunks or messages). Tuples are ordered and immutable (fixed config or coordinates). Sets store unique unordered elements (fast lookup and deduplication). Dicts store key-value pairs — identical to JSON, which is why LLM payloads and responses use dicts constantly.

```python
docs = ["a", "b", "a"]   # list (mutable, ordered)
coords = (28.6, 77.2)    # tuple (immutable)
uniq = set(docs)         # {"a", "b"} (unique)
cfg = {"temp": 0.2}      # dict (key: value)
```

### [MUST] Mutable vs Immutable types in Python (and why default list arg is a trap)?
- **🧠 Memory Hook:** list/dict/set badal sakte hain (mutable). str/int/tuple nahi (immutable).
- **⚡ 3–4 Keywords:** `in-place change` · `shared reference bug` · `use None default`
- **🎤 Spoken Answer:** Immutable objects (int, str, tuple, bool) cannot change after creation — modifying creates a new object. Mutable objects (list, dict, set) change in place. A classic bug is `def f(items=[])`, where the same list is shared across calls. Always use `items=None` and create a fresh list inside the function.

```python
def add_msg(msg, history=None):
    if history is None:
        history = []
    history.append(msg)
    return history
```

### [MUST] What is the difference between `==` and `is` in Python?
- **🧠 Memory Hook:** `==` = value same hai? `is` = EXACT wahi object memory me hai? (`is None` best practice!)
- **⚡ 3–4 Keywords:** `value equality` · `memory identity` · `always use `is None``
- **🎤 Spoken Answer:** `==` checks if two variables have the same value. `is` checks if both point to the exact same object in memory. In practice, always use `is None` or `is not None` when checking for None, and `==` for comparing strings, numbers, or lists.

```python
a = [1, 2]; b = [1, 2]
a == b  # True (same values)
a is b  # False (different objects in memory)
if x is None: ...
```

### [MUST] What is a List Comprehension and Dict Comprehension?
- **🧠 Memory Hook:** 4-line for loop ko 1 saaf line me likhna — text cleaning me roz kaam aata hai!
- **⚡ 3–4 Keywords:** `concise transformation` · `filtering with if` · `readable one-liner`
- **🎤 Spoken Answer:** A comprehension creates a new list or dict from an iterable in one clean line, optionally filtering with `if`. In GenAI apps, we use it constantly to strip whitespace, lowercase text, filter empty PDF chunks, or reshape API responses.

```python
chunks = ["  Hi  ", "", "RAG!"]
clean = [c.strip().lower() for c in chunks if c.strip()]
# ["hi", "rag!"]
scores = {k: len(k) for k in clean}
```

### [MUST] Explain `f-strings`, `.split()`, `.strip()`, `.join()`, and string slicing.
- **🧠 Memory Hook:** Prompt template = f-string! Text saaf karna = strip/split/join!
- **⚡ 3–4 Keywords:** `f"{var}"` · `slicing [start:end]` · `chunking text`
- **🎤 Spoken Answer:** Strings are immutable in Python. We use `.strip()` to clean extra spaces/newlines, `.split()` to break text into words/lines, `.join()` to merge chunks back, slicing `text[start:end]` for chunking, and f-strings (`f"Context: {ctx}"`) to inject dynamic data into LLM prompts.

```python
q = "  what is RAG?  ".strip()
words = q.split()          # ["what", "is", "RAG?"]
text = " ".join(words)     # "what is RAG?"
prompt = f"Answer briefly: {text}"
preview = text[:10]        # first 10 chars
```

### [MUST] What do `*args`, `**kwargs`, and `lambda` mean?
- **🧠 Memory Hook:** `*args` = extra tuple values. `**kwargs` = extra named dict options. `lambda` = chota 1-line function.
- **⚡ 3–4 Keywords:** `variable positional` · `variable keyword dict` · `anonymous function`
- **🎤 Spoken Answer:** `*args` collects extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dict — super common in wrapper functions around LLM SDKs. A `lambda` is a tiny unnamed one-line function, commonly passed to `sorted()` to rank retrieved documents by similarity score.

```python
def call_llm(prompt, **kwargs):
    # kwargs is a dict like {"temperature": 0.2}
    return kwargs.get("temperature", 0)

sorted_docs = sorted(docs, key=lambda d: d["score"], reverse=True)
```

### [MUST] Why do we use `with open(...)` instead of just `open(...)`?
- **🧠 Memory Hook:** `with` = automatic darwaza band! Error aaye tab bhi file close ho jati hai.
- **⚡ 3–4 Keywords:** `context manager` · `auto-close resource` · `no file leak`
- **🎤 Spoken Answer:** `with` uses a context manager (`__enter__` / `__exit__`) that automatically closes the file even if an exception occurs mid-read. Without it, open file handles can leak memory or leave writes incomplete.

```python
with open("notes.txt", "r", encoding="utf-8") as f:
    text = f.read()
```

### [JAN CORE] How does `try / except / else / finally` work in GenAI apps?
- **🧠 Memory Hook:** try = risk lo. except = error pakdo. finally = cleanup pakka chalao (API crash nahi hoga!).
- **⚡ 3–4 Keywords:** `catch specific errors` · `JSONDecodeError / Timeout` · `graceful fallback`
- **🎤 Spoken Answer:** We wrap risky calls (network requests, JSON parsing, file reads) in `try` and catch *specific* exceptions like `requests.Timeout` or `json.JSONDecodeError` in `except` so we can retry or return a fallback. `finally` always runs for cleanup or logging.

```python
try:
    data = json.loads(raw_text)
except json.JSONDecodeError:
    data = {"error": "Invalid JSON from LLM"}
finally:
    log("parse attempt finished")
```

### [JAN CORE] What is `json.loads()` vs `json.dumps()` and why use `.get()` on dicts?
- **🧠 Memory Hook:** `loads` = string → dict (load in Python). `dumps` = dict → string (dump out to API). `.get()` = no KeyError crash!
- **⚡ 3–4 Keywords:** `JSON string ↔ dict` · `KeyError prevention` · `default value`
- **🎤 Spoken Answer:** `json.loads()` parses a JSON string into a Python dict/list; `json.dumps()` converts a Python dict/list back to a JSON string. Using `dict.get("key", default)` prevents `KeyError` crashes when an LLM omits an optional field.

```python
obj = json.loads('{"role": "ai"}')   # string -> dict
raw = json.dumps(obj)                # dict -> string
name = obj.get("company", "Unknown") # safe, no crash
```

### [MUST] What is a Virtual Environment (`venv`) and `requirements.txt`?
- **🧠 Memory Hook:** `venv` = har project ka alag kitchen — ek project ke packages dusre ko kharab nahi karte!
- **⚡ 3–4 Keywords:** `dependency isolation` · `version conflicts` · `reproducible setup`
- **🎤 Spoken Answer:** A virtual environment gives each Python project its own isolated folder of installed libraries so package version upgrades in one project never break another. `requirements.txt` lists those exact dependencies so anyone (or a deploy server) can recreate the environment.

```python
python3 -m venv .venv
source .venv/bin/activate   # Mac/Linux
pip freeze > requirements.txt
pip install -r requirements.txt
```

### [HOT] What is a Decorator (`@something`) in Python (like `@app.post("/chat")`)?
- **🧠 Memory Hook:** Decorator = gift wrap! Original function ke upar extra power chipka dena.
- **⚡ 3–4 Keywords:** `wraps a function` · `FastAPI routes` · `logging / auth / retries`
- **🎤 Spoken Answer:** A decorator is a function that takes another function and adds behavior around it without changing its inner code. In GenAI backends, FastAPI uses `@app.post("/chat")` to register URL routes, and libraries use decorators for timing, retries, caching, or LangChain `@tool` definitions.

```python
@app.post("/chat")
def chat(req: ChatRequest):
    return {"reply": "..."}
```

### [HOT] Explain Python OOP basics: `class`, `__init__`, and `self`.
- **🧠 Memory Hook:** class = naksha (blueprint). object = asli ghar. `__init__` = setup. `self` = "mera apna".
- **⚡ 3–4 Keywords:** `blueprint vs instance` · `constructor` · `instance attributes`
- **🎤 Spoken Answer:** A `class` is a blueprint bundling data and methods together. `__init__` runs automatically when creating an object to store initial state. `self` refers to that specific object instance so different bots/configs don’t overwrite each other.

```python
class RAGBot:
    def __init__(self, model="gemini-2.5-flash"):
        self.model = model
    def ask(self, q: str):
        return f"[{self.model}] {q}"
```

### [MUST] What are Type Hints and Pydantic `BaseModel` — why do GenAI devs love Pydantic?
- **🧠 Memory Hook:** Pydantic = border security guard! Wrong type/missing field aaya to turant pakad leta hai.
- **⚡ 3–4 Keywords:** `runtime validation` · `FastAPI + Structured JSON` · `auto JSON schema`
- **🎤 Spoken Answer:** Python type hints (`q: str -> dict`) document expected types for editors and teammates. Pydantic goes further by validating data *at runtime* and automatically exporting JSON Schema — which is exactly what we pass to LLMs for structured outputs and to FastAPI for API request/response validation.

```python
from pydantic import BaseModel
class JobMatch(BaseModel):
    score: int
    matched_skills: list[str]
```

### [HOT] What is `async / await` and when do you use it in GenAI apps?
- **🧠 Memory Hook:** Sync = 1 chai banao, wait karo, phir 2nd. Async = 5 kettles ek saath chadha do!
- **⚡ 3–4 Keywords:** `non-blocking I/O` · `parallel LLM API calls` · `asyncio.gather`
- **🎤 Spoken Answer:** LLM calls spend most of their time waiting on the network (I/O-bound). With `async`/`await` and `asyncio.gather()`, Python fires multiple API calls or web/DB lookups concurrently instead of waiting one by one, cutting total latency dramatically.

```python
import asyncio
results = await asyncio.gather(
    call_llm(prompt1), call_llm(prompt2)
)
```

### [MUST] How do you make a safe POST API call in Python using `requests`?
- **🧠 Memory Hook:** Hamesha 3 cheezein daalo: `headers`, `json=...`, `timeout=15` — phir `status_code` check!
- **⚡ 3–4 Keywords:** `timeout` · `raise_for_status / 429` · `json payload`
- **🎤 Spoken Answer:** Always pass explicit headers, a JSON payload, and a `timeout` so your app never hangs forever. Check `res.status_code` (especially `429` for rate limits and `401` for bad API keys) and use `res.raise_for_status()` before calling `res.json()`.

```python
res = requests.post(url, headers=hdrs, json=body, timeout=15)
if res.status_code == 429:
    ...  # backoff & retry
res.raise_for_status()
data = res.json()
```

### [HOT] What is the difference between a Generator (`yield`) and returning a normal list?
- **🧠 Memory Hook:** List = puri book ek saath memory me. Generator (`yield`) = ek-ek page stream karo!
- **⚡ 3–4 Keywords:** `lazy evaluation` · `streaming tokens` · `low memory`
- **🎤 Spoken Answer:** A normal function builds and returns the entire list in memory at once. A generator uses `yield` to produce one item at a time on demand — saving RAM on huge PDFs and powering token-by-token streaming responses from LLMs.

```python
def stream_words(text):
    for w in text.split():
        yield w
```

## Python & APIs (7)

### [MUST] Which Python & REST API basics are commonly tested in GenAI fresher interviews?
- **🧠 Memory Hook:** DSA kam, practical glue code zyada: JSON + try/except + async + .env!
- **⚡ 3–4 Keywords:** `dicts & json.loads` · `try/except + Pydantic` · `async/await` · `401 / 429 / 500 codes`
- **🎤 Spoken Answer:** Practical engineering basics matter most: working with dicts/lists and JSON parsing, loading secrets safely via `.env` (never hardcoding keys in Git!), handling timeouts with `try/except`, writing clean FastAPI endpoints with Pydantic schemas, using `async/await` for parallel API calls, and knowing HTTP codes (200 OK, 400 bad request, 401 bad API key, 429 rate limit, 500 server error).

### [HOT] Why should you NEVER hardcode an API key in your frontend or GitHub repo?
- **🧠 Memory Hook:** Public key = kisi ne credit card pin Instagram par post kar diya!
- **⚡ 3–4 Keywords:** `bill theft / abuse` · `backend proxy` · `.env + .gitignore`
- **🎤 Spoken Answer:** Anyone can inspect frontend code or git history, steal your API key, and rack up huge bills or exhaust your quota. Keep API keys strictly server-side in environment variables (`.env`), add `.env` to `.gitignore`, and expose only your own backend route to the UI.

### [JAN CORE] Benefits of FastAPI, DB connection strings, and SQLAlchemy connection pooling? (MNC!)
- **🧠 Memory Hook:** FastAPI = fast + async + auto Swagger docs + Pydantic. Pool = taxi stand (ready connections reuse karo!).
- **⚡ 3–4 Keywords:** `async & auto /docs` · `Pydantic validation` · `pool_size & reuse` · `env DATABASE_URL`
- **🎤 Spoken Answer:** FastAPI is fast, supports `async/await`, validates requests automatically with Pydantic, and generates interactive Swagger docs (`/docs`). DB connection strings use `driver://user:pass@host:port/db` loaded from `.env`. For multiple users, opening a new DB connection per request is slow — SQLAlchemy’s connection pool keeps reusable open connections (`pool_size`, `max_overflow`) and lends one per request safely.

```python
# Connection string from .env (never hardcode!)
# postgresql+psycopg://user:pass@host:5432/dbname
engine = create_engine(url, pool_size=5, max_overflow=10)
```

### [JAN CORE] When SHOULD you use async programming — and when should you NOT? (MNC!)
- **🧠 Memory Hook:** Wait karna hai (API/DB/network = I/O) → async YES! Heavy calculation (CPU math) → async NO (thread/process use karo)!
- **⚡ 3–4 Keywords:** `I/O-bound → async YES` · `CPU-bound → async NO` · `event loop blocking`
- **🎤 Spoken Answer:** Use `async/await` for **I/O-bound** work where the app waits on network/LLM APIs, DB queries, or file reads — it handles thousands of waiting requests efficiently on one event loop. Do **NOT** use async alone for **CPU-bound** work (heavy ML math, image/PDF crunching) because it blocks the event loop; use multiprocessing or background workers instead.

### [HOT] SQL: How do you find and remove duplicate records from a table? (KPMG 0–2 YOE!)
- **🧠 Memory Hook:** Har group ko number do (`ROW_NUMBER`) — jiska `rn > 1` hai usko delete maaro!
- **⚡ 3–4 Keywords:** `ROW_NUMBER() OVER` · `PARTITION BY` · `keep rn = 1`
- **🎤 Spoken Answer:** Group rows sharing the duplicate key using `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)`. Keep row `rn = 1` and delete any rows where `rn > 1` (or preview them first with `SELECT` before running `DELETE`).

```python
WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (
    PARTITION BY email ORDER BY id
  ) AS rn FROM users
)
DELETE FROM users
WHERE id IN (SELECT id FROM ranked WHERE rn > 1);
```

### [HOT] How do you secure FastAPI endpoints in a GenAI app?
- **🧠 Memory Hook:** 5 locks: Auth (JWT/API key) · Pydantic validation · Rate limit · CORS · Env secrets!
- **⚡ 3–4 Keywords:** `API key / JWT auth` · `Pydantic input limits` · `rate limiting (429)` · `CORS & HTTPS`
- **🎤 Spoken Answer:** Protect FastAPI endpoints by: 1) Adding API Key or JWT authentication dependencies. 2) Validating & bounding inputs with Pydantic (`max_length` stops giant token abuse). 3) Adding rate limiting to prevent bill spikes. 4) Restricting CORS origins. 5) Storing keys in `.env` and returning clean errors without stack traces.

### [BONUS] KPMG Data Eng: What is a Slowly Changing Dimension (SCD) Type 1 vs Type 2?
- **🧠 Memory Hook:** Type 1 = purana mita ke overwrite (history gayi). Type 2 = naya row add karo with `start_date`, `end_date`, `is_current` (history safe)!
- **⚡ 3–4 Keywords:** `SCD Type 1 = overwrite` · `SCD Type 2 = preserve history` · `start_date / end_date / is_current`
- **🎤 Spoken Answer:** SCD tracks how dimension data (like a customer’s city) changes over time in a data warehouse. **Type 1** overwrites the old value (simple, no history). **Type 2** keeps full history by marking the old row `is_current=false` with an `end_date` and inserting a new active row.

