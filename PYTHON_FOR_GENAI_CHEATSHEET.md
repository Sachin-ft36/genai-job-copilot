# Python Live-Coding Cheat Sheet for GenAI Freshers

> Exact 13 five-minute practical Python tasks asked in GenAI fresher/intern interviews. Practice in the app under **Python Lab**!

## [MUST] 1. Text Chunker with Overlap (Classic RAG!)
- **Why asked:** Every RAG fresher interview tests if you understand chunking + overlap in code.
- **Task:** Write `chunk_text(text, size=500, overlap=50)` that splits a long string into overlapping chunks.
- **🧠 Logic Trick:** Sliding window: `start` ko `chunk_size - overlap` se aage badhao!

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

**Line-by-line notes:**
- Guard check `overlap >= size` prevents an infinite loop!
- `text[start:end]` slices each chunk cleanly without crashing if `end > len(text)`.
- `start += size - overlap` moves forward while keeping the last `overlap` chars as bridge context.

## [MUST] 2. Word Frequency Counter (Top-K Keywords)
- **Why asked:** Most common Python warm-up before GenAI / NLP discussion.
- **Task:** Given a paragraph, return the top `k` most frequent words (case-insensitive).
- **🧠 Logic Trick:** Lowercase karo → `.split()` karo → `dict` ya `Counter` me gino!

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

**Line-by-line notes:**
- Normalize text first (`.lower()` + strip punctuation) so `"AI."` and `"ai"` count together.
- Filter out empty tokens using `if w`.
- `Counter.most_common(k)` is built-in, clean, and O(n).

## [MUST] 3. Remove Duplicates (Keep Original Order)
- **Why asked:** Used when deduplicating retrieved RAG chunks or scraped job URLs.
- **Task:** Remove duplicate items from a list while preserving their first-seen order.
- **🧠 Logic Trick:** `seen` set rakho track karne ke liye, `result` list order bachane ke liye!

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

**Line-by-line notes:**
- Plain `list(set(items))` loses order — interviewers love catching that trap!
- `set` lookup (`key not in seen`) is O(1) fast.
- Case-insensitive `key` avoids keeping both `"Python"` and `"python"`.

## [MUST] 4. Safe Nested JSON Parser for LLM Output
- **Why asked:** LLMs sometimes wrap JSON in markdown fences or omit optional keys.
- **Task:** Parse an LLM JSON string (possibly wrapped in ```json fences) and safely read `analysis.match_score`.
- **🧠 Logic Trick:** Code fences saaf karo → `try: json.loads` → safe `.get()` se nikalo!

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

**Line-by-line notes:**
- Real LLM replies sometimes include markdown fences even when you ask for JSON.
- Catch `json.JSONDecodeError` specifically instead of bare `except:`.
- Chained `.get("analysis", {}).get("match_score", 0)` prevents `KeyError`.

## [MUST] 5. LLM API Call with Timeout & 429 Retry
- **Why asked:** Tests production reliability: timeouts, env secrets, backoff, rate limits.
- **Task:** Write a resilient POST helper that reads the API key from env, sets a timeout, and retries on `429` or `5xx`.
- **🧠 Logic Trick:** Loop 3 tries → `timeout=15` → agar `429` aaye to double wait (`2 ** attempt`)!

```python
import os
import time
import requests

def call_api_with_retry(url: str, payload: dict, retries: int = 3) -> dict:
    api_key = os.getenv("GEMINI_API_KEY", "")
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}

    for attempt in range(retries):
        try:
            res = requests.post(url, headers=headers, json=payload, timeout=15)
            if res.status_code in (429, 500, 502, 503):
                time.sleep(2 ** attempt)  # 1s, 2s, 4s exponential backoff
                continue
            res.raise_for_status()
            return res.json()
        except requests.Timeout:
            if attempt == retries - 1:
                raise
            time.sleep(2 ** attempt)

    raise RuntimeError("API failed after retries")
