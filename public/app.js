const state = {
  profile: null,
  jobs: [],
  boards: [],
  applications: [],
  roadmapTasks: [],
  completedIds: [],
  qaItems: [],
  qaCategories: [],
  qaStatus: {},
  qaMode: 'drill',
  drillIndex: 0,
  drillTimerId: null,
  pythonLab: [],
  solvedPythonIds: [],
  pyFilterMode: 'top5',
  resources: [],
  githubChecklist: [],
  doneResourceIds: [],
  doneGithubIds: [],
  resFilterMode: 'top10',
  dailyDays: [],
  doneDailyStepIds: [],
  activeDayNum: 1,
  sources: null,
  sourceStatus: [],
  autoRefreshTimerId: null,
  activeJob: {
    title: 'Generative AI Intern (Python + LLM APIs)',
    company: 'Early-Stage AI SaaS Startup',
    url: '',
    salary: '₹12,000 – ₹20,000 / mo',
    jdText: ''
  },
  tailoredResume: null,
  lastAnalysis: null
};

const TAB_META = {
  daily: ['21-Day Guided Plan', 'Click Start → finish Step 1, Next, Step 2, Next → Interview Ready in 21 Days!'],
  jobs: ['Job Hunter', 'Discover GenAI fresher & remote roles scored against your real skills'],
  feeds: ['Live Feeds Hub', 'Connect legal job APIs, Greenhouse/Lever boards, RSS alerts & Gmail webhook'],
  resume: ['Resume Builder', 'Tailor a clean 1-page ATS resume with Projects placed BEFORE Education'],
  copilot: ['Apply Copilot', 'Generate Founder Cold DMs, Emails, Cover Letters & Gap Interview Answers'],
  tracker: ['Application Tracker', 'Track every saved, applied, follow-up, and interview lead'],
  sprint: ['30-Day GenAI Sprint', 'Dec 19 → Jan 18 execution plan to get interview-ready fast'],
  interview: ['Interview Brain (A to Z)', 'Latest 2025/26 GenAI + Python Q&As with Hinglish Memory Hooks & Active Recall Drill'],
  pylab: ['Python Live-Coding Lab', '8 real 5-minute Python tasks asked in GenAI fresher/intern interviews'],
  resources: ['Jan Fast-Track Resources', 'Curated clickable links from your AI Engineer Roadmap PDF + GitHub checklist'],
  profile: ['Profile & AI Key', 'Edit your real profile, 2-year gap framing, and optional Gemini API key']
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

const LS_KEY = 'genai_copilot_progress_v1';

function readLocalBackup() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '{}');
  } catch {
    return {};
  }
}

