import { extractSkillsFromText } from './atsEngine.mjs';

export const DEFAULT_SOURCES = {
  autoRefreshMinutes: 0,
  enabledApis: {
    remotive: true,
    arbeitnow: true,
    jobicy: true,
    himalayas: true,
    jsearch: false
  },
  // Public RSS / Atom feeds (e.g., Google Alerts RSS for LinkedIn/Internshala/Wellfound posts, WeWorkRemotely, etc.)
  rssFeeds: [
    {
      name: 'WeWorkRemotely — Programming',
      url: 'https://weworkremotely.com/categories/remote-programming-jobs.rss',
      enabled: false
    }
  ],
  // Public ATS company boards (Greenhouse / Lever — no API key needed!)
  atsBoards: [
    { provider: 'greenhouse', slug: 'anthropic', label: 'Anthropic (Greenhouse)', enabled: false },
    { provider: 'greenhouse', slug: 'scaleai', label: 'Scale AI (Greenhouse)', enabled: false },
    { provider: 'lever', slug: 'langchain', label: 'LangChain (Lever)', enabled: false }
  ],
  rapidApiKey: '',
  jsearchQuery: 'generative ai intern India',
  webhookToken: ''
};

export function stripHtml(html = '') {
  return String(html)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getTagContent(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const m = block.match(re);
  if (!m) return '';
  return stripHtml(m[1]);
}

function getAtomLink(block) {
  const m = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  if (m) return m[1].replace(/&amp;/g, '&').trim();
  return getTagContent(block, 'link');
}

export function parseRssOrAtom(xml = '', sourceName = 'RSS Feed') {
  const items = [];
  const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  const blocks = rssMatches.length ? rssMatches : atomMatches;

  for (const block of blocks.slice(0, 20)) {
    const title = getTagContent(block, 'title');
    const url = rssMatches.length ? getTagContent(block, 'link') : getAtomLink(block);
    const description = (
      getTagContent(block, 'description') ||
      getTagContent(block, 'content') ||
      getTagContent(block, 'summary')
    ).slice(0, 2200);
    const pubDateRaw =
      getTagContent(block, 'pubDate') ||
      getTagContent(block, 'updated') ||
      getTagContent(block, 'published');
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : null;
    const postedAt = parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toISOString().slice(0, 10)
      : '';

    if (!title || !url) continue;

    // Split "Company: Role" or "Role at Company" if available
    let company = sourceName;
    let cleanTitle = title;
    if (title.includes(': ')) {
      const [left, ...rest] = title.split(': ');
      if (left.length < 36 && rest.join(': ').length > 4) {
        company = left.trim();
        cleanTitle = rest.join(': ').trim();
      }
    }

    items.push({
      id: `rss-${Buffer.from(url).toString('base64url').slice(0, 20)}`,
      title: cleanTitle,
      company,
      location: 'See Listing',
      salary: 'Not disclosed',
      type: 'Live Feed',
      source: sourceName,
      url,
      postedAt,
      tags: extractSkillsFromText(`${cleanTitle} ${description}`).slice(0, 6),
      description: description || cleanTitle
    });
  }
  return items;
}

const TECH_AI_RE = /\b(ai|llm|llms|genai|generative ai|machine learning|python|prompt engineering|nlp|rag|langchain|langgraph|fastapi|openai|gemini|claude|vector database|embeddings|software engineer|developer|backend|full stack|data scientist|ai engineer|ml engineer|automation engineer|n8n)\b/i;
const NON_TECH_TITLE_RE = /\b(customer service|customer support|sales|inside sales|business development|cold call|telecaller|recruiter|talent acquisition|hr |human resources|account executive|account manager|nurse|driver|bookkeeper|data entry|copywriter|social media|marketing manager|seo specialist|representative)\b/i;

function isRelevantTechJob(title = '', desc = '') {
  if (NON_TECH_TITLE_RE.test(title)) return false;
  return TECH_AI_RE.test(`${title} ${desc}`);
}

function normalizeDate(val) {
  if (!val) return '';
  if (typeof val === 'number') {
    const ms = val > 1e12 ? val : val * 1000;
    return new Date(ms).toISOString().slice(0, 10);
  }
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? String(val).slice(0, 10) : d.toISOString().slice(0, 10);
}

export function dedupeJobs(jobs = []) {
  const seen = new Set();
  const out = [];
  for (const job of jobs) {
    const urlKey = (job.url || '').split('?')[0].toLowerCase().trim();
    const fallbackKey = `${(job.title || '').toLowerCase().trim()}|${(job.company || '').toLowerCase().trim()}`;
    const key = urlKey || fallbackKey;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(job);
  }
  return out;
}

async function fetchRemotive(query) {
  const q = /generative ai/i.test(query || '') ? 'ai' : (query || 'python');
  const url = `https://remotive.com/api/remote-jobs?category=software-dev&search=${encodeURIComponent(q)}&limit=30`;
  const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.jobs || [])
    .filter((item) => isRelevantTechJob(item.title, stripHtml(item.description || '')))
    .slice(0, 14)
    .map((item) => {
      const desc = stripHtml(item.description || '').slice(0, 2400);
      return {
        id: `remotive-${item.id}`,
        title: item.title,
        company: item.company_name,
        location: item.candidate_required_location || 'Remote (Worldwide)',
        salary: item.salary || 'Not disclosed',
        type: item.job_type || 'Remote',
        source: 'Remotive API',
        url: item.url,
        postedAt: normalizeDate(item.publication_date),
        tags: extractSkillsFromText(`${item.title} ${desc}`).slice(0, 6),
        description: desc
      };
    });
}

