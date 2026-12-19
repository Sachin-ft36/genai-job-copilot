let cachedHandler = null;

export default async function handler(req, res) {
  try {
    if (!cachedHandler) {
      const mod = await import('../lib/appHandler.mjs');
      cachedHandler = mod.handleRequest;
    }
    return await cachedHandler(req, res);
  } catch (err) {
    console.error('[api/index crash]', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
      error: err?.message || String(err),
      code: err?.code || null
    }));
  }
}
