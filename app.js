'use strict';
const T = {
  lessons: ['Lessons', 'পাঠ'], quiz: ['Boss Quiz', 'বস কুইজ'], log: ['Mistake Log', 'ভুলের খাতা'], board: ['Leaderboard', 'লিডারবোর্ড'], coach: ['AI Coach', 'এআই কোচ'],
  xp: ['Total XP', 'মোট XP'], streak: ['Day streak', 'টানা দিন'], rank: ['Demo rank', 'ডেমো র‍্যাঙ্ক'], login: ['Login / Save Progress', 'লগইন / অগ্রগতি সংরক্ষণ'],
  p0: ['Communication & Presentation', 'যোগাযোগ ও উপস্থাপনা'], p1: ['Self-Respect & Boundaries', 'আত্মসম্মান ও সীমারেখা'], p2: ['Human Psychology', 'মানব মনস্তত্ত্ব'], p3: ['Sales Mastery', 'বিক্রয় দক্ষতা'],
  stage: ['Stage', 'ধাপ'], done: ['Completed', 'সম্পন্ন'], weak: ['❌ Weak response', '❌ দুর্বল উত্তর'], strong: ['✅ PersonaPro response', '✅ PersonaPro উত্তর'], principle: ['💡 Why it works', '💡 কেন কাজ করে'],
  listen: ['🔊 Listen', '🔊 শুনুন'], master: ['✔ Mark mastered', '✔ আয়ত্ত হয়েছে'], mastered: ['✅ Mastered', '✅ আয়ত্ত'], locked: ['🔒 Complete the previous lesson first', '🔒 আগের পাঠটি আগে শেষ করুন'],
  eye: ['Eye contact', 'চোখে চোখ'], posture: ['Upright posture', 'সোজা ভঙ্গি'], plus: ['+25 XP', '+২৫ XP'], stageDone: ['🎉 Stage complete!', '🎉 ধাপ সম্পন্ন!'],
  correct: ['Correct! +25 XP', 'সঠিক! +২৫ XP'], wrong: ['Saved to Mistake Log', 'ভুলের খাতায় রাখা হলো'], allDone: ['No questions left. Check your Mistake Log.', 'আর কোনো প্রশ্ন নেই। ভুলের খাতা দেখুন।'],
  yours: ['❌ Your answer', '❌ আপনার উত্তর'], weakWhy: ['🧠 Why yours was weak', '🧠 আপনারটি কেন দুর্বল'], retry: ['Re-practice & clear', 'মুছে আবার অনুশীলন করুন'], empty: ['No mistakes yet. Try the Boss Quiz.', 'এখনও কোনো ভুল নেই। বস কুইজ দিন।'],
  demo: ['Local Leaderboard (Demo): sample users, not real global ranks.', 'স্থানীয় লিডারবোর্ড (ডেমো): এরা নমুনা ব্যবহারকারী, আসল বৈশ্বিক র‍্যাঙ্ক নয়।'], name: ['Name', 'নাম'], you: ['You', 'আপনি'], avatar: ['Avatar', 'অবতার'],
  export: ['Export code', 'কোড এক্সপোর্ট'], import: ['Import & merge', 'ইমপোর্ট করে মেলান'], bad: ['Invalid or too large code', 'কোডটি ভুল বা অতিরিক্ত বড়'], ok: ['Progress merged', 'অগ্রগতি যুক্ত হলো'],
  reset: ['Reset all', 'সব মুছুন'], sure: ['Delete all progress on this device?', 'এই ডিভাইসের সব অগ্রগতি মুছবেন?'], close: ['Close', 'বন্ধ করুন'], nosave: ['Could not save on this device.', 'এই ডিভাইসে সংরক্ষণ করা গেল না।'],
  install: ['Install: Android Chrome ⋮ menu → Add to Home screen. iPhone Safari: Share → Add to Home Screen.', 'ইনস্টল: Android Chrome-এর ⋮ মেনু → Add to Home screen। iPhone Safari: Share → Add to Home Screen।'],
  say: ['Type or speak your line', 'আপনার কথা লিখুন বা বলুন'], send: ['Send', 'পাঠান'], mic: ['🎤 Speak', '🎤 বলুন'], nomic: ['Voice input is unavailable. Please type.', 'ভয়েস ইনপুট চলছে না। লিখে দিন।'],
  down: ['AI service unavailable. Try ChatGPT or Gemini.', 'এআই সেবা পাওয়া যাচ্ছে না। ChatGPT বা Gemini ব্যবহার করুন।'], gpt: ['Open in ChatGPT', 'ChatGPT-তে খুলুন'], gem: ['Open in Gemini', 'Gemini-তে খুলুন'],
  copyFail: ['Copy failed. Copy the selected text yourself.', 'কপি হয়নি। নির্বাচিত লেখাটি নিজে কপি করুন।'], novoice: ['Speech failed. Check volume or install a voice.', 'অডিও চলেনি। ভলিউম দেখুন বা ভয়েস ইনস্টল করুন।'],
  key: ['Pollinations publishable key (optional)', 'Pollinations পাবলিশেবল কী (ঐচ্ছিক)'], privacy: ['Messages go to Pollinations, a third party. Don’t share private details.', 'আপনার বার্তা তৃতীয় পক্ষ Pollinations-এ যায়। ব্যক্তিগত তথ্য দেবেন না।'],
  presentation: ['Presentation practice', 'প্রেজেন্টেশন অনুশীলন'], interview: ['Job interview', 'চাকরির ইন্টারভিউ'], sales: ['Sales pitch', 'সেলস পিচ'], boundary: ['Boundary setting', 'সীমা নির্ধারণ']
};
const $ = q => document.querySelector(q);
const KEY = 'personapro_v1', AVATARS = ['🦊', '🐯', '🦉', '🐼'];
const IDS = LESSON_DATABASE.map(l => l.lessonId);
const byId = id => LESSON_DATABASE.find(l => l.lessonId === id);
let S, view = 'lessons', pillar = 0, focusId = '', chat = [], coachMode = 'presentation', busy = false, timer;