function writeLocalBackup(patch) {
  try {
    const prev = readLocalBackup();
    localStorage.setItem(LS_KEY, JSON.stringify({ ...prev, ...patch }));
  } catch {
    // ignore quota / private mode
  }
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function switchTab(tab) {
  $$('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  $$('.tab-panel').forEach((panel) => panel.classList.toggle('active', panel.id === `tab-${tab}`));
  const [title, subtitle] = TAB_META[tab] || ['GenAI Copilot', ''];
  $('#page-title').textContent = title;
  $('#page-subtitle').textContent = subtitle;
  if (tab === 'copilot') {
    updateCopilotHeader();
  }
}

function scoreClass(score) {
  if (score >= 70) return 'score-high';
  if (score >= 48) return 'score-mid';
  return 'score-low';
}

function updateEngineBadge() {
  const hasKey = Boolean(state.profile?.hasGeminiKey);
  $('#engine-status-text').textContent = hasKey
    ? `Gemini (${state.profile.geminiModel || '3.5-flash-lite'})`
    : 'Local ATS Engine';
  const badge = $('#gemini-key-badge');
  if (badge) {
    badge.textContent = hasKey
      ? `Saved: ${state.profile.geminiApiKeyMasked}`
      : 'Not configured (using local)';
    badge.className = hasKey ? 'badge badge-emerald' : 'badge';
  }
}

function updateCopilotHeader() {
  const t = $('#active-job-title').value.trim() || state.activeJob.title || 'Generative AI Intern / Fresher';
  const c = $('#active-job-company').value.trim() || state.activeJob.company || 'Target Startup';
  $('#copilot-role-display').textContent = `${t} · ${c}`;
}

/* ---------- JOB HUNTER ---------- */
async function loadJobs() {
  const q = $('#job-search-input').value.trim() || 'generative ai';
  const mode = $('#job-mode-select').value;
  $('#jobs-list').innerHTML = '<div class="empty-card">Searching live APIs + curated fresher pack…</div>';

  try {
    const data = await api(`/api/jobs?q=${encodeURIComponent(q)}&mode=${encodeURIComponent(mode)}`);
    state.jobs = data.jobs || [];
    state.boards = data.boards || [];

    $('#nav-jobs-count').textContent = state.jobs.length;
    $('#stat-jobs-count').textContent = state.jobs.length;
    $('#stat-jobs-sources').textContent = data.liveCount > 0
      ? `${data.liveCount} live + curated`
      : 'Offline fallback active';
    $('#jobs-result-meta').textContent = data.sources.join(' · ');

    renderJobs();
    renderBoards();

    if (!state.activeJob.jdText && state.jobs[0]) {
      setActiveJob(state.jobs[0], false);
    }
  } catch (err) {
    $('#jobs-list').innerHTML = `<div class="empty-card">Error loading jobs: ${esc(err.message)}</div>`;
  }
}

function renderJobs() {
  const container = $('#jobs-list');
  if (!state.jobs.length) {
    container.innerHTML = '<div class="empty-card">No jobs matched that filter. Try "python", "ai", or switch to "All Matches".</div>';
    return;
  }

  container.innerHTML = state.jobs.map((job, idx) => `
    <article class="job-card">
      <div class="job-top">
        <div>
          <h3 class="job-title">${esc(job.title)}</h3>
          <div class="job-company">${esc(job.company)} · ${esc(job.location)}</div>
        </div>
        <span class="score-ring ${scoreClass(job.matchScore)}">${job.matchScore}% match</span>
      </div>
      <div class="job-meta-row">
        <span>💰 ${esc(job.salary || 'Not disclosed')}</span>
        <span>•</span>
        <span>${esc(job.type || 'Role')}</span>
        <span>•</span>
        <span>${esc(job.source)}</span>
        ${job.postedAt ? `<span>•</span><span>${esc(job.postedAt)}</span>` : ''}
      </div>
      <p class="job-desc-snippet">${esc(job.description)}</p>
      <div class="chip-row">
        ${(job.matchedSkills || []).slice(0, 5).map((s) => `<span class="chip chip-match">✓ ${esc(s)}</span>`).join('')}
        ${(job.missingSkills || []).slice(0, 3).map((s) => `<span class="chip chip-miss">+ ${esc(s)}</span>`).join('')}
      </div>
      <div class="job-actions">
        <button class="btn btn-primary btn-sm" data-action="tailor" data-idx="${idx}">Tailor Resume</button>
        <button class="btn btn-secondary btn-sm" data-action="copilot" data-idx="${idx}">Draft DM / Email</button>
        <button class="btn btn-secondary btn-sm" data-action="track" data-idx="${idx}">+ Track</button>
        <a class="btn btn-secondary btn-sm" href="${esc(job.url)}" target="_blank" rel="noreferrer">Open Listing ↗</a>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const job = state.jobs[Number(btn.dataset.idx)];
      if (!job) return;
      if (btn.dataset.action === 'tailor') {
        setActiveJob(job, true);
        switchTab('resume');
        await runTailorResume();
      } else if (btn.dataset.action === 'copilot') {
        setActiveJob(job, true);
        switchTab('copilot');
        await runGenerateOutreach();
      } else if (btn.dataset.action === 'track') {
        await quickTrackJob(job);
      }
    });
  });
}

function renderBoards() {
  $('#boards-list').innerHTML = state.boards.map((b) => `
    <a class="board-link" href="${esc(b.url)}" target="_blank" rel="noreferrer">
      <div class="board-name">${esc(b.name)} ↗</div>
      <div class="board-tip">${esc(b.tip)}</div>
    </a>
  `).join('');
}

function setActiveJob(job, announce = false) {
  state.activeJob = {
    title: job.title || '',
    company: job.company || '',
    url: job.url || '',
    salary: job.salary || '',
    source: job.source || 'Job Hunter',
    matchScore: job.matchScore || 0,
    jdText: job.description || ''
  };
  $('#active-job-title').value = state.activeJob.title;
  $('#active-job-company').value = state.activeJob.company;
  $('#active-jd-text').value = state.activeJob.jdText;
  updateCopilotHeader();
  if (announce) toast(`Loaded: ${job.title}`);
}

/* ---------- RESUME BUILDER ---------- */
function renderResumeSheet(tailored) {
  const data = tailored || state.profile;
  if (!data) return;

  const contactParts = [data.location, data.phone, data.email, data.github, data.linkedin, data.portfolio]
    .filter(Boolean)
    .map(esc);

  const projectsHtml = (data.projects || []).map((p) => `
    <div class="rs-item">
      <div class="rs-item-head">
        <div><span class="rs-item-title">${esc(p.title)}</span> <span class="rs-item-sub">| ${esc(p.tech || '')}</span></div>
        <div class="rs-item-sub">${esc(p.link || '')}</div>
      </div>
      <ul class="rs-bullets">
        ${(p.bullets || []).filter(Boolean).map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  const expHtml = (data.experience || []).map((e) => `
    <div class="rs-item">
      <div class="rs-item-head">
        <div><span class="rs-item-title">${esc(e.role)}</span> — ${esc(e.company)}</div>
        <div class="rs-item-sub">${esc(e.period || '')}</div>
      </div>
      <ul class="rs-bullets">
        ${(e.bullets || []).filter(Boolean).map((b) => `<li>${esc(b)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  const certsHtml = (data.certifications || []).filter(Boolean).length
    ? `
      <div class="rs-section">
        <h3 class="rs-section-title">Certifications &amp; Learning</h3>
        <ul class="rs-bullets">
          ${(data.certifications || []).filter(Boolean).map((c) => `<li>${esc(c)}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  $('#resume-sheet').innerHTML = `
    <div class="rs-header">
      <h2 class="rs-name">${esc(data.fullName || 'Your Name')}</h2>
      <div class="rs-headline">${esc(data.headline || '')}</div>
      <div class="rs-contact">${contactParts.join(' · ')}</div>
    </div>

    <div class="rs-section">
      <h3 class="rs-section-title">Summary</h3>
      <p class="rs-summary">${esc(data.summary || '')}</p>
    </div>

    <div class="rs-section">
      <h3 class="rs-section-title">Technical Skills</h3>
      <div class="rs-skills">${(data.skills || []).map(esc).join(' • ')}</div>
    </div>

    <div class="rs-section">
      <h3 class="rs-section-title">Generative AI Projects (Proof of Work)</h3>
      ${projectsHtml}
    </div>

    ${expHtml ? `
      <div class="rs-section">
        <h3 class="rs-section-title">Hands-On Experience</h3>
        ${expHtml}
      </div>
    ` : ''}

    <div class="rs-section">
      <h3 class="rs-section-title">Education</h3>
      <div class="rs-item">
        <div class="rs-item-head">
          <div><span class="rs-item-title">${esc(data.degree || '')}</span> — ${esc(data.college || '')}</div>
          <div class="rs-item-sub">${esc(data.graduationYear || '')}</div>
        </div>
      </div>
    </div>

    ${certsHtml}
  `;
}

async function runTailorResume() {
  const jobTitle = $('#active-job-title').value.trim();
  const company = $('#active-job-company').value.trim();
  const jdText = $('#active-jd-text').value.trim();
  const btn = $('#tailor-resume-btn');
  btn.disabled = true;
  btn.textContent = 'Analyzing…';

  try {
    const res = await api('/api/tailor-resume', {
      method: 'POST',
      body: JSON.stringify({ jobTitle, company, jdText })
    });
    state.tailoredResume = res.tailored;
    state.lastAnalysis = res.analysis;
    $('#resume-engine-badge').textContent = res.engine || 'local-ats';
    renderResumeSheet(res.tailored);

    const a = res.analysis;
    const fb = $('#ats-feedback');
    fb.classList.remove('hidden');
    fb.innerHTML = `
      <div class="ats-score-header">
        <strong>ATS Match Score</strong>
        <span class="score-ring ${scoreClass(a.matchScore)}">${a.matchScore}%</span>
      </div>
      <div class="small muted"><strong>Role Fit:</strong> ${esc(a.roleFit)}</div>
      <div class="small muted"><strong>Gap Screening:</strong> ${esc(a.gapRisk)}</div>
      <div class="chip-row" style="margin-top:8px">
        ${(a.matchedSkills || []).map((s) => `<span class="chip chip-match">✓ ${esc(s)}</span>`).join('')}
        ${(a.missingSkills || []).map((s) => `<span class="chip chip-miss">Missing: ${esc(s)}</span>`).join('')}
      </div>
      <ul class="ats-actions-list">
        ${(a.quickActions || []).map((item) => `<li>${esc(item)}</li>`).join('')}
      </ul>
      ${res.warning ? `<p class="small" style="color:var(--amber);margin:8px 0 0">${esc(res.warning)}</p>` : ''}
    `;
    toast('Resume tailored to target JD!');
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Analyze & Tailor Resume';
  }
}

/* ---------- APPLY COPILOT ---------- */
async function runGenerateOutreach() {
  const jobTitle = $('#active-job-title').value.trim() || state.activeJob.title;
  const company = $('#active-job-company').value.trim() || state.activeJob.company;
  const jdText = $('#active-jd-text').value.trim() || state.activeJob.jdText;
  const btn = $('#generate-outreach-btn');
  btn.disabled = true;
  btn.textContent = 'Generating…';

  try {
    const res = await api('/api/generate-outreach', {
      method: 'POST',
      body: JSON.stringify({ jobTitle, company, jdText })
    });
    $('#outreach-dm').value = res.coldDM || '';
    $('#outreach-gap').value = res.gapAnswer || '';
    $('#outreach-email-subject').value = res.coldEmailSubject || '';
    $('#outreach-email').value = res.coldEmailBody || '';
    $('#outreach-cover').value = res.coverLetter || '';
    toast(`Outreach pack ready (${res.engine})`);
  } catch (err) {
    toast(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Generate Outreach Pack';
  }
}

/* ---------- TRACKER ---------- */
async function loadApplications() {
  const data = await api('/api/applications');
  state.applications = data.applications || [];
  renderTracker();
}

function renderTracker() {
  const count = state.applications.length;
  const applied = state.applications.filter((a) => ['Applied', 'Follow-Up', 'Interview', 'Offer'].includes(a.status)).length;
  $('#nav-apps-count').textContent = count;
  $('#stat-apps-count').textContent = count;
  $('#stat-apps-applied').textContent = `${applied} applied so far`;

  const tbody = $('#tracker-tbody');
  if (!count) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-cell">No tracked applications yet. Click "+ Track" on any job or "+ Add Job URL".</td></tr>';
    return;
  }

  const statuses = ['Saved', 'Tailored', 'Applied', 'Follow-Up', 'Interview', 'Offer', 'Rejected'];
  tbody.innerHTML = state.applications.map((app) => `
    <tr>
      <td>
        <strong>${esc(app.title)}</strong>
        <div class="muted small">${esc(app.company)}${app.url ? ` · <a href="${esc(app.url)}" target="_blank" rel="noreferrer">Link ↗</a>` : ''}</div>
      </td>
      <td>${app.matchScore ? `<span class="score-ring ${scoreClass(app.matchScore)}">${app.matchScore}%</span>` : '—'}</td>
      <td class="small">${esc(app.salary || '—')}</td>
      <td>
        <select class="select" data-app-status="${esc(app.id)}" style="min-width:120px">
          ${statuses.map((s) => `<option ${s === app.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </td>
      <td><input type="date" class="input" data-app-date="${esc(app.id)}" value="${esc(app.followUpDate || '')}" style="min-width:130px" /></td>
      <td class="small">${esc(app.notes || '—')}</td>
      <td>
        <div class="btn-row">
          <button class="btn btn-secondary btn-sm" data-app-tailor="${esc(app.id)}">Tailor</button>
          <button class="btn btn-danger btn-sm" data-app-del="${esc(app.id)}">✕</button>
        </div>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('[data-app-status]').forEach((sel) => {
    sel.addEventListener('change', async () => {
      const id = sel.dataset.appStatus;
      const res = await api(`/api/applications/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: sel.value })
      });
      state.applications = res.applications;
      renderTracker();
      toast('Status updated');
    });
  });

  tbody.querySelectorAll('[data-app-date]').forEach((inp) => {
    inp.addEventListener('change', async () => {
      const id = inp.dataset.appDate;
      const res = await api(`/api/applications/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ followUpDate: inp.value })
      });
      state.applications = res.applications;
      toast('Follow-up date saved');
    });
  });

  tbody.querySelectorAll('[data-app-tailor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = state.applications.find((a) => a.id === btn.dataset.appTailor);
      if (!found) return;
      setActiveJob({ ...found, description: found.jdText || '' }, true);
      switchTab('resume');
    });
  });

  tbody.querySelectorAll('[data-app-del]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await api(`/api/applications/${encodeURIComponent(btn.dataset.appDel)}`, {
        method: 'DELETE'
      });
      state.applications = res.applications;
      renderTracker();
      toast('Application removed');
    });
  });
}