async function fetchArbeitnow() {
  const res = await fetch('https://www.arbeitnow.com/api/job-board-api', {
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.data || [])
    .filter((j) => isRelevantTechJob(j.title, stripHtml(j.description || '')))
    .slice(0, 10)
    .map((item) => {
      const desc = stripHtml(item.description || '').slice(0, 2400);
      return {
        id: `arbeitnow-${item.slug}`,
        title: item.title,
        company: item.company_name,
        location: item.remote ? 'Remote' : item.location || 'Global',
        salary: 'Not disclosed',
        type: item.remote ? 'Remote' : 'Hybrid / Onsite',
        source: 'Arbeitnow API',
        url: item.url,
        postedAt: normalizeDate(item.created_at),
        tags: extractSkillsFromText(`${item.title} ${desc}`).slice(0, 6),
        description: desc
      };
    });
}

async function fetchJobicy(query) {
  const rawFirst = (query || 'python').split(/\s+/)[0].replace(/[^a-z0-9-]/gi, '').toLowerCase();
  const tag = (!rawFirst || rawFirst === 'generative' || rawFirst === 'ai') ? 'python' : rawFirst;
  const url = `https://jobicy.com/api/v2/remote-jobs?count=25&tag=${encodeURIComponent(tag)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.jobs || [])
    .filter((item) => isRelevantTechJob(item.jobTitle, stripHtml(item.jobDescription || item.jobExcerpt || '')))
    .slice(0, 12)
    .map((item) => {
      const desc = stripHtml(item.jobDescription || item.jobExcerpt || '').slice(0, 2400);
      const salary =
        item.annualSalaryMin || item.annualSalaryMax
          ? `${item.salaryCurrency || 'USD'} ${item.annualSalaryMin || ''}–${item.annualSalaryMax || ''}/yr`
          : 'Not disclosed';
      return {
        id: `jobicy-${item.id}`,
        title: item.jobTitle,
        company: item.companyName,
        location: item.jobGeo || 'Remote',
        salary,
        type: Array.isArray(item.jobType) ? item.jobType.join(', ') : item.jobType || 'Remote',
        source: 'Jobicy API',
        url: item.url,
        postedAt: normalizeDate(item.pubDate),
        tags: extractSkillsFromText(`${item.jobTitle} ${desc}`).slice(0, 6),
        description: desc
      };
    });
}

async function fetchHimalayas() {
  const res = await fetch('https://himalayas.app/jobs/api?limit=35', {
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.jobs || [])
    .filter((j) => isRelevantTechJob(j.title, `${stripHtml(j.description || '')} ${(j.categories || []).join(' ')}`))
    .slice(0, 12)
    .map((item) => {
      const desc = stripHtml(item.description || item.excerpt || '').slice(0, 2400);
      return {
        id: `himalayas-${item.guid || Buffer.from(item.applicationLink || item.title).toString('base64url').slice(0, 16)}`,
        title: item.title,
        company: item.companyName,
        location: Array.isArray(item.locationRestrictions) && item.locationRestrictions.length
          ? item.locationRestrictions.join(', ')
          : 'Remote',
        salary: item.minSalary || item.maxSalary ? `${item.currency || 'USD'} ${item.minSalary || ''}–${item.maxSalary || ''}` : 'Not disclosed',
        type: item.employmentType || 'Remote',
        source: 'Himalayas API',
        url: item.applicationLink || `https://himalayas.app/jobs`,
        postedAt: normalizeDate(item.pubDate),
        tags: extractSkillsFromText(`${item.title} ${desc}`).slice(0, 6),
        description: desc
      };
    });
}