function clean(o) {
  o = o && typeof o === 'object' ? o : {};
  const set = a => [...new Set(Array.isArray(a) ? a : [])].filter(i => IDS.includes(i));
  const quiz = set(o.quiz);
  return {
    v: 1, done: set(o.done), quiz,
    mistakes: Object.fromEntries(Object.entries(o.mistakes || {}).filter(([k, n]) => IDS.includes(k) && !quiz.includes(k) && [1, 2, 3].includes(n))),
    streak: Number.isInteger(o.streak) && o.streak > 0 ? Math.min(o.streak, 36500) : 0,
    last: /^\d{4}-\d\d-\d\d$/.test(o.last) ? o.last : '',
    name: String(o.name || '').slice(0, 30),
    avatar: AVATARS.includes(o.avatar) ? o.avatar : AVATARS[0],
    lang: ['mix', 'en', 'bn'].includes(o.lang) ? o.lang : 'mix'
  };
}
function load(raw) { try { S = clean(JSON.parse(raw)); } catch { S = clean(); } }
try { load(localStorage.getItem(KEY)); } catch { S = clean(); }

const str = p => S.lang === 'en' ? p[0] : S.lang === 'bn' ? p[1] : p.join(' / ');
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k in n) n[k] = v; else n.setAttribute(k, v); }
  n.append(...kids.filter(x => x !== null && x !== false));
  return n;
}
const tx = (p, tag = 'span', className = '') => el(tag, { className },
  ...(S.lang !== 'bn' ? [el('span', { lang: 'en' }, p[0])] : []),
  ...(S.lang !== 'en' ? [el('span', { lang: 'bn' }, p[1])] : []));
const block = (p, tag = 'p') => tx(p, tag, 'b');
const btn = (p, onclick, props = {}) => el('button', { type: 'button', onclick, ...props }, tx(p));

function toast(p) {
  const t = $('#toast');
  t.replaceChildren(tx(p)); t.hidden = false;
  clearTimeout(timer); timer = setTimeout(() => { t.hidden = true; }, 4000);
}
// Dates use the device's local time, so the streak rolls over at local midnight.
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const xp = () => 25 * (S.done.length + S.quiz.length); // derived from unique IDs: never double-awarded
const streak = () => S.last === day(0) || S.last === day(-1) ? S.streak : 0;
function touch() { if (S.last !== day(0)) { S.streak = S.last === day(-1) ? S.streak + 1 : 1; S.last = day(0); } }
// Firebase hook: after Auth sign-in, mirror S to Firestore users/{uid}. A server must compute
// ranks before any VIP ad-free perk; this client-only build never shows it.
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast(T.nosave); } }
function commit() { save(); render(); }

function board() {
  const demo = [['Demo: Nadia', '🦊', 450, 9], ['Demo: Arif', '🐯', 300, 6], ['Demo: Maya', '🦉', 175, 4], ['Demo: Rafi', '🐼', 50, 1]]
    .map(([name, avatar, points, days]) => ({ name, avatar, points, days, me: false }));
  return [...demo, { name: S.name || str(T.you), avatar: S.avatar, points: xp(), days: streak(), me: true }]
    .sort((a, b) => b.points - a.points || b.me - a.me);
}