async function quickTrackJob(job) {
  const res = await api('/api/applications', {
    method: 'POST',
    body: JSON.stringify({
      title: job.title,
      company: job.company,
      url: job.url,
      salary: job.salary,
      source: job.source || 'Job Hunter',
      status: 'Saved',
      matchScore: job.matchScore || 0,
      jdText: job.description || ''
    })
  });
  state.applications = res.applications;
  renderTracker();
  toast(`Saved "${job.title}" to Tracker`);
}

/* ---------- 30-DAY SPRINT & INTERVIEW BRAIN ---------- */
async function loadRoadmapAndQA() {
  const [rm, qa] = await Promise.all([api('/api/roadmap'), api('/api/qa')]);
  const backup = readLocalBackup();
  state.roadmapTasks = rm.tasks || [];
  state.completedIds = (rm.completedIds && rm.completedIds.length) ? rm.completedIds : (backup.completedIds || []);
  state.qaItems = qa.items || [];
  state.qaCategories = qa.categories || [];
  const serverQa = qa.qaStatus || {};
  state.qaStatus = Object.keys(serverQa).length ? serverQa : (backup.qaStatus || {});
  writeLocalBackup({ completedIds: state.completedIds, qaStatus: state.qaStatus });

  const catSel = $('#qa-category-select');
  if (catSel && catSel.options.length <= 1) {
    for (const cat of state.qaCategories) {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      catSel.appendChild(opt);
    }
  }

  renderRoadmap();
  renderInterviewBrain();
}

function renderRoadmap() {
  const total = state.roadmapTasks.length || 1;
  const done = state.completedIds.length;
  const pct = Math.round((done / total) * 100);

  $('#nav-sprint-pct').textContent = `${pct}%`;
  $('#stat-sprint-pct').textContent = `${pct}%`;
  $('#stat-sprint-count').textContent = `${done} / ${state.roadmapTasks.length} tasks done`;
  $('#sprint-progress-num').textContent = `${pct}%`;
  $('#sprint-progress-fill').style.width = `${pct}%`;
  $('#sprint-progress-label').textContent = `${done} of ${state.roadmapTasks.length} completed`;
  updateReadinessMeter();

  const grouped = new Map();
  for (const t of state.roadmapTasks) {
    if (!grouped.has(t.week)) grouped.set(t.week, []);
    grouped.get(t.week).push(t);
  }

  let html = '';
  for (const [week, tasks] of grouped.entries()) {
    html += `<div class="week-label">${esc(week)}</div>`;
    for (const t of tasks) {
      const checked = state.completedIds.includes(t.id);
      html += `
        <label class="task-row ${checked ? 'done' : ''}">
          <input type="checkbox" data-task-id="${esc(t.id)}" ${checked ? 'checked' : ''} />
          <div>
            <div class="task-day">${esc(t.day)}</div>
            <div class="task-title">${esc(t.title)}</div>
            <div class="task-detail">${esc(t.detail)}</div>
          </div>
        </label>
      `;
    }
  }
  $('#roadmap-list').innerHTML = html;

  $('#roadmap-list').querySelectorAll('input[data-task-id]').forEach((cb) => {
    cb.addEventListener('change', async () => {
      const id = cb.dataset.taskId;
      const set = new Set(state.completedIds);
      if (cb.checked) set.add(id);
      else set.delete(id);
      state.completedIds = Array.from(set);
      writeLocalBackup({ completedIds: state.completedIds });
      await api('/api/roadmap', {
        method: 'POST',
        body: JSON.stringify({ completedIds: state.completedIds })
      });
      renderRoadmap();
    });
  });
}

function getFilteredQA({ forDrill = false } = {}) {
  const q = ($('#qa-search-input')?.value || '').trim().toLowerCase();
  const cat = $('#qa-category-select')?.value || 'ALL';
  const prio = $('#qa-priority-select')?.value || 'ALL';

  const filtered = state.qaItems.filter((item) => {
    if (cat !== 'ALL' && item.category !== cat) return false;
    const st = state.qaStatus[item.id] || '';
    if (prio === 'TOP20' && !item.top20) return false;
    if (prio === 'MUST' && item.priority !== 'MUST') return false;
    if (prio === 'HOT' && item.priority !== 'HOT') return false;
    if (prio === 'REVISE' && st !== 'forgot' && st !== 'shaky') return false;
    if (q) {
      const blob = `${item.question} ${item.hook} ${item.answer} ${item.category} ${(item.keywords || []).join(' ')}`.toLowerCase();
      if (!blob.includes(q)) return false;
    }
    return true;
  });

  if (forDrill) {
    const statusWeight = { forgot: 0, shaky: 1, '': 2, locked: 3 };
    const prioWeight = { MUST: 0, HOT: 1, BONUS: 2 };
    return [...filtered].sort((a, b) => {
      const sa = statusWeight[state.qaStatus[a.id] || ''] ?? 2;
      const sb = statusWeight[state.qaStatus[b.id] || ''] ?? 2;
      if (sa !== sb) return sa - sb;
      return (prioWeight[a.priority] ?? 2) - (prioWeight[b.priority] ?? 2);
    });
  }
  return filtered;
}

function updateQAStats() {
  const total = state.qaItems.length;
  let locked = 0;
  let shaky = 0;
  let forgot = 0;
  for (const item of state.qaItems) {
    const st = state.qaStatus[item.id];
    if (st === 'locked') locked++;
    else if (st === 'shaky') shaky++;
    else if (st === 'forgot') forgot++;
  }
  $('#qa-stat-locked').textContent = locked;
  $('#qa-stat-shaky').textContent = shaky;
  $('#qa-stat-forgot').textContent = forgot;
  $('#qa-stat-total').textContent = total;
  $('#nav-qa-locked').textContent = `${locked}/${total}`;
  updateReadinessMeter();
}

function prioBadgeClass(priority) {
  if (priority === 'MUST') return 'badge badge-must';
  if (priority === 'HOT') return 'badge badge-hot';
  return 'badge';
}

function statusLabel(st) {
  if (st === 'locked') return '✅ Locked In';
  if (st === 'shaky') return '🤔 Shaky';
  if (st === 'forgot') return '😵 Forgot';
  return 'New';
}

async function rateQAItem(id, status, advanceDrill = false) {
  const res = await api('/api/qa/status', {
    method: 'POST',
    body: JSON.stringify({ id, status })
  });
  state.qaStatus = res.qaStatus || {};
  writeLocalBackup({ qaStatus: state.qaStatus });
  updateQAStats();
  if (advanceDrill) {
    const queue = getFilteredQA({ forDrill: true });
    if (status === 'forgot') {
      toast('Added to top of revision queue 🔁');
      state.drillIndex = queue.length > 1 ? 1 : 0;
    } else if (status === 'locked') {
      toast('Locked in! 💪');
      state.drillIndex = 0;
    } else {
      toast('Marked Shaky — will show again soon.');
      state.drillIndex = (state.drillIndex + 1) % Math.max(1, queue.length);
    }
    renderDrillCard();
  } else {
    renderSheetList();
  }
}

function stopDrillTimer() {
  if (state.drillTimerId) {
    clearInterval(state.drillTimerId);
    state.drillTimerId = null;
  }
  const btn = $('#drill-timer-btn');
  if (btn) btn.textContent = '⏱ 20s Speak Timer';
}

function renderDrillCard() {
  stopDrillTimer();
  const queue = getFilteredQA({ forDrill: true });
  if (!queue.length) {
    $('#drill-question').textContent = 'No questions match your current filter.';
    $('#drill-counter').textContent = '0 / 0';
    $('#drill-hint-box').classList.add('hidden');
    $('#drill-answer-box').classList.add('hidden');
    return;
  }
  if (state.drillIndex >= queue.length) state.drillIndex = 0;
  const item = queue[state.drillIndex];
  const st = state.qaStatus[item.id] || '';

  $('#drill-cat-badge').textContent = item.category;
  $('#drill-prio-badge').textContent = item.priority;
  $('#drill-prio-badge').className = prioBadgeClass(item.priority);
  $('#drill-status-badge').textContent = statusLabel(st);
  $('#drill-counter').textContent = `Card ${state.drillIndex + 1} / ${queue.length}`;
  $('#drill-question').textContent = item.question;
  $('#drill-hook').textContent = item.hook || '';
  $('#drill-keywords').innerHTML = (item.keywords || []).map((k) => `<span class="chip chip-match">⚡ ${esc(k)}</span>`).join('');
  $('#drill-answer').textContent = item.answer;
  const codeEl = $('#drill-code');
  if (item.code) {
    codeEl.textContent = item.code;
    codeEl.classList.remove('hidden');
  } else {
    codeEl.textContent = '';
    codeEl.classList.add('hidden');
  }

  $('#drill-hint-box').classList.add('hidden');
  $('#drill-answer-box').classList.add('hidden');
  $('#qa-drill-view').dataset.activeId = item.id;
}

