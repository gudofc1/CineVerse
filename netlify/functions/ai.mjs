export default async (req) => {
  if (req.method !== 'POST') return new Response('', { status: 405 });
  const { parts } = await req.json();
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json' } })
  });
  if (!r.ok) return new Response('', { status: r.status });
  const data = await r.json();
  return Response.json({ text: data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') });
};
export const config = { path: '/api/ai' };
