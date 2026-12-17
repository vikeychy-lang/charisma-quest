'use strict';
const T = {
  lessons: ['Path', 'পাথ'], quiz: ['Quiz', 'কুইজ'], log: ['Mistakes', 'ভুলের খাতা'], board: ['Rank', 'র‍্যাঙ্ক'], coach: ['AI Coach', 'এআই কোচ'],
  xp: ['XP', 'XP'], streak: ['Streak', 'স্টিক'], rank: ['Rank', 'র‍্যাঙ্ক'], login: ['Account', 'একাউন্ট'],
  p0: ['Comm', 'যোগাযোগ'], p1: ['Respect', 'আত্মসম্মান'], p2: ['Psych', 'মনস্তত্ত্ব'], p3: ['Sales', 'বিক্রয়'],
  stage: ['Stage', 'ধাপ'], done: ['Done', 'সম্পন্ন'], weak: ['❌ Avoid saying', '❌ যা বলবেন না'], strong: ['✅ Say this (PersonaPro)', '✅ যা বলবেন (PersonaPro)'], principle: ['💡 Why it works', '💡 কেন কাজ করে'],
  listen: ['🔊 Listen', '🔊 শুনুন'], master: ['✔ Complete Lesson (+25 XP)', '✔ লেসন শেষ করুন (+২৫ XP)'], mastered: ['✅ Mastered', '✅ আয়ত্ত হয়েছে'], locked: ['🔒 Finish previous lesson first', '🔒 আগের পাঠটি আগে শেষ করুন'],
  back: ['← Back to Path', '← পাথে ফিরে যান'], share: ['🚀 Share Achievement', '🚀 অর্জন শেয়ার করুন'], shared: ['Achievement copied! Paste it on social media.', 'অর্জন কপি হয়েছে! সোশ্যাল মিডিয়ায় শেয়ার করুন।'],
  eye: ['Eye contact', 'চোখে চোখ'], posture: ['Upright posture', 'সোজা ভঙ্গি'], plus: ['+25 XP Earned!', '+২৫ XP অর্জন!'], stageDone: ['🎉 Stage Complete!', '🎉 ধাপ সম্পন্ন!'],
  correct: ['Correct! +25 XP', 'সঠিক! +২৫ XP'], wrong: ['Saved to Mistakes', 'ভুলের খাতায় রাখা হলো'], allDone: ['All caught up! Check Mistakes.', 'সব শেষ! ভুলের খাতা দেখুন।'],
  yours: ['❌ Your answer', '❌ আপনার উত্তর'], weakWhy: ['🧠 Why it was weak', '🧠 কেন দুর্বল ছিল'], retry: ['Re-practice', 'আবার অনুশীলন'], empty: ['No mistakes yet. Great job!', 'কোনো ভুল নেই। দারুণ!'],
    demo: ['Top Learners (Demo Mode — connect Firebase for live chat & global ranks).', 'শীর্ষ শিক্ষার্থী (ডেমো — লাইভ চ্যাট ও গ্লোবাল র‍্যাঙ্কের জন্য Firebase লাগবে)।'], name: ['Name', 'নাম'], you: ['You', 'আপনি'], avatar: ['Avatar', 'অবতার'],
  export: ['Export code', 'কোড এক্সপোর্ট'], import: ['Import & merge', 'ইমপোর্ট করুন'], bad: ['Invalid code', 'কোডটি ভুল'], ok: ['Progress merged', 'অগ্রগতি যুক্ত হলো'],
  reset: ['Reset all', 'সব মুছুন'], sure: ['Delete all progress on this device?', 'এই ডিভাইসের সব অগ্রগতি মুছবেন?'], close: ['Close', 'বন্ধ করুন'], nosave: ['Could not save.', 'সংরক্ষণ করা যায়নি।'],
  install: ['Install App: Chrome ⋮ → Add to Home screen | iPhone Safari → Share → Add to Home Screen.', 'ইনস্টল: Chrome ⋮ → Add to Home screen | iPhone Safari → Share → Add to Home Screen।'],
  say: ['Type or speak your line', 'আপনার কথা লিখুন বা বলুন'], send: ['Send', 'পাঠান'], mic: ['🎤 Speak', '🎤 বলুন'], nomic: ['Voice unavailable. Please type.', 'ভয়েস চলছে না। লিখে দিন।'],
  down: ['AI unavailable. Try ChatGPT or Gemini.', 'এআই পাওয়া যাচ্ছে না। ChatGPT বা Gemini ব্যবহার করুন।'], gpt: ['Open ChatGPT', 'ChatGPT-তে খুলুন'], gem: ['Open Gemini', 'Gemini-তে খুলুন'],
  copyFail: ['Copy failed.', 'কপি হয়নি।'], novoice: ['Audio unavailable.', 'অডিও চলেনি।'],
  key: ['Pollinations key (optional)', 'Pollinations কী (ঐচ্ছিক)'], privacy: ['Messages go to Pollinations. Do not share private info.', 'বার্তা Pollinations-এ যায়। ব্যক্তিগত তথ্য দেবেন না।'],
  presentation: ['Presentation', 'প্রেজেন্টেশন'], interview: ['Job interview', 'ইন্টারভিউ'], sales: ['Sales pitch', 'সেলস পিচ'], boundary: ['Boundaries', 'সীমারেখা']
};

