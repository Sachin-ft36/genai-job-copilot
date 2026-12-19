const SKILL_DICTIONARY = [
  { key: 'Python', aliases: ['python', 'py'] },
  { key: 'LLM APIs', aliases: ['llm', 'llms', 'large language model', 'large language models', 'openai', 'gemini', 'claude', 'anthropic', 'gpt-4', 'gpt-4o', 'gpt'] },
  { key: 'Gemini', aliases: ['gemini', 'google ai', 'vertex ai'] },
  { key: 'OpenAI', aliases: ['openai', 'chatgpt api', 'gpt'] },
  { key: 'Prompt Engineering', aliases: ['prompt engineering', 'prompting', 'few-shot', 'chain of thought', 'system prompt', 'prompts'] },
  { key: 'RAG', aliases: ['rag', 'retrieval augmented generation', 'retrieval-augmented generation', 'retrieval'] },
  { key: 'Embeddings', aliases: ['embedding', 'embeddings', 'semantic search', 'cosine similarity'] },
  { key: 'Vector DB', aliases: ['vector db', 'vector database', 'vector search', 'chroma', 'chromadb', 'faiss', 'pinecone', 'qdrant', 'weaviate', 'pgvector'] },
  { key: 'LangChain', aliases: ['langchain', 'langgraph'] },
  { key: 'LlamaIndex', aliases: ['llamaindex', 'llama index'] },
  { key: 'AI Agents', aliases: ['ai agent', 'ai agents', 'agentic', 'multi-agent', 'tool use', 'crewai', 'autogen', 'langgraph'] },
  { key: 'Function Calling', aliases: ['function calling', 'tool calling'] },
  { key: 'Structured JSON', aliases: ['structured output', 'structured outputs', 'json schema', 'json', 'pydantic'] },
  { key: 'FastAPI', aliases: ['fastapi', 'fast api'] },
  { key: 'Flask', aliases: ['flask'] },
  { key: 'Streamlit', aliases: ['streamlit', 'gradio'] },
  { key: 'REST APIs', aliases: ['rest api', 'rest apis', 'api integration', 'apis', 'webhook', 'webhooks'] },
  { key: 'JavaScript', aliases: ['javascript', 'js', 'node.js', 'nodejs', 'typescript'] },
  { key: 'React', aliases: ['react', 'next.js', 'nextjs'] },
  { key: 'SQL', aliases: ['sql', 'postgres', 'postgresql', 'sqlite', 'mysql'] },
  { key: 'Git', aliases: ['git', 'github', 'version control'] },
  { key: 'Docker', aliases: ['docker', 'container'] },
  { key: 'Evaluation', aliases: ['evaluation', 'evals', 'eval', 'hallucination', 'hallucinations', 'grounding', 'testing', 'guardrails'] },
  { key: 'n8n / Automation', aliases: ['n8n', 'zapier', 'make.com', 'automation', 'workflow'] },
  { key: 'Hugging Face', aliases: ['hugging face', 'huggingface', 'transformers', 'ollama'] },
  { key: 'Cloud', aliases: ['aws', 'gcp', 'azure', 'render', 'vercel', 'deployment', 'deploy'] },
  { key: 'Communication', aliases: ['communication', 'documentation', 'loom', 'written'] },
  { key: 'Fine-tuning', aliases: ['fine-tuning', 'fine tuning', 'lora', 'qlora', 'peft'] },
  { key: 'NLP', aliases: ['nlp', 'natural language processing', 'chunking', 'tokenization', 'tokens'] }
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasPhrase(textLower, alias) {
  const escaped = escapeRegExp(alias.toLowerCase());
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
  return pattern.test(textLower);
}

export function extractSkillsFromText(text = '') {
  const lower = String(text).toLowerCase();
  const found = [];
  for (const item of SKILL_DICTIONARY) {
    if (item.aliases.some((alias) => hasPhrase(lower, alias))) {
      found.push(item.key);
    }
  }
  return found;
}

export function analyzeJDLocal({ jdText, jobTitle = '', company = '', profile }) {
  const combined = `${jobTitle}\n${company}\n${jdText || ''}`;
  const jdSkills = extractSkillsFromText(combined);
  const profileText = [
    ...(profile?.skills || []),
    profile?.summary || '',
    ...(profile?.projects || []).map((p) => `${p.title} ${p.tech} ${(p.bullets || []).join(' ')}`)
  ].join(' ');

  const profileSkills = new Set(extractSkillsFromText(profileText));
  const rawSkillsLower = (profile?.skills || []).map((s) => s.toLowerCase());

  const matchedSkills = [];
  const missingSkills = [];

  for (const skill of jdSkills) {
    const skillLower = skill.toLowerCase();
    const directMatch =
      profileSkills.has(skill) ||
      rawSkillsLower.some((rs) => rs.includes(skillLower) || skillLower.includes(rs));
    if (directMatch) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  const CORE_TECH_SKILLS = new Set([
    'Python', 'LLM APIs', 'Gemini', 'OpenAI', 'Prompt Engineering', 'RAG',
    'Embeddings', 'Vector DB', 'LangChain', 'LlamaIndex', 'AI Agents',
    'Function Calling', 'Structured JSON', 'FastAPI', 'Flask', 'Streamlit',
    'REST APIs', 'JavaScript', 'React', 'SQL', 'Hugging Face', 'Fine-tuning', 'NLP'
  ]);
  const coreHits = matchedSkills.filter((s) => CORE_TECH_SKILLS.has(s)).length;

  let matchScore = 22;
  if (jdSkills.length >= 3) {
    const ratio = matchedSkills.length / jdSkills.length;
    matchScore = Math.round(32 + ratio * 65);
  } else if (jdSkills.length > 0) {
    // Prevent 1/1 generic keyword from inflating to 97%
    matchScore = Math.min(62, 24 + matchedSkills.length * 16);
  }

  if (coreHits === 0) {
    matchScore = Math.min(matchScore, 22);
  }

  const isNonTechTitle = /\b(customer service|customer support|sales|inside sales|business development|cold call|telecaller|recruiter|hr executive|account executive|nurse|driver|bookkeeper|data entry|copywriter|social media|representative)\b/i.test(jobTitle || '');
  if (isNonTechTitle && coreHits < 2) {
    matchScore = Math.min(matchScore, 14);
  }

  const hasBonus = /intern|fresher|entry|junior|trainee|projects|github/i.test(combined);
  if (hasBonus && coreHits >= 2) matchScore = Math.min(97, matchScore + 5);
  if (/5\+ years|senior|staff|principal|phd only/i.test(combined)) {
    matchScore = Math.max(18, matchScore - 28);
  }

  const roleFit = /intern|fresher|entry|junior|trainee|associate/i.test(combined)
    ? 'Strong fresher/intern target'
    : /senior|lead|staff|principal|architect|manager/i.test(combined)
      ? 'Senior role — skip or ask for intern opening'
      : 'Worth applying if you attach a live GenAI demo';

  const gapRisk = /no gap|regular only|tier 1|iit|nit/i.test(combined)
    ? 'High screening friction (traditional criteria detected)'
    : 'Low friction (skill & project-focused hiring)';

  const headlineSuggestion = buildTailoredHeadline(jobTitle, matchedSkills, missingSkills);

  const quickActions = [];
  if (missingSkills.length > 0) {
    quickActions.push(`Add truthful familiarity/mini-project note for: ${missingSkills.slice(0, 4).join(', ')}`);
  }
  quickActions.push('Keep Projects section ABOVE Education so recruiters read proof of work before seeing the 2-year gap.');
  quickActions.push('Include a clickable GitHub link + 60-second Loom demo in the top header and DM.');
  if (matchedSkills.includes('RAG')) {
    quickActions.push('Lead with your DocuMind RAG project and mention chunking, embeddings, and hallucination reduction.');
  }

  return {
    engine: 'local-ats',
    matchScore,
    roleFit,
    gapRisk,
    jdSkills,
    matchedSkills,
    missingSkills,
    headlineSuggestion,
    quickActions
  };
}

function buildTailoredHeadline(jobTitle, matchedSkills, missingSkills) {
  const cleanTitle = (jobTitle || 'Generative AI Developer (Fresher)').replace(/\(.*?\)/g, '').trim();
  const top = [...new Set([...matchedSkills, ...missingSkills.slice(0, 1), 'Python', 'LLM APIs', 'RAG'])].slice(0, 4);
  return `${cleanTitle} | ${top.join(' • ')}`;
}

export function buildGapFraming(profile) {
  const gapYears = profile?.gapYears || '2';
  const eduNote = profile?.isDistanceEd ? 'after completing my degree via distance education, ' : 'after graduation, ';
  const reasonMap = {
    upskilling: 'I dedicated time to personal responsibilities and focused self-study, building practical skills in Python, LLM APIs, and RAG.',
    family: 'I managed important family responsibilities while steadily keeping my technical foundation active and recently sprinting into applied Generative AI.',
    exam: 'I prepared for competitive exams and then made a clear pivot into applied Generative AI, backing it up with real deployed projects.',
    health: 'I handled a personal health recovery period and am now fully available, focused, and backing my readiness with deployed GenAI projects.',
    other: profile?.gapCustomNote || 'I focused on personal growth and independent learning before committing fully to Generative AI engineering.'
  };
  const body = reasonMap[profile?.gapReason] || reasonMap.upskilling;
  return `${eduNote.charAt(0).toUpperCase() + eduNote.slice(1)}I had a ${gapYears}-year gap where ${body} Today I have working prototypes on GitHub (RAG PDF chat, structured JSON APIs, and AI workflow automation) that I can demo live.`;
}

export function tailorResumeLocal({ profile, jdText = '', jobTitle = '', company = '' }) {
  const analysis = analyzeJDLocal({ jdText, jobTitle, company, profile });
  const prioritizedSkills = [
    ...analysis.matchedSkills,
    ...(profile.skills || []).filter(
      (s) => !analysis.matchedSkills.some((m) => s.toLowerCase().includes(m.toLowerCase()))
    )
  ];

  const uniqueSkills = [];
  const seen = new Set();
  for (const s of prioritizedSkills) {
    const key = s.toLowerCase().trim();
    if (!seen.has(key)) {
      seen.add(key);
      uniqueSkills.push(s);
    }
  }

  const targetMention = company ? `${jobTitle || 'Generative AI'} role at ${company}` : (jobTitle || 'Generative AI fresher/intern role');
  const keywordTail = analysis.matchedSkills.slice(0, 4).join(', ') || 'Python, LLM APIs, RAG, and Prompt Engineering';

  const summary = `Hands-on Generative AI fresher targeting the ${targetMention}. Strong practical focus on ${keywordTail}, structured JSON outputs, and reducing hallucinations through grounded prompting. Backed by deployed GitHub prototypes and fast independent learning.`;

  // Score projects by JD keyword overlap so best project sits at the top
  const rankedProjects = [...(profile.projects || [])].sort((a, b) => {
    const aText = `${a.title} ${a.tech} ${(a.bullets || []).join(' ')}`.toLowerCase();
    const bText = `${b.title} ${b.tech} ${(b.bullets || []).join(' ')}`.toLowerCase();
    const aHits = analysis.jdSkills.filter((k) => aText.includes(k.toLowerCase())).length;
    const bHits = analysis.jdSkills.filter((k) => bText.includes(k.toLowerCase())).length;
    return bHits - aHits;
  });

  return {
    engine: 'local-ats',
    analysis,
    tailored: {
      fullName: profile.fullName,
      headline: analysis.headlineSuggestion,
      email: profile.email,
      phone: profile.phone,
      location: profile.location,
      linkedin: profile.linkedin,
      github: profile.github,
      portfolio: profile.portfolio,
      summary,
      skills: uniqueSkills.slice(0, 16),
      projects: rankedProjects,
      experience: profile.experience || [],
      degree: profile.degree,
      college: profile.college,
      graduationYear: profile.graduationYear,
      certifications: profile.certifications || [],
      gapNote: buildGapFraming(profile)
    }
  };
}

export function generateOutreachLocal({ profile, jdText = '', jobTitle = '', company = '' }) {
  const analysis = analyzeJDLocal({ jdText, jobTitle, company, profile });
  const roleName = jobTitle || 'Generative AI Intern / Fresher';
  const companyName = company || 'your team';
  const topProject = profile.projects?.[0] || { title: 'DocuMind RAG Assistant', link: profile.github };
  const skillsLine = analysis.matchedSkills.slice(0, 4).join(', ') || 'Python, LLM APIs, RAG, and Prompt Engineering';
  const gapAnswer = buildGapFraming(profile);

  const coverLetter = `Hi ${companyName} Team,

I am writing to apply for the ${roleName} position. Instead of just sending a generic resume, I wanted to share practical proof of what I can build right away with ${skillsLine}.

Recently, I built ${topProject.title} (${topProject.link || profile.github}), where I implemented end-to-end LLM API integration, grounded prompting, and clean error handling. I also maintain a growing GitHub portfolio focused on RAG pipelines, structured JSON outputs, and AI workflow automation.

Transparency upfront: ${gapAnswer}

I am immediately available to join, comfortable starting at an intern/fresher stipend, and eager to prove my value on real shipping tasks from week one. Happy to share a 60-second Loom walkthrough or build a small take-home task for ${companyName}.

Best regards,
${profile.fullName}
${profile.phone} | ${profile.email}
GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}`;

  const shortSkills = analysis.matchedSkills.slice(0, 3).join(', ') || 'Python, LLM APIs, RAG';
  const shortLink = topProject.link || profile.github || 'GitHub';
  const coldDM = `Hey! Saw the ${roleName} role at ${companyName}. I'm a GenAI fresher (${shortSkills}). Built ${topProject.title.split('—')[0].trim()} (${shortLink}). Open to ₹10k+ intern/fresher role & ready to start immediately. Can I share a 60s demo?`.slice(0, 315);

  const coldEmailSubject = `${roleName} applicant — live GenAI/RAG demo (${profile.fullName})`;

  const coldEmailBody = `Hi [Hiring Manager / Founder Name],

Quick note regarding the ${roleName} role at ${companyName}.

Here are 2 working GenAI projects I built (code + demo):
1. ${topProject.title} — ${topProject.link || profile.github}
2. ${(profile.projects?.[1]?.title) || 'GenAI Job Copilot'} — ${(profile.projects?.[1]?.link) || profile.github}

Key stack: ${skillsLine}.
Availability: Immediate (remote or relocation, flexible stipend/salary).

If you'd like, I can build a small 1-day prototype specific to ${companyName}'s product to prove I'm a good fit.

Thanks,
${profile.fullName}
${profile.phone} | ${profile.linkedin}`;

  return {
    engine: 'local-ats',
    analysis,
    coldEmailSubject,
    coldEmailBody,
    coldDM,
    coverLetter,
    gapAnswer
  };
}