function renderSheetList() {
  const items = getFilteredQA({ forDrill: false });
  $('#qa-sheet-count').textContent = `${items.length} questions`;
  if (!items.length) {
    $('#qa-list').innerHTML = '<div class="empty-card">No questions match this filter.</div>';
    return;
  }

  $('#qa-list').innerHTML = items.map((item, idx) => {
    const st = state.qaStatus[item.id] || '';
    return `
      <div class="qa-item">
        <button type="button" class="qa-q" data-qa-idx="${idx}">
          <span>${esc(item.question)}</span>
          <span class="qa-card-meta">
            <span class="${prioBadgeClass(item.priority)}">${esc(item.priority)}</span>
            <span class="qa-cat">${esc(item.category)}</span>
          </span>
        </button>
        <div class="qa-a hidden" id="qa-a-${idx}">
          <div class="drill-hint-box" style="margin-bottom:8px">
            <div class="hook-label">🧠 Memory Hook</div>
            <div class="hook-text">${esc(item.hook || '')}</div>
            <div class="chip-row" style="margin-top:6px;margin-bottom:0">
              ${(item.keywords || []).map((k) => `<span class="chip chip-match">⚡ ${esc(k)}</span>`).join('')}
            </div>
          </div>
          <p class="drill-answer-text" style="font-size:13px">${esc(item.answer)}</p>
          ${item.code ? `<pre class="code-block">${esc(item.code)}</pre>` : ''}
          <div class="qa-rate-inline">
            <span class="muted small">Confidence: <strong>${statusLabel(st)}</strong></span>
            <button type="button" class="btn btn-danger btn-sm" data-sheet-rate="forgot" data-id="${esc(item.id)}">😵 Forgot</button>
            <button type="button" class="btn btn-amber btn-sm" data-sheet-rate="shaky" data-id="${esc(item.id)}">🤔 Shaky</button>
            <button type="button" class="btn btn-emerald btn-sm" data-sheet-rate="locked" data-id="${esc(item.id)}">✅ Locked</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  $('#qa-list').querySelectorAll('button[data-qa-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $(`#qa-a-${btn.dataset.qaIdx}`).classList.toggle('hidden');
    });
  });

  $('#qa-list').querySelectorAll('button[data-sheet-rate]').forEach((btn) => {
    btn.addEventListener('click', () => rateQAItem(btn.dataset.id, btn.dataset.sheetRate, false));
  });
}

function renderInterviewBrain() {
  updateQAStats();
  const isDrill = state.qaMode === 'drill';
  $('#qa-drill-view').classList.toggle('hidden', !isDrill);
  $('#qa-sheet-view').classList.toggle('hidden', isDrill);
  $('#qa-mode-drill-btn').className = isDrill ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  $('#qa-mode-sheet-btn').className = !isDrill ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  if (isDrill) renderDrillCard();
  else renderSheetList();
}

/* ---------- PYTHON LIVE CODING LAB ---------- */
async function loadPythonLab() {
  const data = await api('/api/python-lab');
  const backup = readLocalBackup();
  state.pythonLab = data.items || [];
  state.solvedPythonIds = (data.solvedIds && data.solvedIds.length) ? data.solvedIds : (backup.solvedPythonIds || []);
  writeLocalBackup({ solvedPythonIds: state.solvedPythonIds });
  renderPythonLab();
}

function renderPythonLab() {
  const top5Items = state.pythonLab.filter((x) => x.top5);
  const top5Solved = top5Items.filter((x) => state.solvedPythonIds.includes(x.id)).length;
  const total = state.pythonLab.length || 1;
  const solved = state.solvedPythonIds.length;
  const pct = state.pyFilterMode === 'top5'
    ? Math.round((top5Solved / (top5Items.length || 1)) * 100)
    : Math.round((solved / total) * 100);

  $('#nav-py-solved').textContent = `${solved}/${state.pythonLab.length}`;
  $('#pylab-progress-num').textContent = state.pyFilterMode === 'top5'
    ? `${top5Solved} / ${top5Items.length} Core`
    : `${solved} / ${state.pythonLab.length}`;
  $('#pylab-progress-fill').style.width = `${pct}%`;
  updateReadinessMeter();

  $('#py-filter-top5').className = state.pyFilterMode === 'top5' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  $('#py-filter-all').className = state.pyFilterMode === 'all' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';

  const visibleList = state.pyFilterMode === 'top5' ? top5Items : state.pythonLab;

  $('#pylab-list').innerHTML = visibleList.map((item) => {
    const idx = state.pythonLab.indexOf(item);
    const isSolved = state.solvedPythonIds.includes(item.id);
    return `
      <article class="pylab-card ${isSolved ? 'solved' : ''}">
        <div class="section-head" style="margin-bottom:0">
          <h3>${esc(item.title)}</h3>
          <span class="${item.top5 ? 'badge badge-must' : prioBadgeClass(item.difficulty)}">${item.top5 ? '🎯 TOP 5' : esc(item.difficulty)}</span>
        </div>
        <div class="muted small"><strong>Why asked:</strong> ${esc(item.askedFor)}</div>
        <p style="margin:0;font-size:13.5px"><strong>Task:</strong> ${esc(item.problem)}</p>
        <div class="drill-hint-box" style="margin-bottom:0">
          <div class="hook-label">🧠 Logic Trick</div>
          <div class="hook-text" style="font-size:13px">${esc(item.hook)}</div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" data-py-toggle="${idx}">Reveal Solution</button>
          <button type="button" class="btn btn-secondary btn-sm" data-py-copy="${idx}">Copy Code</button>
          <label class="btn ${isSolved ? 'btn-emerald' : 'btn-secondary'} btn-sm" style="cursor:pointer">
            <input type="checkbox" data-py-solved="${esc(item.id)}" ${isSolved ? 'checked' : ''} style="margin:0" />
            <span>${isSolved ? 'Solved ✅' : 'Mark Solved'}</span>
          </label>
        </div>
        <div class="hidden" id="py-sol-${idx}">
          <pre class="code-block">${esc(item.solution)}</pre>
          <ul class="pylab-walk">
            ${(item.walkthrough || []).map((w) => `<li>${esc(w)}</li>`).join('')}
          </ul>
        </div>
      </article>
    `;
  }).join('');

  $('#pylab-list').querySelectorAll('[data-py-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = $(`#py-sol-${btn.dataset.pyToggle}`);
      const hidden = box.classList.toggle('hidden');
      btn.textContent = hidden ? 'Reveal Solution' : 'Hide Solution';
    });
  });

  $('#pylab-list').querySelectorAll('[data-py-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const item = state.pythonLab[Number(btn.dataset.pyCopy)];
      if (!item) return;
      await navigator.clipboard.writeText(item.solution);
      toast('Python solution copied!');
    });
  });

  $('#pylab-list').querySelectorAll('[data-py-solved]').forEach((cb) => {
    cb.addEventListener('change', async () => {
      const set = new Set(state.solvedPythonIds);
      if (cb.checked) set.add(cb.dataset.pySolved);
      else set.delete(cb.dataset.pySolved);
      state.solvedPythonIds = Array.from(set);
      writeLocalBackup({ solvedPythonIds: state.solvedPythonIds });
      await api('/api/python-lab/progress', {
        method: 'POST',
        body: JSON.stringify({ solvedIds: state.solvedPythonIds })
      });
      renderPythonLab();
      toast(cb.checked ? 'Challenge solved! 🔥' : 'Unmarked');
    });
  });
}

