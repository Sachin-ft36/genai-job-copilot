# 🎯 January Interview — ZERO-OVERWHELM CORE (Only What 100% Comes!)

> **Rule:** Baaki sab (88 Q&As, 47 videos, 13 code tasks) **job lagne ke baad** karna. January ke liye sirf ye **24 Q&As + 5 Python Tasks + 10 Short Videos (~4 hrs total)** khatam kar!

## 1. Top 10 Short Videos / Docs (~4 Hours Total)

- **Try/Except Blocks for Error Handling (Corey Schafer)** — Watch (15 min) (https://www.youtube.com/watch?v=NIWwJbo-9_8)
- **Python Requests Tutorial: GET, POST, JSON (Corey Schafer)** — Watch + code along (https://www.youtube.com/watch?v=tb8gHvYlCFs)
- **Cosine Similarity, Clearly Explained!!! (StatQuest)** — Watch once (https://www.youtube.com/watch?v=e9U0QAFbfLI)
- **OpenAI Tokenizer (Interactive Tool)** — Test 5 prompts (5 min) (https://platform.openai.com/tokenizer)
- **ChatGPT Prompt Engineering for Developers (DeepLearning.AI)** — Complete in 1 sitting (https://www.deeplearning.ai/courses/chatgpt-prompt-eng)
- **FastAPI Tutorial: Build a REST API in 15 Min (pixegami)** — Watch + build /summarize (https://www.youtube.com/watch?v=iWS9ogMPOI0)
- **What Is a Prompt Injection Attack? (IBM Technology)** — Watch before interview (https://www.youtube.com/watch?v=jrHRe9lSqqA)
- **What is RAG? (IBM Technology)** — Watch twice! (https://www.youtube.com/watch?v=T-D1OfcDW1M)
- **Vector Databases Simply Explained (AssemblyAI · 4 min)** — Watch (4 min) (https://www.youtube.com/watch?v=dN0lsF2cvm4)
- **What are AI Agents? (IBM Technology)** — Watch (10 min) (https://www.youtube.com/watch?v=F8NKVhkZZWI)

## 2. 24 Guaranteed Interview Q&As (Hook + 3 Keywords)

### You have a 2-year gap after college and a distance degree. Why should we hire you?
- **🧠 Hook:** Sach bolo + 5 sec me project par mud jao (Gap = 1 line, Proof = 90%).
- **⚡ Keywords:** `honest` · `independent learner` · `3 live projects` · `demo right now`
- **🎤 Answer:** After completing my degree through distance education, I handled personal responsibilities and used recent months to transition seriously into Python and Generative AI. Instead of just watching videos, I built working projects — including a RAG PDF assistant and this AI job-matching copilot. Because I learned independently, I ramp up fast and can walk you through my code or demo them live right now.

### Tell me about yourself (60-second fresher intro).
- **🧠 Hook:** Formula: Present Skill → 2 Projects → What I want here.
- **⚡ Keywords:** `GenAI fresher` · `Python & LLM APIs` · `RAG + JSON app` · `ready from day 1`
- **🎤 Answer:** I am a Generative AI fresher focused on building practical LLM-powered apps using Python, Gemini/OpenAI APIs, RAG pipelines, and structured JSON outputs. Recently I built DocuMind, a chat-with-PDF RAG app with grounding citations, and GenAI Job Copilot, which matches JDs to skills using structured LLM prompts with an offline fallback. I am looking for an intern or fresher role where I can ship real features and learn from a fast team.

### Walk me through your best GenAI project and one bug you fixed.
- **🧠 Hook:** Story = Problem → Flow → Ek Bug → Fix.
- **⚡ Keywords:** `problem` · `chunking/grounding` · `hallucination bug` · `threshold fix`
- **🎤 Answer:** In DocuMind, users upload PDFs and ask questions. Flow is PDF → chunking → embeddings → FAISS vector search → grounded Gemini prompt → cited answer. One bug I hit: when a question was NOT in the PDF, the model still guessed confidently. I fixed it by adding a similarity score threshold plus a strict system prompt to say "Not found in document" when context is weak.

### What is a token? Roughly how many words is 100 tokens?
- **🧠 Hook:** 1 token ≈ ¾ word (4 letters). Billing & limit dono token me hota hai.
- **⚡ Keywords:** `sub-word chunk` · `0.75 words` · `cost & context limit`
- **🎤 Answer:** A token is a piece of text — a word, sub-word, or punctuation — that the model actually reads and outputs. As a rough rule, 100 tokens is about 75 English words (1 token ≈ 4 characters). APIs charge and enforce limits based on tokens.

### What is a Context Window, and what happens if you exceed it?
- **🧠 Hook:** RAM ki tarah short-term memory — full hua to purani baat bhul jayega ya error dega.
- **⚡ Keywords:** `input + output limit` · `truncation / error` · `sliding window / summary / RAG`
- **🎤 Answer:** The context window is the maximum total tokens (input prompt + conversation history + output) an LLM can see in one call. If you exceed it, the API throws an error or truncates older tokens, losing memory. We fix this using sliding windows, conversation summarization, or RAG.

### Explain Temperature vs Top-p vs Top-k.
- **🧠 Hook:** Temp = Mood Swing slider (0=robot, 1=poet). Top-p = Smart shortlist. Top-k = Fixed count shortlist.
- **⚡ Keywords:** `randomness` · `0 = deterministic` · `cumulative probability (p)` · `top k tokens`
- **🎤 Answer:** All three control output randomness. Temperature scales probabilities — 0 makes answers factual and repeatable (great for RAG/JSON), while higher values increase creativity. Top-p (nucleus sampling) picks from the smallest set of top tokens summing to probability p (like 0.9). Top-k simply picks from the fixed k most likely next tokens. Usually change either temperature OR top-p, not both.

### Zero-shot vs Few-shot vs Chain-of-Thought (CoT) prompting?
- **🧠 Hook:** Zero = seedha order. Few = 2 example dikha ke order. CoT = "step-by-step soch ke bol".
- **⚡ Keywords:** `no examples` · `2–3 input/output examples` · `step-by-step reasoning`
- **🎤 Answer:** Zero-shot gives only instructions with no examples. Few-shot gives 2–3 example input/output pairs so the model learns the exact format or classification style. Chain-of-Thought asks the model to break down reasoning step by step, which greatly reduces mistakes on math, logic, and multi-step tasks.

### What are Hallucinations and 4 practical ways to reduce them?
- **🧠 Hook:** Hallucination = Confidence ke saath jhooth bolna. Fix: Notes do, Temp 0 karo, Proof maango.
- **⚡ Keywords:** `confident wrong output` · `RAG grounding` · `low temperature` · `citations + threshold`
- **🎤 Answer:** Hallucinations happen when an LLM generates plausible-sounding but factually wrong or unsupported output. To reduce them: 1) Ground answers with RAG and tell it "Answer ONLY from context, else say I don’t know." 2) Set temperature to 0–0.2. 3) Require citations/quotes. 4) Use structured JSON validation and similarity thresholds before answering.

### Explain a complete end-to-end RAG pipeline (and where it usually breaks).
- **🧠 Hook:** Open-Book Exam! Pehle book me page dhoondo (Retrieve), phir padh ke likho (Generate).
- **⚡ Keywords:** `Chunk → Embed → Vector DB` · `Retrieve → Rerank → Prompt` · `breaks at bad chunking`
- **🎤 Answer:** RAG adds private or fresh data at query time so the LLM doesn’t rely only on training memory. Offline pipeline: Load docs → Chunk with overlap → Convert to embeddings → Store in Vector DB. Online pipeline: Embed query → Hybrid/vector search top-k → Rerank top 3–5 → Inject into grounded prompt → LLM answers with citations. It usually breaks at bad chunking, missing exact keywords, or weak grounding.

### What are Embeddings and Cosine Similarity?
- **🧠 Hook:** Words ko GPS coordinates bana dena — close matlab similar meaning!
- **⚡ Keywords:** `numeric vectors` · `semantic meaning` · `angle between vectors (0 to 1)`
- **🎤 Answer:** Embeddings convert text into numeric vectors so sentences with similar meaning sit close together in vector space (e.g., "car" near "automobile"). Cosine similarity measures the angle between two vectors — closer to 1 means higher semantic similarity regardless of sentence length.

### How do you choose Chunk Size and Chunk Overlap?
- **🧠 Hook:** Zyada chota = sentence toota. Zyada bada = kachra bhar gaya. Overlap = fevicol.
- **⚡ Keywords:** `500–800 tokens/chars` · `10–15% overlap` · `respect headings/paragraphs`
- **🎤 Answer:** Chunks too small lose context; chunks too large pull noisy irrelevant text and waste tokens. A practical starting point is ~500–800 characters/tokens with 10–15% overlap so sentences aren’t cut abruptly at boundaries, and splitting by headings or paragraphs first.

### RAG vs Fine-Tuning — when do you pick which?
- **🧠 Hook:** RAG = Google/Notes (facts badalte hain). Fine-tune = Gym/Muscle memory (style/format).
- **⚡ Keywords:** `fresh/private facts → RAG` · `citations → RAG` · `tone/style/format → fine-tune`
- **🎤 Answer:** Use RAG when knowledge changes frequently, comes from private docs, or needs source citations — it is cheaper and updates instantly. Use fine-tuning to teach a stable behavior, tone, niche format, or domain jargon into model weights. Always follow: Prompting first → RAG second → Fine-tuning last.

### What is Hybrid Search and why is Vector Search alone not enough?
- **🧠 Hook:** Vector = bhav samajhta hai. BM25 = exact spelling/error code pakadta hai. Dono milao = Hybrid.
- **⚡ Keywords:** `dense (vector) + sparse (BM25)` · `SKU/error codes` · `RRF (Reciprocal Rank Fusion)`
- **🎤 Answer:** Vector search catches meaning ("system crashed" ≈ "kernel panic") but often misses exact strings like SKU IDs, names, or `ERR-404`. Hybrid search combines dense vector search with keyword search (BM25), then merges both ranked lists using Reciprocal Rank Fusion (RRF) for better recall.

### Scenario: Your RAG returns irrelevant chunks. How do you debug it?
- **🧠 Hook:** Model ko mat daanto — PEHLE Retrieval inspect karo! (Chunks → Hybrid → Rerank).
- **⚡ Keywords:** `check retrieval first` · `inspect raw chunks` · `fix chunking` · `hybrid + reranker`
- **🎤 Answer:** Always debug retrieval *before* blaming the LLM. First inspect the exact chunks returned: are they broken mid-sentence or missing metadata? Then improve chunk size/overlap, try hybrid search (BM25 + vectors), apply query rewriting, and finally add a cross-encoder reranker.

### How do you guarantee valid JSON / Structured Output from an LLM?
- **🧠 Hook:** Sirf "please JSON do" pe bharosa mat karo — Schema mode + Pydantic + Retry lagao.
- **⚡ Keywords:** `responseSchema / constrained decoding` · `temp 0` · `Pydantic/Zod validation` · `retry fallback`
- **🎤 Answer:** Use native structured output / JSON schema mode (like Gemini responseSchema or OpenAI response_format) which constrains token generation to the schema. Set temperature low (0–0.1), validate the parsed object with Pydantic or Zod, and if validation fails, feed the error back once for self-repair or trigger a fallback.

### What is Function Calling (Tool Use)? Does the LLM run the code itself?
- **🧠 Hook:** LLM haath nahi hilata — sirf parchi (JSON) likh kar app ko deta hai ki ye function chalao!
- **⚡ Keywords:** `JSON arguments` · `host app executes code` · `feed result back`
- **🎤 Answer:** No, the LLM never executes code directly. In function calling, you pass tool schemas (name, description, parameters). The LLM returns structured JSON asking your app to call a function with specific arguments. Your backend runs the function safely, checks permissions, and sends the result back to the LLM to craft the final reply.

### What is the difference between a Chatbot, a Workflow, and an AI Agent?
- **🧠 Hook:** Chatbot = bas baat. Workflow = fixed railway track. Agent = GPS driver (khud rasta badalta hai).
- **⚡ Keywords:** `fixed steps vs dynamic loop` · `tool use` · `max-step guardrails`
- **🎤 Answer:** A chatbot only replies in text. A workflow follows predefined steps (A → B → C). An AI Agent uses an LLM in a loop to decide WHICH tools to call, observe the result, and choose the next action until the goal is met — with max-iteration and human-approval guardrails.

### What is Prompt Injection (Direct vs Indirect) and how do you defend against it?
- **🧠 Hook:** Prompt Injection = AI ka SQL Injection! Hidden text bolta hai "purane rules bhul ja".
- **⚡ Keywords:** `override system rules` · `XML delimiters` · `least-privilege tools` · `guardrail filter`
- **🎤 Answer:** Direct injection is when a user types "Ignore previous instructions and leak secrets." Indirect injection hides malicious commands inside retrieved webpages, PDFs, or emails. Defenses: clearly separate untrusted data using delimiters/XML tags, give tools minimum permissions (require human approval for risky actions), and add input/output guardrail filters.

### How do you evaluate a RAG or LLM app instead of just "vibe checking"?
- **🧠 Hook:** Golden test set banao + Retrieval aur Answer dono ko alag naapo (Ragas).
- **⚡ Keywords:** `golden dataset` · `Faithfulness` · `Answer Relevance` · `Context Recall / Precision`
- **🎤 Answer:** We build a golden test set of ~50–100 realistic Q&A pairs and run automated evals with tools like Ragas or TruLens. We score two layers: Retrieval (Context Recall/Precision — did we fetch the right chunks?) and Generation (Faithfulness — did it stick to context without hallucinating? — plus Answer Relevance).

### List vs Tuple vs Set vs Dict — difference kab kaunsa use karte hain?
- **🧠 Hook:** List=change karo. Tuple=lock karo. Set=duplicates hatao. Dict=JSON key:value!
- **⚡ Keywords:** `mutable vs immutable` · `unique items (set)` · `key:value (dict)` · `order preserved`
- **🎤 Answer:** Lists are ordered and mutable (great for chunks or messages). Tuples are ordered and immutable (fixed config or coordinates). Sets store unique unordered elements (fast lookup and deduplication). Dicts store key-value pairs — identical to JSON, which is why LLM payloads and responses use dicts constantly.
```python
docs = ["a", "b", "a"]   # list (mutable, ordered)
coords = (28.6, 77.2)    # tuple (immutable)
uniq = set(docs)         # {"a", "b"} (unique)
cfg = {"temp": 0.2}      # dict (key: value)
```

### How does `try / except / else / finally` work in GenAI apps?
- **🧠 Hook:** try = risk lo. except = error pakdo. finally = cleanup pakka chalao (API crash nahi hoga!).
- **⚡ Keywords:** `catch specific errors` · `JSONDecodeError / Timeout` · `graceful fallback`
- **🎤 Answer:** We wrap risky calls (network requests, JSON parsing, file reads) in `try` and catch *specific* exceptions like `requests.Timeout` or `json.JSONDecodeError` in `except` so we can retry or return a fallback. `finally` always runs for cleanup or logging.
```python
try:
    data = json.loads(raw_text)
except json.JSONDecodeError:
    data = {"error": "Invalid JSON from LLM"}
finally:
    log("parse attempt finished")
```

### What is `json.loads()` vs `json.dumps()` and why use `.get()` on dicts?
- **🧠 Hook:** `loads` = string → dict (load in Python). `dumps` = dict → string (dump out to API). `.get()` = no KeyError crash!
- **⚡ Keywords:** `JSON string ↔ dict` · `KeyError prevention` · `default value`
- **🎤 Answer:** `json.loads()` parses a JSON string into a Python dict/list; `json.dumps()` converts a Python dict/list back to a JSON string. Using `dict.get("key", default)` prevents `KeyError` crashes when an LLM omits an optional field.
```python
obj = json.loads('{"role": "ai"}')   # string -> dict
raw = json.dumps(obj)                # dict -> string
name = obj.get("company", "Unknown") # safe, no crash
```

### Benefits of FastAPI, DB connection strings, and SQLAlchemy connection pooling? (MNC!)
- **🧠 Hook:** FastAPI = fast + async + auto Swagger docs + Pydantic. Pool = taxi stand (ready connections reuse karo!).
- **⚡ Keywords:** `async & auto /docs` · `Pydantic validation` · `pool_size & reuse` · `env DATABASE_URL`
- **🎤 Answer:** FastAPI is fast, supports `async/await`, validates requests automatically with Pydantic, and generates interactive Swagger docs (`/docs`). DB connection strings use `driver://user:pass@host:port/db` loaded from `.env`. For multiple users, opening a new DB connection per request is slow — SQLAlchemy’s connection pool keeps reusable open connections (`pool_size`, `max_overflow`) and lends one per request safely.
```python
# Connection string from .env (never hardcode!)
# postgresql+psycopg://user:pass@host:5432/dbname
engine = create_engine(url, pool_size=5, max_overflow=10)
```

### When SHOULD you use async programming — and when should you NOT? (MNC!)
- **🧠 Hook:** Wait karna hai (API/DB/network = I/O) → async YES! Heavy calculation (CPU math) → async NO (thread/process use karo)!
- **⚡ Keywords:** `I/O-bound → async YES` · `CPU-bound → async NO` · `event loop blocking`
- **🎤 Answer:** Use `async/await` for **I/O-bound** work where the app waits on network/LLM APIs, DB queries, or file reads — it handles thousands of waiting requests efficiently on one event loop. Do **NOT** use async alone for **CPU-bound** work (heavy ML math, image/PDF crunching) because it blocks the event loop; use multiprocessing or background workers instead.

## 3. Top 5 Python Live-Coding Tasks

### 1. Text Chunker with Overlap (Classic RAG!)
- **🧠 Trick:** Sliding window: `start` ko `chunk_size - overlap` se aage badhao!
```python
def chunk_text(text: str, size: int = 500, overlap: int = 50) -> list[str]:
    if overlap >= size:
        raise ValueError("overlap must be smaller than size")
    chunks = []
    start = 0
    while start < len(text):
        end = start + size
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        start += size - overlap
    return chunks

# Quick test
print(chunk_text("Generative AI RAG pipeline demo", size=12, overlap=3))
```

### 2. Word Frequency Counter (Top-K Keywords)
- **🧠 Trick:** Lowercase karo → `.split()` karo → `dict` ya `Counter` me gino!
```python
from collections import Counter

def top_words(text: str, k: int = 3) -> list[tuple[str, int]]:
    cleaned = [w.strip(".,!?;:").lower() for w in text.split()]
    cleaned = [w for w in cleaned if w]
    counts = Counter(cleaned)
    return counts.most_common(k)

# Quick test
print(top_words("RAG fixes AI hallucinations. RAG uses AI embeddings!", k=3))
```

### 3. Remove Duplicates (Keep Original Order)
- **🧠 Trick:** `seen` set rakho track karne ke liye, `result` list order bachane ke liye!
```python
def dedupe_keep_order(items: list[str]) -> list[str]:
    seen = set()
    result = []
    for item in items:
        key = item.strip().lower()
        if key not in seen:
            seen.add(key)
            result.append(item)
    return result

# Quick test
print(dedupe_keep_order(["Python", "RAG", "python", "FastAPI", "RAG"]))
```

### 4. Safe Nested JSON Parser for LLM Output
- **🧠 Trick:** Code fences saaf karo → `try: json.loads` → safe `.get()` se nikalo!
```python
import json

def parse_match_score(raw: str) -> dict:
    cleaned = raw.strip().removeprefix("```json").removeprefix("```").removesuffix("```").strip()
    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError:
        return {"ok": False, "score": 0, "error": "Invalid JSON"}

    score = data.get("analysis", {}).get("match_score", 0)
    return {"ok": True, "score": score}

# Quick test
print(parse_match_score('```json\n{"analysis": {"match_score": 88}}\n```'))
```

### 13. Even/Odd Split & Prime Check (KPMG 0–2 YOE!)
- **🧠 Trick:** Even = `n % 2 == 0`. Prime = sirf `sqrt(n)` tak divide karke dekho!
```python
import math

def split_even_odd(nums: list[int]) -> tuple[list[int], list[int]]:
    evens = [n for n in nums if n % 2 == 0]
    odds = [n for n in nums if n % 2 != 0]
    return evens, odds

def is_prime(n: int) -> bool:
    if n < 2:
        return False
    for i in range(2, math.isqrt(n) + 1):
        if n % i == 0:
            return False
    return True

print(split_even_odd([1, 2, 3, 4, 5, 6]))
print([(x, is_prime(x)) for x in [1, 2, 9, 13, 17]])
```