function diagram(l) {
  const gesture = [l.svgDiagram.gestureEN, l.svgDiagram.gestureBN];
  const label = (p, y) => (S.lang === 'mix' ? [['en', p[0]], ['bn', p[1]]] : [[S.lang, p[S.lang === 'en' ? 0 : 1]]])
    .map(([g, t], i) => `<text x="150" y="${y + i * 13}" lang="${g}">${t}</text>`).join('');
  const alt = str([`Two people facing each other: eye contact, upright posture, ${gesture[0]}`, `মুখোমুখি দুজন: চোখে চোখ, সোজা ভঙ্গি, ${gesture[1]}`]);
  const box = el('div');
  // Only static lesson strings are inserted here, never user input.
  box.innerHTML = `<svg viewBox="0 0 300 182" role="img"><title>${alt}</title><g fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"><circle cx="60" cy="55" r="14"/><path d="M60 69v50l-14 30M60 119l14 30M60 85l45 14"/><circle cx="240" cy="55" r="14"/><path d="M240 69v50l-14 30M240 119l14 30M240 85l-45 14"/></g><path fill="none" stroke="#f59e0b" stroke-width="2" d="M84 55h132M92 49l-8 6 8 6M208 49l8 6-8 6M25 45v100M20 52l5-7 5 7M20 138l5 7 5-7"/>${label(T.eye, 28)}${label(gesture, 112)}${label(T.posture, 165)}</svg>`;
  return box;
}

const synth = window.speechSynthesis;
if (synth) synth.getVoices();
function speak(l) {
  if (!synth) return toast(T.novoice);
  synth.cancel();
  const voices = synth.getVoices();
  (S.lang === 'mix' ? ['en', 'bn'] : [S.lang]).forEach(g => {
    const u = new SpeechSynthesisUtterance(l['strong' + g.toUpperCase()]);
    u.lang = g === 'bn' ? 'bn-BD' : 'en-US';
    const voice = voices.find(v => v.lang.toLowerCase().startsWith(g));
    if (voice) u.voice = voice; else if (voices.length && g === 'bn') toast(T.novoice);
    u.onerror = e => { if (!['canceled', 'interrupted'].includes(e.error)) toast(T.novoice); };
    synth.speak(u);
  });
}

function master(l) {
  if (S.done.includes(l.lessonId)) return;
  S.done.push(l.lessonId); touch(); commit();
  const complete = LESSON_DATABASE.filter(x => x.pillar === l.pillar && x.stage === l.stage).every(x => S.done.includes(x.lessonId));
  toast(complete ? T.stageDone : T.plus);
}

function lessonsView(v) {
  const list = LESSON_DATABASE.filter(l => l.pillar === pillar);
  const current = list.find(l => !S.done.includes(l.lessonId)) || list[list.length - 1];
  const stage = list.filter(l => l.stage === current.stage);
  const count = stage.filter(l => S.done.includes(l.lessonId)).length;
  v.append(
    el('div', { className: 'row' }, ...[0, 1, 2, 3].map(i => btn(T['p' + i], () => { pillar = i; render(); }, { 'aria-pressed': String(i === pillar) }))),
    el('p', {}, tx(T.stage), ` ${current.stage}: ${count}/${stage.length} `, tx(T.done)),
    el('progress', { max: stage.length, value: count, 'aria-label': str(T.done) }));
  list.forEach((l, i) => {
    const done = S.done.includes(l.lessonId);
    const open = done || i === 0 || S.done.includes(list[i - 1].lessonId);
    const card = el('article', { className: 'card' }, block([l.titleEN, l.titleBN], 'h2'));
    if (!open) card.append(block(T.locked));
    else {
      card.append(diagram(l), block([l.hookEN, l.hookBN]));
      for (const k of ['weak', 'strong', 'principle']) card.append(tx(T[k], 'h3'), block([l[k + 'EN'], l[k + 'BN']]));
      card.append(el('div', { className: 'row' }, btn(T.listen, () => speak(l)),
        btn(done ? T.mastered : T.master, () => master(l), { className: 'go', disabled: done })));
    }
    v.append(card);
  });
}