const $ = q => document.querySelector(q);
const KEY = 'personapro_v1', AVATARS = ['🦊', '🐯', '🦉', '🐼'];
const IDS = LESSON_DATABASE.map(l => l.lessonId);
const byId = id => LESSON_DATABASE.find(l => l.lessonId === id);
let S, view = 'lessons', pillar = 0, activeLessonId = null, focusId = '', chat = [], coachMode = 'presentation', busy = false, timer;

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
  clearTimeout(timer); timer = setTimeout(() => { t.hidden = true; }, 3500);
}

const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const xp = () => 25 * (S.done.length + S.quiz.length);
const streak = () => S.last === day(0) || S.last === day(-1) ? S.streak : 0;
function touch() { if (S.last !== day(0)) { S.streak = S.last === day(-1) ? S.streak + 1 : 1; S.last = day(0); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast(T.nosave); } }
function commit() { save(); render(); }

function board() {
  const demo = [['Demo: Nadia', '🦊', 450, 9], ['Demo: Arif', '🐯', 300, 6], ['Demo: Maya', '🦉', 175, 4], ['Demo: Rafi', '🐼', 50, 1]]
    .map(([name, avatar, points, days]) => ({ name, avatar, points, days, me: false }));
  return [...demo, { name: S.name || str(T.you), avatar: S.avatar, points: xp(), days: streak(), me: true }]
    .sort((a, b) => b.points - a.points || b.me - a.me);
}

function shareAchievement() {
  const rank = board().findIndex(r => r.me) + 1;
  const text = `I am leveling up on PersonaPro! ⭐ ${xp()} XP | 🔥 ${streak()} Day Streak | 🏅 Rank #${rank} | ${location.href}`;
  if (navigator.share) {
    navigator.share({ title: 'PersonaPro Achievement', text, url: location.href }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => toast(T.shared)).catch(() => toast(T.copyFail));
  } else {
    toast(T.copyFail);
  }
}

function diagram(l) {
  const gesture = [l.svgDiagram.gestureEN, l.svgDiagram.gestureBN];
  const label = (p, y) => (S.lang === 'mix' ? [['en', p[0]], ['bn', p[1]]] : [[S.lang, p[S.lang === 'en' ? 0 : 1]]])
    .map(([g, t], i) => `<text x="150" y="${y + i * 13}" lang="${g}">${t}</text>`).join('');
  const alt = str([`Eye contact, upright posture, ${gesture[0]}`, `চোখে চোখ, সোজা ভঙ্গি, ${gesture[1]}`]);
  const box = el('div');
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
    synth.speak(u);
  });
}