function updateJanCountdown() {
  const target = new Date('2027-01-18T00:00:00+05:30');
  const diffDays = Math.max(0, Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  $('#jan-countdown').textContent = `${diffDays} days left to Jan 18 target`;
}

function updateReadinessMeter() {
  const elPct = $('#readiness-total-pct');
  if (!elPct) return;

  const coreQAs = state.qaItems.filter((q) => q.top20);
  const qaTotal = coreQAs.length || 1;
  const qaLocked = coreQAs.filter((q) => state.qaStatus[q.id] === 'locked').length;

  const corePy = state.pythonLab.filter((p) => p.top5);
  const pyTotal = corePy.length || 1;
  const pySolved = corePy.filter((p) => state.solvedPythonIds.includes(p.id)).length;

  const top10Res = state.resources.filter((r) => r.top10);
  const resTotal = top10Res.length || 1;
  const resDone = top10Res.filter((r) => state.doneResourceIds.includes(r.id)).length;

  const sgTotal = (state.roadmapTasks.length + state.githubChecklist.length) || 1;
  const sgDone = state.completedIds.length + state.doneGithubIds.length;

  const score = Math.round(
    (qaLocked / qaTotal) * 40 +
    (pySolved / pyTotal) * 25 +
    (resDone / resTotal) * 15 +
    (sgDone / sgTotal) * 20
  );

  elPct.textContent = `${score}%`;
  $('#readiness-total-fill').style.width = `${score}%`;
  $('#pillar-qa').textContent = `${qaLocked} / ${coreQAs.length}`;
  $('#pillar-py').textContent = `${pySolved} / ${corePy.length}`;
  $('#pillar-res').textContent = `${resDone} / ${top10Res.length}`;
  $('#pillar-sprint').textContent = `${sgDone} / ${state.roadmapTasks.length + state.githubChecklist.length}`;

  const verdict = $('#readiness-verdict');
  if (score >= 80) {
    verdict.textContent = 'Interview Ready! 🚀';
    verdict.className = 'badge badge-emerald';
  } else if (score >= 50) {
    verdict.textContent = 'Strong Momentum 💪';
    verdict.className = 'badge badge-hot';
  } else {
    verdict.textContent = 'Building Foundation';
    verdict.className = 'badge';
  }
}

/* ---------- GUIDED 21-DAY PLAN (DAY 1 -> DAY 21) ---------- */
async function loadDailyPlan() {
  const data = await api('/api/daily-plan');
  const backup = readLocalBackup();
  state.dailyDays = data.days || [];
  state.doneDailyStepIds = (data.doneStepIds && data.doneStepIds.length)
    ? data.doneStepIds
    : (backup.doneDailyStepIds || []);
  writeLocalBackup({ doneDailyStepIds: state.doneDailyStepIds });

  // Jump automatically to the first day that still has incomplete steps
  const firstIncomplete = state.dailyDays.find((d) =>
    d.steps.some((s) => !state.doneDailyStepIds.includes(s.id))
  );
  state.activeDayNum = firstIncomplete ? firstIncomplete.day : (state.dailyDays[0]?.day || 1);
  renderDailyPlan();
}

function isDayCompleted(dayObj) {
  return dayObj.steps.every((s) => state.doneDailyStepIds.includes(s.id));
}

async function toggleDailyStep(step, markDone = true) {
  const set = new Set(state.doneDailyStepIds);
  if (markDone) set.add(step.id);
  else set.delete(step.id);
  state.doneDailyStepIds = Array.from(set);
  writeLocalBackup({ doneDailyStepIds: state.doneDailyStepIds });
  await api('/api/daily-plan/progress', {
    method: 'POST',
    body: JSON.stringify({ doneStepIds: state.doneDailyStepIds })
  });

  // Sync underlying trackers automatically so Readiness Meter updates too!
  if (markDone && step.kind === 'resource' && step.refId && !state.doneResourceIds.includes(step.refId)) {
    state.doneResourceIds = [...state.doneResourceIds, step.refId];
    writeLocalBackup({ doneResourceIds: state.doneResourceIds });
    api('/api/resources/progress', { method: 'POST', body: JSON.stringify({ doneResourceIds: state.doneResourceIds }) }).catch(() => {});
    renderResources();
  }
  if (markDone && step.kind === 'code' && step.refId && !state.solvedPythonIds.includes(step.refId)) {
    state.solvedPythonIds = [...state.solvedPythonIds, step.refId];
    writeLocalBackup({ solvedPythonIds: state.solvedPythonIds });
    api('/api/python-lab/progress', { method: 'POST', body: JSON.stringify({ solvedIds: state.solvedPythonIds }) }).catch(() => {});
    renderPythonLab();
  }
  if (markDone && step.kind === 'qa' && Array.isArray(step.qaIds)) {
    for (const qid of step.qaIds) {
      if (state.qaStatus[qid] !== 'locked') {
        state.qaStatus[qid] = 'locked';
        api('/api/qa/status', { method: 'POST', body: JSON.stringify({ id: qid, status: 'locked' }) }).catch(() => {});
      }
    }
    writeLocalBackup({ qaStatus: state.qaStatus });
    updateQAStats();
  }

  const currentDay = state.dailyDays.find((d) => d.day === state.activeDayNum);
  if (markDone && currentDay && isDayCompleted(currentDay)) {
    toast(`Day ${currentDay.day} Completed! 🎉 Click Next Day →`);
  } else if (markDone) {
    toast('Step done! Moving to next step →');
  }
  renderDailyPlan();
}

function renderStepDetailHtml(step) {
  if (step.kind === 'resource') {
    const r = state.resources.find((x) => x.id === step.refId);
    if (!r) return '';
    return `
      <div class="daily-step-detail">
        <div><strong>Why:</strong> ${esc(r.why)} · <strong>Do:</strong> ${esc(r.action)}</div>
        <div class="btn-row mt-md" style="margin-top:8px">
          <a class="btn btn-secondary btn-sm" href="${esc(r.url)}" target="_blank" rel="noreferrer">Open Free Video / Doc ↗</a>
        </div>
      </div>
    `;
  }
  if (step.kind === 'qa') {
    const qList = (step.qaIds || []).map((id) => state.qaItems.find((q) => q.id === id)).filter(Boolean);
    return `
      <div class="daily-step-detail">
        ${qList.map((q) => `
          <div style="margin-bottom:8px;padding:8px 10px;background:#fff;border:1px solid var(--border);border-radius:7px">
            <div style="font-weight:700;font-size:13px">${esc(q.question)}</div>
            <div class="small" style="color:#b45309;margin-top:2px"><strong>🧠 Hook:</strong> ${esc(q.hook)}</div>
            <div class="small muted" style="margin-top:3px">${esc(q.answer)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
  if (step.kind === 'code') {
    const p = state.pythonLab.find((x) => x.id === step.refId);
    if (!p) return '';
    return `
      <div class="daily-step-detail">
        <div><strong>Task:</strong> ${esc(p.problem)}</div>
        <div class="small" style="color:#b45309;margin-top:4px"><strong>🧠 Trick:</strong> ${esc(p.hook)}</div>
        <div class="btn-row" style="margin-top:8px">
          <button type="button" class="btn btn-secondary btn-sm" data-daily-goto="pylab">Open in Python Lab →</button>
        </div>
      </div>
    `;
  }
  if (step.kind === 'action') {
    return `
      <div class="daily-step-detail">
        <button type="button" class="btn btn-secondary btn-sm" data-daily-goto="${esc(step.targetTab)}">Open Tab Now →</button>
      </div>
    `;
  }
  return '';
}

function renderDailyPlan() {
  if (!state.dailyDays.length) return;
  const completedDays = state.dailyDays.filter(isDayCompleted).length;
  const dayObj = state.dailyDays.find((d) => d.day === state.activeDayNum) || state.dailyDays[0];
  const doneInDay = dayObj.steps.filter((s) => state.doneDailyStepIds.includes(s.id)).length;
  const firstPendingIdx = dayObj.steps.findIndex((s) => !state.doneDailyStepIds.includes(s.id));

  $('#nav-daily-badge').textContent = `Day ${dayObj.day}/${state.dailyDays.length}`;
  $('#daily-phase-badge').textContent = dayObj.phase;
  $('#daily-day-badge').textContent = `Day ${dayObj.day} of ${state.dailyDays.length}`;
  $('#daily-active-title').textContent = `Day ${dayObj.day}: ${dayObj.title}`;
  $('#daily-active-goal').textContent = dayObj.goal;
  $('#daily-start-btn').textContent = firstPendingIdx === -1 ? `✓ Day ${dayObj.day} Done` : `▶ Start Day ${dayObj.day}`;
  $('#daily-step-progress').textContent = `${doneInDay} / ${dayObj.steps.length} steps done`;
  $('#daily-overall-count').textContent = `${completedDays} / ${state.dailyDays.length} days completed`;

  const kindLabel = { resource: '📺 Step · Learn', qa: '⚡ Step · Interview Recall', code: '</> Step · Python Code', action: '🚀 Step · Build / Apply' };

  $('#daily-steps-list').innerHTML = dayObj.steps.map((step, idx) => {
    const done = state.doneDailyStepIds.includes(step.id);
    const isCurrent = idx === firstPendingIdx;
    return `
      <div class="daily-step-card ${done ? 'done' : (isCurrent ? 'current' : '')}" id="daily-step-card-${idx}">
        <div class="daily-step-top">
          <div>
            <div class="daily-step-num">${kindLabel[step.kind] || 'Step'} ${idx + 1}</div>
            <div class="daily-step-title">${esc(step.label)}</div>
          </div>
          <div class="btn-row">
            ${done
              ? `<button type="button" class="btn btn-emerald btn-sm" data-daily-undo="${esc(step.id)}">✓ Done (Undo)</button>`
              : `<button type="button" class="btn btn-primary btn-sm" data-daily-done="${esc(step.id)}">${idx === dayObj.steps.length - 1 ? 'Complete Day ✓' : 'Done & Next →'}</button>`
            }
          </div>
        </div>
        ${(isCurrent || done) ? renderStepDetailHtml(step) : ''}
      </div>
    `;
  }).join('');

  $('#daily-steps-list').querySelectorAll('[data-daily-done]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = dayObj.steps.find((s) => s.id === btn.dataset.dailyDone);
      if (step) toggleDailyStep(step, true);
    });
  });

  $('#daily-steps-list').querySelectorAll('[data-daily-undo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = dayObj.steps.find((s) => s.id === btn.dataset.dailyUndo);
      if (step) toggleDailyStep(step, false);
    });
  });

  $('#daily-steps-list').querySelectorAll('[data-daily-goto]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.dailyGoto));
  });

  $('#daily-index-grid').innerHTML = state.dailyDays.map((d) => {
    const comp = isDayCompleted(d);
    const active = d.day === dayObj.day;
    const stepsDone = d.steps.filter((s) => state.doneDailyStepIds.includes(s.id)).length;
    return `
      <button type="button" class="day-tile ${active ? 'active' : ''} ${comp ? 'completed' : ''}" data-pick-day="${d.day}">
        <div class="day-tile-top">
          <span>DAY ${d.day}</span>
          <span>${comp ? '✅ Done' : `${stepsDone}/${d.steps.length}`}</span>
        </div>
        <div class="day-tile-title">${esc(d.title)}</div>
      </button>
    `;
  }).join('');

  $('#daily-index-grid').querySelectorAll('[data-pick-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeDayNum = Number(btn.dataset.pickDay);
      renderDailyPlan();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ---------- CURATED RESOURCES (FROM USER'S PDF) ---------- */
async function loadResources() {
  const data = await api('/api/resources');
  const backup = readLocalBackup();
  state.resources = data.resources || [];
  state.githubChecklist = data.githubChecklist || [];
  state.doneResourceIds = (data.doneResourceIds && data.doneResourceIds.length) ? data.doneResourceIds : (backup.doneResourceIds || []);
  state.doneGithubIds = (data.doneGithubIds && data.doneGithubIds.length) ? data.doneGithubIds : (backup.doneGithubIds || []);
  writeLocalBackup({ doneResourceIds: state.doneResourceIds, doneGithubIds: state.doneGithubIds });
  renderResources();
  renderGithubChecklist();
}

function renderResources() {
  const q = ($('#res-search-input')?.value || '').trim().toLowerCase();
  const month = $('#res-month-select')?.value || 'ALL';

  const top10Items = state.resources.filter((r) => r.top10);
  const top10Total = top10Items.length || 1;
  const top10Done = top10Items.filter((r) => state.doneResourceIds.includes(r.id)).length;
  const pct = Math.round((top10Done / top10Total) * 100);

  $('#nav-res-done').textContent = `${state.doneResourceIds.length}`;
  $('#res-progress-num').textContent = `${pct}%`;
  $('#res-progress-fill').style.width = `${pct}%`;
  $('#res-progress-label').textContent = `${top10Done} / ${top10Total} Top-10 items done`;
  updateReadinessMeter();

  $('#res-filter-top10').className = state.resFilterMode === 'top10' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  $('#res-filter-fast').className = state.resFilterMode === 'fast' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  $('#res-filter-hindi').className = state.resFilterMode === 'hindi' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
  $('#res-filter-all').className = state.resFilterMode === 'all' ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';

  const filtered = state.resources.filter((r) => {
    if (state.resFilterMode === 'top10' && !r.top10) return false;
    if (state.resFilterMode === 'fast' && !r.fastTrack) return false;
    if (state.resFilterMode === 'hindi' && !r.hindi) return false;
    if (month !== 'ALL' && String(r.month) !== month) return false;
    if (q) {
      const blob = `${r.title} ${r.why} ${r.week} ${r.type}`.toLowerCase();
      if (!blob.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    $('#resources-list').innerHTML = '<div class="empty-card">No resources match this filter. Try "All 47 (After Job)".</div>';
    return;
  }

  $('#resources-list').innerHTML = filtered.map((r) => {
    const done = state.doneResourceIds.includes(r.id);
    return `
      <article class="job-card" style="${done ? 'opacity:0.75;background:#f8fafc' : ''}">
        <div class="job-top">
          <div>
            <div class="chip-row" style="margin-bottom:6px">
              <span class="badge ${r.top10 ? 'badge-must' : (r.fastTrack ? 'badge-hot' : '')}">${r.top10 ? '🎯 JAN TOP-10' : (r.fastTrack ? '🔥 FAST-TRACK' : 'AFTER JOB')}</span>
              <span class="badge">${esc(r.type)}</span>
              <span class="badge">${esc(r.week)}</span>
              ${r.hindi ? '<span class="badge badge-hot">🇮🇳 Hindi</span>' : ''}
            </div>
            <h3 class="job-title" style="${done ? 'text-decoration:line-through' : ''}">
              <a href="${esc(r.url)}" target="_blank" rel="noreferrer" style="color:inherit;text-decoration:none">${esc(r.title)} ↗</a>
            </h3>
          </div>
          <label class="btn ${done ? 'btn-emerald' : 'btn-secondary'} btn-sm" style="cursor:pointer;white-space:nowrap">
            <input type="checkbox" data-res-done="${esc(r.id)}" ${done ? 'checked' : ''} style="margin:0" />
            <span>${done ? 'Done' : 'Mark'}</span>
          </label>
        </div>
        <p style="margin:8px 0 4px;font-size:13px;color:var(--ink-2)"><strong>Why:</strong> ${esc(r.why)}</p>
        <div class="muted small"><strong>Do this:</strong> ${esc(r.action)} · <a href="${esc(r.url)}" target="_blank" rel="noreferrer">Open Free Link ↗</a></div>
      </article>
    `;
  }).join('');

  $('#resources-list').querySelectorAll('[data-res-done]').forEach((cb) => {
    cb.addEventListener('change', async () => {
      const set = new Set(state.doneResourceIds);
      if (cb.checked) set.add(cb.dataset.resDone);
      else set.delete(cb.dataset.resDone);
      state.doneResourceIds = Array.from(set);
      writeLocalBackup({ doneResourceIds: state.doneResourceIds });
      await api('/api/resources/progress', {
        method: 'POST',
        body: JSON.stringify({ doneResourceIds: state.doneResourceIds })
      });
      renderResources();
    });
  });
}

function renderGithubChecklist() {
  const total = state.githubChecklist.length;
  const done = state.doneGithubIds.length;
  $('#gh-check-count').textContent = `${done}/${total}`;
  updateReadinessMeter();
  $('#gh-checklist').innerHTML = state.githubChecklist.map((item) => {
    const checked = state.doneGithubIds.includes(item.id);
    return `
      <label class="task-row ${checked ? 'done' : ''}" style="margin-bottom:0">
        <input type="checkbox" data-gh-done="${esc(item.id)}" ${checked ? 'checked' : ''} />
        <div class="task-detail" style="color:var(--ink)">${esc(item.text)}</div>
      </label>
    `;
  }).join('');

  $('#gh-checklist').querySelectorAll('[data-gh-done]').forEach((cb) => {
    cb.addEventListener('change', async () => {
      const set = new Set(state.doneGithubIds);
      if (cb.checked) set.add(cb.dataset.ghDone);
      else set.delete(cb.dataset.ghDone);
      state.doneGithubIds = Array.from(set);
      writeLocalBackup({ doneGithubIds: state.doneGithubIds });
      await api('/api/resources/progress', {
        method: 'POST',
        body: JSON.stringify({ doneGithubIds: state.doneGithubIds })
      });
      renderGithubChecklist();
    });
  });
}

/* ---------- LIVE FEEDS HUB ---------- */
async function loadSources() {
  const data = await api('/api/sources');
  state.sources = data.sources;
  state.sourceStatus = data.sourceStatus || [];

  const s = state.sources;
  const en = s.enabledApis || {};
  $('#src-remotive').checked = en.remotive !== false;
  $('#src-arbeitnow').checked = en.arbeitnow !== false;
  $('#src-jobicy').checked = en.jobicy !== false;
  $('#src-himalayas').checked = en.himalayas !== false;
  $('#src-jsearch').checked = Boolean(en.jsearch);
  $('#src-autorefresh').value = String(s.autoRefreshMinutes || 0);
  $('#src-jsearch-query').value = s.jsearchQuery || 'generative ai intern OR fresher India';
  $('#src-rapidapi-key').value = '';
  $('#src-webhook-token').value = '';

  const jBadge = $('#jsearch-key-badge');
  jBadge.textContent = s.hasRapidApiKey ? `Saved: ${s.rapidApiKeyMasked}` : 'Optional';
  jBadge.className = s.hasRapidApiKey ? 'badge badge-emerald' : 'badge';

  $('#webhook-count-badge').textContent = `${data.webhookCount || 0} received`;
  const origin = window.location.origin;
  const hookUrl = `${origin}/api/ingest/webhook`;
  $('#webhook-url-display').value = hookUrl;
  $('#webhook-curl-sample').value = `curl -X POST ${hookUrl} -H "Content-Type: application/json" -d '{"title":"GenAI Intern","company":"StartupAI","url":"https://linkedin.com/jobs/...","source":"LinkedIn Alert","description":"Python RAG Gemini API"}'`;

  $('#feeds-last-sync').textContent = data.syncedAt
    ? `Last synced: ${new Date(data.syncedAt).toLocaleTimeString()}`
    : 'Not synced yet';

  renderFeedStatus();
  renderAtsBoardsEditor(s.atsBoards || []);
  renderRssFeedsEditor(s.rssFeeds || []);
  applyAutoRefreshTimer(Number(s.autoRefreshMinutes || 0));
}

function renderFeedStatus() {
  const list = state.sourceStatus || [];
  if (!list.length) {
    $('#feed-status-list').innerHTML = '<span class="muted small">Click "Sync All Feeds Now" to check live status.</span>';
    return;
  }
  $('#feed-status-list').innerHTML = list.map((st) => `
    <span class="badge ${st.ok ? 'badge-emerald' : 'badge-must'}" title="${esc(st.error || '')}">
      ${st.ok ? '●' : '✕'} ${esc(st.name)}: ${st.ok ? st.count : (st.error || 'offline')}
    </span>
  `).join('');
}

function renderAtsBoardsEditor(boards) {
  $('#ats-boards-editor').innerHTML = boards.map((b, i) => `
    <div class="feed-row-edit" data-ats-idx="${i}">
      <input type="checkbox" class="ats-enabled" ${b.enabled ? 'checked' : ''} />
      <select class="select ats-provider">
        <option value="greenhouse" ${b.provider === 'greenhouse' ? 'selected' : ''}>Greenhouse</option>
        <option value="lever" ${b.provider === 'lever' ? 'selected' : ''}>Lever</option>
      </select>
      <input class="input ats-slug" placeholder="board slug (e.g. anthropic)" value="${esc(b.slug || '')}" />
      <input class="input ats-label" placeholder="Display name" value="${esc(b.label || '')}" />
      <button type="button" class="btn btn-danger btn-sm" data-del-ats="${i}">✕</button>
    </div>
  `).join('');

  $('#ats-boards-editor').querySelectorAll('[data-del-ats]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const list = readAtsBoardsFromEditor();
      list.splice(Number(btn.dataset.delAts), 1);
      renderAtsBoardsEditor(list);
    });
  });
}

function readAtsBoardsFromEditor() {
  return $$('[data-ats-idx]').map((row) => ({
    enabled: row.querySelector('.ats-enabled').checked,
    provider: row.querySelector('.ats-provider').value,
    slug: row.querySelector('.ats-slug').value.trim(),
    label: row.querySelector('.ats-label').value.trim()
  })).filter((b) => b.slug);
}

function renderRssFeedsEditor(feeds) {
  $('#rss-feeds-editor').innerHTML = feeds.map((f, i) => `
    <div class="rss-row-edit" data-rss-idx="${i}">
      <input type="checkbox" class="rss-enabled" ${f.enabled ? 'checked' : ''} />
      <input class="input rss-name" placeholder="Feed name" value="${esc(f.name || '')}" />
      <input class="input rss-url" placeholder="https://...rss" value="${esc(f.url || '')}" />
      <button type="button" class="btn btn-danger btn-sm" data-del-rss="${i}">✕</button>
    </div>
  `).join('');

  $('#rss-feeds-editor').querySelectorAll('[data-del-rss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const list = readRssFeedsFromEditor();
      list.splice(Number(btn.dataset.delRss), 1);
      renderRssFeedsEditor(list);
    });
  });
}