// Option 0 is correct; 1 is the lesson's weak answer; 2-3 are distractors.
const option = (l, i) => i === 0 ? [l.strongEN, l.strongBN] : i === 1 ? [l.weakEN, l.weakBN] : l.distractors[i - 2];
function quizView(v) {
  const pending = l => !S.quiz.includes(l.lessonId) && !(l.lessonId in S.mistakes);
  const l = LESSON_DATABASE.find(x => x.lessonId === focusId && pending(x)) || LESSON_DATABASE.find(pending);
  if (!l) { v.append(block(T.allDone)); return; }
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  v.append(el('div', { className: 'card' }, block([l.hookEN, l.hookBN], 'h2'), ...order.map(i => btn(option(l, i), () => {
    if (i) S.mistakes[l.lessonId] = i; else { S.quiz.push(l.lessonId); touch(); }
    commit(); toast(i ? T.wrong : T.correct);
  }, { className: 'opt b' }))));
}

function logView(v) {
  const entries = Object.entries(S.mistakes);
  if (!entries.length) v.append(block(T.empty));
  for (const [id, i] of entries) {
    const l = byId(id);
    v.append(el('article', { className: 'card' }, block([l.hookEN, l.hookBN], 'h2'),
      tx(T.yours, 'h3'), block(option(l, i)), tx(T.strong, 'h3'), block(option(l, 0)),
      tx(T.weakWhy, 'h3'), block([l.principleEN, l.principleBN]),
      btn(T.retry, () => { delete S.mistakes[id]; focusId = id; view = 'quiz'; commit(); }, { className: 'go' })));
  }
}

function boardView(v) {
  v.append(block(T.demo), el('table', {},
    el('thead', {}, el('tr', {}, ...[['Rank', 'র‍্যাঙ্ক'], T.name, ['XP', 'XP'], T.streak].map(p => tx(p, 'th')))),
    el('tbody', {}, ...board().map((r, i) => el('tr', { className: r.me ? 'me' : '' },
      ...[i + 1, `${r.avatar} ${r.name}`, r.points, r.days].map(c => el('td', {}, String(c))))))));
}

const getKey = () => { try { return sessionStorage.getItem('pp_key') || ''; } catch { return ''; } };
const system = () => `You are PersonaPro, a supportive speaking coach. Scenario: ${T[coachMode][0]}. Play the other person in the scenario. After each user line, rate Clarity, Confidence and Structure out of 10, give a stronger wording, then continue the roleplay. Be brief. Reply in ${S.lang === 'en' ? 'English' : S.lang === 'bn' ? 'Bengali' : 'both English and Bengali'}.`;

async function ask(messages) {
  const key = getKey();
  const url = key ? 'https://gen.pollinations.ai/v1/chat/completions' : 'https://text.pollinations.ai/openai';
  for (let attempt = 0; attempt < 2; attempt++) {
    const control = new AbortController();
    const limit = setTimeout(() => control.abort(), 20000);
    try {
      const res = await fetch(url, {
        method: 'POST', signal: control.signal,
        headers: { 'Content-Type': 'application/json', ...(key && { Authorization: `Bearer ${key}` }) },
        body: JSON.stringify({ model: 'openai', messages })
      });
      if (res.ok) {
        const answer = (await res.json()).choices?.[0]?.message?.content;
        if (answer) return answer;
      }
    } catch { /* network error or timeout: the loop retries once */ } finally { clearTimeout(limit); }
  }
  return null;
}

function coachView(v) {
  const input = el('textarea', { maxLength: 1000, rows: 3, placeholder: str(T.say), 'aria-label': str(T.say) });
  const select = el('select', { 'aria-label': str(T.coach), onchange: e => { coachMode = e.target.value; chat = []; render(); } },
    ...['presentation', 'interview', 'sales', 'boundary'].map(m => el('option', { value: m, selected: m === coachMode }, str(T[m]))));
  const key = el('input', { type: 'password', value: getKey(), placeholder: 'pk_…', 'aria-label': str(T.key), onchange: e => { try { sessionStorage.setItem('pp_key', e.target.value.trim()); } catch { toast(T.nosave); } } });
  const send = async () => {
    const content = input.value.trim();
    if (!content || busy) return;
    const thread = chat;
    thread.push({ role: 'user', content }); busy = true; render();
    const reply = await ask([{ role: 'system', content: system() }, ...thread.slice(-10)]);
    busy = false;
    if (reply) thread.push({ role: 'assistant', content: reply }); else toast(T.down);
    if (view === 'coach') render();
  };
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const listen = () => {
    try {
      const r = new Recognition();
      r.lang = S.lang === 'bn' ? 'bn-BD' : 'en-US';
      r.onresult = e => { input.value = `${input.value} ${e.results[0][0].transcript}`.trim().slice(0, 1000); };
      r.onerror = () => toast(T.nomic);
      r.start();
    } catch { toast(T.nomic); }
  };
  const external = url => () => {
    const last = [...chat].reverse().find(m => m.role === 'user');
    const prompt = `${system()}\n\n${input.value.trim() || last?.content || ''}`;
    const copy = navigator.clipboard ? navigator.clipboard.writeText(prompt) : Promise.reject(new Error('no clipboard'));
    window.open(url, '_blank', 'noopener,noreferrer');
    copy.catch(() => { input.value = prompt; input.select(); toast(T.copyFail); });
  };
  v.append(select, el('label', {}, tx(T.key), key), block(T.privacy),
    el('div', { role: 'log', 'aria-live': 'polite' }, ...chat.map(m => el('p', { className: `card ${m.role}` }, m.content))),
    input,
    el('div', { className: 'row' }, btn(T.mic, listen, { disabled: !Recognition }), btn(T.send, send, { className: 'go', disabled: busy }),
      btn(T.gpt, external('https://chatgpt.com/')), btn(T.gem, external('https://gemini.google.com/'))),
    ...(Recognition ? [] : [block(T.nomic)]));
}

