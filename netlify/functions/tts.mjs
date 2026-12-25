export default async (req) => {
  if (req.method !== 'POST') return new Response('', { status: 405 });
  const { text, voice, style } = await req.json();
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: String(text).slice(0, 1000), speechMetadata: { style } }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { voice } } }
    })
  });
  if (!r.ok) return new Response('', { status: r.status });
  const audio = (await r.json()).candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return audio ? Response.json({ audio: 'data:audio/wav;base64,' + audio }) : new Response('', { status: 502 });
};
export const config = { path: '/api/tts' };