```

**Line-by-line notes:**
- Never hardcode API keys — read from `os.getenv(...)`.
- Always set `timeout=15` so requests never hang forever.
- Exponential backoff (`2 ** attempt`) handles temporary `429` rate limits politely.

## [HOT] 6. FastAPI + Pydantic `/summarize` Endpoint
- **Why asked:** Exact starter skeleton for almost every Indian GenAI startup take-home.
- **Task:** Build a FastAPI POST endpoint `/summarize` that validates text length using Pydantic and returns a structured response.
- **🧠 Logic Trick:** Input `BaseModel` → Output `BaseModel` → `@app.post(...)` decorator!

```python
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class SummarizeRequest(BaseModel):
    text: str = Field(..., min_length=10)
    max_words: int = Field(default=50, ge=10, le=300)

class SummarizeResponse(BaseModel):
    summary: str
    word_count: int

@app.post("/summarize", response_model=SummarizeResponse)
def summarize(req: SummarizeRequest):
    words = req.text.split()[: req.max_words]
    summary = " ".join(words)
    return SummarizeResponse(summary=summary, word_count=len(words))
```

**Line-by-line notes:**
- Pydantic automatically rejects bad inputs with HTTP `422` before your code even runs.
- `response_model=SummarizeResponse` guarantees exact JSON output shape.
- Drop your Gemini/OpenAI call right inside `summarize(...)` in real apps.

## [HOT] 7. Cosine Similarity from Scratch
- **Why asked:** Checks that you actually understand what Vector Search computes under the hood.
- **Task:** Compute cosine similarity between two embedding vectors without numpy.
- **🧠 Logic Trick:** Formula = `dot(a, b) / (norm(a) * norm(b))` — bas 1 line math!

```python
import math

def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return dot / (norm_a * norm_b)

# Quick test
print(round(cosine_similarity([1, 2, 3], [2, 4, 6]), 4))  # 1.0 (identical direction)
```

**Line-by-line notes:**
- Measures angle between vectors: `1.0` = identical meaning, `0.0` = unrelated.
- Zero-norm guard prevents `ZeroDivisionError` on empty vectors.
- In real RAG, vector DBs like FAISS/Chroma run this over thousands of embeddings fast.

## [HOT] 8. Mini Tool / Function Dispatcher (Agent Core!)
- **Why asked:** Shows you really know how Function Calling / AI Agents execute tools safely.
- **Task:** Execute an LLM tool call safely using an allow-listed dictionary of Python functions.
- **🧠 Logic Trick:** LLM sirf `{"tool": name, "args": {...}}` deta hai — `TOOLS[name](**args)` chalata hai!

```python
def get_salary_tip(role: str) -> str:
    return f"For {role}, target startups paying 10k-25k/mo first."

def add_numbers(a: int, b: int) -> int:
    return a + b

ALLOWED_TOOLS = {
    "get_salary_tip": get_salary_tip,
    "add_numbers": add_numbers,
}

def execute_tool(tool_call: dict):
    name = tool_call.get("tool")
    args = tool_call.get("args", {})
    fn = ALLOWED_TOOLS.get(name)
    if fn is None:
        return {"error": f"Tool '{name}' is not allowed"}
    return {"result": fn(**args)}