// Sync code: versioned base64 JSON. The hash catches corruption, not deliberate tampering.
const hash = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
function encode() {
  const data = JSON.stringify(S);
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ v: 1, data, hash: hash(data) }))));
}
function decode(code) {
  if (!code.trim() || code.length > 100000) throw new Error('size');
  const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.trim()), c => c.charCodeAt(0))));
  if (o.v !== 1 || hash(o.data) !== o.hash) throw new Error('invalid');
  return clean(JSON.parse(o.data));
}
function merge(o) {
  const newer = o.last > S.last ? o : S;
  S = clean({ ...S, done: [...S.done, ...o.done], quiz: [...S.quiz, ...o.quiz], mistakes: { ...o.mistakes, ...S.mistakes }, streak: newer.streak, last: newer.last, name: S.name || o.name });
}

function profile() {
  const dialog = $('#dlg');
  const name = el('input', { maxLength: 30, value: S.name, placeholder: str(T.name), 'aria-label': str(T.name), onchange: e => { S.name = e.target.value.trim().slice(0, 30); commit(); } });
  const code = el('textarea', { rows: 3, maxLength: 100000, 'aria-label': str(T.export) });
  const status = el('p', { role: 'status' });
  dialog.replaceChildren(name,
    el('div', { className: 'row', role: 'group', 'aria-label': str(T.avatar) }, ...AVATARS.map(a => el('button', { type: 'button', 'aria-pressed': String(a === S.avatar), onclick: () => { S.avatar = a; commit(); profile(); } }, a))),
    el('p', {}, `⭐ ${xp()} XP · 🔥 ${streak()}`), code,
    el('div', { className: 'row' },
      btn(T.export, () => { code.value = encode(); code.select(); }),
      btn(T.import, () => { try { merge(decode(code.value)); commit(); status.replaceChildren(tx(T.ok)); } catch { status.replaceChildren(tx(T.bad)); } }),
      btn(T.reset, () => { if (confirm(str(T.sure))) { S = clean({ lang: S.lang }); commit(); profile(); } }),
      btn(T.close, () => dialog.close())),
    status, block(T.install));
  if (!dialog.open) dialog.showModal();
}

function header() {
  const rank = board().findIndex(r => r.me) + 1;
  $('#stats').replaceChildren(...[['⭐', T.xp, xp()], ['🔥', T.streak, streak()], ['🏅', T.rank, `#${rank}`]]
    .map(([icon, p, n]) => el('span', {}, `${icon} `, tx(p), `: ${n}`)));
}
function render() {
  const at = [...document.querySelectorAll('button')].indexOf(document.activeElement);
  document.documentElement.lang = S.lang === 'bn' ? 'bn' : 'en';
  header();
  $('#login').replaceChildren(`${S.name ? S.avatar : '👤'} `, tx(T.login));
  $('#nav').replaceChildren(...['lessons', 'quiz', 'log', 'board', 'coach'].map(k => btn(T[k], () => { view = k; render(); }, { 'aria-current': view === k ? 'page' : 'false' })));
  const v = $('#view');
  v.replaceChildren();
  ({ lessons: lessonsView, quiz: quizView, log: logView, board: boardView, coach: coachView })[view](v);
  if (at >= 0) document.querySelectorAll('button')[at]?.focus({ preventScroll: true });
}

$('#lang').value = S.lang;
$('#lang').onchange = e => { S.lang = e.target.value; commit(); };
$('#login').onclick = profile;
addEventListener('storage', e => { if (e.key === KEY) { load(e.newValue); $('#lang').value = S.lang; render(); } });
addEventListener('beforeinstallprompt', () => toast(T.install));
setInterval(header, 60000);
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(() => {});
