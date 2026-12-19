import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_PROFILE,
  FALLBACK_JOBS,
  ROADMAP_TASKS,
  SEARCH_BOARDS
} from './seedData.mjs';
import { INTERVIEW_BANK, INTERVIEW_CATEGORIES } from './interviewBank.mjs';
import { PYTHON_LAB } from './pythonLab.mjs';
import { GITHUB_PORTFOLIO_CHECKLIST, RESOURCES_DATA } from './resourcesData.mjs';
import { DAILY_PLAN } from './dailyPlan.mjs';
import { analyzeJDLocal, extractSkillsFromText } from './atsEngine.mjs';
import { DEFAULT_SOURCES, dedupeJobs, syncAllLiveFeeds } from './jobFeeds.mjs';
import {
  analyzeJDHybrid,
  generateOutreachHybrid,
  tailorResumeHybrid
} from './geminiClient.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/genai-copilot-data' : path.join(ROOT_DIR, 'data');

const PROFILE_FILE = path.join(DATA_DIR, 'profile.json');
const APPS_FILE = path.join(DATA_DIR, 'applications.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');
const SOURCES_FILE = path.join(DATA_DIR, 'sources.json');
const LIVE_FEED_FILE = path.join(DATA_DIR, 'live-feed.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, value) {
  try {
    await ensureDataDir();
    await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[storage write warning]', err.message);
  }
}

function sanitizeProfileForClient(profile) {
  const key = (profile.geminiApiKey || '').trim();
  const masked = key ? `${key.slice(0, 4)}••••${key.slice(-4)}` : '';
  return {
    ...profile,
    geminiApiKey: '',
    hasGeminiKey: Boolean(key),
    geminiApiKeyMasked: masked
  };
}

function sanitizeSourcesForClient(sources) {
  const rk = (sources.rapidApiKey || '').trim();
  const wt = (sources.webhookToken || '').trim();
  return {
    ...sources,
    rapidApiKey: '',
    hasRapidApiKey: Boolean(rk),
    rapidApiKeyMasked: rk ? `${rk.slice(0, 4)}••••${rk.slice(-4)}` : '',
    webhookToken: '',
    hasWebhookToken: Boolean(wt),
    webhookTokenMasked: wt ? `${wt.slice(0, 3)}••••` : ''
  };
}

async function getStoredSources() {
  const saved = await readJson(SOURCES_FILE, null);
  const base = saved
    ? {
        ...DEFAULT_SOURCES,
        ...saved,
        enabledApis: { ...DEFAULT_SOURCES.enabledApis, ...(saved.enabledApis || {}) },
        rssFeeds: Array.isArray(saved.rssFeeds) ? saved.rssFeeds : DEFAULT_SOURCES.rssFeeds,
        atsBoards: Array.isArray(saved.atsBoards) ? saved.atsBoards : DEFAULT_SOURCES.atsBoards
      }
    : { ...DEFAULT_SOURCES };

  // Prefer environment variables when configured (ideal for Vercel deploys!)
  if (!base.rapidApiKey && process.env.RAPIDAPI_KEY) base.rapidApiKey = process.env.RAPIDAPI_KEY.trim();
  if (!base.webhookToken && process.env.WEBHOOK_TOKEN) base.webhookToken = process.env.WEBHOOK_TOKEN.trim();
  if (!saved && base.rapidApiKey) {
    base.enabledApis = { ...base.enabledApis, jsearch: true };
  }
  if (!saved && !IS_VERCEL) await writeJson(SOURCES_FILE, base);
  return base;
}

async function getStoredFeedState() {
  return readJson(LIVE_FEED_FILE, {
    syncedJobs: [],
    webhookJobs: [],
    sourceStatus: [],
    syncedAt: ''
  });
}

async function getStoredProfile() {
  const saved = await readJson(PROFILE_FILE, null);
  const merged = saved ? { ...DEFAULT_PROFILE, ...saved } : { ...DEFAULT_PROFILE };
  if (!merged.geminiApiKey && process.env.GEMINI_API_KEY) {
    merged.geminiApiKey = process.env.GEMINI_API_KEY.trim();
  }
  if (!saved && !IS_VERCEL) {
    await writeJson(PROFILE_FILE, merged);
  }
  return merged;
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(payload);
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return req.body ? JSON.parse(req.body) : {};

  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 2 * 1024 * 1024) {
      throw new Error('Request payload too large');
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString('utf-8');
  return text ? JSON.parse(text) : {};
}

