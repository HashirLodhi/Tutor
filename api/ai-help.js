import { reviewPythonCode } from '../ai-review.mjs';

const requestsByIp = new Map();

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'POST') return response.status(405).json({ error: 'Use POST for AI help.' });

  const ip = String(request.headers['x-forwarded-for'] || request.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (requestsByIp.get(ip) || []).filter(time => now - time < 60_000);
  if (recent.length >= 12) return response.status(429).json({ error: 'Too many AI requests. Please wait a minute and try again.' });
  recent.push(now);
  requestsByIp.set(ip, recent);

  try {
    const result = await reviewPythonCode(request.body || {});
    return response.status(200).json(result);
  } catch (error) {
    return response.status(error.status || 502).json({ error: error.message || 'The AI service could not review this code right now.' });
  }
}