async function fetchGreenhouse(slug, label) {
  const url = `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(slug)}/jobs?content=true`;
  const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.jobs || []).slice(0, 15).map((item) => {
    const desc = stripHtml(item.content || '').slice(0, 2400);
    return {
      id: `gh-${slug}-${item.id}`,
      title: item.title,
      company: label || slug,
      location: item.location?.name || 'See Listing',
      salary: 'Not disclosed',
      type: 'Direct Company ATS',
      source: `Greenhouse (${slug})`,
      url: item.absolute_url,
      postedAt: normalizeDate(item.updated_at),
      tags: extractSkillsFromText(`${item.title} ${desc}`).slice(0, 6),
      description: desc
    };
  });
}

async function fetchLever(slug, label) {
  const url = `https://api.lever.co/v0/postings/${encodeURIComponent(slug)}?mode=json`;
  const res = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (Array.isArray(data) ? data : []).slice(0, 15).map((item) => {
    const desc = stripHtml(item.descriptionPlain || item.description || '').slice(0, 2400);
    return {
      id: `lever-${slug}-${item.id}`,
      title: item.text,
      company: label || slug,
      location: item.categories?.location || 'See Listing',
      salary: 'Not disclosed',
      type: item.categories?.commitment || 'Direct Company ATS',
      source: `Lever (${slug})`,
      url: item.hostedUrl,
      postedAt: normalizeDate(item.createdAt),
      tags: extractSkillsFromText(`${item.text} ${desc}`).slice(0, 6),
      description: desc
    };
  });
}