# Simulated LLM output:
print(execute_tool({"tool": "add_numbers", "args": {"a": 12, "b": 8}}))
```

**Line-by-line notes:**
- Allow-list dict (`ALLOWED_TOOLS`) prevents prompt injection from running arbitrary code!
- `**args` unpacks the JSON arguments straight into the Python function.
- Never use `eval()` to execute LLM outputs — always dispatch explicitly.

## [MUST] 9. Count Tokens Before Calling an LLM
- **Why asked:** Prevents context-window errors and helps estimate API cost before sending.
- **Task:** Write a function to count tokens for a prompt and guard against exceeding a max token budget.
- **🧠 Logic Trick:** `tiktoken.encoding_for_model` se encode karo → `len(tokens)` lo!

```python
def count_tokens_and_check(text: str, max_tokens: int = 2000, model: str = "gpt-4o-mini") -> dict:
    try:
        import tiktoken
        enc = tiktoken.encoding_for_model(model)
        count = len(enc.encode(text))
    except ImportError:
        # Rough fallback if tiktoken isn't installed: ~4 chars per token
        count = max(1, len(text) // 4)
    return {"tokens": count, "within_limit": count <= max_tokens}

print(count_tokens_and_check("Explain RAG in 2 lines", max_tokens=100))
```

**Line-by-line notes:**
- Use the model’s real tokenizer (`tiktoken`) for exact counts and cost estimation.
- Keep a safe `~4 chars ≈ 1 token` fallback mental estimate for interviews.
- Check `within_limit` before firing expensive API calls.

## [HOT] 10. Stream Tokens as They Arrive (`yield`)
- **Why asked:** Shows you know how to cut perceived latency (TTFT) with Python generators.
- **Task:** Create a generator that yields each text chunk from a streaming LLM response immediately.
- **🧠 Logic Trick:** Pura answer wait mat karo — `for chunk in stream: yield chunk`!

```python
def stream_response(chunks):
    for chunk in chunks:
        text = chunk.get("delta", "")
        if text:
            yield text

# Simulated stream from an LLM API
fake_stream = [{"delta": "RAG "}, {"delta": "reduces "}, {"delta": "hallucinations."}]
for part in stream_response(fake_stream):
    print(part, end="", flush=True)
```

**Line-by-line notes:**
- `yield` turns the function into a memory-efficient generator.
- Users see the first word in milliseconds instead of waiting for the full paragraph.
- Pairs naturally with FastAPI `StreamingResponse` (SSE) on the backend.

## [MUST] 11. Reciprocal Rank Fusion — RRF (MNC RAG!)
- **Why asked:** Asked directly when merging BM25 keyword chunks + vector search chunks.
- **Task:** Given two ranked lists of doc IDs (BM25 and Vector), merge them using RRF (`k=60`).
- **🧠 Logic Trick:** Har list me doc ki rank nikalo → `score += 1 / (60 + rank)` → sort descending!

```python
def rrf_fuse(ranked_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores = {}
    for results in ranked_lists:
        for rank, doc_id in enumerate(results, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)

bm25 = ["docB", "docA", "docC"]
vector = ["docA", "docD", "docB"]
print(rrf_fuse([bm25, vector]))  # docA & docB win!
```

**Line-by-line notes:**
- `enumerate(results, start=1)` gives 1-based rank.
- RRF avoids fragile score normalization between BM25 and cosine similarity.
- Docs appearing high in *both* lists naturally bubble to the top.

## [MUST] 12. Maximum Subarray Sum — Kadane (MNC DSA!)
- **Why asked:** Classic O(n) coding question asked in MNC GenAI/Python technical rounds.
- **Task:** Find the contiguous subarray (at least 1 element) with the maximum sum.
- **🧠 Logic Trick:** Har number pe pooch: "naye se start karu (`num`) ya pichle sum me jod du (`curr + num`)?"

```python
def max_subarray_sum(arr: list[int]) -> int:
    curr_sum = best_sum = arr[0]
    for num in arr[1:]:
        curr_sum = max(num, curr_sum + num)
        best_sum = max(best_sum, curr_sum)
    return best_sum

print(max_subarray_sum([2, 3, -8, 7, -1, 2, 3]))  # 11
print(max_subarray_sum([-2, -4]))                  # -2
print(max_subarray_sum([5, 4, 1, 7, 8]))           # 25
```

**Line-by-line notes:**
- Initialize both `curr_sum` and `best_sum` to `arr[0]` so ALL-negative arrays like `[-2, -4]` return `-2`, NOT `0`!
- `max(num, curr_sum + num)` drops a negative prefix immediately.
- Runs in O(n) time and O(1) space — clean 5-line solution.

## [MUST] 13. Even/Odd Split & Prime Check (KPMG 0–2 YOE!)
- **Why asked:** Asked literally in KPMG Round 1 for 0–2 YOE GenAI Engineer.
- **Task:** Separate a list into even/odd numbers and write `is_prime(n)`.
- **🧠 Logic Trick:** Even = `n % 2 == 0`. Prime = sirf `sqrt(n)` tak divide karke dekho!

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

**Line-by-line notes:**
- Handle `n < 2` first (`0`, `1`, and negatives are NOT prime).
- Checking only up to `math.isqrt(n)` makes prime check O(√n) instead of O(n).
- List comprehensions keep even/odd split crystal-clear.