function master(l) {
  if (S.done.includes(l.lessonId)) return;
  S.done.push(l.lessonId); touch();
  activeLessonId = null;
  commit();
  const complete = LESSON_DATABASE.filter(x => x.pillar === l.pillar && x.stage === l.stage).every(x => S.done.includes(x.lessonId));
  toast(complete ? T.stageDone : T.plus);
}

// CLEAN DUOLINGO-STYLE PATH + FOCUSED LESSON VIEW
function lessonsView(v) {
  const list = LESSON_DATABASE.filter(l => l.pillar === pillar);
  // Top 4 short VIP tabs
  v.append(el('div', { className: 'row', style: 'justify-content:space-between;margin-bottom:12px;' },
    ...[0, 1, 2, 3].map(i => btn(T['p' + i], () => { pillar = i; activeLessonId = null; render(); }, {
      'aria-pressed': String(i === pillar),
      style: `flex:1;min-width:65px;text-align:center;font-weight:700;border-radius:12px;padding:10px 6px;`
    }))
  ));

  if (!list.length) {
    v.append(el('div', { className: 'card' }, block(['Lessons for this pillar coming soon!', 'এই বিভাগের লেসন খুব শীঘ্রই আসছে!'])));
    return;
  }

  // If a lesson node is clicked, show focused single-lesson screen
  if (activeLessonId) {
    const l = byId(activeLessonId);
    if (l) {
      const done = S.done.includes(l.lessonId);
      v.append(
        el('div', { className: 'row', style: 'margin-bottom:8px;' }, btn(T.back, () => { activeLessonId = null; render(); })),
        el('article', { className: 'card', style: 'border-radius:16px;padding:16px;' },
          block([l.titleEN, l.titleBN], 'h2'),
          diagram(l),
          block([l.hookEN, l.hookBN]),
          tx(T.weak, 'h3'), block([l.weakEN, l.weakBN]),
          tx(T.strong, 'h3'), block([l.strongEN, l.strongBN]),
          tx(T.principle, 'h3'), block([l.principleEN, l.principleBN]),
          el('div', { className: 'row', style: 'margin-top:14px;' },
            btn(T.listen, () => speak(l)),
            btn(done ? T.mastered : T.master, () => master(l), { className: 'go', disabled: done, style: 'flex:1;font-weight:700;' })
          )
        )
      );
      return;
    }
  }

  // Otherwise show clean Duolingo-style vertical path
  const current = list.find(l => !S.done.includes(l.lessonId)) || list[list.length - 1];
  const stage = list.filter(l => l.stage === current.stage);
  const count = stage.filter(l => S.done.includes(l.lessonId)).length;
  v.append(
    el('div', { style: 'margin-bottom:14px;' },
      el('p', { style: 'margin:4px 0;font-weight:700;' }, tx(T.stage), ` ${current.stage}: ${count}/${stage.length} `, tx(T.done)),
      el('progress', { max: stage.length, value: count, 'aria-label': str(T.done) })
    )
  );

  const path = el('div', { style: 'display:flex;flex-direction:column;gap:10px;' });
  list.forEach((l, i) => {
    const done = S.done.includes(l.lessonId);
    const open = done || i === 0 || S.done.includes(list[i - 1].lessonId);
    const statusIcon = done ? '✅' : open ? '▶️' : '🔒';
    const node = el('button', {
      type: 'button',
      disabled: !open,
      onclick: () => { if (open) { activeLessonId = l.lessonId; render(); } },
      style: `display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:1px solid ${done ? '#10b981' : open ? '#f59e0b' : '#ffffff22'};background:${done ? '#10b9811a' : open ? '#f59e0b1a' : '#ffffff08'};opacity:${open ? '1' : '0.5'};`
    },
      el('span', { style: 'font-size:20px;min-width:28px;text-align:center;' }, statusIcon),
      el('div', { style: 'flex:1;' },
        el('div', { style: 'font-size:12px;opacity:0.75;margin-bottom:2px;' }, `Lesson ${i + 1} · Stage ${l.stage}`),
        el('div', { style: 'font-weight:700;' }, tx([l.titleEN, l.titleBN]))
      )
    );
    path.append(node);
  });
  v.append(path);
}

