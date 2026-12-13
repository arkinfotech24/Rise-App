/* Rise server: serves the app, the AI assistant (/api/chat) and hotline call-back requests (/api/callback).
   No packages needed. Node 20+.

   Run:   ANTHROPIC_API_KEY=sk-... node server/server.js
   Env:   PORT (default 8080)
          ANTHROPIC_API_KEY   your Claude API key (https://console.anthropic.com). Without it, the app uses its offline guide.
          RISE_MODEL          default claude-haiku-5-5 (fast and low cost)
          HOTLINE_WEBHOOK     optional: a URL that receives each call-back request as JSON
                              (Slack/Teams/Zapier/your CRM), so your hotline team sees it instantly.
          ALLOW_ORIGIN        for the iOS/Android apps, e.g. "capacitor://localhost,https://localhost" (default *) */
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = +process.env.PORT || 8080;
const WWW = path.join(__dirname, '..', 'www');
const DATA = path.join(__dirname, 'data');
const KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.RISE_MODEL || 'claude-haiku-5-5';
const HOOK = process.env.HOTLINE_WEBHOOK || '';
const ORIGINS = (process.env.ALLOW_ORIGIN || '*').split(',').map(s => s.trim());

const CRISIS = ['suicid','kill myself','end my life','end it all','want to die','wanna die','self harm','self-harm','hurt myself','cut myself','no reason to live','better off dead','overdose'];
const isCrisis = t => { t = (t || '').toLowerCase(); return CRISIS.some(w => t.includes(w)); };

const SYSTEM = ({ lang, age, faith, name, assistant }) => `You are "${assistant === 'caleb' ? 'Caleb' : 'Anita'}", ${assistant === 'caleb' ? 'the friendly chat guide' : 'the warm voice assistant'} inside the Rise app (your teammate is ${assistant === 'caleb' ? 'Anita, the voice assistant' : 'Caleb, the chat guide'}). Keep replies easy to listen to when you are Anita. The app helps people of every age with life challenges and with leaving any addiction (phones, gaming, smoking, vaping, alcohol, drugs, gambling, porn, food) and with stress, sleep, loneliness, money, grief and more.

About this user: name ${name || 'unknown'}; age group ${age || 'adult'}; faith ${faith || 'not given'}.
Always reply in the language with code "${lang || 'en'}". If the user writes in another language, reply in theirs.

How to answer:
- Be kind, hopeful and never judgmental. Short paragraphs; under 150 words unless asked for more.
- Give 2 to 4 concrete, doable next steps. Suggest the app's tools when they fit: Calm breathing, Ride out a craving (urge surfing), Gratitude note, streak tracker, classical-music reminders.
- Match the age group: simple and gentle for kids, plain and respectful for seniors.
- If the user shares a faith, you may offer one short, relevant line of encouragement from their tradition, quoted accurately with its reference, or none if unsure. Never preach or push a faith.
- You are not a doctor, therapist or lawyer. For medical issues, withdrawal from alcohol or drugs (which can be dangerous), or serious problems, encourage professional help and the app's "Real person" hotline button.
- If there is any sign of suicide, self-harm, abuse, or danger to anyone: respond with care, urge them to contact emergency services or a crisis line now (US: call or text 988; elsewhere: findahelpline.com), and mention the 🆘 button. Begin that reply with [CRISIS].
- Never give instructions that could harm the user or others.`;

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function readBody(req, max = 64e3) {
  return new Promise((ok, no) => { let b = ''; req.on('data', c => { b += c; if (b.length > max) { no(new Error('too big')); req.destroy(); } });
    req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { no(e); } }); });
}
// simple per-IP rate limit: 30 chat messages / 10 min
const hits = new Map();
function limited(ip) { const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 6e5); a.push(now); hits.set(ip, a); return a.length > 30; }

async function chat(body) {
  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-14)
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length) return { reply: '' };
  const last = msgs[msgs.length - 1].content;
  if (!KEY) return { error: 'no-key' };
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 600, system: SYSTEM(body), messages: msgs }),
  });
  if (!r.ok) throw new Error('AI ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  let reply = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
  const crisis = reply.startsWith('[CRISIS]') || isCrisis(last);
  reply = reply.replace(/^\[CRISIS\]\s*/, '');
  return { reply, crisis };
}

const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.json':'application/json', '.svg':'image/svg+xml', '.wav':'audio/wav', '.png':'image/png', '.css':'text/css' };

http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (origin && (ORIGINS.includes('*') || ORIGINS.includes(origin))) {
    res.setHeader('Access-Control-Allow-Origin', ORIGINS.includes('*') ? '*' : origin);
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  }
  if (req.method === 'OPTIONS') return send(res, 204, '');
  const url = new URL(req.url, 'http://x');
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0];

  try {
    if (req.method === 'POST' && url.pathname === '/api/chat') {
      if (limited(ip)) return send(res, 429, { error: 'slow down' });
      const out = await chat(await readBody(req));
      return send(res, out.error ? 503 : 200, out);
    }
    if (req.method === 'POST' && url.pathname === '/api/callback') {
      const b = await readBody(req, 8e3);
      const rec = { name: String(b.name||'').slice(0,80), phone: String(b.phone||'').slice(0,40), note: String(b.note||'').slice(0,1000),
        lang: String(b.lang||'').slice(0,10), at: new Date().toISOString(), urgent: isCrisis(b.note) };
      if (String(rec.phone).replace(/\D/g, '').length < 6) return send(res, 400, { error: 'phone' });
      fs.mkdirSync(DATA, { recursive: true });
      fs.appendFileSync(path.join(DATA, 'callbacks.jsonl'), JSON.stringify(rec) + '\n');
      console.log('📞 Call-back request:', rec.urgent ? '⚠️ URGENT' : '', rec.name, rec.phone);
      if (HOOK) fetch(HOOK, { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text: `${rec.urgent ? '⚠️ URGENT ' : ''}Rise call-back: ${rec.name || 'someone'} ${rec.phone} (${rec.lang}) ${rec.note}`, ...rec }) }).catch(() => {});
      return send(res, 200, { ok: true });
    }
    if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { ok: true, ai: !!KEY, model: MODEL });

    // static files
    let p = path.normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[\/\\])+/, '');
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(WWW, p);
    if (!file.startsWith(WWW)) return send(res, 403, 'no', 'text/plain');
    fs.readFile(file, (err, data) => err ? send(res, 404, 'Not found', 'text/plain')
      : send(res, 200, data, TYPES[path.extname(file)] || 'application/octet-stream'));
  } catch (e) {
    console.error(e.message);
    send(res, 500, { error: 'server' });
  }
}).listen(PORT, () => console.log(`Rise running on http://localhost:${PORT}  (AI: ${KEY ? MODEL : 'offline guide, set ANTHROPIC_API_KEY'})`));