function readRssFeedsFromEditor() {
  return $$('[data-rss-idx]').map((row) => ({
    enabled: row.querySelector('.rss-enabled').checked,
    name: row.querySelector('.rss-name').value.trim() || 'RSS Feed',
    url: row.querySelector('.rss-url').value.trim()
  })).filter((f) => f.url);
}

function applyAutoRefreshTimer(minutes) {
  if (state.autoRefreshTimerId) {
    clearInterval(state.autoRefreshTimerId);
    state.autoRefreshTimerId = null;
  }
  if (minutes > 0) {
    state.autoRefreshTimerId = setInterval(() => {
      syncFeedsNow(true);
    }, minutes * 60 * 1000);
  }
}

async function saveSourcesSettings(quiet = false) {
  const payload = {
    autoRefreshMinutes: Number($('#src-autorefresh').value || 0),
    enabledApis: {
      remotive: $('#src-remotive').checked,
      arbeitnow: $('#src-arbeitnow').checked,
      jobicy: $('#src-jobicy').checked,
      himalayas: $('#src-himalayas').checked,
      jsearch: $('#src-jsearch').checked
    },
    jsearchQuery: $('#src-jsearch-query').value.trim(),
    rapidApiKey: $('#src-rapidapi-key').value.trim(),
    webhookToken: $('#src-webhook-token').value.trim(),
    atsBoards: readAtsBoardsFromEditor(),
    rssFeeds: readRssFeedsFromEditor()
  };
  const res = await api('/api/sources', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  state.sources = res.sources;
  $('#src-rapidapi-key').value = '';
  $('#src-webhook-token').value = '';
  applyAutoRefreshTimer(Number(res.sources.autoRefreshMinutes || 0));
  if (!quiet) toast('Feed settings saved!');
  await loadSources();
}

async function syncFeedsNow(silent = false) {
  const btn = $('#sync-feeds-now-btn');
  if (btn) {
    btn.disabled = true;
    btn.textContent = '⟳ Syncing…';
  }
  try {
    const q = $('#job-search-input').value.trim() || 'generative ai';
    const res = await api('/api/sources/sync', {
      method: 'POST',
      body: JSON.stringify({ q })
    });
    state.sourceStatus = res.sourceStatus || [];
    $('#feeds-last-sync').textContent = `Last synced: ${new Date(res.syncedAt).toLocaleTimeString()}`;
    renderFeedStatus();
    await loadJobs();
    if (!silent) toast(`Synced ${res.syncedCount} live jobs across enabled feeds!`);
  } catch (err) {
    if (!silent) toast(`Sync error: ${err.message}`);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = '⟳ Sync All Feeds Now';
    }
  }
}