const option = (l, i) => i === 0 ? [l.strongEN, l.strongBN] : i === 1 ? [l.weakEN, l.weakBN] : l.distractors[i - 2];
function quizView(v) {
  const pending = l => !S.quiz.includes(l.lessonId) && !(l.lessonId in S.mistakes);
  const l = LESSON_DATABASE.find(x => x.lessonId === focusId && pending(x)) || LESSON_DATABASE.find(pending);
  if (!l) { v.append(block(T.allDone)); return; }
  const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  v.append(el('div', { className: 'card', style: 'border-radius:16px;' }, block([l.hookEN, l.hookBN], 'h2'), ...order.map(i => btn(option(l, i), () => {
    if (i) S.mistakes[l.lessonId] = i; else { S.quiz.push(l.lessonId); touch(); }
    commit(); toast(i ? T.wrong : T.correct);
  }, { className: 'opt b', style: 'border-radius:12px;padding:12px;' }))));
}

function logView(v) {
  const entries = Object.entries(S.mistakes);
  if (!entries.length) v.append(el('div', { className: 'card' }, block(T.empty)));
  for (const [id, i] of entries) {
    const l = byId(id);
    if (!l) continue;
    v.append(el('article', { className: 'card', style: 'border-radius:16px;' }, block([l.hookEN, l.hookBN], 'h2'),
      tx(T.yours, 'h3'), block(option(l, i)), tx(T.strong, 'h3'), block(option(l, 0)),
      tx(T.weakWhy, 'h3'), block([l.principleEN, l.principleBN]),
      btn(T.retry, () => { delete S.mistakes[id]; focusId = id; view = 'quiz'; commit(); }, { className: 'go' })));
  }
}

function boardView(v) {
  v.append(
    el('div', { className: 'row', style: 'margin-bottom:10px;justify-content:space-between;align-items:center;' },
      block(T.demo),
      btn(T.share, shareAchievement, { className: 'go', style: 'border-radius:12px;font-weight:700;' })
    ),
    el('table', {},
      el('thead', {}, el('tr', {}, ...[['Rank', 'র‍্যাঙ্ক'], T.name, ['XP', 'XP'], T.streak].map(p => tx(p, 'th')))),
      el('tbody', {}, ...board().map((r, i) => el('tr', { className: r.me ? 'me' : '' },
        ...[i + 1, `${r.avatar} ${r.name}`, r.points, r.days].map(c => el('td', {}, String(c)))))))
  );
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
    } catch { } finally { clearTimeout(limit); }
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
    el('p', {}, `⭐ ${xp()} XP · 🔥 ${streak()}`),
    btn(T.share, shareAchievement, { className: 'go', style: 'width:100%;margin-bottom:8px;font-weight:700;' }),
    code,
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
  document.documentElement.lang = S.lang === 'bn' ? 'bn' : 'en';
  header();
  $('#login').replaceChildren(`${S.name ? S.avatar : '👤'} `, tx(T.login));
  $('#nav').replaceChildren(...['lessons', 'quiz', 'log', 'board', 'coach'].map(k => btn(T[k], () => { view = k; activeLessonId = null; render(); }, { 'aria-current': view === k ? 'page' : 'false' })));
  const v = $('#view');
  v.replaceChildren();
  ({ lessons: lessonsView, quiz: quizView, log: logView, board: boardView, coach: coachView })[view](v);
}

$('#lang').value = S.lang;
$('#lang').onchange = e => { S.lang = e.target.value; commit(); };
$('#login').onclick = profile;
addEventListener('storage', e => { if (e.key === KEY) { load(e.newValue); $('#lang').value = S.lang; render(); } });
addEventListener('beforeinstallprompt', () => toast(T.install));
setInterval(header, 60000);
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(() => {});