async function serveStatic(reqPath, res) {
  const safePath = reqPath === '/' ? '/index.html' : reqPath;
  const resolved = path.resolve(PUBLIC_DIR, `.${safePath}`);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(resolved);
    if (stat.isDirectory()) {
      return serveStatic('/index.html', res);
    }
    const ext = path.extname(resolved);
    const content = await fs.readFile(resolved);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
}

export async function handleRequest(req, res) {
  try {
    const host = req.headers?.host || 'localhost:3000';
    const proto = req.headers?.['x-forwarded-proto'] || 'http';
    const urlObj = new URL(req.url || '/', `${proto}://${host}`);
    const pathname = urlObj.pathname;
    const method = req.method || 'GET';

    // Health check
    if (pathname === '/api/health' && method === 'GET') {
      const profile = await getStoredProfile();
      return sendJson(res, 200, {
        ok: true,
        runtime: IS_VERCEL ? 'vercel-serverless' : 'local-node',
        time: new Date().toISOString(),
        geminiConfigured: Boolean(profile.geminiApiKey?.trim())
      });
    }

    // Profile
    if (pathname === '/api/profile' && method === 'GET') {
      const profile = await getStoredProfile();
      return sendJson(res, 200, { profile: sanitizeProfileForClient(profile) });
    }

    if (pathname === '/api/profile' && method === 'POST') {
      const current = await getStoredProfile();
      const incoming = await readBody(req);
      const nextKey = incoming.clearGeminiKey
        ? ''
        : typeof incoming.geminiApiKey === 'string' && incoming.geminiApiKey.trim()
          ? incoming.geminiApiKey.trim()
          : current.geminiApiKey || '';

      const updated = {
        ...current,
        ...incoming,
        geminiApiKey: nextKey
      };
      delete updated.clearGeminiKey;
      delete updated.hasGeminiKey;
      delete updated.geminiApiKeyMasked;

      await writeJson(PROFILE_FILE, updated);
      return sendJson(res, 200, { profile: sanitizeProfileForClient(updated) });
    }

    // Sources & Live Feed Hub
    if (pathname === '/api/sources' && method === 'GET') {
      const [sources, feedState] = await Promise.all([getStoredSources(), getStoredFeedState()]);
      return sendJson(res, 200, {
        sources: sanitizeSourcesForClient(sources),
        sourceStatus: feedState.sourceStatus || [],
        syncedAt: feedState.syncedAt || '',
        webhookCount: (feedState.webhookJobs || []).length,
        syncedCount: (feedState.syncedJobs || []).length
      });
    }

    if (pathname === '/api/sources' && method === 'POST') {
      const current = await getStoredSources();
      const incoming = await readBody(req);
      const nextRapidKey = incoming.clearRapidApiKey
        ? ''
        : typeof incoming.rapidApiKey === 'string' && incoming.rapidApiKey.trim()
          ? incoming.rapidApiKey.trim()
          : current.rapidApiKey || '';
      const nextToken = incoming.clearWebhookToken
        ? ''
        : typeof incoming.webhookToken === 'string' && incoming.webhookToken.trim()
          ? incoming.webhookToken.trim()
          : current.webhookToken || '';

      const updated = {
        ...current,
        autoRefreshMinutes: Number(incoming.autoRefreshMinutes ?? current.autoRefreshMinutes) || 0,
        enabledApis: { ...current.enabledApis, ...(incoming.enabledApis || {}) },
        rssFeeds: Array.isArray(incoming.rssFeeds) ? incoming.rssFeeds : current.rssFeeds,
        atsBoards: Array.isArray(incoming.atsBoards) ? incoming.atsBoards : current.atsBoards,
        jsearchQuery: typeof incoming.jsearchQuery === 'string' ? incoming.jsearchQuery.trim() : current.jsearchQuery,
        rapidApiKey: nextRapidKey,
        webhookToken: nextToken
      };
      await writeJson(SOURCES_FILE, updated);
      return sendJson(res, 200, { sources: sanitizeSourcesForClient(updated) });
    }

    if (pathname === '/api/sources/sync' && method === 'POST') {
      const body = await readBody(req);
      const [sources, existingFeed] = await Promise.all([getStoredSources(), getStoredFeedState()]);
      const query = (body.q || 'generative ai').trim();
      const result = await syncAllLiveFeeds({ sources, query });
      const nextFeed = {
        ...existingFeed,
        syncedJobs: result.jobs,
        sourceStatus: result.sourceStatus,
        syncedAt: result.syncedAt
      };
      await writeJson(LIVE_FEED_FILE, nextFeed);
      return sendJson(res, 200, {
        ok: true,
        syncedCount: result.jobs.length,
        sourceStatus: result.sourceStatus,
        syncedAt: result.syncedAt
      });
    }

    // Webhook ingest (n8n / Make / Zapier / Google Apps Script)
    if (pathname === '/api/ingest/webhook' && method === 'POST') {
      const sources = await getStoredSources();
      const expectedToken = (sources.webhookToken || '').trim();
      if (expectedToken) {
        const provided = (req.headers['x-webhook-token'] || urlObj.searchParams.get('token') || '').trim();
        if (provided !== expectedToken) {
          return sendJson(res, 401, { error: 'Invalid webhook token' });
        }
      }

      const body = await readBody(req);
      const rawItems = Array.isArray(body.jobs) ? body.jobs : [body];
      const normalized = rawItems
        .filter((j) => j && j.title && (j.url || j.company))
        .map((j) => {
          const desc = String(j.description || j.jdText || j.title).slice(0, 2600);
          return {
            id: `hook-${crypto.randomUUID().slice(0, 12)}`,
            title: String(j.title).trim(),
            company: String(j.company || 'Email Alert').trim(),
            location: String(j.location || 'India / Remote').trim(),
            salary: String(j.salary || 'Not disclosed').trim(),
            type: String(j.type || 'Alert Feed').trim(),
            source: String(j.source || 'Webhook (Email Alert)').trim(),
            url: String(j.url || '').trim(),
            postedAt: j.postedAt || new Date().toISOString().slice(0, 10),
            tags: extractSkillsFromText(`${j.title} ${desc}`).slice(0, 6),
            description: desc
          };
        });

      if (!normalized.length) {
        return sendJson(res, 400, { error: 'Provide job object with at least title and url/company' });
      }

      const existingFeed = await getStoredFeedState();
      const webhookJobs = dedupeJobs([...normalized, ...(existingFeed.webhookJobs || [])]).slice(0, 200);
      await writeJson(LIVE_FEED_FILE, { ...existingFeed, webhookJobs });
      return sendJson(res, 201, { ok: true, added: normalized.length, totalWebhookJobs: webhookJobs.length });
    }

    // Jobs Discovery
    if (pathname === '/api/jobs' && method === 'GET') {
      const [profile, sources, existingFeed] = await Promise.all([
        getStoredProfile(),
        getStoredSources(),
        getStoredFeedState()
      ]);
      const query = (urlObj.searchParams.get('q') || 'generative ai').trim();
      const mode = urlObj.searchParams.get('mode') || 'all';
      const forceLive = urlObj.searchParams.get('live') !== '0';

      let syncedJobs = existingFeed.syncedJobs || [];
      let sourceStatus = existingFeed.sourceStatus || [];
      let syncedAt = existingFeed.syncedAt || '';

      if (forceLive) {
        const fetched = await syncAllLiveFeeds({ sources, query });
        if (fetched.jobs.length) syncedJobs = fetched.jobs;
        sourceStatus = fetched.sourceStatus;
        syncedAt = fetched.syncedAt;
        await writeJson(LIVE_FEED_FILE, {
          ...existingFeed,
          syncedJobs,
          sourceStatus,
          syncedAt
        });
      }

      const webhookJobs = existingFeed.webhookJobs || [];
      const activeSources = ['Curated Indian GenAI Pack'];
      if (webhookJobs.length) activeSources.push(`Webhook Alerts (${webhookJobs.length})`);
      for (const st of sourceStatus) {
        if (st.ok && st.count > 0) activeSources.push(`${st.name} (${st.count})`);
      }

      const combined = dedupeJobs([...webhookJobs, ...syncedJobs, ...FALLBACK_JOBS]);
      const qLower = query.toLowerCase();

      const scored = combined
        .map((job) => {
          const analysis = analyzeJDLocal({
            jdText: job.description,
            jobTitle: job.title,
            company: job.company,
            profile
          });
          return {
            ...job,
            matchScore: analysis.matchScore,
            matchedSkills: analysis.matchedSkills,
            missingSkills: analysis.missingSkills,
            roleFit: analysis.roleFit,
            gapRisk: analysis.gapRisk
          };
        })
        .filter((job) => {
          if (mode === 'fresher') {
            return /intern|fresher|junior|entry|trainee|associate/i.test(`${job.title} ${job.type} ${job.description}`);
          }
          if (mode === 'remote') {
            return /remote|wfh|work from home/i.test(`${job.location} ${job.type}`);
          }
          return true;
        })
        .filter((job) => {
          if (!qLower || qLower === 'all' || qLower === 'generative ai') return true;
          const haystack = `${job.title} ${job.company} ${(job.tags || []).join(' ')} ${job.description}`.toLowerCase();
          return haystack.includes(qLower) || qLower.split(/\s+/).some((tok) => tok.length > 2 && haystack.includes(tok));
        })
        .sort((a, b) => b.matchScore - a.matchScore);

      return sendJson(res, 200, {
        jobs: scored,
        total: scored.length,
        liveCount: syncedJobs.length,
        webhookCount: webhookJobs.length,
        sources: activeSources,
        sourceStatus,
        syncedAt,
        boards: SEARCH_BOARDS
      });
    }

    // Analyze JD
    if (pathname === '/api/analyze-jd' && method === 'POST') {
      const profile = await getStoredProfile();
      const body = await readBody(req);
      const analysis = await analyzeJDHybrid({
        jdText: body.jdText || '',
        jobTitle: body.jobTitle || '',
        company: body.company || '',
        profile
      });
      return sendJson(res, 200, analysis);
    }

    // Tailor Resume
    if (pathname === '/api/tailor-resume' && method === 'POST') {
      const profile = await getStoredProfile();
      const body = await readBody(req);
      const result = await tailorResumeHybrid({
        jdText: body.jdText || '',
        jobTitle: body.jobTitle || '',
        company: body.company || '',
        profile
      });
      return sendJson(res, 200, result);
    }

    // Generate Outreach
    if (pathname === '/api/generate-outreach' && method === 'POST') {
      const profile = await getStoredProfile();
      const body = await readBody(req);
      const result = await generateOutreachHybrid({
        jdText: body.jdText || '',
        jobTitle: body.jobTitle || '',
        company: body.company || '',
        profile
      });
      return sendJson(res, 200, result);
    }

    // Applications CRUD
    if (pathname === '/api/applications' && method === 'GET') {
      const apps = await readJson(APPS_FILE, []);
      return sendJson(res, 200, { applications: apps });
    }

    if (pathname === '/api/applications' && method === 'POST') {
      const body = await readBody(req);
      const apps = await readJson(APPS_FILE, []);
      const newApp = {
        id: crypto.randomUUID(),
        title: (body.title || 'Generative AI Role').trim(),
        company: (body.company || 'Unknown Company').trim(),
        url: (body.url || '').trim(),
        salary: (body.salary || '').trim(),
        source: (body.source || 'Manual').trim(),
        status: body.status || 'Saved',
        matchScore: Number(body.matchScore || 0),
        notes: (body.notes || '').trim(),
        jdText: (body.jdText || '').trim(),
        followUpDate: body.followUpDate || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      apps.unshift(newApp);
      await writeJson(APPS_FILE, apps);
      return sendJson(res, 201, { application: newApp, applications: apps });
    }

    const appIdMatch = pathname.match(/^\/api\/applications\/([^/]+)$/);
    if (appIdMatch && method === 'PATCH') {
      const id = decodeURIComponent(appIdMatch[1]);
      const body = await readBody(req);
      const apps = await readJson(APPS_FILE, []);
      const idx = apps.findIndex((a) => a.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Application not found' });
      apps[idx] = {
        ...apps[idx],
        ...body,
        id: apps[idx].id,
        updatedAt: new Date().toISOString()
      };
      await writeJson(APPS_FILE, apps);
      return sendJson(res, 200, { application: apps[idx], applications: apps });
    }

    if (appIdMatch && method === 'DELETE') {
      const id = decodeURIComponent(appIdMatch[1]);
      const apps = await readJson(APPS_FILE, []);
      const filtered = apps.filter((a) => a.id !== id);
      await writeJson(APPS_FILE, filtered);
      return sendJson(res, 200, { ok: true, applications: filtered });
    }

    // 30-Day Roadmap & Progress
    if (pathname === '/api/roadmap' && method === 'GET') {
      const progress = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {} });
      return sendJson(res, 200, {
        tasks: ROADMAP_TASKS,
        completedIds: progress.completedIds || []
      });
    }

    if (pathname === '/api/roadmap' && method === 'POST') {
      const body = await readBody(req);
      const existing = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {} });
      const completedIds = Array.isArray(body.completedIds) ? body.completedIds : existing.completedIds || [];
      await writeJson(PROGRESS_FILE, { ...existing, completedIds });
      return sendJson(res, 200, { completedIds });
    }

    // Interview Q&A Bank
    if (pathname === '/api/qa' && method === 'GET') {
      const progress = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {} });
      return sendJson(res, 200, {
        categories: INTERVIEW_CATEGORIES,
        items: INTERVIEW_BANK,
        qaStatus: progress.qaStatus || {}
      });
    }

    if (pathname === '/api/qa/status' && method === 'POST') {
      const body = await readBody(req);
      const { id, status } = body;
      const allowed = new Set(['forgot', 'shaky', 'locked', '']);
      if (!id || !allowed.has(status)) {
        return sendJson(res, 400, { error: 'Invalid Q&A id or status' });
      }
      const existing = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {}, solvedPythonIds: [] });
      const qaStatus = { ...(existing.qaStatus || {}) };
      if (!status) delete qaStatus[id];
      else qaStatus[id] = status;
      await writeJson(PROGRESS_FILE, { ...existing, qaStatus });
      return sendJson(res, 200, { qaStatus });
    }

    // Python Live Coding Lab
    if (pathname === '/api/python-lab' && method === 'GET') {
      const progress = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {}, solvedPythonIds: [] });
      return sendJson(res, 200, {
        items: PYTHON_LAB,
        solvedIds: progress.solvedPythonIds || []
      });
    }

    if (pathname === '/api/python-lab/progress' && method === 'POST') {
      const body = await readBody(req);
      const existing = await readJson(PROGRESS_FILE, { completedIds: [], qaStatus: {}, solvedPythonIds: [] });
      const solvedPythonIds = Array.isArray(body.solvedIds) ? body.solvedIds : [];
      await writeJson(PROGRESS_FILE, { ...existing, solvedPythonIds });
      return sendJson(res, 200, { solvedIds: solvedPythonIds });
    }

    // Curated Resource Library + GitHub Portfolio Checklist
    if (pathname === '/api/resources' && method === 'GET') {
      const progress = await readJson(PROGRESS_FILE, {
        completedIds: [],
        qaStatus: {},
        solvedPythonIds: [],
        doneResourceIds: [],
        doneGithubIds: []
      });
      return sendJson(res, 200, {
        resources: RESOURCES_DATA,
        githubChecklist: GITHUB_PORTFOLIO_CHECKLIST,
        doneResourceIds: progress.doneResourceIds || [],
        doneGithubIds: progress.doneGithubIds || []
      });
    }

    if (pathname === '/api/resources/progress' && method === 'POST') {
      const body = await readBody(req);
      const existing = await readJson(PROGRESS_FILE, {
        completedIds: [],
        qaStatus: {},
        solvedPythonIds: [],
        doneResourceIds: [],
        doneGithubIds: []
      });
      const updated = {
        ...existing,
        doneResourceIds: Array.isArray(body.doneResourceIds) ? body.doneResourceIds : existing.doneResourceIds || [],
        doneGithubIds: Array.isArray(body.doneGithubIds) ? body.doneGithubIds : existing.doneGithubIds || []
      };
      await writeJson(PROGRESS_FILE, updated);
      return sendJson(res, 200, {
        doneResourceIds: updated.doneResourceIds,
        doneGithubIds: updated.doneGithubIds
      });
    }

    // Guided 21-Day Journey (Day 1 -> Day 21)
    if (pathname === '/api/daily-plan' && method === 'GET') {
      const progress = await readJson(PROGRESS_FILE, { doneDailyStepIds: [] });
      return sendJson(res, 200, {
        days: DAILY_PLAN,
        doneStepIds: progress.doneDailyStepIds || []
      });
    }

    if (pathname === '/api/daily-plan/progress' && method === 'POST') {
      const body = await readBody(req);
      const existing = await readJson(PROGRESS_FILE, { doneDailyStepIds: [] });
      const doneDailyStepIds = Array.isArray(body.doneStepIds) ? body.doneStepIds : existing.doneDailyStepIds || [];
      await writeJson(PROGRESS_FILE, { ...existing, doneDailyStepIds });
      return sendJson(res, 200, { doneStepIds: doneDailyStepIds });
    }

    // Curated India/Global Boards
    if (pathname === '/api/boards' && method === 'GET') {
      return sendJson(res, 200, { boards: SEARCH_BOARDS });
    }

    // Static assets (local Node server AND Vercel fallback when invoked directly)
    if (method === 'GET') {
      return serveStatic(pathname, res);
    }

    return sendJson(res, 404, { error: 'Route not found' });
  } catch (err) {
    console.error('[server error]', err);
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
}