/* ---------- PROFILE ---------- */
async function loadProfile() {
  const data = await api('/api/profile');
  state.profile = data.profile;
  populateProfileForm(state.profile);
  renderResumeSheet(state.tailoredResume || state.profile);
  updateEngineBadge();
}

function populateProfileForm(p) {
  const form = $('#profile-form');
  ['fullName', 'email', 'phone', 'location', 'github', 'linkedin', 'portfolio', 'targetSalary',
    'headline', 'summary', 'degree', 'college', 'graduationYear', 'gapYears', 'gapReason',
    'gapCustomNote', 'geminiModel'].forEach((key) => {
      if (form.elements[key]) form.elements[key].value = p[key] || '';
    });
  $('#profile-distance-ed').checked = Boolean(p.isDistanceEd);
  form.elements.skills.value = (p.skills || []).join(', ');
  form.elements.certifications.value = (p.certifications || []).join('\n');
  $('#gemini-key-input').value = '';
  renderProjectsEditor(p.projects || []);
}

function renderProjectsEditor(projects) {
  $('#projects-editor').innerHTML = projects.map((proj, idx) => `
    <div class="project-edit-card" data-proj-idx="${idx}">
      <div class="section-head">
        <strong>Project #${idx + 1}</strong>
        <button type="button" class="btn btn-danger btn-sm" data-remove-proj="${idx}">Remove</button>
      </div>
      <div class="form-row-2">
        <label class="field"><span>Project Title</span><input class="input proj-title" value="${esc(proj.title || '')}" /></label>
        <label class="field"><span>Tech Stack</span><input class="input proj-tech" value="${esc(proj.tech || '')}" /></label>
      </div>
      <label class="field"><span>GitHub / Live Demo Link</span><input class="input proj-link" value="${esc(proj.link || '')}" /></label>
      <label class="field"><span>Impact Bullets (one per line)</span><textarea class="textarea proj-bullets" rows="3">${esc((proj.bullets || []).join('\n'))}</textarea></label>
    </div>
  `).join('');

  $('#projects-editor').querySelectorAll('[data-remove-proj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.removeProj);
      const current = readProjectsFromEditor();
      current.splice(idx, 1);
      renderProjectsEditor(current);
    });
  });
}

function readProjectsFromEditor() {
  return $$('.project-edit-card').map((card) => ({
    title: card.querySelector('.proj-title').value.trim(),
    tech: card.querySelector('.proj-tech').value.trim(),
    link: card.querySelector('.proj-link').value.trim(),
    bullets: card.querySelector('.proj-bullets').value
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
  })).filter((p) => p.title);
}