async function fetchJSearch(apiKey, query) {
  const qs = `query=${encodeURIComponent(query || 'generative ai intern India')}&num_pages=1&date_posted=month&country=in`;
  const headers = {
    'x-rapidapi-key': apiKey,
    'x-rapidapi-host': 'jsearch.p.rapidapi.com'
  };

  // JSearch v5 uses /search-v2 (with /search fallback for older subscriptions)
  let res = await fetch(`https://jsearch.p.rapidapi.com/search-v2?${qs}`, {
    headers,
    signal: AbortSignal.timeout(15000)
  });
  if (res.status === 404) {
    res = await fetch(`https://jsearch.p.rapidapi.com/search?${qs}&page=1`, {
      headers,
      signal: AbortSignal.timeout(15000)
    });
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const payload = await res.json();
  const rows = Array.isArray(payload.data?.jobs)
    ? payload.data.jobs
    : Array.isArray(payload.data)
      ? payload.data
      : [];

  return rows.slice(0, 15).map((item) => {
    const desc = stripHtml(item.job_description || '').slice(0, 2400);
    return {
      id: `jsearch-${item.job_id || Buffer.from(item.job_apply_link || item.job_title || 'j').toString('base64url').slice(0, 14)}`,
      title: item.job_title,
      company: item.employer_name || 'Company',
      location: item.job_location || [item.job_city, item.job_country].filter(Boolean).join(', ') || (item.job_is_remote ? 'Remote' : 'India'),
      salary: item.job_salary_string || (item.job_min_salary ? `${item.job_salary_currency || ''} ${item.job_min_salary}–${item.job_max_salary || ''}`.trim() : 'Not disclosed'),
      type: item.job_employment_type || 'Listing',
      source: item.job_publisher ? `Google/JSearch (${item.job_publisher})` : 'JSearch (LinkedIn/Naukri)',
      url: item.job_apply_link || item.job_google_link,
      postedAt: normalizeDate(item.job_posted_at_datetime_utc || item.job_posted_at_timestamp),
      tags: extractSkillsFromText(`${item.job_title} ${desc}`).slice(0, 6),
      description: desc
    };
  }).filter((j) => j.title && j.url);
}

export async function syncAllLiveFeeds({ sources = DEFAULT_SOURCES, query = 'generative ai' }) {
  const enabled = sources.enabledApis || DEFAULT_SOURCES.enabledApis;
  const tasks = [];

  if (enabled.remotive) tasks.push({ name: 'Remotive API', run: () => fetchRemotive(query) });
  if (enabled.arbeitnow) tasks.push({ name: 'Arbeitnow API', run: () => fetchArbeitnow() });
  if (enabled.jobicy) tasks.push({ name: 'Jobicy API', run: () => fetchJobicy(query) });
  if (enabled.himalayas) tasks.push({ name: 'Himalayas API', run: () => fetchHimalayas() });
  if (enabled.jsearch && sources.rapidApiKey?.trim()) {
    tasks.push({
      name: 'JSearch (LinkedIn/Naukri/Indeed)',
      run: () => fetchJSearch(sources.rapidApiKey.trim(), sources.jsearchQuery || query)
    });
  }

  for (const feed of sources.rssFeeds || []) {
    if (!feed.enabled || !feed.url?.trim()) continue;
    tasks.push({
      name: feed.name || 'RSS Feed',
      run: async () => {
        const res = await fetch(feed.url.trim(), { signal: AbortSignal.timeout(7000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const xml = await res.text();
        return parseRssOrAtom(xml, feed.name || 'RSS Feed');
      }
    });
  }

  for (const board of sources.atsBoards || []) {
    if (!board.enabled || !board.slug?.trim()) continue;
    if (board.provider === 'greenhouse') {
      tasks.push({
        name: `Greenhouse (${board.slug})`,
        run: () => fetchGreenhouse(board.slug.trim(), board.label || board.slug.trim())
      });
    } else if (board.provider === 'lever') {
      tasks.push({
        name: `Lever (${board.slug})`,
        run: () => fetchLever(board.slug.trim(), board.label || board.slug.trim())
      });
    }
  }

  const results = await Promise.allSettled(tasks.map((t) => t.run()));
  const allJobs = [];
  const sourceStatus = [];

  results.forEach((result, i) => {
    const name = tasks[i].name;
    if (result.status === 'fulfilled') {
      allJobs.push(...result.value);
      sourceStatus.push({ name, ok: true, count: result.value.length });
    } else {
      sourceStatus.push({ name, ok: false, count: 0, error: result.reason?.message || 'Failed' });
    }
  });

  return {
    jobs: dedupeJobs(allJobs),
    sourceStatus,
    syncedAt: new Date().toISOString()
  };
}

