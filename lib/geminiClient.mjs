import { analyzeJDLocal, generateOutreachLocal, tailorResumeLocal } from './atsEngine.mjs';

async function callGeminiJSON({ apiKey, model = 'gemini-3.5-flash-lite', systemPrompt, userPrompt }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    }),
    signal: AbortSignal.timeout(25000)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return JSON.parse(raw);
}

export async function analyzeJDHybrid(params) {
  const local = analyzeJDLocal(params);
  const apiKey = params.profile?.geminiApiKey?.trim();
  if (!apiKey) return local;

  try {
    const result = await callGeminiJSON({
      apiKey,
      model: params.profile?.geminiModel || 'gemini-3.5-flash-lite',
      systemPrompt: 'You are a strict technical recruiter for Generative AI fresher/intern roles. Return ONLY valid JSON.',
      userPrompt: `Analyze this candidate profile against the Job Description. Never invent fake experience.
Return JSON with keys:
- matchScore (number 0-100)
- roleFit (short string)
- gapRisk (short string)
- matchedSkills (string array)
- missingSkills (string array)
- headlineSuggestion (string)
- quickActions (array of 3-4 concise strings)

Job Title: ${params.jobTitle}
Company: ${params.company}
JD: ${params.jdText}
Candidate Skills: ${(params.profile.skills || []).join(', ')}
Candidate Projects: ${(params.profile.projects || []).map(p => `${p.title} (${p.tech})`).join('; ')}
Gap: ${params.profile.gapYears} years, Distance Ed: ${params.profile.isDistanceEd}`
    });

    return {
      ...local,
      ...result,
      engine: `gemini (${params.profile?.geminiModel || 'gemini-3.5-flash-lite'})`
    };
  } catch (err) {
    return { ...local, warning: `Gemini fallback to local engine: ${err.message}` };
  }
}

export async function tailorResumeHybrid(params) {
  const local = tailorResumeLocal(params);
  const apiKey = params.profile?.geminiApiKey?.trim();
  if (!apiKey) return local;

  try {
    const result = await callGeminiJSON({
      apiKey,
      model: params.profile?.geminiModel || 'gemini-3.5-flash-lite',
      systemPrompt: 'You are an expert ATS resume writer for Generative AI freshers. NEVER fabricate jobs, companies, degrees, or metrics. Return valid JSON only.',
      userPrompt: `Tailor this candidate summary, headline, and skills ordering for the target Job Description. Keep it honest, crisp, and ATS-friendly.
Return JSON with keys:
- headline (string)
- summary (2-3 crisp lines, no buzzword fluff)
- skills (ordered string array, max 16)
- gapNote (1-2 sentence confident honest framing of the gap and distance education)

Target Role: ${params.jobTitle} at ${params.company}
JD: ${params.jdText}
Current Profile: ${JSON.stringify({
  headline: params.profile.headline,
  summary: params.profile.summary,
  skills: params.profile.skills,
  projects: params.profile.projects?.map(p => p.title),
  gapYears: params.profile.gapYears,
  isDistanceEd: params.profile.isDistanceEd
})}`
    });

    return {
      ...local,
      engine: `gemini (${params.profile?.geminiModel || 'gemini-3.5-flash-lite'})`,
      tailored: {
        ...local.tailored,
        headline: result.headline || local.tailored.headline,
        summary: result.summary || local.tailored.summary,
        skills: Array.isArray(result.skills) && result.skills.length ? result.skills : local.tailored.skills,
        gapNote: result.gapNote || local.tailored.gapNote
      }
    };
  } catch (err) {
    return { ...local, warning: `Gemini fallback to local engine: ${err.message}` };
  }
}

export async function generateOutreachHybrid(params) {
  const local = generateOutreachLocal(params);
  const apiKey = params.profile?.geminiApiKey?.trim();
  if (!apiKey) return local;

  try {
    const result = await callGeminiJSON({
      apiKey,
      model: params.profile?.geminiModel || 'gemini-3.5-flash-lite',
      systemPrompt: 'You write sharp, human, zero-fluff outreach messages for Indian Generative AI freshers/interns targeting startups. No robotic clichés. Return valid JSON only.',
      userPrompt: `Write personalized outreach messages for this candidate applying to ${params.jobTitle} at ${params.company}.
Return JSON with keys:
- coldEmailSubject (string, crisp under 65 chars)
- coldEmailBody (string, short & proof-of-work focused)
- coldDM (string, under 320 chars for LinkedIn/X DM)
- coverLetter (string, 3-4 short paragraphs, honest gap framing, mentions real project)
- gapAnswer (string, confident 3-4 sentence spoken interview answer for 2-year gap + distance degree)

JD: ${params.jdText}
Candidate: ${JSON.stringify({
  fullName: params.profile.fullName,
  github: params.profile.github,
  linkedin: params.profile.linkedin,
  phone: params.profile.phone,
  email: params.profile.email,
  skills: params.profile.skills?.slice(0, 10),
  projects: params.profile.projects?.map(p => ({ title: p.title, link: p.link, tech: p.tech })),
  gapYears: params.profile.gapYears,
  gapReason: params.profile.gapReason,
  isDistanceEd: params.profile.isDistanceEd
})}`
    });

    return {
      ...local,
      ...result,
      engine: `gemini (${params.profile?.geminiModel || 'gemini-3.5-flash-lite'})`
    };
  } catch (err) {
    return { ...local, warning: `Gemini fallback to local engine: ${err.message}` };
  }
}