/* ---------- EVENTS ---------- */
function bindEvents() {
  $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  $('#topbar-tailor-btn').addEventListener('click', () => switchTab('resume'));

  $('#job-search-btn').addEventListener('click', loadJobs);
  $('#job-mode-select').addEventListener('change', loadJobs);
  $('#job-search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadJobs();
  });

  $('#tailor-resume-btn').addEventListener('click', runTailorResume);
  $('#print-resume-btn').addEventListener('click', () => window.print());
  $('#print-resume-btn-2').addEventListener('click', () => window.print());

  $('#generate-outreach-btn').addEventListener('click', runGenerateOutreach);
  $('#save-from-copilot-btn').addEventListener('click', () => {
    quickTrackJob({
      title: $('#active-job-title').value.trim() || state.activeJob.title,
      company: $('#active-job-company').value.trim() || state.activeJob.company,
      url: state.activeJob.url || '',
      salary: state.activeJob.salary || '',
      source: 'Apply Copilot',
      matchScore: state.lastAnalysis?.matchScore || 0,
      description: $('#active-jd-text').value.trim()
    });
  });

  $$('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      let text = $(`#${targetId}`).value || '';
      if (targetId === 'outreach-email') {
        const subj = $('#outreach-email-subject').value.trim();
        if (subj) text = `Subject: ${subj}\n\n${text}`;
      }
      if (!text.trim()) return toast('Generate outreach first!');
      await navigator.clipboard.writeText(text);
      toast('Copied to clipboard!');
    });
  });

  // Modal
  const openModal = () => $('#app-modal').classList.remove('hidden');
  const closeModal = () => $('#app-modal').classList.add('hidden');
  $('#quick-add-job-btn').addEventListener('click', openModal);
  $('#tracker-add-btn').addEventListener('click', openModal);
  $('#close-modal-btn').addEventListener('click', closeModal);
  $('#cancel-modal-btn').addEventListener('click', closeModal);

  $('#modal-app-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = Object.fromEntries(fd.entries());
    payload.source = 'Manual';
    const res = await api('/api/applications', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    state.applications = res.applications;
    renderTracker();
    e.target.reset();
    closeModal();
    switchTab('tracker');
    toast('Application added to tracker!');
  });

  // Profile form
  $('#add-project-btn').addEventListener('click', () => {
    const list = readProjectsFromEditor();
    list.push({ title: 'New GenAI Project', tech: 'Python, Gemini API', link: '', bullets: ['Built ...'] });
    renderProjectsEditor(list);
  });

  $('#clear-gemini-key-btn').addEventListener('click', async () => {
    const res = await api('/api/profile', {
      method: 'POST',
      body: JSON.stringify({ clearGeminiKey: true })
    });
    state.profile = res.profile;
    updateEngineBadge();
    toast('Gemini API key cleared.');
  });

  // Live Feeds Hub events
  $('#save-sources-btn').addEventListener('click', () => saveSourcesSettings(false));
  $('#sync-feeds-now-btn').addEventListener('click', async () => {
    await saveSourcesSettings(true);
    await syncFeedsNow(false);
  });
  $('#clear-rapidapi-btn').addEventListener('click', async () => {
    await api('/api/sources', {
      method: 'POST',
      body: JSON.stringify({ clearRapidApiKey: true })
    });
    toast('RapidAPI key cleared.');
    await loadSources();
  });
  $('#add-ats-board-btn').addEventListener('click', () => {
    const list = readAtsBoardsFromEditor();
    list.push({ enabled: true, provider: 'greenhouse', slug: '', label: '' });
    renderAtsBoardsEditor(list);
  });
  $('#add-rss-feed-btn').addEventListener('click', () => {
    const list = readRssFeedsFromEditor();
    list.push({ enabled: true, name: 'Google Alert — GenAI Intern', url: '' });
    renderRssFeedsEditor(list);
  });

  // Daily Plan events
  $('#daily-start-btn').addEventListener('click', () => {
    const el = $('.daily-step-card.current') || $('#daily-step-card-0');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#daily-next-day-btn').addEventListener('click', () => {
    const maxDay = state.dailyDays.length || 21;
    state.activeDayNum = state.activeDayNum < maxDay ? state.activeDayNum + 1 : 1;
    renderDailyPlan();
  });

  // Python Lab filter events
  $('#py-filter-top5').addEventListener('click', () => { state.pyFilterMode = 'top5'; renderPythonLab(); });
  $('#py-filter-all').addEventListener('click', () => { state.pyFilterMode = 'all'; renderPythonLab(); });

  // Resources tab events
  $('#res-filter-top10').addEventListener('click', () => { state.resFilterMode = 'top10'; renderResources(); });
  $('#res-filter-fast').addEventListener('click', () => { state.resFilterMode = 'fast'; renderResources(); });
  $('#res-filter-hindi').addEventListener('click', () => { state.resFilterMode = 'hindi'; renderResources(); });
  $('#res-filter-all').addEventListener('click', () => { state.resFilterMode = 'all'; renderResources(); });
  $('#res-search-input').addEventListener('input', renderResources);
  $('#res-month-select').addEventListener('change', renderResources);

  // Interview Brain events
  $('#qa-mode-drill-btn').addEventListener('click', () => {
    state.qaMode = 'drill';
    renderInterviewBrain();
  });
  $('#qa-mode-sheet-btn').addEventListener('click', () => {
    state.qaMode = 'sheet';
    renderInterviewBrain();
  });
  ['#qa-search-input', '#qa-category-select', '#qa-priority-select'].forEach((sel) => {
    const el = $(sel);
    el.addEventListener(sel === '#qa-search-input' ? 'input' : 'change', () => {
      state.drillIndex = 0;
      renderInterviewBrain();
    });
  });
  $('#drill-hint-btn').addEventListener('click', () => {
    $('#drill-hint-box').classList.toggle('hidden');
  });
  $('#drill-reveal-btn').addEventListener('click', () => {
    $('#drill-hint-box').classList.remove('hidden');
    $('#drill-answer-box').classList.remove('hidden');
  });
  $('#drill-skip-btn').addEventListener('click', () => {
    const queue = getFilteredQA({ forDrill: true });
    state.drillIndex = (state.drillIndex + 1) % Math.max(1, queue.length);
    renderDrillCard();
  });
  $('#drill-timer-btn').addEventListener('click', () => {
    if (state.drillTimerId) {
      stopDrillTimer();
      return;
    }
    let left = 20;
    const btn = $('#drill-timer-btn');
    btn.textContent = `⏱ ${left}s left`;
    state.drillTimerId = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        stopDrillTimer();
        toast('Time up! Check your answer now 🎤');
      } else {
        btn.textContent = `⏱ ${left}s left`;
      }
    }, 1000);
  });
  $$('[data-drill-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = $('#qa-drill-view').dataset.activeId;
      if (!id) return;
      rateQAItem(id, btn.dataset.drillRate, true);
    });
  });

  $('#profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      fullName: form.elements.fullName.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      location: form.elements.location.value.trim(),
      github: form.elements.github.value.trim(),
      linkedin: form.elements.linkedin.value.trim(),
      portfolio: form.elements.portfolio.value.trim(),
      targetSalary: form.elements.targetSalary.value.trim(),
      headline: form.elements.headline.value.trim(),
      summary: form.elements.summary.value.trim(),
      degree: form.elements.degree.value.trim(),
      college: form.elements.college.value.trim(),
      graduationYear: form.elements.graduationYear.value.trim(),
      gapYears: form.elements.gapYears.value.trim(),
      gapReason: form.elements.gapReason.value,
      isDistanceEd: $('#profile-distance-ed').checked,
      gapCustomNote: form.elements.gapCustomNote.value.trim(),
      skills: form.elements.skills.value.split(',').map((s) => s.trim()).filter(Boolean),
      projects: readProjectsFromEditor(),
      certifications: form.elements.certifications.value.split('\n').map((s) => s.trim()).filter(Boolean),
      geminiApiKey: form.elements.geminiApiKey.value.trim(),
      geminiModel: form.elements.geminiModel.value
    };

    try {
      const res = await api('/api/profile', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      state.profile = res.profile;
      state.tailoredResume = null;
      $('#gemini-key-input').value = '';
      updateEngineBadge();
      renderResumeSheet(state.profile);
      await loadJobs();
      toast('Profile saved! Resume & job match scores refreshed.');
    } catch (err) {
      toast(`Save error: ${err.message}`);
    }
  });
}

/* ---------- BOOT ---------- */
async function init() {
  bindEvents();
  updateJanCountdown();
  await loadProfile();
  await Promise.all([loadJobs(), loadSources(), loadApplications(), loadRoadmapAndQA(), loadPythonLab(), loadResources()]);
  await loadDailyPlan();
}

init().catch((err) => {
  console.error(err);
  toast(`Init error: ${err.message}`);
});

