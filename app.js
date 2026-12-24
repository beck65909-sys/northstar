/* Northstar web app — Supabase backend */
(function () {
const SB_URL = 'https://fzrkdqbplzkovvggydid.supabase.co';
const SB_KEY = 'sb_publishable_x9IbWjNpf_bYLO-7N5qZXg_EjcfTuID';
const sb = window.supabase.createClient(SB_URL, SB_KEY);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OYLAR = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
const fmt = iso => { if (!iso) return '—'; const d = new Date(iso); return d.getDate() + '-' + OYLAR[d.getMonth()] + ', ' + d.toTimeString().slice(0,5); };
const todayISO = () => new Date().toLocaleDateString('en-CA', {timeZone: 'Asia/Tashkent'});
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2800); }
const medal = i => i === 0 ? 'var(--accent)' : i === 1 ? 'var(--silver)' : i === 2 ? 'var(--bronze)' : 'var(--info)';
const STAR = '<svg width="36" height="36" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,6 54,19 63,11 58,23 70,24 58,28 63,37 54,30 50,42 46,30 37,37 42,28 30,24 42,23 37,11 46,19" fill="#F5B942"/><path d="M20 52 L50 40 L80 52 M26 56 V72 M38 56 V72 M50 56 V72 M62 56 V72 M74 56 V72 M22 74 H78" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 94 C42 89 34 88 26 89 V80 C34 79 42 80 50 85 C58 80 66 79 74 80 V89 C66 88 58 89 50 94 Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>';
const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  task: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.8 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/></svg>'
};

/* A1 Unit 1 topics (grade-5 plan) with parent questions */
let TOPICS = [
  {t:'A / An — Indefinite Articles', ask:[['"Bir olma" inglizcha qanday?','an apple'],['"Bir kitob" inglizcha qanday?','a book'],['"egg" oldidan a yoki an?','an']]},
  {t:'Plurals — Regular Plural Nouns', ask:[['"cat" ko\'plikda?','cats'],['"box" ko\'plikda?','boxes'],['"bus" ko\'plikda?','buses']]},
  {t:'Plurals — Irregular Plurals', ask:[['"child" ko\'plikda?','children'],['"man" ko\'plikda?','men'],['"tooth" ko\'plikda?','teeth']]},
  {t:'Personal Pronouns', ask:[['"U (qiz)" inglizcha?','she'],['"Biz" inglizcha?','we'],['"Ular" inglizcha?','they']]},
  {t:'The Verb "To Be" — Am / Is / Are', ask:[['I ___ a student.','am'],['She ___ my sister.','is'],['They ___ friends.','are']]},
  {t:'"To Be" — Questions & Negatives', ask:[['"Are you happy?" — qisqa javob (ha)','Yes, I am.'],['"He is not tired" — qisqartirib','He isn\'t tired.'],['"Is it a cat?" (yo\'q)','No, it isn\'t.']]},
  {t:'Progress Check — Unit 1', ask:[['"woman" ko\'plikda?','women'],['We ___ in class 5.','are'],['___ umbrella (a/an)','an']]}
];
/* t = TOPICS index (0..6). Challenge: 2 questions from the current topic + 1 review from earlier topics. */
const BANK = [
  {t:0, q:'Choose the correct article: ___ orange', o:['a','an'], a:1},
  {t:0, q:'Choose the correct article: ___ pen', o:['a','an'], a:0},
  {t:0, q:'Choose the correct article: ___ umbrella', o:['a','an'], a:1},
  {t:0, q:'Choose the correct article: ___ elephant', o:['a','an'], a:1},
  {t:0, q:'Choose the correct article: ___ dog', o:['a','an'], a:0},
  {t:0, q:'Choose the correct article: ___ hour', o:['a','an'], a:1},
  {t:0, q:'Match the word: "kitob"', o:['book','bag','boot'], a:0},
  {t:1, q:'Choose the plural: one box, two ___', o:['boxs','boxes','box'], a:1},
  {t:1, q:'Choose the plural: one cat, two ___', o:['cats','cates','cat'], a:0},
  {t:1, q:'Choose the plural: one bus, two ___', o:['buss','buses','busses'], a:1},
  {t:1, q:'Choose the plural: one baby, two ___', o:['babys','babies','babyes'], a:1},
  {t:1, q:'Choose the plural: one watch, two ___', o:['watchs','watches','watch'], a:1},
  {t:2, q:'Choose the plural: one child, two ___', o:['childs','children','childrens'], a:1},
  {t:2, q:'Choose the plural: one foot, two ___', o:['foots','feet','feets'], a:1},
  {t:2, q:'Choose the plural: one man, two ___', o:['mans','men','mens'], a:1},
  {t:2, q:'Choose the plural: one tooth, two ___', o:['tooths','teeth','teeths'], a:1},
  {t:2, q:'Choose the plural: one mouse, two ___', o:['mouses','mice','mices'], a:1},
  {t:3, q:'Choose the pronoun: Ali is my friend. ___ is 11.', o:['She','He','It'], a:1},
  {t:3, q:'Choose the pronoun: Madina and I are classmates. ___ like English.', o:['They','We','You'], a:1},
  {t:3, q:'Choose the pronoun: My sister is a doctor. ___ is kind.', o:['He','She','They'], a:1},
  {t:3, q:'Choose the pronoun: The books are new. ___ are on the desk.', o:['It','They','We'], a:1},
  {t:3, q:'Match the word: "oila"', o:['family','father','friend'], a:0},
  {t:4, q:'Fill in the gap: I ___ eleven years old.', o:['am','is','are'], a:0},
  {t:4, q:'Fill in the gap: My mother ___ a teacher.', o:['am','is','are'], a:1},
  {t:4, q:'Fill in the gap: We ___ in class 5-A.', o:['am','is','are'], a:2},
  {t:4, q:'Fill in the gap: They ___ my friends.', o:['am','is','are'], a:2},
  {t:4, q:'Fill in the gap: It ___ a big school.', o:['am','is','are'], a:1},
  {t:5, q:'Put the words in order: you / are / happy / ?', o:['Are you happy?','You are happy?','Happy are you?'], a:0},
  {t:5, q:'Choose the short answer: Is it a dog? (no)', o:['No, it isn\'t.','No, it not.','No, isn\'t it.'], a:0},
  {t:5, q:'Choose the negative: She is tired.', o:['She isn\'t tired.','She not tired.','She aren\'t tired.'], a:0},
  {t:5, q:'Choose the short answer: Are they students? (yes)', o:['Yes, they are.','Yes, they is.','Yes, are they.'], a:0},
  {t:5, q:'Choose the question: He is at home.', o:['Is he at home?','He is at home?','Are he at home?'], a:0},
  {t:6, q:'Choose the correct sentence:', o:['They are children.','They is childrens.','They are childs.'], a:0},
  {t:6, q:'Fill in the gap: ___ apple and ___ banana', o:['an / a','a / an','a / a'], a:0},
  {t:6, q:'Choose the correct sentence:', o:['I am not a teacher.','I is not a teacher.','I not am a teacher.'], a:0},
  {t:6, q:'Choose the plural: one woman, two ___', o:['womans','women','womens'], a:1}
];
const shuffle = arr => [...arr].sort(() => Math.random() - .5);
/* Savollar: bazadagi dars quiz bo'limidan (Unit 1-8), bo'lmasa ichki BANK dan */
const quizOf = i => (TOPICS[i] && TOPICS[i].quiz && TOPICS[i].quiz.length) ? TOPICS[i].quiz.map(x => ({...x, t: i})) : BANK.filter(x => x.t === i);
function pickChallenge(topic) {
  let pool = shuffle(quizOf(topic));
  if (!pool.length) pool = shuffle(BANK);
  // Xatolar daftaridan: avval xato qilingan savol qayta so'raladi
  const ms = shuffle((D.mistakes || []).filter(m => m.topic === 'challenge').map(m => { try { const x = JSON.parse(m.item); return x && x.o ? {q: x.q, o: x.o, a: x.a, mistake_id: m.id, fromMistake: true} : null; } catch (e) { return null; } }).filter(Boolean));
  if (ms.length) return [...pool.slice(0, 2), ms[0]];
  const prev = []; for (let i = 0; i < topic; i++) prev.push(...quizOf(i));
  const rev = shuffle(prev);
  if (!rev.length) return pool.slice(0, 3); // birinchi mavzu: hammasi joriy mavzudan
  return [...pool.slice(0, 2), {...rev[0], review: true}];
}
function mistakesCard() {
  const ms = D.mistakes || []; if (!ms.length) return `<div class="card stack"><b>📒 Xatolarim</b><div class="muted" style="font-size:13px">Xato yo'q — zo'r! 🎉 Challenge, test va uy vazifadagi xatolar shu yerga tushadi.</div></div>`;
  const row = m => { let q = m.item; try { const x = JSON.parse(m.item); if (x && x.q) q = x.q; } catch (e) {}
    return `<div class="between" style="border-top:1px solid var(--border);padding-top:8px"><div style="min-width:0"><div style="font-size:14px">❌ ${esc(q)}</div><div style="font-size:13px;color:var(--ok)">✅ ${esc(m.correction || '')}</div></div><button class="btn sm s" data-act="mistakeOk" data-id="${m.id}">O'rgandim</button></div>`; };
  return `<div class="card stack"><div class="between"><b>📒 Xatolarim</b><span class="muted">${ms.length} ta</span></div><div class="muted" style="font-size:12px">Daily Challenge bu savollarni qayta so'raydi. To'g'ri javob bersangiz, o'zi o'chadi.</div>${ms.slice(0, 10).map(row).join('')}</div>`;
}
function compCard(highlightIds) {
  const c = D.comp || []; if (c.length < 1) return '';
  return `<section class="card stack"><h2 style="font-size:18px">🏁 Sinflar musobaqasi</h2><p class="muted" style="margin:0;font-size:13px">Sinf o'quvchilarining o'rtacha bali. Hamma birga harakat qilsa, sinf yuqoriga chiqadi!</p><div class="lb">${c.map(x => `<div class="lb-row ${highlightIds && highlightIds.includes(x.class_id) ? 'me' : ''}"><span class="medal" style="background:${medal(x.rnk - 1)}">${x.rnk}</span><span class="n">${esc(x.class_name)} <span class="muted" style="font-size:12px;font-weight:500">· ${x.students} o'quvchi · 🔥 ${x.challenge_days}</span></span><b class="num">${Number(x.avg_score)}</b></div>`).join('')}</div></section>`;
}
/* O'quv dasturi (curriculum) = namuna darslar, Unit va dars tartibida */
async function loadCurriculum() {
  if (loadCurriculum.done) return;
  try {
    const rows = await q(sb.from('lessons').select('id,title,position,unit_id,units(position,title),lesson_sections(section_type,content),lesson_parent_questions(position,question_uz,expected_answer)').eq('is_template', true));
    rows.sort((a, b) => ((a.units?.position || 0) - (b.units?.position || 0)) || (a.position - b.position));
    if (rows.length) TOPICS = rows.map(r => ({id: r.id, t: r.title, unit: r.units?.title || '',
      ask: (r.lesson_parent_questions || []).sort((a, b) => a.position - b.position).map(x => [x.question_uz, x.expected_answer || '']),
      quiz: ((r.lesson_sections || []).find(s => s.section_type === 'quiz')?.content?.questions) || []}));
    loadCurriculum.done = true;
  } catch (e) { console.warn('curriculum', e); }
}
const safe = async (p, d = []) => { try { return await q(p); } catch (e) { console.warn(e); return d; } };
const AUD_UZ = {school: 'Butun maktab', teachers: "O'qituvchilar", parents: 'Ota-onalar', group: 'Guruh', class: 'Sinf'};
const ATT_UZ = {present: 'Keldi', late: 'Kechikdi', absent: 'Kelmadi'};
function annTarget(a) {
  if (a.audience === 'group') return (D.groups || []).find(g => g.id === a.target_id)?.name || D.group?.name || 'Guruh';
  if (a.audience === 'class') return (D.classes || []).find(c => c.id === a.target_id)?.name || 'Sinf';
  return AUD_UZ[a.audience] || '';
}
function annCard(a) {
  return `<div class="card stack"><div class="between"><b>📢 ${esc(a.title)}</b><span class="pill p-info">${esc(annTarget(a))}</span></div><div style="white-space:pre-wrap">${esc(a.body)}</div><div class="muted" style="font-size:12px">${fmt(a.created_at)}${D.P && D.P[a.author_id] ? ' · ' + esc(D.P[a.author_id].full_name) : ''}</div></div>`;
}
const sessionEnd = s => new Date(s.starts_at).getTime() + (s.duration_minutes || 45) * 6e4;
function liveCard(s, staffMode, label) {
  const g = (D.groups || []).find(x => x.id === s.group_id) || D.group;
  let att = '';
  if (staffMode) {
    const st = groupStudents(s.group_id);
    const rec = (D.att || []).filter(a => a.session_id === s.id);
    att = st.length ? `<details><summary style="cursor:pointer" class="muted">Davomat: ${rec.filter(a => a.status !== 'absent').length}/${st.length} keldi</summary><div class="stack" style="margin-top:8px">${st.map(x => { const a = rec.find(r => r.student_id === x.profile_id);
      return `<div class="between"><span>${esc(D.P[x.profile_id]?.full_name)}</span><div class="row" style="gap:6px">${['present', 'late', 'absent'].map(k => `<button class="btn sm ${a?.status === k ? 'p' : 'o'}" data-act="att" data-id="${s.id}" data-st="${x.profile_id}" data-k="${k}">${ATT_UZ[k]}</button>`).join('')}</div></div>`; }).join('')}</div></details>` : '';
  }
  const live = Date.now() >= new Date(s.starts_at).getTime() - 15 * 6e4 && Date.now() <= sessionEnd(s);
  return `<div class="card stack">${label ? `<div class="muted" style="font-size:12px;font-weight:600;letter-spacing:.06em">${label}</div>` : ''}<div class="between"><b>${fmt(s.starts_at)} · ${s.duration_minutes || 45} daqiqa</b><span class="pill ${live ? 'p-ok' : 'p-info'}">${live ? 'Hozir' : esc(g?.name || '')}</span></div>${s.google_meet_url ? `<a class="btn sm g" style="justify-self:start" href="${esc(s.google_meet_url)}" target="_blank" rel="noopener">🎥 Google Meet'ga kirish</a>` : `<span class="muted" style="font-size:13px">Meet havolasi hali qo'shilmagan</span>`}${att}</div>`;
}

let me = null, view = null, D = {}, busy = false;
const ROLE_UZ = {admin:'Admin', head_teacher:'Admin', director:'Direktor', teacher:"O'qituvchi", student:"O'quvchi", parent:'Ota-ona'};

async function q(p) { const { data, error } = await p; if (error) { console.error(error); throw error; } return data; }
async function fn(body) {
  const { data: { session } } = await sb.auth.getSession();
  const r = await fetch(SB_URL + '/functions/v1/create-user', {method:'POST', headers:{'Content-Type':'application/json', apikey:SB_KEY, Authorization:'Bearer ' + session.access_token}, body: JSON.stringify(body)});
  const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Xato'); return j;
}

/* AI tekshiruv (Gemini, server tomonda). Kalit bo'lmasa jim o'tadi. */
async function aiCheck(submissionId, quiet) {
  try {
    const { data: { session } } = await sb.auth.getSession();
    const r = await fetch(SB_URL + '/functions/v1/ai-check', {method: 'POST', headers: {'Content-Type': 'application/json', apikey: SB_KEY, Authorization: 'Bearer ' + session.access_token}, body: JSON.stringify({submission_id: submissionId})});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { if (!quiet) toast(j.error || 'AI tekshira olmadi'); return null; }
    return j;
  } catch (e) { if (!quiet) toast('AI bilan aloqa yo\'q'); return null; }
}

async function aiTranslate(submissionId) {
  try { const { data: { session } } = await sb.auth.getSession();
    await fetch(SB_URL + '/functions/v1/ai-check', {method: 'POST', headers: {'Content-Type': 'application/json', apikey: SB_KEY, Authorization: 'Bearer ' + session.access_token}, body: JSON.stringify({submission_id: submissionId, translate: true})});
  } catch (e) { /* jim */ }
}
const rec = {mr: null, blob: null, t: null, sec: 0};
const attachBtns = s => [...(s.file_paths || []).map((p, i) => `<button class="btn sm o" type="button" data-act="openFile" data-path="${esc(p)}">📎 Fayl ${i + 1}</button>`), s.voice_path ? `<button class="btn sm o" type="button" data-act="openFile" data-path="${esc(s.voice_path)}">🎤 Ovozni tinglash</button>` : ''].join('');

/* ---------------- loading ---------------- */
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { me = null; return render(); }
  const p = await q(sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle());
  if (!p || p.is_active === false) { await sb.auth.signOut(); me = null; render(); if (p) setTimeout(() => toast('Akkauntingiz bloklangan. Administratorga murojaat qiling.'), 50); return; }
  me = p; try { if (!localStorage.getItem('ns_lang') && (p.language === 'en' || p.language === 'uz')) LANG = p.language; } catch (e) {} langBtn(); await load();
}
async function load() {
  $('#app').innerHTML = '<div class="phone"><div class="empty">Yuklanmoqda…</div></div>';
  try {
    await loadCurriculum();
    if (isAdmin() || isDir() || me.role === 'teacher') await loadStaff();
    else if (me.role === 'student') await loadStudent();
    else await loadParent();
  } catch (e) { $('#app').innerHTML = `<div class="phone"><div class="empty">Ma'lumot yuklanmadi: ${esc(e.message)}<br><button class="btn s" data-act="reload" style="margin-top:12px">Qayta urinish</button></div></div>`; return; }
  render();
}
async function loadStaff() {
  const [classes, ct, groups, students, profiles, assignments, subs, scores] = await Promise.all([
    q(sb.from('classes').select('*').order('name')),
    q(sb.from('class_teachers').select('*')),
    q(sb.from('groups').select('*').order('name')),
    q(sb.from('students').select('*')),
    q(sb.from('profiles').select('id, role, login, full_name, is_active, is_super')),
    q(sb.from('assignments').select('*').order('created_at', {ascending:false})),
    q(sb.from('submissions').select('*, submission_grades(*)').order('submitted_at', {ascending:false})),
    q(sb.rpc('my_student_scores'))
  ]);
  const [lessons, feedback, ann, sessions, att] = await Promise.all([
    q(sb.from('lessons').select('*, units(title,position), lesson_sections(*)').order('position')),
    isAdmin() ? q(sb.from('feedback').select('*').order('created_at', {ascending:false})) : [],
    safe(sb.from('announcements').select('*').order('created_at', {ascending:false}).limit(30)),
    safe(sb.from('live_sessions').select('*').order('starts_at')),
    safe(sb.from('attendance').select('*'))
  ]);
  const P = Object.fromEntries(profiles.map(x => [x.id, x]));
  const score = Object.fromEntries(scores.map(x => [x.student_id, x]));
  const [wt, wtr, badges, sbadges, boxes, weekly, hof] = await Promise.all([
    safe(sb.from('watching_time').select('*').order('week_start', {ascending:false})),
    safe(sb.from('watching_time_results').select('*')),
    safe(sb.from('badges').select('*')),
    safe(sb.from('student_badges').select('*').order('awarded_at', {ascending:false})),
    safe(sb.from('mystery_box_openings').select('*, mystery_box_rewards(title_uz)').order('opened_at', {ascending:false})),
    safe(sb.from('weekly_group_leaderboard').select('*').order('week_start', {ascending:false}).limit(200)),
    safe(sb.from('hall_of_fame').select('*').order('month', {ascending:false}).limit(30))
  ]);
  const [comp, obs, trainings, tatt] = await Promise.all([
    safe(sb.rpc('class_competition')),
    safe(sb.from('observations').select('*').order('observed_on', {ascending:false})),
    safe(sb.from('trainings').select('*').order('starts_at', {ascending:false})),
    safe(sb.from('training_attendance').select('*'))
  ]);
  const [msgs, audit, ps] = await Promise.all([
    me.role === 'teacher' ? safe(sb.from('messages').select('*').order('created_at').limit(1000)) : [],
    isAdmin() ? safe(sb.from('audit_log').select('*').order('created_at', {ascending:false}).limit(200)) : [],
    me.role === 'teacher' ? safe(sb.from('parent_students').select('*')) : []
  ]);
  D = {classes, ct, groups, students, P, assignments, subs, score, lessons, feedback, ann, sessions, att, wt, wtr, badges, sbadges, boxes, weekly, hof, comp, obs, trainings, tatt, msgs, audit, ps};
}
async function loadStudent() {
  const st = await q(sb.from('students').select('*').eq('profile_id', me.id).maybeSingle());
  const group = st ? await q(sb.from('groups').select('*').eq('id', st.group_id).maybeSingle()) : null;
  const [assignments, subs, grades, streak, todayCh, board] = await Promise.all([
    q(sb.from('assignments').select('*').order('due_at')),
    q(sb.from('submissions').select('*').eq('student_id', me.id)),
    q(sb.from('my_grades').select('*').eq('student_id', me.id)),
    q(sb.from('streaks').select('*').eq('student_id', me.id).maybeSingle()),
    q(sb.from('daily_challenges').select('*').eq('student_id', me.id).eq('challenge_date', todayISO()).maybeSingle()),
    group ? q(sb.rpc('group_leaderboard', {p_group_id: group.id})) : []
  ]);
  const [lessons, ann, sessions] = await Promise.all([
    q(sb.from('lessons').select('*, lesson_sections(*)').order('position')),
    safe(sb.from('announcements').select('*').order('created_at', {ascending:false}).limit(10)),
    group ? safe(sb.from('live_sessions').select('*').eq('group_id', group.id).gte('starts_at', new Date(Date.now() - 3 * 36e5).toISOString()).order('starts_at').limit(5)) : []
  ]);
  const [wt, wtr, badges, sbadges, boxes] = await Promise.all([
    safe(sb.from('watching_time').select('*').order('week_start', {ascending:false}).limit(10)),
    safe(sb.from('watching_time_results').select('*').eq('student_id', me.id)),
    safe(sb.from('badges').select('*')),
    safe(sb.from('student_badges').select('*').eq('student_id', me.id)),
    safe(sb.from('mystery_box_openings').select('*, mystery_box_rewards(title_uz, description)').eq('student_id', me.id).order('opened_at', {ascending:false}))
  ]);
  const [mistakes, mentors, comp] = await Promise.all([
    safe(sb.from('student_mistakes').select('*').eq('student_id', me.id).eq('is_resolved', false).order('created_at', {ascending:false}).limit(50)),
    group ? safe(sb.rpc('group_mentors', {p_group: group.id})) : [],
    safe(sb.rpc('class_competition'))
  ]);
  const chs = await safe(sb.from('daily_challenges').select('score, challenge_date').eq('student_id', me.id));
  D = {group, assignments, subs, grades, streak, todayCh, board, lessons, ann, sessions, wt, wtr, badges, sbadges, boxes, mistakes, mentors, comp, chs, isMentor: !!st?.is_mentor};
  setTimeout(checkLevelUp, 600);
}
async function loadParent() {
  const links = await q(sb.from('parent_students').select('student_id').eq('parent_id', me.id));
  const ids = links.map(l => l.student_id);
  if (!ids.length) { D = {kids: []}; return; }
  const [profiles, students] = await Promise.all([
    q(sb.from('profiles').select('id, full_name').in('id', ids)),
    q(sb.from('students').select('*').in('profile_id', ids))
  ]);
  const kids = students.map(s => ({...s, name: (profiles.find(p => p.id === s.profile_id) || {}).full_name || ''}));
  const active = (D.active && kids.find(k => k.profile_id === D.active)) ? D.active : kids[0].profile_id;
  const kid = kids.find(k => k.profile_id === active);
  const [group, assignments, subs, grades, streak, board] = await Promise.all([
    q(sb.from('groups').select('*').eq('id', kid.group_id).maybeSingle()),
    q(sb.from('assignments').select('*').eq('target_group_id', kid.group_id).order('due_at', {ascending:false})),
    q(sb.from('submissions').select('*').eq('student_id', active)),
    q(sb.from('my_grades').select('*').eq('student_id', active)),
    q(sb.from('streaks').select('*').eq('student_id', active).maybeSingle()),
    q(sb.rpc('group_leaderboard', {p_group_id: kid.group_id}))
  ]);
  const [ann, sessions, att] = await Promise.all([
    safe(sb.from('announcements').select('*').order('created_at', {ascending:false}).limit(10)),
    safe(sb.from('live_sessions').select('*').eq('group_id', kid.group_id).order('starts_at')),
    safe(sb.from('attendance').select('*').eq('student_id', active))
  ]);
  const [badges, sbadges, uzr] = await Promise.all([safe(sb.from('badges').select('*')), safe(sb.from('student_badges').select('*').eq('student_id', active)),
    subs.length ? safe(sb.from('submission_grades').select('submission_id, feedback_uz').in('submission_id', subs.map(s => s.id)).not('feedback_uz', 'is', null)) : []]);
  const uz = Object.fromEntries(uzr.map(x => [x.submission_id, x.feedback_uz]));
  const [msgs, teachers] = await Promise.all([safe(sb.from('messages').select('*').order('created_at').limit(1000)), safe(sb.rpc('my_child_teachers'))]);
  D = {kids, active, kid, group, assignments, subs, grades, streak, board, ann, sessions, att, badges, sbadges, uz, msgs, teachers};
}

/* ---------------- staff helpers ---------------- */
const myClasses = () => (isAdmin() || isDir()) ? D.classes : D.classes.filter(c => D.ct.some(x => x.class_id === c.id && x.teacher_id === me.id));
const classGroups = cid => D.groups.filter(g => g.class_id === cid);
const myGroups = () => myClasses().flatMap(c => classGroups(c.id));
const groupStudents = gid => D.students.filter(s => s.group_id === gid);
const classTeachers = cid => D.ct.filter(x => x.class_id === cid).map(x => D.P[x.teacher_id]).filter(Boolean);
const pending = () => D.subs.filter(s => (s.status === 'submitted' || s.status === 'ai_checked') && myGroups().some(g => D.assignments.find(a => a.id === s.assignment_id && a.target_group_id === g.id)));
function stStatus(sid, gid) {
  const due = D.assignments.filter(a => a.target_group_id === gid && a.due_at && new Date(a.due_at) < new Date());
  const missed = due.filter(a => !D.subs.some(s => s.assignment_id === a.id && s.student_id === sid)).length;
  const k = (D.score[sid] || {}).streak || 0;
  if (missed >= 2 || (missed && !k)) return ['bad', missed + ' ta vazifa topshirilmagan'];
  if (missed === 1) return ['warn', '1 ta vazifa orqada'];
  if (!k) return ['warn', 'Daily Challenge qilmayapti'];
  return ['ok', "Reja bo'yicha"];
}

/* ---------------- admin / direktor / xabarlar ---------------- */
const isAdmin = () => !!me && (me.role === 'admin' || me.role === 'head_teacher');
const isDir = () => !!me && me.role === 'director';
const isSuper = () => isAdmin() && !!me.is_super;
const isAdminRole = r => r === 'admin' || r === 'head_teacher';
const acc = {role: 'all', q: ''};
const ROLE_ORDER = ['admin', 'head_teacher', 'director', 'teacher', 'student', 'parent'];
function accRows() {
  const qq = acc.q.trim().toLowerCase();
  return Object.values(D.P).filter(p => (acc.role === 'all' || p.role === acc.role || (acc.role === 'admin' && isAdminRole(p.role))) && (!qq || (p.full_name || '').toLowerCase().includes(qq) || (p.login || '').toLowerCase().includes(qq)))
    .sort((a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role) || String(a.full_name).localeCompare(String(b.full_name)));
}
function accTable() {
  const rows = accRows();
  if (!rows.length) return `<div class="empty">Hech kim topilmadi.</div>`;
  return `<table><tr><th>Ism</th><th>Login</th><th>Rol</th><th>Holat</th><th></th></tr>${rows.slice(0, 300).map(p => {
    const self = p.id === me.id; const can = !self && (!isAdminRole(p.role) || isSuper()); const off = p.is_active === false;
    const extra = p.role === 'student' ? (() => { const s = D.students.find(x => x.profile_id === p.id); const g = s && D.groups.find(x => x.id === s.group_id); return g ? ' · ' + esc(g.name) : ''; })() : '';
    return `<tr style="${off ? 'opacity:.55' : ''}"><td><b>${esc(p.full_name)}</b>${self ? ' <span class="muted">(siz)</span>' : ''}</td><td class="muted">${esc(p.login)}</td>
      <td>${esc(ROLE_UZ[p.role] || p.role)}${isAdminRole(p.role) && p.is_super ? ' <span class="pill p-info">Bosh admin</span>' : ''}<span class="muted">${extra}</span></td>
      <td>${off ? '<span class="pill p-bad">Bloklangan</span>' : '<span class="pill p-ok">Faol</span>'}</td>
      <td>${can ? `<div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm o" data-act="accReset" data-id="${p.id}">Parol</button><button class="btn sm ${off ? 's' : 't'}" data-act="accActive" data-id="${p.id}" data-on="${off ? 1 : 0}">${off ? 'Faollashtirish' : 'Bloklash'}</button></div>` : ''}</td></tr>`; }).join('')}</table>`;
}
function accountsView() {
  const all = Object.values(D.P); const cnt = r => all.filter(p => r === 'admin' ? isAdminRole(p.role) : p.role === r).length;
  const tabs = [['all', 'Hammasi', all.length], ['admin', 'Adminlar', cnt('admin')], ['director', 'Direktor', cnt('director')], ['teacher', "O'qituvchilar", cnt('teacher')], ['student', "O'quvchilar", cnt('student')], ['parent', 'Ota-onalar', cnt('parent')]];
  return `<div class="between"><h1 style="font-size:28px">Akkauntlar</h1><button class="btn p" data-act="accNew">+ Akkaunt ochish</button></div>
  <p class="muted" style="margin:0">Barcha login va parollar shu yerda boshqariladi. O'chirish o'rniga <b>bloklash</b> ishlatiladi — natijalar tarixda saqlanib qoladi.${isSuper() ? '' : ' Adminlarni faqat bosh admin boshqaradi.'}</p>
  <div class="row" style="gap:6px">${tabs.map(([k, l, n]) => `<button class="btn sm ${acc.role === k ? 'p' : 'o'}" data-act="accTab" data-id="${k}">${l} <span class="num">${n}</span></button>`).join('')}</div>
  <input id="accQ" placeholder="Ism yoki login bo'yicha qidirish…" value="${esc(acc.q)}" style="max-width:360px">
  <div class="card tbl-wrap" id="accList">${accTable()}</div>`;
}
const AUD_ACT = {INSERT: "qo'shdi", UPDATE: "o'zgartirdi", DELETE: "o'chirdi", CREATE_ACCOUNT: 'akkaunt ochdi', RESET_PASSWORD: 'parolni tikladi', DEACTIVATE: 'blokladi', ACTIVATE: 'faollashtirdi'};
const AUD_TBL = {profiles: 'Profil', students: "O'quvchi", classes: 'Sinf', class_teachers: "Sinf o'qituvchisi", groups: 'Guruh', parent_students: 'Ota-ona bog\'lanishi', submission_grades: 'Baho', assignments: 'Uy vazifa', settings: 'Sozlama', accounts: 'Akkaunt'};
function audDetails(x) {
  const d = x.details || {}; const name = id => D.P[id]?.full_name || '';
  if (x.table_name === 'accounts') return esc([d.full_name, d.login && '(' + d.login + ')', d.role && ROLE_UZ[d.role]].filter(Boolean).join(' '));
  if (x.action === 'UPDATE') return Object.entries(d).slice(0, 4).map(([k, v]) => `<span class="muted">${esc(k)}:</span> ${esc(String(v?.old ?? '—').slice(0, 40))} → <b>${esc(String(v?.new ?? '—').slice(0, 40))}</b>`).join('<br>');
  const parts = [d.full_name, d.name, d.title, d.login, d.final_score != null && d.final_score + ' ball', d.teacher_id && name(d.teacher_id), d.student_id && name(d.student_id), d.profile_id && name(d.profile_id), d.parent_id && name(d.parent_id)].filter(Boolean);
  return esc(parts.join(' · ').slice(0, 160));
}
function auditView() {
  const L = D.audit || [];
  return `<h1 style="font-size:28px">O'zgarishlar jurnali</h1><p class="muted" style="margin:0">Kim, qachon, nimani o'zgartirgani: akkauntlar, sinflar, guruhlar, baholar, uy vazifalar. Oxirgi ${L.length} ta yozuv.</p>
  <div class="card tbl-wrap">${L.length ? `<table><tr><th>Vaqt</th><th>Kim</th><th>Amal</th><th>Nima</th><th>Tafsilot</th></tr>${L.map(x => `<tr><td class="muted" style="white-space:nowrap">${fmt(x.created_at)}</td><td>${esc(D.P[x.actor_id]?.full_name || 'Tizim')}</td><td>${esc(AUD_ACT[x.action] || x.action)}</td><td>${esc(AUD_TBL[x.table_name] || x.table_name)}</td><td style="font-size:13px">${audDetails(x)}</td></tr>`).join('')}</table>` : `<div class="empty">Hali yozuv yo'q.</div>`}</div>`;
}
/* direktor: faqat ko'radi */
function teacherStats(t) {
  const cs = D.classes.filter(c => D.ct.some(x => x.class_id === c.id && x.teacher_id === t.id));
  const gids = new Set(cs.flatMap(c => classGroups(c.id)).map(g => g.id));
  const st = D.students.filter(s => gids.has(s.group_id));
  const hw = D.assignments.filter(a => gids.has(a.target_group_id));
  const wk = hw.filter(a => Date.now() - new Date(a.created_at) < 7 * 864e5).length;
  const subs = D.subs.filter(s => hw.some(a => a.id === s.assignment_id));
  const wait = subs.filter(s => s.status === 'submitted' || s.status === 'ai_checked').length;
  const sc = st.map(s => Number((D.score[s.profile_id] || {}).score || 0)).filter(x => x > 0);
  const avg = sc.length ? Math.round(sc.reduce((a, x) => a + x, 0) / sc.length) : 0;
  const lessons = D.lessons.filter(l => l.owner_id === t.id && !l.is_template).length;
  return {cs, st, hw, wk, wait, avg, lessons};
}
function dirHome() {
  const teachers = Object.values(D.P).filter(p => p.role === 'teacher' && p.is_active !== false);
  const scores = Object.values(D.score).sort((a, b) => b.score - a.score);
  const avg = scores.length ? Math.round(scores.reduce((a, x) => a + Number(x.score), 0) / scores.length) : 0;
  const wait = D.subs.filter(s => s.status === 'submitted' || s.status === 'ai_checked').length;
  const wk = D.assignments.filter(a => Date.now() - new Date(a.created_at) < 7 * 864e5).length;
  const ts = teachers.map(t => ({t, x: teacherStats(t)}));
  const warn = ts.filter(({x}) => x.wait >= 3 || (x.st.length && !x.wk));
  return `<h1 style="font-size:28px">Maktab holati</h1><p class="muted" style="margin:0">Direktor paneli — faqat ko'rish uchun.</p>
    <div class="kpis">${kpi("O'quvchilar", D.students.length)}${kpi("O'qituvchilar", teachers.length)}${kpi('Sinflar', D.classes.length)}${kpi("O'rtacha ball", avg)}${kpi('Bu hafta vazifa', wk)}${kpi('Tekshirilmagan', wait, wait ? 'var(--warn)' : '')}</div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      <section class="card stack"><h2 style="font-size:18px">Maktab bo'yicha top-5</h2><div class="lb">${scores.slice(0, 5).map((x, i) => `<div class="lb-row"><span class="medal" style="background:${medal(i)}">${i + 1}</span><span class="n">${esc(x.full_name)}</span><b class="num">${x.score}</b></div>`).join('') || `<div class="empty">Hali ball yo'q</div>`}</div></section>
      <section class="card stack"><h2 style="font-size:18px">E'tibor kerak</h2>${warn.map(({t, x}) => `<div class="between"><span>${esc(t.full_name)}</span><span class="row" style="gap:6px">${x.wait >= 3 ? `<span class="pill p-warn">${x.wait} ta tekshirilmagan</span>` : ''}${x.st.length && !x.wk ? '<span class="pill p-bad">7 kunda vazifa yo\'q</span>' : ''}</span></div>`).join('') || `<div class="empty">Hammasi joyida ✓</div>`}</section></div>
    ${compCard([])}`;
}
function dirTeachers() {
  const ts = Object.values(D.P).filter(p => p.role === 'teacher');
  return `<h1 style="font-size:28px">O'qituvchilar faoliyati</h1><p class="muted" style="margin:0">Har bir o'qituvchining sinflari, bergan vazifalari, tekshirish tezligi va o'quvchilari natijasi.</p>
  <div class="card tbl-wrap">${ts.length ? `<table><tr><th>O'qituvchi</th><th>Sinflari</th><th>O'quvchi</th><th>Vazifa (jami / 7 kun)</th><th>Tekshirilmagan</th><th>Darslari</th><th>O'rtacha ball</th></tr>${ts.map(t => { const x = teacherStats(t);
    return `<tr style="${t.is_active === false ? 'opacity:.55' : ''}"><td><b>${esc(t.full_name)}</b></td><td>${x.cs.map(c => esc(c.name)).join(', ') || '—'}</td><td class="num">${x.st.length}</td><td class="num">${x.hw.length} / ${x.wk}</td><td>${x.wait ? `<span class="pill p-warn">${x.wait}</span>` : '<span class="pill p-ok">0</span>'}</td><td class="num">${x.lessons}</td><td class="num"><b>${x.avg}</b></td></tr>`; }).join('')}</table>` : `<div class="empty">Hali o'qituvchi yo'q.</div>`}</div>
  ${(D.obs || []).length ? `<section class="card stack"><h2 style="font-size:18px">Dars kuzatuvlari (o'rtacha / 5)</h2>${ts.map(t => { const os = D.obs.filter(o => o.teacher_id === t.id); return os.length ? `<div class="between"><span>${esc(t.full_name)}</span><span class="num"><b>${(os.reduce((a, o) => a + Number(o.average_score), 0) / os.length).toFixed(1)}</b> <span class="muted">· ${os.length} ta</span></span></div>` : ''; }).join('')}</section>` : ''}`;
}
function dirClasses() {
  return `<h1 style="font-size:28px">Sinflar natijasi</h1><p class="muted" style="margin:0">Har sinf bo'yicha o'quvchilar bali, vazifa bajarilishi va holati.</p>
  ${D.classes.length ? D.classes.map(c => { const gs = classGroups(c.id); const st = gs.flatMap(g => groupStudents(g.id).map(s => ({s, g})));
    const r = st.map(({s}) => D.score[s.profile_id]).filter(Boolean).sort((a, b) => b.score - a.score);
    const avg = r.length ? Math.round(r.reduce((a, x) => a + Number(x.score), 0) / r.length) : 0;
    const hw = D.assignments.filter(a => gs.some(g => g.id === a.target_group_id)); const need = hw.reduce((a, h) => a + groupStudents(h.target_group_id).length, 0);
    const done = D.subs.filter(s => hw.some(h => h.id === s.assignment_id)).length; const pct = need ? Math.round(done / need * 100) : 0;
    const light = {ok: 0, warn: 0, bad: 0}; st.forEach(({s, g}) => light[stStatus(s.profile_id, g.id)[0]]++);
    return `<section class="card stack"><div class="between"><div><h2 style="font-size:20px">${esc(c.name)}</h2><div class="muted" style="font-size:13px">${classTeachers(c.id).map(t => esc(t.full_name)).join(', ') || "O'qituvchi biriktirilmagan"} · ${st.length} o'quvchi</div></div>
      <div class="row" style="gap:6px"><span class="pill p-info">O'rtacha ${avg}</span><span class="pill p-info">Vazifa ${pct}%</span><span class="pill p-ok">${light.ok}</span><span class="pill p-warn">${light.warn}</span><span class="pill p-bad">${light.bad}</span></div></div>
      ${st.length ? `<details><summary class="muted" style="cursor:pointer">O'quvchilar ro'yxati</summary><div class="tbl-wrap" style="margin-top:8px"><table><tr><th>O'quvchi</th><th>Guruh</th><th>Holat</th><th>Ball</th><th>Streak</th></tr>${st.sort((a, b) => Number((D.score[b.s.profile_id] || {}).score || 0) - Number((D.score[a.s.profile_id] || {}).score || 0)).map(({s, g}) => { const x = stStatus(s.profile_id, g.id); const sc = D.score[s.profile_id] || {};
        return `<tr><td><b>${esc(D.P[s.profile_id]?.full_name)}</b></td><td>${esc(g.name)}</td><td><span class="pill p-${x[0]}">${esc(x[1])}</span></td><td class="num">${sc.score ?? '—'}</td><td class="num">${sc.streak || 0}</td></tr>`; }).join('')}</table></div></details>` : ''}</section>`; }).join('') : `<div class="empty">Hali sinf yo'q.</div>`}`;
}
/* xabarlar: o'qituvchi <-> ota-ona */
const unread = () => (D.msgs || []).filter(m => m.recipient_id === me.id && !m.read_at).length;
function threads() {
  const map = new Map();
  (D.msgs || []).forEach(m => { const other = m.sender_id === me.id ? m.recipient_id : m.sender_id; const k = other + '|' + (m.student_id || '');
    const t = map.get(k) || {other, student: m.student_id, last: null, n: 0}; t.last = m; if (m.recipient_id === me.id && !m.read_at) t.n++; map.set(k, t); });
  return [...map.values()].sort((a, b) => String(b.last.created_at).localeCompare(String(a.last.created_at)));
}
const personName = id => D.P?.[id]?.full_name || (D.teachers || []).find(t => t.teacher_id === id)?.full_name || 'Foydalanuvchi';
const studentName = id => D.P?.[id]?.full_name || (D.kids || []).find(k => k.profile_id === id)?.name || '';
function threadList(empty) {
  const ts = threads();
  return ts.length ? ts.map(t => `<button class="card between" style="text-align:left;width:100%;cursor:pointer;border:1px solid var(--border)" data-act="msgOpen" data-id="${t.other}" data-st="${t.student || ''}">
    <div style="min-width:0"><b>${esc(personName(t.other))}</b>${t.student ? ` <span class="muted" style="font-size:13px">· ${esc(studentName(t.student))}</span>` : ''}<div class="muted" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.last.sender_id === me.id ? 'Siz: ' : ''}${esc(t.last.body.slice(0, 80))}</div></div>
    <span class="row" style="gap:6px;flex-wrap:nowrap"><span class="muted" style="font-size:12px">${fmt(t.last.created_at)}</span>${t.n ? `<span class="pill p-warn">${t.n}</span>` : ''}</span></button>`).join('') : `<div class="empty">${empty}</div>`;
}
function teacherMessagesView() {
  return `<div class="between"><h1 style="font-size:28px">Xabarlar</h1><button class="btn p" data-act="msgNew">+ Ota-onaga yozish</button></div>
  <p class="muted" style="margin:0">Faqat o'z guruhlaringizdagi o'quvchilarning ota-onalari bilan yozishasiz. Ota-ona javobi shu yerga keladi.</p>${threadList("Hali xabar yo'q. «+ Ota-onaga yozish» tugmasini bosing.")}`;
}
function parentMessages() {
  const ts = D.teachers || [];
  return `<h1 style="font-size:22px">Xabarlar</h1>${threadList("Hali xabar yo'q.")}
  ${ts.length ? `<div class="card stack"><b>O'qituvchiga yozish</b>${ts.map(t => `<button class="btn s" data-act="msgOpen" data-id="${t.teacher_id}" data-st="${t.student_id}">✉️ ${esc(t.full_name)} <span style="opacity:.75">· ${esc(t.student_name)}</span></button>`).join('')}</div>` : ''}`;
}
async function loadMsgs() { D.msgs = await safe(sb.from('messages').select('*').order('created_at').limit(1000)); }
function openThread(other, student) {
  const list = (D.msgs || []).filter(m => (m.sender_id === other || m.recipient_id === other) && (m.student_id || '') === (student || ''));
  modal(`<div class="between"><h2 style="font-size:18px">✉️ ${esc(personName(other))}</h2><button class="btn sm o" data-act="msgClose">Yopish</button></div>${student ? `<div class="muted" style="font-size:13px;margin-top:-6px">O'quvchi: ${esc(studentName(student))}</div>` : ''}
  <div id="msgBox" class="stack" style="max-height:50vh;overflow:auto;gap:8px">${list.map(m => { const mine = m.sender_id === me.id; return `<div style="max-width:85%;justify-self:${mine ? 'end' : 'start'};background:${mine ? 'var(--primary)' : 'var(--bg)'};color:${mine ? '#fff' : 'inherit'};border-radius:14px;padding:8px 12px"><div style="white-space:pre-wrap">${esc(m.body)}</div><div style="font-size:11px;opacity:.7;text-align:right">${fmt(m.created_at)}${mine && m.read_at ? ' · o\'qildi' : ''}</div></div>`; }).join('') || '<div class="muted">Hali xabar yo\'q. Birinchi bo\'lib yozing.</div>'}</div>
  <form id="msgForm" data-id="${other}" data-st="${student || ''}" class="stack"><textarea id="msgT" maxlength="2000" required placeholder="Xabaringiz…" style="min-height:80px"></textarea><button class="btn p" type="submit">Yuborish</button></form>`);
  const box = $('#msgBox'); if (box) box.scrollTop = box.scrollHeight;
  if (list.some(m => m.recipient_id === me.id && !m.read_at)) sb.rpc('mark_messages_read', {p_other: other}).then(() => { list.forEach(m => { if (m.recipient_id === me.id && !m.read_at) m.read_at = new Date().toISOString(); }); });
}

/* ---------------- til: o'zbek / English ---------------- */
let LANG = (() => { try { return localStorage.getItem('ns_lang') || 'uz'; } catch (e) { return 'uz'; } })();
const EN = {
  // umumiy
  'Bosh sahifa': 'Home', 'Bosh': 'Home', 'Bugun': 'Today', 'Statistika': 'Stats', 'Xabar': 'Messages', 'Xabarlar': 'Messages', 'Natija': 'Results', 'Natijalar': 'Results', 'Vazifa': 'Tasks', 'Vazifalar': 'Tasks', 'Darslar': 'Lessons', 'Reyting': 'Rating',
  'Akkauntlar': 'Accounts', "O'qituvchilar": 'Teachers', 'Sinflar': 'Classes', 'Mening sinflarim': 'My classes', 'Namuna darslar': 'Template lessons', 'Darslarim': 'My lessons', 'Jonli darslar': 'Live lessons', 'Uy vazifalar': 'Homework', 'Tekshirish': 'Review', "E'lonlar": 'Announcements', 'Nishonlar': 'Badges',
  'Dars kuzatuvi': 'Lesson observation', 'Dars kuzatuvlari': 'Lesson observations', 'Kuzatuvlarim': 'My observations', 'Treninglar': 'Trainings', 'Hisobot': 'Report', 'Hisobotlar': 'Reports', 'Muammolar': 'Issues', 'Jurnal': 'Log', 'Umumiy holat': 'Overview', 'Sinflar natijasi': 'Class results',
  'Admin': 'Admin', 'Adminlar': 'Admins', 'Direktor': 'Director', "O'qituvchi": 'Teacher', "O'quvchi": 'Student', "O'quvchilar": 'Students', 'Ota-ona': 'Parent', 'Ota-onalar': 'Parents', 'Hammasi': 'All', 'Head teacher': 'Head teacher', 'Siz': 'You', '(siz)': '(you)', ' (bosh)': ' (main)', 'Tizim': 'System', 'Foydalanuvchi': 'User',
  'Kirish': 'Sign in', 'Chiqish': 'Sign out', 'Parol': 'Password', 'Login': 'Login', 'Yuborish': 'Send', 'Saqlash': 'Save', 'Yopish': 'Close', 'Ochish': 'Open', 'Yaratish': 'Create', 'Berish': 'Give', 'Bekor qilish': 'Cancel', 'Tayyor': 'Done', 'Tasdiqlash': 'Approve', "O'chirish": 'Delete', 'Biriktirish': 'Link', 'Ajratish': 'Unlink', 'Davom etish': 'Continue', 'Qayta urinish': 'Try again', 'Yuklanmoqda…': 'Loading…', 'Rostdanmi?': 'Are you sure?', 'Boshlash': 'Start', "Qo'shish": 'Add', 'Ochish ': 'Open',
  'Ism': 'Name', 'Ism familiya': 'Full name', 'Ism familiya (lotin)': 'Full name (Latin)', 'Rol': 'Role', 'Holat': 'Status', 'Faol': 'Active', 'Bloklangan': 'Blocked', 'Bloklash': 'Block', 'Faollashtirish': 'Activate', 'bloklash': 'block', 'Bosh ': 'Main',
  'Vaqt': 'Time', 'Vaqti': 'Time', 'Kim': 'Who', 'Amal': 'Action', 'Nima': 'What', 'Tafsilot': 'Details', 'Sana': 'Date', 'Oy': 'Month', 'Izoh': 'Comment', 'Turi': 'Type', 'Nomi': 'Title', 'Matn': 'Text', 'Sarlavha': 'Title', 'Tavsif': 'Description', 'Maqsad': 'Objective', 'Muddat': 'Due', 'Mavzu': 'Topic', 'Mavzu:': 'Topic:', 'Kimga': 'To',
  'Ball': 'Score', 'Streak': 'Streak', 'Guruh': 'Group', 'Sinf': 'Class', 'Sinflari': 'Classes', 'Darslari': 'Lessons', 'Svetofor': 'Traffic light', "O'rtacha": 'Average', "O'rtacha ball": 'Average score', "O'rtacha baho": 'Average grade', 'Haftalik ball': 'Weekly score', 'Davomat': 'Attendance', 'Keldi': 'Present', 'Kechikdi': 'Late', 'Kelmadi': 'Absent', 'Qatnashgan': 'Attended', 'Topshirgan': 'Submitted',
  'Tekshirilmagan': 'Unchecked', 'Tekshirilmoqda': 'Being checked', 'Topshirildi': 'Submitted', 'Topshirilmagan': 'Not submitted', 'Topshirish': 'Submit', 'Baholandi': 'Graded', 'Qaytarilgan': 'Returned', 'Qaytarildi': 'Returned', 'Tasdiqlandi': 'Approved', 'Kechikkan': 'Late', 'Bajarildi': 'Done', 'Berildi': 'Given', 'Namuna': 'Template', 'Nusxa olingan': 'Copied', 'Nusxa olish': 'Copy',
  // login
  'Xush kelibsiz': 'Welcome', 'Login va parolni kiriting — panel rolingizga qarab ochiladi.': 'Enter your login and password — your panel opens based on your role.',
  "Login yo'qmi yoki parolni unutdingizmi? Maktab administratoriga murojaat qiling.": 'No login or forgot your password? Contact the school administrator.',
  "Login yoki parol noto'g'ri. Qaytadan kiriting.": 'Wrong login or password. Please try again.', 'Har bir qadam — yangi yulduz sari.': 'Every step — toward a new star.',
  "Darslar, uy vazifalari, natijalar va reyting — o'qituvchi, o'quvchi va ota-ona uchun bitta joyda.": 'Lessons, homework, results and rankings — for teachers, students and parents in one place.',
  'Akkauntingiz bloklangan. Administratorga murojaat qiling.': 'Your account is blocked. Contact the administrator.',
  // admin
  'Akkaunt ochish': 'Create account', '+ Akkaunt ochish': '+ Create account', 'Admin (ikkinchi admin)': 'Admin (second admin)', "Ism yoki login bo'yicha qidirish…": 'Search by name or login…', 'Hech kim topilmadi.': 'No one found.',
  "Barcha login va parollar shu yerda boshqariladi. O'chirish o'rniga": 'All logins and passwords are managed here. Instead of deleting, use', 'ishlatiladi — natijalar tarixda saqlanib qoladi.': '— results stay in the history.', ' Adminlarni faqat bosh admin boshqaradi.': ' Only the main admin can manage admins.',
  'Login (ixtiyoriy)': 'Login (optional)', "bo'sh qolsa ismdan yasaladi": 'made from the name if left empty', 'Farzandi (ixtiyoriy)': 'Child (optional)', 'Ochish': 'Open',
  "Parol avtomatik beriladi. Foydalanuvchi kirgach «Parol» tugmasi orqali o'zi almashtiradi.": 'A password is generated automatically. The user can change it with the «Password» button after signing in.',
  'Yangi parol?': 'New password?', 'Bloklandi — endi tizimga kira olmaydi': 'Blocked — can no longer sign in', 'Faollashtirildi': 'Activated', "Saqlab qo'ying — parol boshqa ko'rsatilmaydi.": 'Save it — the password will not be shown again.', 'Parol:': 'Password:', 'Login:': 'Login:',
  "O'zgarishlar jurnali": 'Change log', "Hali yozuv yo'q.": 'No entries yet.', "qo'shdi": 'added', "o'zgartirdi": 'changed', "o'chirdi": 'deleted', 'akkaunt ochdi': 'created account', 'parolni tikladi': 'reset password', 'blokladi': 'blocked', 'faollashtirdi': 'activated',
  'Profil': 'Profile', 'Uy vazifa': 'Homework', 'Baho': 'Grade', 'Sozlama': 'Setting', 'Akkaunt': 'Account', "Sinf o'qituvchisi": 'Class teacher', "Ota-ona bog'lanishi": 'Parent link',
  'Muammolar va takliflar': 'Issues and suggestions', "O'qituvchi, o'quvchi, ota-ona va direktor «Muammo / taklif» tugmasi orqali yozgan xabarlar. Hal qilinganini belgilang.": 'Messages sent by teachers, students, parents and the director via the «Issue / suggestion» button. Mark the resolved ones.',
  'Bajarildi deb belgilash': 'Mark as done', "Hali fikr yo'q.": 'No messages yet.', 'Maktab holati': 'School overview', "O'qituvchi qo'shish": 'Add teacher', "+ O'qituvchi qo'shish": '+ Add teacher', "O'qituvchi qo'shildi": 'Teacher added', "Hali o'qituvchi qo'shilmagan.": 'No teachers added yet.',
  'Boshlash uchun 3 qadam': '3 steps to start', "1. «O'qituvchilar» bo'limida o'qituvchi qo'shing.": '1. Add a teacher in «Teachers».', "2. «Sinflar» bo'limida sinf yarating va o'qituvchi biriktiring.": '2. Create a class in «Classes» and assign a teacher.', "3. O'qituvchi guruh va o'quvchilarni qo'shadi.": '3. The teacher adds groups and students.',
  "Maktab bo'yicha top-5": 'School top 5', 'Ogohlantirishlar': 'Warnings', "Ogohlantirish yo'q": 'No warnings', 'Sinf yaratish': 'Create class', '+ Sinf yaratish': '+ Create class', 'Sinf nomi': 'Class name', 'Sinf yaratildi': 'Class created', "O'qituvchi biriktirish": 'Assign teacher', "Bitta sinfga 2 tagacha o'qituvchi.": 'Up to 2 teachers per class.', "Ko'pi bilan 2 ta o'qituvchi": 'At most 2 teachers', "O'qituvchi biriktirilmagan": 'No teacher assigned',
  // direktor
  "Direktor paneli — faqat ko'rish uchun.": 'Director panel — view only.', 'Bu hafta vazifa': 'Tasks this week', "E'tibor kerak": 'Needs attention', 'Hammasi joyida ✓': 'All good ✓', "Hali ball yo'q": 'No scores yet', "7 kunda vazifa yo'q": 'No tasks in 7 days',
  "O'qituvchilar faoliyati": 'Teacher activity', "Har bir o'qituvchining sinflari, bergan vazifalari, tekshirish tezligi va o'quvchilari natijasi.": "Each teacher's classes, assigned tasks, review speed and students' results.", 'Vazifa (jami / 7 kun)': 'Tasks (total / 7 days)', "Hali o'qituvchi yo'q.": 'No teachers yet.', "Dars kuzatuvlari (o'rtacha / 5)": 'Lesson observations (average / 5)',
  "Har sinf bo'yicha o'quvchilar bali, vazifa bajarilishi va holati.": 'Student scores, task completion and status for each class.', "O'quvchilar ro'yxati": 'Student list', "Hali sinf yo'q.": 'No classes yet.',
  // xabarlar
  "+ Ota-onaga yozish": '+ Write to a parent', 'Ota-onaga yozish': 'Write to a parent', "Faqat o'z guruhlaringizdagi o'quvchilarning ota-onalari bilan yozishasiz. Ota-ona javobi shu yerga keladi.": 'You can message only the parents of students in your groups. Their replies arrive here.',
  "Hali xabar yo'q. «+ Ota-onaga yozish» tugmasini bosing.": 'No messages yet. Press «+ Write to a parent».', "Hali xabar yo'q.": 'No messages yet.', "Hali xabar yo'q. Birinchi bo'lib yozing.": 'No messages yet. Write the first one.', "O'qituvchiga yozish": 'Write to the teacher', 'Xabaringiz…': 'Your message…', "O'quvchi:": 'Student:', "O'quvchilaringizga hali ota-ona biriktirilmagan": 'No parents are linked to your students yet',
  'Muammo yoki taklif': 'Issue or suggestion', 'Muammo / taklif': 'Issue / suggestion', '💬 Muammo / taklif': '💬 Issue / suggestion', "Nima ishlamayapti yoki nimani o'zgartirish kerak? Xabaringiz to'g'ridan-to'g'ri maktab administratoriga boradi.": "What isn't working or what should change? Your message goes straight to the school administrator.", 'Fikringiz': 'Your message', 'Fikringizni yozing': 'Write your message', '💬 Fikr bildirish': '💬 Feedback', 'Rahmat! Fikringiz yuborildi.': 'Thank you! Your message was sent.',
  // o'qituvchi
  "E'tibor kerak bo'lgan o'quvchilar": 'Students needing attention', "+ O'quvchi qo'shish": '+ Add student', "O'quvchi qo'shish": 'Add student', '+ Uy vazifa berish': '+ Assign homework', 'Uy vazifa berish': 'Assign homework', "Reja bo'yicha": 'On track', '1 ta vazifa orqada': '1 task behind', 'Daily Challenge qilmayapti': 'Not doing Daily Challenge',
  "yashil — reja bo'yicha · sariq — e'tibor · qizil — orqada": 'green — on track · yellow — attention · red — behind', "Guruhda o'quvchi yo'q": 'No students in the group', '+ Guruh': '+ Group', 'Guruh nomi': 'Group name', 'Guruh yaratildi': 'Group created', 'Keyingi mavzu': 'Next topic', 'Mavzu yangilandi': 'Topic updated', "+ O'quvchi": '+ Student', '👪 Ota-ona': '👪 Parents',
  "Guruh yo'q — «+ Guruh» tugmasini bosing.": 'No groups — press «+ Group».', "Sizga hali sinf biriktirilmagan. Head teacherga murojaat qiling.": 'No class assigned to you yet. Contact the administrator.', 'Ota-ona biriktirildi': 'Parent linked', 'Ota-ona logini yaratildi': 'Parent login created', 'Yangi ota-ona logini yaratish': 'Create a new parent login', 'Mavjud ota-onani biriktirish': 'Link an existing parent',
  "Mavjud ota-onaga biriktirish (aka-uka, opa-singil bo'lsa)": 'Link to an existing parent (for siblings)', 'Hozircha kerak emas': 'Not now', 'Ota-ona ismi (ixtiyoriy)': "Parent's name (optional)", 'Ota-ona ismi (ixtiyoriy), masalan: Karimova Dilnoza': "Parent's name (optional), e.g. Karimova Dilnoza", 'Ota-ona logini, masalan: ota.ali': "Parent's login, e.g. ota.ali", 'Ota-ona loginini yozing': "Enter the parent's login", 'Ajratildi': 'Unlinked',
  "Hali vazifa berilmagan.": 'No homework assigned yet.', 'Topshirmaganlar:': 'Not submitted:', 'Hamma vazifa topshirilgan 🎉': 'Everyone submitted 🎉', "Baho va izoh qo'ying. Tasdiqlanmaguncha o'quvchi natijani ko'rmaydi.": 'Give a score and a comment. Students see the result only after you approve.', "Tekshiriladigan ish yo'q.": 'Nothing to review.',
  'Ball (0–100)': 'Score (0–100)', 'Izoh (keyingi qadam)': 'Comment (next step)', 'Qayta ishlashga qaytarish': 'Return for revision', 'Tasdiqlandi': 'Approved', "0 dan 100 gacha ball kiriting": 'Enter a score from 0 to 100', "Izoh yozing — o'quvchi keyingi qadamni bilsin": 'Write a comment — so the student knows the next step', '🤖 AI taklifi': '🤖 AI suggestion',
  "Ball va izoh pastga qo'yildi — o'zgartirib tasdiqlashingiz mumkin.": 'Score and comment were filled in below — you can edit and approve.', '🤖 AI bilan tekshirish': '🤖 Check with AI', '🤖 Tekshirilmoqda…': '🤖 Checking…', 'AI tekshira olmadi': 'AI could not check', "AI bilan aloqa yo'q": 'No connection to AI',
  'Turi': 'Type', '✍️ Yozma (matn, rasm yoki ovoz bilan topshiriladi)': '✍️ Written (submitted as text, photo or voice)', '✅ Test — darsdan (avtomatik baholanadi)': '✅ Quiz — from a lesson (auto-graded)', 'Qaysi dars testi': "Which lesson's quiz", 'Shart (inglizcha)': 'Instructions (English)', 'Vazifa berildi': 'Homework assigned', 'Vazifa nomini yozing': 'Enter a task title', 'Avval guruh yarating': 'Create a group first',
  'Dars yaratish': 'Create lesson', '+ Dars yaratish': '+ Create lesson', 'Dars saqlandi': 'Lesson saved', 'Mavzuni yozing': 'Enter the topic', "Namuna dars (hamma o'qituvchiga ochiq)": 'Template lesson (open to all teachers)', "Video yoki material havolasi (ixtiyoriy)": 'Video or material link (optional)', 'Nusxa olindi — dars o\'quvchilaringizga ochildi': 'Copied — the lesson is now open to your students',
  "Namuna darslar barcha o'qituvchilarga ochiq — ular nusxa olib, o'zlariga moslashtiradi.": 'Template lessons are open to all teachers — they copy and adapt them.', "Darslaringiz o'quvchilaringizga doim ochiq. Namuna darslardan nusxa olishingiz mumkin.": 'Your lessons are always open to your students. You can copy template lessons.', "Hali dars yo'q. Pastdagi namunalardan nusxa oling yoki yangi dars yarating.": 'No lessons yet. Copy a template below or create a new lesson.', "Namuna dars yo'q": 'No template lessons',
  "E'lon yozish": 'Write announcement', "+ E'lon yozish": '+ Write announcement', "E'lon tanlangan guruh/sinf o'quvchilari va ota-onalarining bosh sahifasida chiqadi.": "The announcement appears on the home page of the chosen group's/class's students and parents.", "Hali e'lon yo'q.": 'No announcements yet.', "E'lon yuborildi": 'Announcement sent', 'Sarlavha va matnni yozing': 'Enter a title and text', 'Butun maktab': 'Whole school', 'Barcha ota-onalar': 'All parents', 'Avval sinf yoki guruh kerak': 'A class or group is needed first',
  '+ Dars rejalashtirish': '+ Schedule lesson', 'Jonli dars rejalashtirish': 'Schedule a live lesson', 'Dars rejalashtirildi': 'Lesson scheduled', "Google Meet havolasini qo'shing — o'quvchi va ota-ona bosh sahifasida \"Kirish\" tugmasi chiqadi. Davomatni dars ichida belgilang.": 'Add a Google Meet link — students and parents will see a "Join" button on their home page. Mark attendance inside the lesson.',
  "Rejalashtirilgan dars yo'q.": 'No lessons scheduled.', "O'tgan darslar": 'Past lessons', 'Boshlanish vaqti': 'Start time', 'Davomiyligi (daqiqa)': 'Duration (minutes)', 'Google Meet havolasi': 'Google Meet link', 'Vaqtni tanlang': 'Pick a time', 'Havola https:// bilan boshlansin': 'The link must start with https://', "Meet havolasi hali qo'shilmagan": 'Meet link not added yet', '🎥 Google Meet\'ga kirish': '🎥 Join Google Meet', "🎥 Meet'ga kirish": '🎥 Join Meet', 'KEYINGI JONLI DARS': 'NEXT LIVE LESSON', 'Hozir': 'Now',
  "Haftalik video + savollar. O'quvchi ko'rib, javob beradi: 60% dan yuqori natija — haftalik reytingga +3 bonus ball.": 'Weekly video + questions. Students watch and answer: over 60% gives +3 bonus points in the weekly rating.', "+ Video qo'shish": '+ Add video', "Watching Time qo'shish": 'Add Watching Time', "Video qo'shildi": 'Video added', "Hali video qo'shilmagan.": 'No videos yet.', 'Hamma sinflar': 'All classes', 'YouTube havolasi': 'YouTube link', "YouTube havolasi noto'g'ri": 'Invalid YouTube link', 'Savollar': 'Questions', "Kamida 1 ta savol yozing (savol + 2 variant)": 'Write at least 1 question (question + 2 options)', "Har savolda to'g'ri javob oldiga * qo'ying": 'Put * before the correct answer in each question', 'Avval sinf kerak': 'A class is needed first',
  'Nishonlar va Mystery Box': 'Badges and Mystery Box', 'Nishon berish': 'Award a badge', 'Nishon berildi': 'Badge awarded', "O'quvchilar nishonlari": "Students' badges", "🎁 Mystery Box sovg'alari": '🎁 Mystery Box rewards', "Hali quti ochilmagan.": 'No boxes opened yet.', "Hali nishon yo'q": 'No badges yet',
  "O'quvchi 7 kunlik streakda haftada 1 marta quti ochadi. Sovg'ani berganingizda belgilang.": 'With a 7-day streak a student opens a box once a week. Mark it when you hand over the reward.', "Streak, mukammal challenge, 90+ uy vazifa va Watching Time nishonlari avtomatik beriladi. Qolganini shu yerdan bering. Har nishon haftalik reytingga bonus qo'shadi.": 'Streak, perfect challenge, 90+ homework and Watching Time badges are awarded automatically. Give the others here. Each badge adds a bonus to the weekly rating.',
  "Mentor qilindi 🌟 (+3 nishon bonusi)": 'Made a mentor 🌟 (+3 badge bonus)', 'Mentorlikdan olindi': 'Mentor role removed',
  "Haftalik ball: vazifa bajarilishi 30%, sifati 30%, Daily Challenge 20%, faollik 20% + streak bonusi (maks. 100).": 'Weekly score: task completion 30%, quality 30%, Daily Challenge 20%, activity 20% + streak bonus (max 100).', 'Saqlangan haftalar': 'Saved weeks', 'Bu haftani hozir saqlash': 'Save this week now', "Hali saqlangan hafta yo'q.": 'No saved weeks yet.',
  "Har yakshanba 23:55 da avtomatik saqlanadi (bonuslar bilan). Oy oxirida har sinfning top-3 i Hall of Fame'ga tushadi.": "Saved automatically every Sunday at 23:55 (with bonuses). At month end each class's top 3 enter the Hall of Fame.", '🏁 Sinflar musobaqasi': '🏁 Class competition', "Sinf o'quvchilarining o'rtacha bali. Hamma birga harakat qilsa, sinf yuqoriga chiqadi!": "The class's average score. If everyone works together, the class climbs!",
  'Dars kuzatuv varaqasi': 'Lesson observation form', '+ Kuzatuv varaqasi': '+ Observation form', 'Kuzatuv saqlandi': 'Observation saved', "Hali kuzatuv yo'q.": 'No observations yet.', "O'qituvchilar bo'yicha o'rtacha": 'Average by teacher', 'Keyingi qadam': 'Next step', 'Nima yaxshi bo\'ldi?': 'What went well?', "Avval o'qituvchi qo'shing": 'Add a teacher first',
  "Darsni 5 mezon bo'yicha (1–5) baholang va keyingi qadamni yozing. O'qituvchi o'z natijasini ko'radi.": 'Rate the lesson on 5 criteria (1–5) and write the next step. The teacher sees their result.', 'Head teacher darslaringizni kuzatgan natijalar va keyingi qadamlar.': 'Results and next steps from observations of your lessons.',
  'Dars maqsadi aniqligi': 'Clarity of lesson goal', "O'quvchi gapirish vaqti": 'Student talking time', "O'quvchilar faolligi": 'Student engagement', 'Izoh (feedback) sifati': 'Feedback quality', 'Vaqtni boshqarish': 'Time management',
  "+ Trening": '+ Training', "Trening qo'shish": 'Add training', "Trening qo'shildi": 'Training added', "Hali trening yo'q.": 'No trainings yet.', "O'qituvchilar uchun metodik treninglar.": 'Methodology trainings for teachers.', ' Davomatni trening kartasida belgilang.': ' Mark attendance on the training card.',
  "Oylik hisobot: har bir o'quvchi bo'yicha ball, streak, uy vazifalar, Daily Challenge, jonli darslar davomati va nishonlar. Excel'da ochiladi yoki PDF qilib chop etiladi (ota-onalar yig'ilishi uchun qulay).": 'Monthly report: score, streak, homework, Daily Challenge, live lesson attendance and badges for each student. Opens in Excel or prints as PDF (handy for parent meetings).', '📥 Excel (CSV) yuklab olish': '📥 Download Excel (CSV)', '🖨 PDF / chop etish': '🖨 PDF / print', "Ma'lumot yo'q": 'No data',
  'Parolni almashtirish': 'Change password', '🔑 Parolni almashtirish': '🔑 Change password', 'Yangi parol (kamida 6 belgi)': 'New password (at least 6 characters)', 'Yangi parolni takrorlang': 'Repeat the new password', 'Parol almashtirildi': 'Password changed', "Parol kamida 6 belgi bo'lsin": 'Password must be at least 6 characters', 'Parollar bir xil emas': "Passwords don't match", "Demo akkauntda parolni almashtirib bo'lmaydi": 'The password of a demo account cannot be changed',
  "📲 Telegram'ga ulash": '📲 Connect Telegram', "Baholar, eslatmalar, e'lonlar va har yakshanba haftalik hisobot Telegram'ga keladi.": 'Grades, reminders, announcements and a weekly report every Sunday arrive in Telegram.', 'Sizning kodingiz (15 daqiqa amal qiladi)': 'Your code (valid for 15 minutes)', 'Pastdagi tugma bilan botni oching': 'Open the bot with the button below', 'START ni bosing — bot avtomatik ulanadi': 'Press START — the bot connects automatically', 'Botni ochish': 'Open bot',
  // o'quvchi
  'Xayrli kun': 'Good day', "3 ta savol — streakni saqlang": '3 questions — keep your streak', 'DAILY CHALLENGE · 1 DAQIQA': 'DAILY CHALLENGE · 1 MINUTE', 'HOZIRGI MAVZU': 'CURRENT TOPIC', "Hali vazifa yo'q.": 'No tasks yet.', "Vazifa yo'q": 'No tasks', 'Oxirgi natija': 'Latest result', 'Tekshirilmoqda ': 'Being checked',
  "Siz guruh mentorisiz!": 'You are a group mentor!', 'Qiynalayotgan sinfdoshlaringizga yordam bering — har yordam uchun bonus olasiz.': 'Help classmates who struggle — you get a bonus for every help.', '🌟 Guruh mentorlari': '🌟 Group mentors', "Ko'rish va javob berish": 'Watch and answer', '🎬 WATCHING TIME · BONUS +3': '🎬 WATCHING TIME · BONUS +3',
  '🏅 Nishonlarim': '🏅 My badges', '🏅 Nishonlar': '🏅 Badges', 'Quti tayyor!': 'Box ready!', 'Ochish!': 'Open!', "O'qituvchingiz sovg'ani beradi.": 'Your teacher will give you the reward.', 'Zo\'r!': 'Great!',
  '📒 Xatolarim': '📒 My mistakes', "Xato yo'q — zo'r! 🎉 Challenge, test va uy vazifadagi xatolar shu yerga tushadi.": 'No mistakes — great! 🎉 Mistakes from challenges, quizzes and homework land here.', "Daily Challenge bu savollarni qayta so'raydi. To'g'ri javob bersangiz, o'zi o'chadi.": 'Daily Challenge asks these again. Answer correctly and they disappear.', "O'rgandim": 'Learned it',
  "O'tilgan va hozirgi mavzu darslari. Yangi mavzu ochilganda bu yerda paydo bo'ladi.": 'Lessons of past and current topics. New topics appear here when opened.', "O'qituvchingiz hali dars qo'shmagan.": "Your teacher hasn't added lessons yet.", 'Reyting hali shakllanmagan': 'Rating not formed yet', 'Har kuni Daily Challenge va vaqtida topshirilgan vazifa ballni oshiradi.': 'Daily Challenge every day and on-time homework raise your score.',
  'Javobingiz': 'Your answer', '📷 Rasm yoki PDF (daftaringiz surati, ixtiyoriy)': '📷 Photo or PDF (picture of your notebook, optional)', '🎤 Ovozli javob (speaking uchun, ixtiyoriy)': '🎤 Voice answer (for speaking, optional)', '● Yozishni boshlash': '● Start recording', '● Qayta yozish': '● Record again', "■ To'xtatish": '■ Stop', 'Mikrofonga ruxsat berilmadi': 'Microphone permission denied',
  "Javob yozing yoki rasm / ovoz qo'shing": 'Write an answer or add a photo / voice', 'Har fayl 10 MB dan oshmasin': 'Each file must be under 10 MB', "Yuborildi! O'qituvchi tekshiradi.": 'Sent! Your teacher will review it.', 'Oldin yuborilgan:': 'Sent earlier:', 'Test avtomatik baholanadi. Natija darhol chiqadi.': 'The quiz is graded automatically. You get the result immediately.',
  "Xato javoblar «📒 Xatolarim» ga qo'shildi — Daily Challenge ularni qayta so'raydi.": 'Wrong answers were added to «📒 My mistakes» — Daily Challenge will ask them again.', 'Keep going!': 'Keep going!', 'Qayta ishlash kerak': 'Needs revision', "Baholangan ish hali yo'q.": 'No graded work yet.', "🇺🇿 O'zbekcha:": '🇺🇿 Uzbek:',
  // ota-ona
  'Farzandingiz': 'Your child', "Farzandingizdan so'rang": 'Ask your child', "Guruhda o'rni": 'Place in group', 'Guruh top-3': 'Group top 3', '📋 Oxirgi baholar': '📋 Latest grades', "Hali baho yo'q": 'No grades yet', "Sizga hali farzand biriktirilmagan. O'qituvchiga murojaat qiling.": 'No child is linked to you yet. Contact the teacher.', "🇺🇿 Ota-onaga:": '🇺🇿 For parents:', 'Davomat ': 'Attendance',
  // boshqa
  'Ma\'lumot yuklanmadi: ': 'Data failed to load: ', 'Xato': 'Error', "Ruxsat yo'q": 'No permission', 'Avval tizimga kiring': 'Please sign in first', "Adminlarni faqat bosh admin boshqaradi": 'Only the main admin can manage admins', "Bu o'quvchi sizniki emas": 'This student is not yours', 'Bu guruh sizga biriktirilmagan': 'This group is not assigned to you',
  'Avval sinf va guruh yarating': 'Create a class and group first', "Adminni faqat bosh admin qo'sha oladi": 'Only the main admin can add an admin', 'Saqlanmadi: ': 'Not saved: ', 'Tekshirilganlar': 'Reviewed', 'NORTHSTAR · Smartum International School': 'NORTHSTAR · Smartum International School'
};
EN['Bosh admin'] = 'Main admin';
const EN_MON = {yanvar: 'Jan', fevral: 'Feb', mart: 'Mar', aprel: 'Apr', may: 'May', iyun: 'Jun', iyul: 'Jul', avgust: 'Aug', sentabr: 'Sep', oktabr: 'Oct', noyabr: 'Nov', dekabr: 'Dec'};
const EN_RX = [
  [/(\d+)-(yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr)\b/g, (m, d, mo) => EN_MON[mo] + ' ' + d],
  [/\b(yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr)\b/g, (m, mo) => EN_MON[mo]],
  [/(\d+) ta vazifa topshirilmagan/g, '$1 tasks not submitted'], [/(\d+) ta tekshirilmagan ish/g, '$1 unchecked works'], [/(\d+) ta tekshirilmagan/g, '$1 unchecked'],
  [/(\d+) ta ish tekshirishni kutmoqda/g, '$1 works waiting for review'], [/(\d+) ta faol o'quvchi bo'yicha/g, 'based on $1 active students'], [/(\d+) ta o'quvchi natijasi saqlandi/g, 'Saved results of $1 students'],
  [/(\d+) sinf · (\d+) guruh/g, '$1 classes · $2 groups'], [/(\d+) o'quvchi\b/g, '$1 students'], [/(\d+) ta savol/g, '$1 questions'], [/(\d+) ta yozuv/g, '$1 entries'], [/(\d+) ta\b/g, '$1'],
  [/(\d+) kun\b/g, '$1 days'], [/(\d+) daqiqa/g, '$1 min'], [/(\d+) bo'lim/g, '$1 sections'], [/(\d+) dars\b/g, '$1 lessons'], [/(\d+) ball\b/g, '$1 points'], [/(\d+)-o'rin/g, 'place $1'],
  [/Xayrli kun, /, 'Good day, '], [/Salom, /, 'Hello, '], [/Mavzu: /, 'Topic: '], [/Muddat: /, 'Due: '], [/Guruh: /, 'Group: '], [/Sinf: /, 'Class: '], [/O'rtacha (\d+)/, 'Average $1'], [/Vazifa (\d+)%/, 'Tasks $1%'], [/Mavzu (\d+)\/(\d+)/, 'Topic $1/$2'], [/haftasi$/, 'week'],
  [/Mening darslarim \(/, 'My lessons ('], [/Namuna darslar · A1 \(/, 'Template lessons · A1 ('], [/Kelgusi darslar \(/, 'Upcoming lessons ('], [/Tekshirilganlar \(oxirgi /, 'Reviewed (last '], [/o'rtacha /g, 'average '], [/ akkaunti ochildi$/, ' account created'], [/Yangi parol · /, 'New password · '],
  [/ ko'rdi/g, ' watched'], [/ keldi$/, ' present'], [/Davomat: /, 'Attendance: '], [/Oldin yuborilgan: /, 'Sent earlier: '], [/Oxirgi natija · /, 'Latest result · '], [/Reyting · /, 'Rating · '], [/7 kunlik streak kerak \(hozir (\d+)\)/, '7-day streak needed (now $1)'], [/Bu hafta ochildi: /, 'Opened this week: '],
  [/Kim, qachon, nimani o'zgartirgani: akkauntlar, sinflar, guruhlar, baholar, uy vazifalar\. Oxirgi /, 'Who changed what and when: accounts, classes, groups, grades, homework. Last '], [/AI tekshirdi: /, 'AI checked: '], [/ · o'qildi/, ' · read'], [/Siz: /, 'You: '], [/ (Direktor|O'qituvchi|O'quvchi|Ota-ona)$/, (m, r) => ' ' + EN[r]]
];
const EN_KEYS = Object.keys(EN).filter(k => k.length >= 12 && /\s/.test(k)).sort((a, b) => b.length - a.length);
function trText(t) {
  const core = t.trim(); if (!core) return t;
  if (EN[core] != null) return t.replace(core, EN[core]);
  let r = t;
  for (const k of EN_KEYS) if (r.includes(k)) r = r.split(k).join(EN[k]);
  for (const [rx, to] of EN_RX) r = r.replace(rx, to);
  const c2 = r.trim(); if (EN[c2] != null) r = r.replace(c2, EN[c2]);
  return r;
}
const I18N_SKIP = 'script,style,textarea,[data-noi18n],[style*="pre-wrap"],.lb-row .n';
function translateDom(root) {
  if (LANG !== 'en' || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) { const p = n.parentElement; if (!p || p.closest(I18N_SKIP)) continue; const v = trText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  root.querySelectorAll && root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => ['placeholder', 'title', 'aria-label'].forEach(a => { const v = el.getAttribute(a); if (v) { const t = trText(v); if (t !== v) el.setAttribute(a, t); } }));
}
const i18nObs = new MutationObserver(muts => { if (LANG !== 'en') return; i18nObs.disconnect(); for (const m of muts) { if (m.type === 'characterData') translateDom(m.target.parentElement); else m.addedNodes.forEach(n => n.nodeType === 1 ? translateDom(n) : n.nodeType === 3 && n.parentElement && translateDom(n.parentElement)); } i18nObs.observe(document.body, {childList: true, subtree: true, characterData: true}); });
i18nObs.observe(document.body, {childList: true, subtree: true, characterData: true});
const LANG_BTN = cls => `<button class="${cls}" type="button" data-act="lang" data-noi18n>${LANG === 'en' ? "🌐 O'zbekcha" : '🌐 English'}</button>`;
function langBtn() { document.documentElement.lang = LANG; }
async function setLang(l) {
  LANG = l; try { localStorage.setItem('ns_lang', l); } catch (e) {}
  if (me && me.language !== l) { me.language = l; sb.from('profiles').update({language: l}).eq('id', me.id).then(() => {}, () => {}); }
  langBtn(); render(); if ($('#modal').innerHTML) closeModal(); translateDom(document.body);
}
langBtn();

/* ---------------- o'yin: XP, daraja, liga, animatsiya, talaffuz ---------------- */
const LEAGUES = [[1, 'Bronze', '🥉', '#c98a4a'], [3, 'Silver', '🥈', '#9fb3c8'], [5, 'Gold', '🥇', '#f2b632'], [7, 'Diamond', '💎', '#5ad1f0'], [10, 'Legend', '👑', '#b48cff']];
const LEVEL_TITLE = ['Starter', 'Explorer', 'Learner', 'Achiever', 'Speaker', 'Champion', 'Star', 'Master', 'Hero', 'Legend'];
function xpOf() {
  const g = (D.grades || []).filter(x => x.status === 'approved').reduce((a, x) => a + Number(x.final_score || 0), 0);
  const ch = (D.chs || []).reduce((a, x) => a + 10 + Number(x.score || 0) * 10, 0);
  return Math.round(g + ch + (D.sbadges || []).length * 50 + (D.wtr || []).length * 30);
}
function levelOf(xp) { const lv = Math.floor(Math.sqrt(xp / 100)) + 1; return {lv, from: (lv - 1) ** 2 * 100, to: lv ** 2 * 100}; }
function leagueOf(lv) { let r = LEAGUES[0]; for (const x of LEAGUES) if (lv >= x[0]) r = x; return r; }
function xpCard() {
  const xp = xpOf(), L = levelOf(xp), lg = leagueOf(L.lv), pct = Math.min(100, Math.round((xp - L.from) / (L.to - L.from) * 100));
  return `<div class="card stack" style="gap:8px;border:1px solid ${lg[3]}55"><div class="between"><div class="row" style="gap:10px"><span style="font-size:30px">${lg[2]}</span><div><div style="font-weight:700">Level ${L.lv} · ${LEVEL_TITLE[Math.min(L.lv, 10) - 1]}</div><div class="muted" style="font-size:12px">${lg[1]} league</div></div></div><b class="num" style="color:${lg[3]}">${xp} XP</b></div>
    <div class="bar"><i style="width:${pct}%;background:${lg[3]}"></i></div><div class="muted" style="font-size:12px">Keyingi darajagacha ${L.to - xp} XP · challenge +10–40, uy vazifa = ball, nishon +50</div></div>`;
}
function checkLevelUp() {
  if (!me || me.role !== 'student') return;
  const lv = levelOf(xpOf()).lv, k = 'ns_lv_' + me.id; let old = 0; try { old = Number(localStorage.getItem(k) || 0); localStorage.setItem(k, lv); } catch (e) {}
  if (old && lv > old) { celebrate(); setTimeout(() => toast(`🎉 Yangi daraja: Level ${lv} · ${LEVEL_TITLE[Math.min(lv, 10) - 1]}!`), 300); }
}
function celebrate() {
  const box = document.createElement('div'); box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:200;overflow:hidden';
  const em = ['🎉', '⭐', '✨', '🔥', '🏆', '💫'];
  for (let i = 0; i < 36; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length];
    const x = Math.random() * 100, d = 1.6 + Math.random() * 1.4, r = Math.random() * 720 - 360;
    s.style.cssText = `position:absolute;left:${x}vw;top:-40px;font-size:${18 + Math.random() * 18}px;transition:transform ${d}s cubic-bezier(.2,.6,.4,1),opacity ${d}s;`;
    box.appendChild(s); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${Math.random() * 120 - 60}px, 110vh) rotate(${r}deg)`; s.style.opacity = '0.2'; })); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3400);
}
function speak(text) {
  try { if (!('speechSynthesis' in window)) return toast("Bu brauzer ovozli o'qishni qo'llamaydi");
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g, ' ... ').slice(0, 600)); u.lang = 'en-US'; u.rate = 0.9;
    const v = speechSynthesis.getVoices().find(v => /^en(-|_)(US|GB)/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {}
}
const SAY = t => `<button class="btn sm o" type="button" data-act="say" data-t="${esc(t)}" title="Tinglash" aria-label="Tinglash" style="padding:4px 10px">🔊</button>`;
Object.assign(EN, {'Tinglash': 'Listen', "Bu brauzer ovozli o'qishni qo'llamaydi": "This browser doesn't support read-aloud"});
EN_RX.push([/Keyingi darajagacha (\d+) XP · challenge \+10–40, uy vazifa = ball, nishon \+50/, '$1 XP to next level · challenge +10–40, homework = score, badge +50'], [/🎉 Yangi daraja: /, '🎉 New level: ']);

/* ---------------- views ---------------- */
function render() {
  if (!me) { $('#app').innerHTML = loginView(); return; }
  $('#app').innerHTML = (isAdmin() || isDir() || me.role === 'teacher') ? staff() : me.role === 'student' ? studentView() : parentView();
}
function loginView() {
  return `<div class="login"><section class="hero">
    <div class="brand" style="color:#fff">${STAR}<div><b>NORTHSTAR</b><div style="font-size:11px;letter-spacing:.14em;color:#9AB9FF;font-weight:600">SMARTUM INTERNATIONAL SCHOOL</div></div></div>
    <div><h1>Har bir qadam — yangi yulduz sari.</h1><p>Darslar, uy vazifalari, natijalar va reyting — o'qituvchi, o'quvchi va ota-ona uchun bitta joyda.</p></div>
    <div style="color:#9AB9FF;font-size:13px">© Smartum International School</div>
  </section><div class="form"><form id="loginForm" novalidate>
    <div><h2 style="font-size:28px">Xush kelibsiz</h2><p class="muted" style="margin:4px 0 0">Login va parolni kiriting — panel rolingizga qarab ochiladi.</p></div>
    <div class="field"><label for="lg">Login</label><input id="lg" autocomplete="username" autocapitalize="none" required></div>
    <div class="field"><label for="pw">Parol</label><input id="pw" type="password" autocomplete="current-password" required></div>
    <div class="err" id="lerr"></div>
    <button class="btn p" type="submit" id="lbtn">Kirish</button>
    <p class="muted" style="font-size:13px;margin:0">Login yo'qmi yoki parolni unutdingizmi? Maktab administratoriga murojaat qiling.</p>
    ${LANG_BTN('btn o sm')}
  </form></div></div>`;
}

function staff() {
  const head = isAdmin();
  const items = head
    ? [['home','Bosh sahifa'],['accounts','Akkauntlar'],['teachers',"O'qituvchilar"],['classes','Sinflar'],['lessons','Namuna darslar'],['announce',"E'lonlar"],['rating','Reyting'],['observe','Dars kuzatuvi'],['trainings','Treninglar'],['report','Hisobotlar'],['feedback','Muammolar'],['audit','Jurnal']]
    : isDir()
    ? [['home','Umumiy holat'],['dteachers',"O'qituvchilar"],['dclasses','Sinflar natijasi'],['rating','Reyting'],['observe','Dars kuzatuvlari'],['report','Hisobotlar']]
    : [['home','Bosh sahifa'],['classes','Mening sinflarim'],['lessons','Darslarim'],['live','Jonli darslar'],['homework','Uy vazifalar'],['check','Tekshirish'],['messages','Xabarlar'],['watch','Watching Time'],['announce',"E'lonlar"],['awards','Nishonlar'],['rating','Reyting'],['observe','Kuzatuvlarim'],['trainings','Treninglar'],['report','Hisobot']];
  if (!view || !items.some(i => i[0] === view)) view = 'home';
  const pc = pending().length;
  const nav = items.map(([k, l]) => `<button class="nav ${view === k ? 'on' : ''}" data-nav="${k}">${l}${k === 'check' && pc ? `<span class="pill p-warn">${pc}</span>` : ''}${k === 'messages' && unread() ? `<span class="pill p-warn">${unread()}</span>` : ''}${k === 'feedback' && (D.feedback || []).filter(f => f.status !== 'done').length ? `<span class="pill p-warn">${D.feedback.filter(f => f.status !== 'done').length}</span>` : ''}</button>`).join('');
  const body = ({home: head ? headHome : isDir() ? dirHome : teacherHome, accounts: accountsView, audit: auditView, dteachers: dirTeachers, dclasses: dirClasses, messages: teacherMessagesView, teachers: headTeachers, classes: classesView, lessons: lessonsView, homework: homeworkView, check: checkView, rating: ratingView, feedback: feedbackView, announce: announceView, live: liveView, watch: watchView, awards: awardsView, observe: observeView, trainings: trainingsView, report: reportView})[view]();
  return `<div class="shell"><aside class="side"><div class="brand" style="color:var(--primary)">${STAR}<b>NORTHSTAR</b></div>${nav}
    <div class="me"><b>${esc(me.full_name)}</b><div class="muted">${ROLE_UZ[me.role]}${isSuper() ? ' (bosh)' : ''} · ${esc(me.login)}</div><div class="row" style="margin-top:8px;gap:6px"><button class="btn sm o" data-act="pwOpen">Parol</button><button class="btn sm o" data-act="tgLink" title="Telegram'ga ulash">📲</button>${LANG_BTN('btn sm o')}<button class="btn sm o" data-act="logout">Chiqish</button></div></div></aside>
    <div class="topbar">${nav}${LANG_BTN('nav')}<button class="nav" data-act="logout">Chiqish</button></div>
    <main class="main">${body}</main></div>${head ? '' : FB_BTN}`;
}
const FB_BTN = `<button class="btn g fb-btn" data-act="fbOpen" aria-label="Muammo yoki taklif">💬 Muammo / taklif</button>`;
const SEC_UZ = {warm_up:'Warm-up', vocabulary:'Vocabulary', grammar:'Grammar', reading:'Reading', listening:'Listening', speaking:'Speaking', writing:'Writing', quiz:'Quiz'};
function lessonCard(l, actions) {
  return `<div class="card stack"><div class="between"><b>${esc(l.title)}</b>${l.is_template ? '<span class="pill p-info">Namuna</span>' : ''}</div>
    <div class="muted" style="font-size:13px">${(l.lesson_sections || []).length} bo'lim · ${(l.lesson_sections || []).sort((a, b) => a.position - b.position).map(s => SEC_UZ[s.section_type]).join(', ')}</div>
    <div class="row"><button class="btn sm s" data-act="openLesson" data-id="${l.id}">Ochish</button>${actions || ''}</div></div>`;
}
function lessonsView() {
  const head = isAdmin();
  const mine = D.lessons.filter(l => l.owner_id === me.id && !l.is_template);
  const tpl = D.lessons.filter(l => l.is_template);
  return `<div class="between"><h1 style="font-size:28px">${head ? 'Namuna darslar' : 'Darslarim'}</h1><button class="btn p" data-act="newLesson">+ Dars yaratish</button></div>
  <p class="muted" style="margin:0">${head ? "Namuna darslar barcha o'qituvchilarga ochiq — ular nusxa olib, o'zlariga moslashtiradi." : "Darslaringiz o'quvchilaringizga doim ochiq. Namuna darslardan nusxa olishingiz mumkin."}</p>
  ${head ? '' : `<h2 style="font-size:18px">Mening darslarim (${mine.length})</h2>${mine.map(l => lessonCard(l, `<button class="btn sm t" data-act="delLesson" data-id="${l.id}">O'chirish</button>`)).join('') || `<div class="empty">Hali dars yo'q. Pastdagi namunalardan nusxa oling yoki yangi dars yarating.</div>`}`}
  <h2 style="font-size:18px">Namuna darslar · A1 (${tpl.length})</h2>
  ${(() => { const units = [...new Map(tpl.map(l => [l.unit_id, l.units || {}])).entries()].sort((a, b) => (a[1].position || 0) - (b[1].position || 0));
    return units.map(([uid, u], i) => { const ls = tpl.filter(l => l.unit_id === uid).sort((a, b) => a.position - b.position);
      return `<details class="card" ${i === 0 ? 'open' : ''}><summary style="cursor:pointer;font-weight:700">${esc(u.title || 'Unit')} <span class="muted" style="font-weight:500">· ${ls.length} dars</span></summary><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:12px">${ls.map(l => lessonCard(l, head ? '' : (mine.some(m => m.copied_from === l.id) ? '<span class="pill p-ok">Nusxa olingan</span>' : `<button class="btn sm p" data-act="copyLesson" data-id="${l.id}">Nusxa olish</button>`))).join('')}</div></details>`; }).join('') || `<div class="empty">Namuna dars yo'q</div>`; })()}`;
}
function feedbackView() {
  return `<h1 style="font-size:28px">Muammolar va takliflar</h1><p class="muted" style="margin:0">O'qituvchi, o'quvchi, ota-ona va direktor «Muammo / taklif» tugmasi orqali yozgan xabarlar. Hal qilinganini belgilang.</p>
  ${D.feedback.length ? D.feedback.map(f => `<div class="card stack"><div class="between"><b>${esc(D.P[f.author_id]?.full_name || 'Foydalanuvchi')}</b><span class="muted" style="font-size:13px">${fmt(f.created_at)} · ${esc(f.page || '')}</span></div><div style="white-space:pre-wrap">${esc(f.body)}</div><div>${f.status === 'done' ? '<span class="pill p-ok">Bajarildi</span>' : `<button class="btn sm s" data-act="fbDone" data-id="${f.id}">Bajarildi deb belgilash</button>`}</div></div>`).join('') : `<div class="empty">Hali fikr yo'q.</div>`}`;
}
function announceView() {
  return `<div class="between"><h1 style="font-size:28px">E'lonlar</h1><button class="btn p" data-act="newAnn">+ E'lon yozish</button></div>
  <p class="muted" style="margin:0">E'lon tanlangan guruh/sinf o'quvchilari va ota-onalarining bosh sahifasida chiqadi.</p>
  ${(D.ann || []).length ? D.ann.map(annCard).join('') : `<div class="empty">Hali e'lon yo'q.</div>`}`;
}
function liveView() {
  const gids = new Set(myGroups().map(g => g.id));
  const ss = (D.sessions || []).filter(s => gids.has(s.group_id));
  const up = ss.filter(s => sessionEnd(s) >= Date.now());
  const past = ss.filter(s => sessionEnd(s) < Date.now()).reverse().slice(0, 10);
  return `<div class="between"><h1 style="font-size:28px">Jonli darslar</h1><button class="btn p" data-act="newLive">+ Dars rejalashtirish</button></div>
  <p class="muted" style="margin:0">Google Meet havolasini qo'shing — o'quvchi va ota-ona bosh sahifasida "Kirish" tugmasi chiqadi. Davomatni dars ichida belgilang.</p>
  <h2 style="font-size:18px">Kelgusi darslar (${up.length})</h2>${up.map(s => liveCard(s, true)).join('') || `<div class="empty">Rejalashtirilgan dars yo'q.</div>`}
  ${past.length ? `<h2 style="font-size:18px">O'tgan darslar</h2>${past.map(s => liveCard(s, true)).join('')}` : ''}`;
}
/* ---------- Watching Time, nishonlar, Mystery Box, haftalik natijalar ---------- */
const weekStart = () => { const d = new Date(new Date().toLocaleString('en-US', {timeZone: 'Asia/Tashkent'})); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toLocaleDateString('en-CA'); };
const ytEmbed = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? 'https://www.youtube.com/embed/' + m[1] : ''; };
const badgeOf = id => (D.badges || []).find(b => b.id === id) || {};
function badgeChips(list) {
  if (!list.length) return `<span class="muted" style="font-size:13px">Hali nishon yo'q</span>`;
  return `<div class="row" style="gap:6px">${list.map(sb => { const b = badgeOf(sb.badge_id); return `<span class="pill p-info" title="${esc(b.description || '')}">${esc(b.icon || '🏅')} ${esc(b.name_uz || '')}</span>`; }).join('')}</div>`;
}
function watchView() {
  const cids = new Set(myClasses().map(c => c.id));
  const list = (D.wt || []).filter(w => !w.class_id || cids.has(w.class_id) || isAdmin());
  return `<div class="between"><h1 style="font-size:28px">Watching Time</h1><button class="btn p" data-act="newWatch">+ Video qo'shish</button></div>
  <p class="muted" style="margin:0">Haftalik video + savollar. O'quvchi ko'rib, javob beradi: 60% dan yuqori natija — haftalik reytingga +3 bonus ball.</p>
  ${list.length ? list.map(w => { const res = (D.wtr || []).filter(r => r.watching_time_id === w.id); const cls = (D.classes || []).find(c => c.id === w.class_id);
    const st = (D.students || []).filter(s => !w.class_id || (D.groups.find(g => g.id === s.group_id) || {}).class_id === w.class_id);
    const avg = res.length ? Math.round(res.reduce((a, r) => a + Number(r.score_percent), 0) / res.length) : 0;
    return `<div class="card stack"><div class="between"><b>🎬 ${esc(w.title)}</b><span class="pill p-info">${esc(cls?.name || 'Hamma sinflar')} · ${fmt(w.week_start).split(',')[0]} haftasi</span></div>
    <div class="muted" style="font-size:13px">${(w.questions || []).length} ta savol · ${res.length}/${st.length} ko'rdi${res.length ? ' · o\'rtacha ' + avg + '%' : ''}</div>
    ${res.length ? `<details><summary class="muted" style="cursor:pointer">Natijalar</summary><div class="stack" style="margin-top:8px">${res.sort((a, b) => b.score_percent - a.score_percent).map(r => `<div class="between"><span>${esc(D.P[r.student_id]?.full_name)}</span><span class="num">${Number(r.score_percent)}% · +${r.bonus_points || 0}</span></div>`).join('')}</div></details>` : ''}</div>`; }).join('') : `<div class="empty">Hali video qo'shilmagan.</div>`}`;
}
function awardsView() {
  const st = myGroups().flatMap(g => groupStudents(g.id));
  const ids = new Set(st.map(s => s.profile_id));
  const boxes = (D.boxes || []).filter(b => ids.has(b.student_id));
  const manual = (D.badges || []).filter(b => ['helper', 'speaker', 'homework_star'].includes(b.code));
  return `<h1 style="font-size:28px">Nishonlar va Mystery Box</h1>
  <p class="muted" style="margin:0">Streak, mukammal challenge, 90+ uy vazifa va Watching Time nishonlari avtomatik beriladi. Qolganini shu yerdan bering. Har nishon haftalik reytingga bonus qo'shadi.</p>
  <section class="card stack"><h2 style="font-size:18px">Nishon berish</h2>
  ${st.length ? `<form id="badgeForm" class="row"><select id="bdS" style="flex:1;min-width:180px">${st.map(s => `<option value="${s.profile_id}">${esc(D.P[s.profile_id]?.full_name)}</option>`).join('')}</select><select id="bdB" style="flex:1;min-width:180px">${manual.map(b => `<option value="${b.id}">${esc(b.icon)} ${esc(b.name_uz)} (+${b.bonus_points})</option>`).join('')}</select><button class="btn p" type="submit">Berish</button></form>` : `<div class="empty">O'quvchi yo'q</div>`}</section>
  <section class="card stack"><h2 style="font-size:18px">O'quvchilar nishonlari</h2>${st.map(s => `<div class="stack" style="border-top:1px solid var(--border);padding-top:8px"><b>${esc(D.P[s.profile_id]?.full_name)}</b>${badgeChips((D.sbadges || []).filter(b => b.student_id === s.profile_id))}</div>`).join('') || `<div class="empty">—</div>`}</section>
  <section class="card stack"><h2 style="font-size:18px">🎁 Mystery Box sovg'alari</h2><p class="muted" style="margin:0;font-size:13px">O'quvchi 7 kunlik streakda haftada 1 marta quti ochadi. Sovg'ani berganingizda belgilang.</p>
  ${boxes.length ? boxes.map(b => `<div class="between"><span><b>${esc(D.P[b.student_id]?.full_name)}</b> · ${esc(b.mystery_box_rewards?.title_uz || '')} <span class="muted" style="font-size:12px">${fmt(b.opened_at)}</span></span>${b.is_claimed ? '<span class="pill p-ok">Berildi</span>' : `<button class="btn sm s" data-act="boxClaim" data-id="${b.id}">Berildi</button>`}</div>`).join('') : `<div class="empty">Hali quti ochilmagan.</div>`}</section>`;
}
function weeklyHistory() {
  const gids = new Set(myGroups().map(g => g.id));
  const rows = (D.weekly || []).filter(r => gids.has(r.group_id) || isAdmin());
  const weeks = [...new Set(rows.map(r => r.week_start))].slice(0, 4);
  const hof = (D.hof || []).filter(h => myClasses().some(c => c.id === h.class_id));
  return `<section class="card stack"><div class="between"><h2 style="font-size:18px">Saqlangan haftalar</h2>${isDir() ? '' : '<button class="btn sm s" data-act="saveWeek">Bu haftani hozir saqlash</button>'}</div>
  <p class="muted" style="margin:0;font-size:13px">Har yakshanba 23:55 da avtomatik saqlanadi (bonuslar bilan). Oy oxirida har sinfning top-3 i Hall of Fame'ga tushadi.</p>
  ${weeks.length ? weeks.map(w => `<details ${w === weeks[0] ? 'open' : ''}><summary style="cursor:pointer;font-weight:600">${fmt(w).split(',')[0]} haftasi</summary><div class="lb" style="margin-top:8px">${rows.filter(r => r.week_start === w).sort((a, b) => a.class_rank - b.class_rank).slice(0, 10).map(r => `<div class="lb-row"><span class="medal" style="background:${medal(r.class_rank - 1)}">${r.class_rank}</span><span class="n">${esc(r.full_name)}</span><span class="muted" style="font-size:12px">${r.bonus_total ? '+' + r.bonus_total + ' bonus' : ''}</span><b class="num">${Number(r.total_score)}</b></div>`).join('')}</div></details>`).join('') : `<div class="empty">Hali saqlangan hafta yo'q.</div>`}
  ${hof.length ? `<h3 style="font-size:16px;margin-top:8px">🏛 Hall of Fame</h3>${hof.map(h => `<div class="between"><span>${['🥇','🥈','🥉'][h.rank - 1] || h.rank} ${esc(D.P[h.student_id]?.full_name || '')}</span><span class="muted">${OYLAR[new Date(h.month).getMonth()]} · ${Number(h.score)}</span></div>`).join('')}` : ''}</section>`;
}
function watchCard() {
  const done = new Set((D.wtr || []).map(r => r.watching_time_id));
  const w = (D.wt || []).find(x => !done.has(x.id));
  if (!w) return '';
  return `<div class="card stack"><div class="muted" style="font-size:12px;font-weight:600;letter-spacing:.06em">🎬 WATCHING TIME · BONUS +3</div><b>${esc(w.title)}</b><button class="btn s" data-act="watchOpen" data-id="${w.id}">Ko'rish va javob berish</button></div>`;
}
function rewardsCard() {
  const k = D.streak && D.streak.last_completed_date >= new Date(Date.now() - 864e5).toLocaleDateString('en-CA', {timeZone:'Asia/Tashkent'}) ? D.streak.current_streak : 0;
  const lastBox = (D.boxes || [])[0]; const recent = lastBox && (Date.now() - new Date(lastBox.opened_at)) < 7 * 864e5;
  const can = k >= 7 && !recent;
  return `<div class="card stack"><div class="between"><b>🏅 Nishonlarim</b><span class="muted">${(D.sbadges || []).length} ta</span></div>${badgeChips(D.sbadges || [])}
  <div class="between" style="border-top:1px solid var(--border);padding-top:10px"><div><b>🎁 Mystery Box</b><div class="muted" style="font-size:12px">${can ? 'Quti tayyor!' : recent ? 'Bu hafta ochildi: ' + esc(lastBox.mystery_box_rewards?.title_uz || '') : `7 kunlik streak kerak (hozir ${k})`}</div></div>${can ? '<button class="btn sm g" data-act="boxOpen">Ochish</button>' : ''}</div></div>`;
}
function openLesson(id) {
  const l = D.lessons.find(x => x.id === id); if (!l) return;
  const secs = (l.lesson_sections || []).sort((a, b) => a.position - b.position);
  modal(`<div class="between"><h2>${esc(l.title)}</h2><button class="btn sm o" data-act="close">Yopish</button></div>${l.objective ? `<p class="muted" style="margin:0">${esc(l.objective)}</p>` : ''}
  ${secs.map(s => `<div class="stack" style="border-top:1px solid var(--border);padding-top:10px"><div class="between"><span class="pill p-info">${SEC_UZ[s.section_type]}</span>${s.content?.text ? SAY(s.content.text) : ''}</div><div style="white-space:pre-wrap">${esc(s.content?.text || '')}</div>${Array.isArray(s.content?.questions) ? `<ol style="margin:0;padding-left:20px">${s.content.questions.map(x => `<li>${esc(x.q)} <span class="muted">— ${esc(x.o?.[x.a] ?? '')}</span></li>`).join('')}</ol>` : ''}${s.content?.url ? `<a href="${esc(s.content.url)}" target="_blank" rel="noopener">Video / material ↗</a>` : ''}</div>`).join('')}`);
}
function kpi(l, v, color) { return `<div class="card kpi"><div class="l">${l}</div><div class="v num" ${color ? `style="color:${color}"` : ''}>${v}</div></div>`; }
function teacherHome() {
  const st = myGroups().flatMap(g => groupStudents(g.id).map(s => ({s, g})));
  const c = {ok:0, warn:0, bad:0}; const rows = [];
  st.forEach(({s, g}) => { const x = stStatus(s.profile_id, g.id); c[x[0]]++; if (x[0] !== 'ok') rows.push({s, g, x}); });
  const act = st.filter(({s}) => Number((D.score[s.profile_id] || {}).score || 0) > 0);
  const avg = act.length ? Math.round(act.reduce((a, {s}) => a + Number(D.score[s.profile_id].score), 0) / act.length) : 0;
  return `<div class="between"><div><h1 style="font-size:28px">Xayrli kun, ${esc(me.full_name)}</h1><p class="muted" style="margin:4px 0 0">${myClasses().length} sinf · ${myGroups().length} guruh · ${pending().length} ta ish tekshirishni kutmoqda</p></div>
    <div class="row"><button class="btn s" data-nav="classes">+ O'quvchi qo'shish</button><button class="btn p" data-act="newHw">+ Uy vazifa berish</button></div></div>
    <div class="kpis">${kpi("O'quvchilar", st.length)}${kpi('Tekshirilmagan', pending().length, 'var(--warn)')}<div class="card kpi"><div class="l">O'rtacha ball</div><div class="v num">${avg}</div><div class="muted" style="font-size:12px">${act.length} ta faol o'quvchi bo'yicha</div></div>
      <div class="card kpi"><div class="l">Svetofor</div><div class="row num" style="margin-top:8px"><span class="pill p-ok" title="Reja bo'yicha">${c.ok}</span><span class="pill p-warn" title="E'tibor kerak: 1 ta vazifa orqada yoki Daily Challenge qilmayapti">${c.warn}</span><span class="pill p-bad" title="Orqada: 2+ vazifa topshirilmagan">${c.bad}</span></div><div class="muted" style="font-size:12px;margin-top:6px">yashil — reja bo'yicha · sariq — e'tibor · qizil — orqada</div></div></div>
    <section class="card stack"><h2 style="font-size:18px">E'tibor kerak bo'lgan o'quvchilar</h2>
    ${rows.length ? `<div class="tbl-wrap"><table><tr><th>O'quvchi</th><th>Guruh</th><th>Holat</th><th>Ball</th><th>Streak</th></tr>${rows.map(r => `<tr><td><b>${esc(D.P[r.s.profile_id]?.full_name)}</b></td><td>${esc(r.g.name)}</td><td><span class="pill p-${r.x[0]}">${esc(r.x[1])}</span></td><td class="num">${(D.score[r.s.profile_id] || {}).score ?? '—'}</td><td class="num">${(D.score[r.s.profile_id] || {}).streak ?? 0}</td></tr>`).join('')}</table></div>` : `<div class="empty">${st.length ? "Hamma o'quvchi reja bo'yicha." : "Hali o'quvchi yo'q. «Mening sinflarim» bo'limida qo'shing."}</div>`}</section>`;
}
function headHome() {
  const teachers = Object.values(D.P).filter(p => p.role === 'teacher');
  const scores = Object.values(D.score).sort((a, b) => b.score - a.score);
  const avg = scores.length ? Math.round(scores.reduce((a, x) => a + Number(x.score), 0) / scores.length) : 0;
  const slow = teachers.map(t => ({t, n: D.subs.filter(s => s.status !== 'approved' && s.status !== 'returned' && D.assignments.find(a => a.id === s.assignment_id && a.created_by === t.id)).length})).filter(x => x.n);
  return `<h1 style="font-size:28px">Maktab holati</h1>
    <div class="kpis">${kpi("O'quvchilar", D.students.length)}${kpi("O'qituvchilar", teachers.length)}${kpi('Sinflar', D.classes.length)}${kpi("O'rtacha ball", avg)}</div>
    ${!teachers.length ? `<div class="card stack"><b>Boshlash uchun 3 qadam</b><div>1. «O'qituvchilar» bo'limida o'qituvchi qo'shing.</div><div>2. «Sinflar» bo'limida sinf yarating va o'qituvchi biriktiring.</div><div>3. O'qituvchi guruh va o'quvchilarni qo'shadi.</div></div>` : ''}
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
      <section class="card stack"><h2 style="font-size:18px">Maktab bo'yicha top-5</h2><div class="lb">${scores.slice(0, 5).map((x, i) => `<div class="lb-row"><span class="medal" style="background:${medal(i)}">${i + 1}</span><span class="n">${esc(x.full_name)}</span><b class="num">${x.score}</b></div>`).join('') || `<div class="empty">Hali ma'lumot yo'q</div>`}</div></section>
      <section class="card stack"><h2 style="font-size:18px">Ogohlantirishlar</h2>${slow.map(x => `<div class="between"><span>${esc(x.t.full_name)}</span><span class="pill p-warn">${x.n} ta tekshirilmagan ish</span></div>`).join('') || `<div class="empty">Ogohlantirish yo'q</div>`}</section></div>`;
}
function headTeachers() {
  const ts = Object.values(D.P).filter(p => p.role === 'teacher');
  return `<div class="between"><h1 style="font-size:28px">O'qituvchilar</h1><button class="btn p" data-act="newTeacher">+ O'qituvchi qo'shish</button></div>
  <div class="card tbl-wrap">${ts.length ? `<table><tr><th>Ism</th><th>Login</th><th>Sinflari</th><th>O'quvchilar</th></tr>${ts.map(t => { const cs = D.classes.filter(c => D.ct.some(x => x.class_id === c.id && x.teacher_id === t.id)); const n = cs.flatMap(c => classGroups(c.id)).flatMap(g => groupStudents(g.id)).length;
    return `<tr><td><b>${esc(t.full_name)}</b></td><td class="muted">${esc(t.login)}</td><td>${cs.map(c => esc(c.name)).join(', ') || '—'}</td><td class="num">${n}</td></tr>`; }).join('')}</table>` : `<div class="empty">Hali o'qituvchi qo'shilmagan.</div>`}</div>`;
}
function classesView() {
  const head = isAdmin();
  const cs = myClasses();
  return `<div class="between"><h1 style="font-size:28px">${head ? 'Sinflar' : 'Mening sinflarim'}</h1>${head ? '<button class="btn p" data-act="newClass">+ Sinf yaratish</button>' : ''}</div>
  ${cs.length ? cs.map(c => `<section class="card stack"><div class="between"><div><h2 style="font-size:20px">${esc(c.name)}</h2><div class="muted" style="font-size:13px">${classTeachers(c.id).map(t => esc(t.full_name)).join(', ') || "O'qituvchi biriktirilmagan"}</div></div>
     <div class="row">${head ? `<button class="btn sm s" data-act="assignTeacher" data-id="${c.id}">O'qituvchi biriktirish</button>` : ''}<button class="btn sm o" data-act="newGroup" data-id="${c.id}">+ Guruh</button></div></div>
     ${classGroups(c.id).map(g => `<div class="stack" style="border-top:1px solid var(--border);padding-top:12px"><div class="between"><b>${esc(g.name)}</b><div class="row"><span class="muted" style="font-size:13px">Mavzu: ${esc(TOPICS[g.current_topic % TOPICS.length].t)}</span><button class="btn sm o" data-act="nextTopic" data-id="${g.id}">Keyingi mavzu</button><button class="btn sm s" data-act="newStudent" data-id="${g.id}">+ O'quvchi</button></div></div>
       ${groupStudents(g.id).length ? `<div class="tbl-wrap"><table><tr><th>O'quvchi</th><th>Login</th><th>Holat</th><th>Ball</th><th>Streak</th><th></th></tr>${groupStudents(g.id).map(s => { const x = stStatus(s.profile_id, g.id); const sc = D.score[s.profile_id] || {}; return `<tr><td><b>${esc(D.P[s.profile_id]?.full_name)}</b></td><td class="muted">${esc(D.P[s.profile_id]?.login)}</td><td><span class="pill p-${x[0]}">${esc(x[1])}</span></td><td class="num">${sc.score ?? '—'}</td><td class="num">${sc.streak ?? 0}</td><td><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm o" data-act="parents" data-id="${s.profile_id}">👪 Ota-ona</button><button class="btn sm ${s.is_mentor ? 'g' : 'o'}" data-act="mentor" data-id="${s.profile_id}" title="Mentor qilish">🌟${s.is_mentor ? ' Mentor' : ''}</button></div></td></tr>`; }).join('')}</table></div>` : `<div class="empty">Guruhda o'quvchi yo'q</div>`}</div>`).join('') || `<div class="muted">Guruh yo'q — «+ Guruh» tugmasini bosing.</div>`}</section>`).join('') : `<div class="empty">${head ? "Hali sinf yo'q." : 'Sizga hali sinf biriktirilmagan. Head teacherga murojaat qiling.'}</div>`}`;
}
function homeworkView() {
  const gids = new Set(myGroups().map(g => g.id));
  const hws = D.assignments.filter(a => gids.has(a.target_group_id));
  return `<div class="between"><h1 style="font-size:28px">Uy vazifalar</h1><button class="btn p" data-act="newHw">+ Uy vazifa berish</button></div>
  ${hws.length ? hws.map(h => { const st = groupStudents(h.target_group_id); const n = st.filter(s => D.subs.some(x => x.assignment_id === h.id && x.student_id === s.profile_id)).length; const g = D.groups.find(x => x.id === h.target_group_id);
    const miss = st.filter(s => !D.subs.some(x => x.assignment_id === h.id && x.student_id === s.profile_id)).map(s => D.P[s.profile_id]?.full_name).filter(Boolean);
    return `<div class="card stack"><div class="between"><b>${esc(h.title)}</b><span class="pill p-info">${esc(g?.name)}</span></div><div class="muted" style="font-size:14px;white-space:pre-wrap">${esc(h.instructions)}</div><div class="between"><span class="muted" style="font-size:13px">Muddat: ${fmt(h.due_at)}</span><span class="num" style="font-size:13px"><b>${n}/${st.length}</b> topshirdi</span></div><div class="bar"><i style="width:${st.length ? n / st.length * 100 : 0}%"></i></div>${miss.length ? `<div style="font-size:13px"><span class="muted">Topshirmaganlar:</span> ${miss.map(esc).join(', ')}</div>` : ''}</div>`; }).join('') : `<div class="empty">Hali vazifa berilmagan.</div>`}`;
}
function checkView() {
  const list = pending();
  return `<h1 style="font-size:28px">Tekshirish</h1><p class="muted" style="margin:0">Baho va izoh qo'ying. Tasdiqlanmaguncha o'quvchi natijani ko'rmaydi.</p>
  ${list.length ? list.map(s => { const a = D.assignments.find(x => x.id === s.assignment_id); const g0 = s.submission_grades; const g = (Array.isArray(g0) ? g0[0] : g0) || {};
    return `<div class="card stack"><div class="between"><b>${esc(D.P[s.student_id]?.full_name)} · ${esc(a?.title)}</b><span class="row" style="gap:6px">${g.ai_score != null ? `<span class="pill p-info">🤖 AI: ${g.ai_score}</span>` : ''}${s.is_late ? '<span class="pill p-warn">Kechikkan</span>' : ''}</span></div>
    ${g.ai_feedback ? `<div class="ask" style="font-size:14px"><b style="color:var(--primary)">🤖 AI taklifi</b><div>${esc(g.ai_feedback)}</div><span class="muted" style="font-size:12px">Ball va izoh pastga qo'yildi — o'zgartirib tasdiqlashingiz mumkin.</span></div>` : `<button class="btn sm s" style="justify-self:start" data-act="aiRun" data-id="${s.id}">🤖 AI bilan tekshirish</button>`}
    ${s.text_answer ? `<div style="white-space:pre-wrap;background:var(--bg);border-radius:12px;padding:12px">${esc(s.text_answer)}</div>` : ''}
    ${attachBtns(s) ? `<div class="row" style="gap:6px">${attachBtns(s)}</div>` : ''}
    <div class="row"><div class="field" style="width:120px"><label for="sc_${s.id}">Ball (0–100)</label><input id="sc_${s.id}" type="number" min="0" max="100" value="${g.ai_score ?? ''}"></div>
     <div class="field" style="flex:1;min-width:220px"><label for="fb_${s.id}">Izoh (keyingi qadam)</label><input id="fb_${s.id}" value="${esc(g.ai_feedback || '')}" placeholder="Masalan: Check Past Simple -ed endings."></div></div>
    <div class="row"><button class="btn sm p" data-act="approve" data-id="${s.id}">Tasdiqlash</button><button class="btn sm t" data-act="return" data-id="${s.id}">Qayta ishlashga qaytarish</button></div></div>`; }).join('') : `<div class="empty">Tekshiriladigan ish yo'q.</div>`}
  ${checkedHistory()}`;
}
function checkedHistory() {
  const gids = new Set(myGroups().map(g => g.id));
  const done = D.subs.filter(s => (s.status === 'approved' || s.status === 'returned') && D.assignments.some(a => a.id === s.assignment_id && gids.has(a.target_group_id))).slice(0, 20);
  if (!done.length) return '';
  return `<h2 style="font-size:18px">Tekshirilganlar (oxirgi ${done.length} ta)</h2>${done.map(s => { const a = D.assignments.find(x => x.id === s.assignment_id); const g0 = s.submission_grades; const g = (Array.isArray(g0) ? g0[0] : g0) || {};
    return `<details class="card"><summary class="between" style="cursor:pointer;list-style:none"><b>${esc(D.P[s.student_id]?.full_name)} · ${esc(a?.title)}</b><span>${s.status === 'approved' ? `<span class="pill p-ok">${g.final_score ?? '—'} ball</span>` : '<span class="pill p-bad">Qaytarilgan</span>'}</span></summary>
    <div class="stack" style="margin-top:10px">${s.text_answer ? `<div style="white-space:pre-wrap;background:var(--bg);border-radius:12px;padding:12px">${esc(s.text_answer)}</div>` : ''}${attachBtns(s) ? `<div class="row" style="gap:6px">${attachBtns(s)}</div>` : ''}${g.feedback_uz ? `<div class="muted" style="font-size:13px">🇺🇿 Ota-onaga: ${esc(g.feedback_uz)}</div>` : ''}${g.final_feedback ? `<div class="muted" style="font-size:14px">Izoh: "${esc(g.final_feedback)}"</div>` : ''}${g.approved_at ? `<div class="muted" style="font-size:12px">${fmt(g.approved_at)}</div>` : ''}</div></details>`; }).join('')}`;
}
function ratingView() {
  return `<h1 style="font-size:28px">Reyting</h1><p class="muted" style="margin:0">Haftalik ball: vazifa bajarilishi 30%, sifati 30%, Daily Challenge 20%, faollik 20% + streak bonusi (maks. 100).</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">${myClasses().map(c => { const r = Object.values(D.score).filter(x => x.class_id === c.id).sort((a, b) => b.score - a.score); const avg = r.length ? Math.round(r.reduce((a, x) => a + Number(x.score), 0) / r.length) : 0;
    return `<section class="card stack"><div class="between"><h2 style="font-size:18px">${esc(c.name)}</h2><span class="muted" style="font-size:13px">o'rtacha <b class="num" style="color:var(--text)">${avg}</b></span></div><div class="lb">${r.slice(0, 3).map((x, i) => `<div class="lb-row"><span class="medal" style="background:${medal(i)}">${i + 1}</span><span class="n">${esc(x.full_name)}</span><b class="num">${x.score}</b></div>`).join('') || `<div class="empty">O'quvchi yo'q</div>`}</div></section>`; }).join('') || `<div class="empty">Sinf yo'q</div>`}</div>
  ${compCard(myClasses().map(c => c.id))}
  ${weeklyHistory()}`;
}
const OBS_K = [['goal_clarity', 'Dars maqsadi aniqligi'], ['talk_time_ratio', "O'quvchi gapirish vaqti"], ['student_engagement', "O'quvchilar faolligi"], ['feedback_quality', 'Izoh (feedback) sifati'], ['time_management', 'Vaqtni boshqarish']];
function observeView() {
  const head = isAdmin();
  const list = (D.obs || []).filter(o => head || isDir() || o.teacher_id === me.id);
  const teachers = Object.values(D.P).filter(p => p.role === 'teacher');
  return `<div class="between"><h1 style="font-size:28px">${head ? 'Dars kuzatuvi' : 'Kuzatuvlarim'}</h1>${head ? '<button class="btn p" data-act="newObs">+ Kuzatuv varaqasi</button>' : ''}</div>
  <p class="muted" style="margin:0">${head ? "Darsni 5 mezon bo'yicha (1–5) baholang va keyingi qadamni yozing. O'qituvchi o'z natijasini ko'radi." : "Head teacher darslaringizni kuzatgan natijalar va keyingi qadamlar."}</p>
  ${head && teachers.length ? `<section class="card stack"><h2 style="font-size:18px">O'qituvchilar bo'yicha o'rtacha</h2>${teachers.map(t => { const os = (D.obs || []).filter(o => o.teacher_id === t.id); const av = os.length ? (os.reduce((a, o) => a + Number(o.average_score), 0) / os.length).toFixed(1) : '—';
    return `<div class="between"><span>${esc(t.full_name)}</span><span class="num"><b>${av}</b> <span class="muted">/ 5 · ${os.length} ta</span></span></div>`; }).join('')}</section>` : ''}
  ${list.length ? list.map(o => `<div class="card stack"><div class="between"><b>${esc(D.P[o.teacher_id]?.full_name || '')}</b><span class="pill p-info">${fmt(o.observed_on).split(',')[0]} · o'rtacha ${Number(o.average_score).toFixed(1)}</span></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:6px 24px">${OBS_K.map(([k, l]) => `<div class="between" style="font-size:14px;flex-wrap:nowrap"><span class="muted">${l}</span><b>${'★'.repeat(o[k])}${'☆'.repeat(5 - o[k])}</b></div>`).join('')}</div>
    ${o.comment ? `<div style="font-size:14px">💬 ${esc(o.comment)}</div>` : ''}${o.next_step ? `<div style="font-size:14px;color:var(--primary)">➡️ Keyingi qadam: ${esc(o.next_step)}</div>` : ''}</div>`).join('') : `<div class="empty">Hali kuzatuv yo'q.</div>`}`;
}
function trainingsView() {
  const head = isAdmin(); const teachers = Object.values(D.P).filter(p => p.role === 'teacher');
  const ts = D.trainings || [];
  return `<div class="between"><h1 style="font-size:28px">Treninglar</h1>${head ? '<button class="btn p" data-act="newTraining">+ Trening</button>' : ''}</div>
  <p class="muted" style="margin:0">O'qituvchilar uchun metodik treninglar.${head ? ' Davomatni trening kartasida belgilang.' : ''}</p>
  ${ts.length ? ts.map(t => { const att = (D.tatt || []).filter(a => a.training_id === t.id); const mine = att.find(a => a.teacher_id === me.id); const up = new Date(t.starts_at) > new Date(Date.now() - 2 * 36e5);
    return `<div class="card stack"><div class="between"><b>🎓 ${esc(t.title)}</b><span class="pill ${up ? 'p-ok' : 'p-info'}">${fmt(t.starts_at)}</span></div>${t.description ? `<div class="muted" style="white-space:pre-wrap;font-size:14px">${esc(t.description)}</div>` : ''}
    ${t.google_meet_url && up ? `<a class="btn sm g" style="justify-self:start" href="${esc(t.google_meet_url)}" target="_blank" rel="noopener">🎥 Meet'ga kirish</a>` : ''}
    ${head ? `<details><summary class="muted" style="cursor:pointer">Davomat: ${att.filter(a => a.status !== 'absent').length}/${teachers.length}</summary><div class="stack" style="margin-top:8px">${teachers.map(x => { const a = att.find(r => r.teacher_id === x.id);
      return `<div class="between"><span>${esc(x.full_name)}</span><div class="row" style="gap:6px">${['present', 'late', 'absent'].map(k => `<button class="btn sm ${a?.status === k ? 'p' : 'o'}" data-act="tatt" data-id="${t.id}" data-st="${x.id}" data-k="${k}">${ATT_UZ[k]}</button>`).join('')}</div></div>`; }).join('') || '<div class="muted">O\'qituvchi yo\'q</div>'}</div></details>`
      : mine ? `<span class="pill p-${mine.status === 'absent' ? 'bad' : 'ok'}" style="justify-self:start">${ATT_UZ[mine.status]}</span>` : ''}</div>`; }).join('') : `<div class="empty">Hali trening yo'q.</div>`}`;
}
function reportView() {
  const now = new Date(); const mv = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  return `<h1 style="font-size:28px">Hisobotlar</h1><p class="muted" style="margin:0">Oylik hisobot: har bir o'quvchi bo'yicha ball, streak, uy vazifalar, Daily Challenge, jonli darslar davomati va nishonlar. Excel'da ochiladi yoki PDF qilib chop etiladi (ota-onalar yig'ilishi uchun qulay).</p>
  <section class="card stack"><div class="row"><div class="field" style="width:200px"><label for="rpM">Oy</label><input id="rpM" type="month" value="${mv}"></div></div>
  <div class="row"><button class="btn p" data-act="repCsv">📥 Excel (CSV) yuklab olish</button><button class="btn s" data-act="repPdf">🖨 PDF / chop etish</button></div></section>`;
}
async function monthlyRows() { const m = ($('#rpM')?.value || '') + '-01'; return {m, rows: await q(sb.rpc('monthly_report', {p_month: m}))}; }
const REP_H = ['Sinf', 'Guruh', "O'quvchi", 'Login', 'Ball', 'Streak', 'Vazifa berilgan', 'Topshirgan', "O'rtacha baho", 'Challenge kun', 'Jonli darslar', 'Qatnashgan', 'Nishonlar'];
const repVals = r => [r.class_name, r.group_name, r.student, r.login, r.score ?? '', r.streak ?? 0, r.hw_given, r.hw_done, r.hw_avg ?? '', r.challenge_days, r.sessions, r.attended, r.badges];

/* student */
function studentView() {
  if (!view || !['home','lessons','tasks','results','rating'].includes(view)) view = 'home';
  const g = D.group; const k = D.streak && D.streak.last_completed_date >= new Date(Date.now() - 864e5).toLocaleDateString('en-CA', {timeZone:'Asia/Tashkent'}) ? D.streak.current_streak : 0;
  const subOf = id => D.subs.find(s => s.assignment_id === id);
  const open = D.assignments.filter(a => { const s = subOf(a.id); return !s || s.status === 'returned'; });
  const waiting = D.assignments.filter(a => { const s = subOf(a.id); return s && s.status !== 'approved' && s.status !== 'returned'; });
  const topic = TOPICS[(g?.current_topic || 0) % TOPICS.length];
  let body = '';
  if (view === 'home') {
    const last = D.grades.filter(x => x.status === 'approved').sort((a, b) => String(b.approved_at).localeCompare(String(a.approved_at)))[0];
    body = `<div class="between"><div><div class="muted" style="font-size:13px">Xayrli kun</div><h1 style="font-size:24px">Salom, ${esc(me.full_name.split(' ')[0])}!</h1></div><span class="streak num">🔥 ${k} kun</span></div>
    <div class="card stack"><div class="between" style="font-size:13px"><b>${esc(g?.name || '')}</b><span class="muted">Mavzu ${((g?.current_topic || 0) % TOPICS.length) + 1}/${TOPICS.length}</span></div><div class="bar"><i style="width:${(((g?.current_topic || 0) % TOPICS.length) + 1) / TOPICS.length * 100}%"></i></div><div class="muted" style="font-size:13px">${topic.unit ? esc(topic.unit) + ' · ' : ''}${esc(topic.t)}</div></div>
    ${xpCard()}
    ${(() => { const nx = (D.sessions || []).find(s => sessionEnd(s) >= Date.now()); return nx ? liveCard(nx, false, 'KEYINGI JONLI DARS') : ''; })()}
    ${(D.ann || []).slice(0, 2).map(annCard).join('')}
    ${watchCard()}
    ${D.isMentor ? `<div class="card row" style="gap:10px"><span style="font-size:28px">🌟</span><div><b>Siz guruh mentorisiz!</b><div class="muted" style="font-size:13px">Qiynalayotgan sinfdoshlaringizga yordam bering — har yordam uchun bonus olasiz.</div></div></div>`
      : (D.mentors || []).length ? `<div class="card stack" style="gap:6px"><b>🌟 Guruh mentorlari</b><div class="muted" style="font-size:13px">Tushunmagan joyingiz bo'lsa, ulardan so'rang: ${(D.mentors || []).map(m => esc(m.full_name)).join(', ')}</div></div>` : ''}
    <div class="hero-card"><div style="font-size:12px;font-weight:600;letter-spacing:.06em;opacity:.8">DAILY CHALLENGE · 1 DAQIQA</div><div style="font-size:17px;font-weight:700">${D.todayCh ? 'Bugungi challenge bajarildi ✓ (' + D.todayCh.score + '/3)' : '3 ta savol — streakni saqlang'}</div>${D.todayCh ? '' : '<button class="btn" style="background:#fff;color:#1746A2" data-act="challenge">Boshlash</button>'}</div>
    <div class="card stack"><div class="between"><b>Vazifalar</b><span class="muted">${open.length} ta</span></div>${open.slice(0, 3).map(a => `<div class="between"><div><div style="font-weight:600">${esc(a.title)}</div><div style="font-size:12px;font-weight:600;color:${a.due_at && new Date(a.due_at) < new Date() ? 'var(--bad)' : 'var(--warn)'}">${fmt(a.due_at)} gacha</div></div><button class="btn sm s" data-act="submit" data-id="${a.id}">Topshirish</button></div>`).join('') || (waiting.length ? '' : '<div class="muted">Hamma vazifa topshirilgan 🎉</div>')}
    ${waiting.map(a => `<div class="between"><div style="font-weight:600">${esc(a.title)}</div><span class="pill p-info">Tekshirilmoqda</span></div>`).join('')}</div>
    ${last ? `<div class="card row"><div class="num" style="font-size:28px;font-weight:700;color:var(--ok)">${last.final_score}</div><div style="min-width:0"><div style="font-size:13px;font-weight:600">Oxirgi natija · ${esc(D.assignments.find(a => a.id === last.assignment_id)?.title)}</div><div class="muted" style="font-size:13px">"${esc(last.final_feedback)}"</div></div></div>` : ''}`;
  } else if (view === 'tasks') {
    body = `<h1 style="font-size:24px">Vazifalar</h1>${D.assignments.map(a => { const s = subOf(a.id); const st = !s ? ['warn', 'Topshirilmagan'] : s.status === 'approved' ? ['ok', 'Baholandi'] : s.status === 'returned' ? ['bad', 'Qayta ishlash kerak'] : ['info', 'Tekshirilmoqda'];
      return `<div class="card stack"><div class="between"><b>${esc(a.title)}</b><span class="pill p-${st[0]}">${st[1]}</span></div><div class="muted" style="font-size:14px;white-space:pre-wrap">${esc(a.instructions)}</div><div class="between"><span class="muted" style="font-size:13px">${fmt(a.due_at)}</span>${!s || s.status === 'returned' ? `<button class="btn sm p" data-act="submit" data-id="${a.id}">Topshirish</button>` : ''}</div></div>`; }).join('') || `<div class="empty">Hali vazifa yo'q.</div>`}`;
  } else if (view === 'results') {
    const res = D.grades.filter(x => x.status === 'approved');
    const mine = D.board.find(x => x.student_id === me.id);
    body = `<h1 style="font-size:24px">Natijalar</h1><div class="kpis">${kpi('Haftalik ball', mine ? mine.score : '—')}${kpi('Streak', k)}</div>${rewardsCard()}${mistakesCard()}
    ${res.map(x => `<div class="card stack"><div class="between"><b>${esc(D.assignments.find(a => a.id === x.assignment_id)?.title)}</b><b class="num" style="color:var(--ok)">${x.final_score}/100</b></div><div class="muted">"${esc(x.final_feedback)}"</div></div>`).join('') || `<div class="empty">Baholangan ish hali yo'q.</div>`}`;
  } else if (view === 'lessons') {
    const cur = (g?.current_topic || 0) % TOPICS.length;
    const opened = new Set(TOPICS.slice(0, cur + 1).map(x => x.id).filter(Boolean));
    const ls = D.lessons.filter(l => !l.is_template || !TOPICS[0].id || opened.has(l.id)).sort((a, b) => (opened.has(b.id) ? TOPICS.findIndex(x => x.id === b.id) : 999) - (opened.has(a.id) ? TOPICS.findIndex(x => x.id === a.id) : 999));
    body = `<h1 style="font-size:24px">Darslar</h1><p class="muted" style="margin:0;font-size:13px">O'tilgan va hozirgi mavzu darslari. Yangi mavzu ochilganda bu yerda paydo bo'ladi.</p>${ls.map(l => lessonCard(l)).join('') || `<div class="empty">O'qituvchingiz hali dars qo'shmagan.</div>`}`;
  } else body = boardHtml(D.board, me.id, 'Reyting · ' + (g?.name || '')) + compCard(g ? [g.class_id] : []);
  return phoneShell(body, [['home','Bosh',ICON.home],['lessons','Darslar',ICON.book],['tasks','Vazifa',ICON.task],['results','Natija',ICON.cup],['rating','Reyting',ICON.star]]);
}
function boardHtml(board, selfId, title) {
  const top = board.filter(x => x.rnk <= 3); const mine = board.find(x => x.student_id === selfId);
  return `<h1 style="font-size:22px">${esc(title)}</h1><div class="lb">${top.map((x, i) => `<div class="lb-row ${x.student_id === selfId ? 'me' : ''}"><span class="medal" style="background:${medal(i)}">${x.rnk}</span><span class="n">${esc(x.full_name)}</span><b class="num">${x.score}</b></div>`).join('') || `<div class="empty">Reyting hali shakllanmagan</div>`}
  ${mine && mine.rnk > 3 ? `<div class="lb-row me"><span class="medal" style="background:var(--card)">${mine.rnk}</span><span class="n">${selfId === me.id ? 'Siz' : esc(mine.full_name)}</span><b class="num">${mine.score}</b></div>` : ''}</div>
  <p class="muted" style="font-size:13px">Har kuni Daily Challenge va vaqtida topshirilgan vazifa ballni oshiradi.</p>`;
}
/* parent */
function parentHistory() {
  const hist = (D.grades || []).filter(x => x.status === 'approved' && x.final_score != null).sort((a, b) => new Date(b.approved_at || 0) - new Date(a.approved_at || 0)).slice(0, 10);
  const rows = hist.map(g => { const a = (D.assignments || []).find(x => x.id === g.assignment_id); const uz = (D.uz || {})[g.submission_id]; return `<div class="stack" style="gap:2px;padding:8px 0;border-top:1px solid var(--border)"><div class="between"><span>${esc(a ? a.title : 'Vazifa')}</span><b class="num">${g.final_score}</b></div><span class="muted" style="font-size:12px">${g.approved_at ? fmt(g.approved_at) : ''}</span>${uz ? `<span class="muted" style="font-size:13px">🇺🇿 ${esc(uz)}</span>` : ''}</div>`; }).join('');
  return `<div class="card stack"><b>📋 Oxirgi baholar</b>${rows || '<span class="muted">Hali baho yo\'q</span>'}</div>`;
}
function parentView() {
  if (!view || !['home','stats','msgs'].includes(view)) view = 'home';
  if (!D.kids || !D.kids.length) return phoneShell(`<div class="empty">Sizga hali farzand biriktirilmagan. O'qituvchiga murojaat qiling.</div>`, []);
  const kid = D.kid; const tp = TOPICS[(D.group?.current_topic || 0) % TOPICS.length];
  const last = D.assignments[0]; const ls = last && D.subs.find(s => s.assignment_id === last.id); const lg = last && D.grades.find(x => x.assignment_id === last.id && x.status === 'approved');
  const mine = D.board.find(x => x.student_id === kid.profile_id);
  let body = `<div class="between"><div><div class="muted" style="font-size:13px">Farzandingiz</div><h1 style="font-size:22px">${esc(kid.name)}</h1><div class="muted" style="font-size:13px">${esc(D.group?.name || '')}</div></div>${D.kids.length > 1 ? `<select id="kidSel" aria-label="Farzandni tanlash" style="width:auto">${D.kids.map(k => `<option value="${k.profile_id}" ${k.profile_id === kid.profile_id ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}</select>` : ''}</div>`;
  if (view === 'home') {
    const nx = (D.sessions || []).find(s => sessionEnd(s) >= Date.now());
    body += `${nx ? liveCard(nx, false, 'KEYINGI JONLI DARS') : ''}${(D.ann || []).slice(0, 2).map(annCard).join('')}<div class="card stack"><div class="muted" style="font-size:12px;font-weight:600;letter-spacing:.06em">HOZIRGI MAVZU${tp.unit ? ' · ' + esc(tp.unit) : ''}</div><b style="font-size:16px">${esc(tp.t)}</b></div>
    <div class="ask"><b style="color:var(--primary)">Farzandingizdan so'rang</b>${tp.ask.map((x, i) => `<div><b>${i + 1}.</b> ${esc(x[0])} <span class="muted">— ${esc(x[1])}</span></div>`).join('')}</div>
    <div class="card stack"><div class="between"><span>${last ? esc(last.title) : "Vazifa yo'q"}</span>${last ? (lg ? `<span class="pill p-ok">Baholandi · ${lg.final_score}</span>` : ls ? '<span class="pill p-info">Topshirildi</span>' : '<span class="pill p-warn">Topshirilmagan</span>') : ''}</div>${lg ? `<div class="muted" style="font-size:14px">O'qituvchi: "${esc(lg.final_feedback)}"</div>${(D.uz || {})[lg.submission_id] ? `<div class="ask" style="font-size:14px;padding:10px"><b>🇺🇿 O'zbekcha:</b> ${esc(D.uz[lg.submission_id])}</div>` : ''}` : ''}</div>`;
  } else if (view === 'msgs') {
    body = parentMessages();
  } else {
    const k = D.streak ? D.streak.current_streak : 0;
    const pastS = (D.sessions || []).filter(s => sessionEnd(s) < Date.now()).map(s => s.id);
    const came = (D.att || []).filter(a => pastS.includes(a.session_id) && a.status !== 'absent').length;
    body += `<div class="kpis">${kpi('Haftalik ball', mine ? mine.score : '—')}${kpi('Streak', k)}${pastS.length ? kpi('Davomat', came + '/' + pastS.length) : ''}</div>
    <div class="card stack"><div class="between"><span>Guruhda o'rni</span><b class="num">${mine ? mine.rnk + "-o'rin" : '—'}</b></div></div>
    <div class="card stack"><b>🏅 Nishonlar</b>${badgeChips(D.sbadges || [])}</div>${parentHistory()}${boardHtml(D.board, kid.profile_id, 'Guruh top-3')}`;
  }
  return phoneShell(body, [['home','Bugun',ICON.home],['stats','Statistika',ICON.cup],['msgs','Xabar' + (unread() ? ' (' + unread() + ')' : ''),ICON.task]]);
}
function phoneShell(body, tabs) {
  return `<div class="phone">${body}<div class="row" style="justify-content:center"><button class="btn o sm" data-act="fbOpen">💬 Fikr bildirish</button><button class="btn o sm" data-act="pwOpen">🔑 Parolni almashtirish</button><button class="btn o sm" data-act="tgLink">📲 Telegram'ga ulash</button>${LANG_BTN('btn o sm')}</div></div><nav class="bottom"><div class="in" style="grid-template-columns:repeat(${tabs.length + 1},1fr)">${tabs.map(([k, l, i]) => `<button class="${view === k ? 'on' : ''}" data-nav="${k}">${i}${l}</button>`).join('')}<button data-act="logout">${ICON.out}Chiqish</button></div></nav>`;
}

/* ---------------- modals ---------------- */
function modal(html) { $('#modal').innerHTML = `<div class="modal" data-act="closeBg"><div class="box" role="dialog" aria-modal="true">${html}</div></div>`; const f = $('#modal input,#modal textarea,#modal select'); if (f) f.focus(); }
function closeModal() { $('#modal').innerHTML = ''; clearInterval(chal.timer); }
const credsBox = (u, who) => `<div class="ask">${who ? `<b>${who}</b>` : ''}<div>Login: <b>${esc(u.login)}</b></div><div>Parol: <b>${esc(u.password)}</b></div><span class="muted" style="font-size:13px">Saqlab qo'ying — parol boshqa ko'rsatilmaydi.</span></div>`;
const formBtns = l => `<div class="row"><button class="btn p" type="submit">${l}</button><button class="btn o" type="button" data-act="close">Bekor qilish</button></div>`;

const chal = {q: [], i: 0, score: 0, left: 60, timer: null};
function startChallenge() {
  Object.assign(chal, {q: pickChallenge(((D.group?.current_topic) || 0) % TOPICS.length), i: 0, score: 0, left: 60, answers: []});
  clearInterval(chal.timer);
  chal.timer = setInterval(() => { chal.left--; const t = $('#chT'); if (t) t.textContent = chal.left + ' s'; if (chal.left <= 0) finishChallenge(); }, 1000);
  drawChallenge();
}
function drawChallenge() {
  const x = chal.q[chal.i];
  modal(`<div class="between"><b>Daily Challenge · ${chal.i + 1}/3</b><span class="pill p-warn num" id="chT">${chal.left} s</span></div>${x.fromMistake ? '<span class="pill p-bad" style="justify-self:start">📒 Xatolaringizdan</span>' : ''}${x.review ? '<span class="pill p-info" style="justify-self:start">Takrorlash · ' + esc(TOPICS[x.t].t) + '</span>' : ''}<div class="between" style="gap:8px"><div style="font-size:17px;font-weight:600">${esc(x.q)}</div>${SAY(x.q)}</div><div class="stack">${x.o.map((o, i) => `<button class="q-opt" data-act="ans" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);
}
async function finishChallenge() {
  clearInterval(chal.timer); if (chal.done) return; chal.done = true;
  try {
    await q(sb.from('daily_challenges').insert({student_id: me.id, challenge_date: todayISO(), questions: chal.q, answers: chal.answers, score: chal.score, completed_at: new Date().toISOString()}));
  } catch (e) { toast('Saqlanmadi: ' + e.message); }
  const review = chal.q.map((x, i) => { const ans = chal.answers[i]; const ok = ans === x.a;
    return `<div style="text-align:left;border-top:1px solid var(--border);padding-top:8px"><div class="between" style="gap:6px"><div style="font-size:14px">${ok ? '✅' : '❌'} ${esc(x.q)}</div>${SAY(String(x.q).replace(/_{2,}/g, x.o[x.a]))}</div>${ok ? '' : `<div class="muted" style="font-size:13px">${ans === undefined ? 'Javob berilmadi' : 'Sizning javobingiz: ' + esc(x.o[ans])} · To'g'ri javob: <b style="color:var(--ok)">${esc(x.o[x.a])}</b></div>`}</div>`; }).join('');
  modal(`<div style="text-align:center;display:grid;gap:10px"><div style="font-size:40px">🔥</div><h2>${chal.score}/3 — ${chal.score === 3 ? 'Great job!' : chal.score ? 'Good try!' : 'Keep going!'}</h2><div class="pill p-ok" style="justify-self:center">+${10 + chal.score * 10} XP</div>${review}<button class="btn p" data-act="closeReload">Davom etish</button></div>`);
  if (chal.score >= 2) celebrate();
}

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act],[data-nav]'); if (!b) return;
  if (b.dataset.nav) { view = b.dataset.nav; render(); window.scrollTo(0, 0); return; }
  const a = b.dataset.act, id = b.dataset.id;
  if (a === 'closeBg') { if (e.target === b) closeModal(); return; }
  if (a === 'close') return closeModal();
  if (a === 'closeReload') { closeModal(); return load(); }
  if (a === 'reload') return load();
  if (a === 'lang') return setLang(LANG === 'en' ? 'uz' : 'en');
  if (a === 'say') return speak(b.dataset.t || '');
  if (a === 'logout') { await sb.auth.signOut(); me = null; view = null; D = {}; return render(); }
  if (a === 'newTeacher') return modal(`<h2>O'qituvchi qo'shish</h2><form id="tForm" class="stack"><div class="field"><label for="tN">Ism familiya</label><input id="tN" required></div><div class="field"><label for="tL">Login (ixtiyoriy)</label><input id="tL" autocapitalize="none" placeholder="masalan: aziz"></div>${formBtns("Qo'shish")}</form>`);
  if (a === 'newClass') return modal(`<h2>Sinf yaratish</h2><form id="cForm" class="stack"><div class="field"><label for="cN">Sinf nomi</label><input id="cN" placeholder="5-A" required></div><div class="field"><label for="cT">O'qituvchi</label><select id="cT"><option value="">—</option>${Object.values(D.P).filter(p => p.role === 'teacher' || p.role === 'head_teacher').map(t => `<option value="${t.id}">${esc(t.full_name)}</option>`).join('')}</select></div>${formBtns('Yaratish')}</form>`);
  if (a === 'assignTeacher') { const cur = D.ct.filter(x => x.class_id === id).map(x => x.teacher_id); return modal(`<h2>O'qituvchilar · ${esc(D.classes.find(c => c.id === id).name)}</h2><form id="atForm" data-id="${id}" class="stack"><p class="muted" style="margin:0">Bitta sinfga 2 tagacha o'qituvchi.</p>${Object.values(D.P).filter(p => p.role === 'teacher' || p.role === 'head_teacher').map(t => `<label class="row"><input type="checkbox" value="${t.id}" style="width:20px;height:20px" ${cur.includes(t.id) ? 'checked' : ''}> ${esc(t.full_name)}</label>`).join('')}${formBtns('Saqlash')}</form>`); }
  if (a === 'newGroup') { const c = D.classes.find(x => x.id === id); return modal(`<h2>Guruh yaratish · ${esc(c.name)}</h2><form id="gForm" data-id="${id}" class="stack"><div class="field"><label for="gN">Guruh nomi</label><input id="gN" value="${esc(c.name)} · ${classGroups(id).length + 1}-guruh" required></div>${formBtns('Yaratish')}</form>`); }
  if (a === 'newStudent') return modal(`<h2>O'quvchi qo'shish · ${esc(D.groups.find(g => g.id === id).name)}</h2><form id="sForm" data-id="${id}" class="stack"><div class="field"><label for="sN">Ism familiya (lotin)</label><input id="sN" required></div><div class="field"><label for="sL">Login (ixtiyoriy)</label><input id="sL" autocapitalize="none"></div>
    <fieldset class="stack" style="border:1px solid var(--border);border-radius:12px;padding:12px;gap:8px"><legend style="font-weight:600;padding:0 6px">Ota-ona</legend>
      <label class="row" style="gap:8px;flex-wrap:nowrap"><input type="radio" name="pm" value="new" checked style="width:18px;height:18px"> Yangi ota-ona logini yaratish</label>
      <div class="field" data-pm="new"><input id="sPN" placeholder="Ota-ona ismi (ixtiyoriy), masalan: Karimova Dilnoza"></div>
      <label class="row" style="gap:8px;flex-wrap:nowrap"><input type="radio" name="pm" value="old" style="width:18px;height:18px"> Mavjud ota-onaga biriktirish (aka-uka, opa-singil bo'lsa)</label>
      <div class="field" data-pm="old" style="display:none"><input id="sPL" autocapitalize="none" placeholder="Ota-ona logini, masalan: ota.ali"></div>
      <label class="row" style="gap:8px;flex-wrap:nowrap"><input type="radio" name="pm" value="none" style="width:18px;height:18px"> Hozircha kerak emas</label>
    </fieldset>${formBtns("Qo'shish")}</form>`);
  if (a === 'parents') { const s = D.students.find(x => x.profile_id === id); const nm = D.P[id]?.full_name || '';
    modal(`<div class="between"><h2>👪 ${esc(nm)} — ota-onalari</h2><button class="btn sm o" data-act="close">Yopish</button></div><div id="parList" class="stack"><div class="muted">Yuklanmoqda…</div></div>
    <form id="parLink" data-id="${id}" class="stack" style="border-top:1px solid var(--border);padding-top:12px"><b>Mavjud ota-onani biriktirish</b><p class="muted" style="margin:0;font-size:13px">Aka-uka yoki opa-singillar uchun: birinchi farzandning ota-ona logini (masalan <b>ota.ali</b>) — shunda ota-ona bitta login bilan barcha farzandlarini ko'radi.</p><div class="row"><input id="plL" autocapitalize="none" placeholder="ota.ali" style="flex:1;min-width:160px" required><button class="btn p" type="submit">Biriktirish</button></div></form>
    <form id="parNew" data-id="${id}" class="stack" style="border-top:1px solid var(--border);padding-top:12px"><b>Yangi ota-ona logini yaratish</b><div class="row"><input id="pnN" placeholder="Ota-ona ismi (ixtiyoriy)" style="flex:1;min-width:160px"><button class="btn s" type="submit">Yaratish</button></div></form>`);
    loadParents(id); return; }
  if (a === 'unlinkPar') { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Rostdanmi?'; return; }
    try { await q(sb.rpc('unlink_parent', {p_parent: id, p_student: b.dataset.st})); toast('Ajratildi'); loadParents(b.dataset.st); } catch (err) { toast(err.message); } return; }
  if (a === 'newHw') { const gs = myGroups(); if (!gs.length) return toast('Avval guruh yarating'); const dv = new Date(Date.now() + 864e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    const qz = TOPICS.map((t, i) => ({i, t})).filter(x => x.t.quiz && x.t.quiz.length);
    return modal(`<h2>Uy vazifa berish</h2><form id="hwForm" class="stack"><div class="field"><label for="hwG">Guruh</label><select id="hwG">${gs.map(g => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select></div>
    <div class="field"><label for="hwK">Turi</label><select id="hwK"><option value="written">✍️ Yozma (matn, rasm yoki ovoz bilan topshiriladi)</option>${qz.length ? '<option value="quiz">✅ Test — darsdan (avtomatik baholanadi)</option>' : ''}</select></div>
    <div class="field" data-hk="quiz" style="display:none"><label for="hwL">Qaysi dars testi</label><select id="hwL">${qz.map(x => `<option value="${x.i}" ${x.i === ((gs[0]?.current_topic || 0) % TOPICS.length) ? 'selected' : ''}>${esc(x.t.unit)} · ${esc(x.t.t)} (${x.t.quiz.length} savol)</option>`).join('')}</select></div>
    <div class="field"><label for="hwT">Nomi</label><input id="hwT" placeholder="Writing: My family"></div><div class="field" data-hk="written"><label for="hwI">Shart (inglizcha)</label><textarea id="hwI" placeholder="Write 5 sentences about your family. Use am / is / are."></textarea></div><div class="field"><label for="hwD">Muddat</label><input id="hwD" type="datetime-local" value="${dv}"></div>${formBtns('Berish')}</form>`); }
  if (a === 'nextTopic') { const g = D.groups.find(x => x.id === id); try { await q(sb.from('groups').update({current_topic: (g.current_topic + 1) % TOPICS.length}).eq('id', id)); toast('Mavzu yangilandi'); load(); } catch (err) { toast(err.message); } return; }
  if (a === 'approve' || a === 'return') {
    const sc = $('#sc_' + id).value, fb = $('#fb_' + id).value.trim();
    if (a === 'approve' && (sc === '' || +sc < 0 || +sc > 100)) return toast('0 dan 100 gacha ball kiriting');
    if (a === 'approve' && !fb) return toast("Izoh yozing — o'quvchi keyingi qadamni bilsin");
    b.disabled = true;
    try {
      await q(sb.from('submission_grades').upsert({submission_id: id, final_score: a === 'approve' ? Math.round(+sc) : null, final_feedback: fb || 'Please correct the mistakes and send again.', graded_by: me.id, approved_at: a === 'approve' ? new Date().toISOString() : null}));
      await q(sb.from('submissions').update({status: a === 'approve' ? 'approved' : 'returned'}).eq('id', id));
      toast(a === 'approve' ? 'Tasdiqlandi' : 'Qaytarildi'); load();
      if (a === 'approve') aiTranslate(id); // ota-ona uchun o'zbekcha xulosa (kalit bo'lmasa jim o'tadi)
    } catch (err) { b.disabled = false; toast(err.message); }
    return;
  }
  if (a === 'submit') { const as = D.assignments.find(x => x.id === id); const s = D.subs.find(x => x.assignment_id === id);
    if (as.type === 'quiz' && Array.isArray(as.quiz)) return modal(`<div class="between"><h2 style="font-size:18px">✅ ${esc(as.title)}</h2><button class="btn sm o" type="button" data-act="close">Yopish</button></div><p class="muted" style="margin:0">Test avtomatik baholanadi. Natija darhol chiqadi.</p>
      <form id="quizAns" data-id="${id}" class="stack">${as.quiz.map((x, i) => `<fieldset style="border:1px solid var(--border);border-radius:12px;padding:10px"><legend style="font-weight:600;padding:0 6px">${i + 1}. ${esc(x.q)}</legend>${x.o.map((o, j) => `<label class="row" style="gap:8px;padding:4px 0;flex-wrap:nowrap"><input type="radio" name="qq${i}" value="${j}" style="width:18px;height:18px" required> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}${formBtns('Testni topshirish')}</form>`);
    rec.blob = null; rec.files = [];
    return modal(`<h2>${esc(as.title)}</h2><p class="muted" style="margin:0;white-space:pre-wrap">${esc(as.instructions)}</p><form id="subForm" data-id="${id}" class="stack"><div class="field"><label for="subT">Javobingiz (matn)</label><textarea id="subT">${esc(s?.text_answer || '')}</textarea></div>
      <div class="field"><label for="subF">📷 Rasm yoki PDF (daftaringiz surati, ixtiyoriy)</label><input id="subF" type="file" accept="image/*,application/pdf" multiple style="height:auto;padding:8px"></div>
      <div class="field"><label>🎤 Ovozli javob (speaking uchun, ixtiyoriy)</label><div class="row"><button class="btn sm s" type="button" data-act="recToggle" id="recBtn">● Yozishni boshlash</button><span class="muted" id="recInfo" style="font-size:13px"></span></div><audio id="recPlay" controls style="display:none;width:100%"></audio></div>
      ${(s?.file_paths || []).length || s?.voice_path ? `<div class="muted" style="font-size:13px">Oldin yuborilgan: ${(s.file_paths || []).length} ta fayl${s.voice_path ? ', ovoz' : ''}</div>` : ''}${formBtns('Yuborish')}</form>`); }
  if (a === 'recToggle') {
    if (rec.mr && rec.mr.state === 'recording') { rec.mr.stop(); return; }
    try { const st = await navigator.mediaDevices.getUserMedia({audio: true}); const chunks = [];
      rec.mr = new MediaRecorder(st); rec.mr.ondataavailable = ev => chunks.push(ev.data);
      rec.mr.onstop = () => { st.getTracks().forEach(t => t.stop()); rec.blob = new Blob(chunks, {type: rec.mr.mimeType || 'audio/webm'}); clearInterval(rec.t);
        const p = $('#recPlay'); if (p) { p.src = URL.createObjectURL(rec.blob); p.style.display = ''; } const bt = $('#recBtn'); if (bt) bt.textContent = '● Qayta yozish'; const inf = $('#recInfo'); if (inf) inf.textContent = 'Yozildi ✓'; };
      rec.mr.start(); rec.sec = 0; b.textContent = '■ To\'xtatish'; rec.t = setInterval(() => { rec.sec++; const inf = $('#recInfo'); if (inf) inf.textContent = '🔴 ' + rec.sec + ' s'; if (rec.sec >= 180) rec.mr.stop(); }, 1000);
    } catch (err) { toast('Mikrofonga ruxsat berilmadi'); } return; }
  if (a === 'openFile') { b.disabled = true; try { const { data, error } = await sb.storage.from('submissions').createSignedUrl(b.dataset.path, 600); if (error) throw error; window.open(data.signedUrl, '_blank', 'noopener'); } catch (err) { toast(err.message); } finally { b.disabled = false; } return; }
  if (a === 'challenge') { chal.done = false; return startChallenge(); }
  if (a === 'openLesson') return openLesson(id);
  if (a === 'copyLesson') { b.disabled = true; try { await q(sb.rpc('copy_lesson', {p_lesson_id: id})); toast("Nusxa olindi — dars o'quvchilaringizga ochildi"); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'delLesson') { if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Rostdan o\'chirilsinmi?'; return; } try { await q(sb.from('lessons').delete().eq('id', id)); toast("O'chirildi"); load(); } catch (err) { toast(err.message); } return; }
  if (a === 'newLesson') return modal(`<h2>Dars yaratish</h2><form id="lsForm" class="stack"><div class="field"><label for="lsT">Mavzu</label><input id="lsT" required placeholder="Present Simple — Daily Routines"></div><div class="field"><label for="lsO">Maqsad</label><input id="lsO" placeholder="Students can talk about their daily routine."></div>
    ${Object.entries(SEC_UZ).map(([k, v]) => `<div class="field"><label for="ls_${k}">${v} (ixtiyoriy)</label><textarea id="ls_${k}" style="min-height:70px"></textarea></div>`).join('')}
    <div class="field"><label for="lsV">Video yoki material havolasi (ixtiyoriy)</label><input id="lsV" type="url" placeholder="https://youtube.com/..."></div>
    ${isAdmin() ? '<label class="row"><input id="lsTpl" type="checkbox" checked style="width:20px;height:20px"> Namuna dars (hamma o\'qituvchiga ochiq)</label>' : ''}${formBtns('Saqlash')}</form>`);
  if (a === 'fbOpen') return modal(`<h2>Muammo yoki taklif</h2><p class="muted" style="margin:0">Nima ishlamayapti yoki nimani o'zgartirish kerak? Xabaringiz to'g'ridan-to'g'ri maktab administratoriga boradi.</p><form id="fbForm" class="stack"><div class="field"><label for="fbT">Fikringiz</label><textarea id="fbT" required></textarea></div>${formBtns('Yuborish')}</form>`);
  if (a === 'newAnn') { const head = isAdmin();
    const opts = [...(head ? [['school', 'Butun maktab'], ['teachers', "O'qituvchilar"], ['parents', 'Barcha ota-onalar']] : []),
      ...myClasses().map(c => ['class:' + c.id, 'Sinf: ' + c.name]), ...myGroups().map(g => ['group:' + g.id, 'Guruh: ' + g.name])];
    if (!opts.length) return toast('Avval sinf yoki guruh kerak');
    return modal(`<h2>E'lon yozish</h2><form id="annForm" class="stack"><div class="field"><label for="annA">Kimga</label><select id="annA">${opts.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></div><div class="field"><label for="annT">Sarlavha</label><input id="annT" required placeholder="Ertaga test bo'ladi"></div><div class="field"><label for="annB">Matn</label><textarea id="annB" required></textarea></div>${formBtns('Yuborish')}</form>`); }
  if (a === 'newLive') { const gs = myGroups(); if (!gs.length) return toast('Avval guruh yarating');
    const t = new Date(Date.now() + 864e5); t.setHours(15, 0, 0, 0); const dv = new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return modal(`<h2>Jonli dars rejalashtirish</h2><form id="liveForm" class="stack"><div class="field"><label for="lvG">Guruh</label><select id="lvG">${gs.map(g => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select></div><div class="field"><label for="lvD">Boshlanish vaqti</label><input id="lvD" type="datetime-local" value="${dv}" required></div><div class="field"><label for="lvM">Davomiyligi (daqiqa)</label><input id="lvM" type="number" min="10" max="240" value="45"></div><div class="field"><label for="lvU">Google Meet havolasi</label><input id="lvU" type="url" placeholder="https://meet.google.com/abc-defg-hij"></div>${formBtns('Saqlash')}</form>`); }
  if (a === 'newObs') { const ts = Object.values(D.P).filter(p => p.role === 'teacher'); if (!ts.length) return toast("Avval o'qituvchi qo'shing");
    return modal(`<h2>Dars kuzatuv varaqasi</h2><form id="obsForm" class="stack"><div class="field"><label for="obT">O'qituvchi</label><select id="obT">${ts.map(t => `<option value="${t.id}">${esc(t.full_name)}</option>`).join('')}</select></div>
      <div class="field"><label for="obD">Sana</label><input id="obD" type="date" value="${todayISO()}"></div>
      ${OBS_K.map(([k, l]) => `<div class="field"><label for="ob_${k}">${l} (1–5)</label><select id="ob_${k}">${[5, 4, 3, 2, 1].map(v => `<option value="${v}" ${v === 4 ? 'selected' : ''}>${v} ${'★'.repeat(v)}</option>`).join('')}</select></div>`).join('')}
      <div class="field"><label for="obC">Izoh</label><textarea id="obC" style="min-height:80px" placeholder="Nima yaxshi bo'ldi?"></textarea></div><div class="field"><label for="obN">Keyingi qadam</label><input id="obN" placeholder="Masalan: o'quvchilarga ko'proq gapirish imkonini bering"></div>${formBtns('Saqlash')}</form>`); }
  if (a === 'newTraining') { const t = new Date(Date.now() + 2 * 864e5); t.setHours(16, 0, 0, 0); const dv = new Date(t.getTime() - t.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return modal(`<h2>Trening qo'shish</h2><form id="trForm" class="stack"><div class="field"><label for="trT">Mavzu</label><input id="trT" required placeholder="Speaking darslarini qanday o'tish"></div><div class="field"><label for="trD">Tavsif</label><textarea id="trD" style="min-height:80px"></textarea></div><div class="field"><label for="trS">Vaqti</label><input id="trS" type="datetime-local" value="${dv}" required></div><div class="field"><label for="trU">Google Meet havolasi</label><input id="trU" type="url" placeholder="https://meet.google.com/..."></div>${formBtns('Saqlash')}</form>`); }
  if (a === 'tatt') { b.disabled = true; try { await q(sb.from('training_attendance').upsert({training_id: id, teacher_id: b.dataset.st, status: b.dataset.k}, {onConflict: 'training_id,teacher_id'})); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'repCsv') { b.disabled = true; try { const {m, rows} = await monthlyRows(); if (!rows.length) { toast("Ma'lumot yo'q"); return; }
      const cell = v => { const s = String(v ?? ''); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
      const csv = '﻿' + [REP_H, ...rows.map(repVals)].map(r => r.map(cell).join(';')).join('\r\n');
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'})); a2.download = `northstar-hisobot-${m.slice(0, 7)}.csv`; a2.click();
    } catch (err) { toast(err.message); } finally { b.disabled = false; } return; }
  if (a === 'repPdf') { b.disabled = true; try { const {m, rows} = await monthlyRows(); if (!rows.length) { toast("Ma'lumot yo'q"); return; }
      const w = window.open('', '_blank'); const d = new Date(m);
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Northstar hisobot ${m.slice(0, 7)}</title><style>body{font-family:Inter,Arial,sans-serif;font-size:11px;color:#17233B;margin:18px}h1{font-size:18px;margin:0}p{color:#53627A;margin:4px 0 12px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #D8E1F0;padding:4px 6px;text-align:left}th{background:#EAF1FF}tr:nth-child(even) td{background:#F5F8FF}@page{size:A4 landscape;margin:10mm}</style></head><body>
        <h1>NORTHSTAR · Smartum International School</h1><p>Oylik hisobot: ${OYLAR[d.getMonth()]} ${d.getFullYear()} · Tayyorladi: ${esc(me.full_name)} · ${fmt(new Date().toISOString())}</p>
        <table><tr>${REP_H.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${repVals(r).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table><script>setTimeout(()=>print(),300)<\/script></body></html>`);
      w.document.close();
    } catch (err) { toast(err.message); } finally { b.disabled = false; } return; }
  if (a === 'mistakeOk') { b.disabled = true; try { await q(sb.rpc('resolve_mistake', {p_id: id})); D.mistakes = D.mistakes.filter(m => m.id !== id); render(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'mentor') { const s = D.students.find(x => x.profile_id === id); b.disabled = true;
    try { await q(sb.from('students').update({is_mentor: !s.is_mentor}).eq('profile_id', id)); toast(!s.is_mentor ? 'Mentor qilindi 🌟 (+3 nishon bonusi)' : 'Mentorlikdan olindi'); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'tgLink') { b.disabled = true;
    try { const code = await q(sb.rpc('telegram_link_code'));
      modal(`<h2>📲 Telegram'ga ulash</h2><p class="muted" style="margin:0">Baholar, eslatmalar, e'lonlar va har yakshanba haftalik hisobot Telegram'ga keladi.</p>
      <div class="ask" style="text-align:center"><div class="muted" style="font-size:13px">Sizning kodingiz (15 daqiqa amal qiladi)</div><div class="num" style="font-size:36px;font-weight:800;letter-spacing:.2em">${esc(code)}</div></div>
      <ol style="margin:0;padding-left:20px"><li>Pastdagi tugma bilan botni oching</li><li>START ni bosing — bot avtomatik ulanadi</li></ol>
      <a class="btn p" href="https://t.me/northstar_smartum_bot?start=${esc(code)}" target="_blank" rel="noopener">Botni ochish</a><button class="btn o" data-act="close">Yopish</button>`);
    } catch (err) { toast(err.message); } finally { b.disabled = false; } return; }
  if (a === 'newWatch') { const cs = myClasses(); if (!cs.length) return toast('Avval sinf kerak');
    return modal(`<h2>Watching Time qo'shish</h2><form id="watchForm" class="stack"><div class="field"><label for="wtC">Sinf</label><select id="wtC">${cs.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div><div class="field"><label for="wtT">Nomi</label><input id="wtT" required placeholder="Peppa Pig — My family"></div><div class="field"><label for="wtU">YouTube havolasi</label><input id="wtU" required placeholder="https://www.youtube.com/watch?v=..."></div><div class="field"><label for="wtQ">Savollar</label><textarea id="wtQ" style="min-height:180px" placeholder="Who is Peppa's brother?&#10;*George&#10;Danny&#10;Pedro&#10;&#10;Where do they live?&#10;in a flat&#10;*in a house"></textarea><span class="muted" style="font-size:12px">Har savol: 1-qator savol, keyin variantlar; to'g'ri javob oldiga * qo'ying. Savollar orasida bo'sh qator.</span></div>${formBtns('Saqlash')}</form>`); }
  if (a === 'watchOpen') { const w = D.wt.find(x => x.id === id); if (!w) return;
    return modal(`<div class="between"><h2 style="font-size:18px">🎬 ${esc(w.title)}</h2><button class="btn sm o" type="button" data-act="close">Yopish</button></div><div style="position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#000"><iframe src="${esc(w.youtube_embed_url)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen title="${esc(w.title)}"></iframe></div>
    <form id="watchAns" data-id="${w.id}" class="stack">${(w.questions || []).map((x, i) => `<fieldset style="border:1px solid var(--border);border-radius:12px;padding:10px"><legend style="font-weight:600;padding:0 6px">${i + 1}. ${esc(x.q)}</legend>${x.o.map((o, j) => `<label class="row" style="gap:8px;padding:4px 0"><input type="radio" name="wq${i}" value="${j}" style="width:18px;height:18px" required> ${esc(o)}</label>`).join('')}</fieldset>`).join('')}${formBtns('Javoblarni yuborish')}</form>`); }
  if (a === 'boxOpen') { b.disabled = true; try { const r = await q(sb.rpc('open_mystery_box')); modal(`<div style="text-align:center;display:grid;gap:10px"><div style="font-size:48px">🎁</div><h2>${esc(r.title)}</h2><p class="muted" style="margin:0">${esc(r.description || '')}</p><p style="margin:0;font-size:13px">O'qituvchingiz sovg'ani beradi.</p><button class="btn p" data-act="closeReload">Zo'r!</button></div>`); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'boxClaim') { b.disabled = true; try { await q(sb.from('mystery_box_openings').update({is_claimed: true}).eq('id', id)); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'saveWeek') { b.disabled = true; try { const n = await q(sb.rpc('save_week_now')); toast(n + ' ta o\'quvchi natijasi saqlandi'); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'aiRun') { b.disabled = true; b.textContent = '🤖 Tekshirilmoqda…'; const r = await aiCheck(id); if (r) { toast('AI tekshirdi: ' + r.ai_score + ' ball'); load(); } else { b.disabled = false; b.textContent = '🤖 AI bilan tekshirish'; } return; }
  if (a === 'att') { b.disabled = true;
    try { await q(sb.from('attendance').upsert({session_id: id, student_id: b.dataset.st, status: b.dataset.k, marked_by: me.id, marked_at: new Date().toISOString()}, {onConflict: 'session_id,student_id'})); load(); } catch (err) { b.disabled = false; toast(err.message); } return; }
  if (a === 'pwOpen') return modal(`<h2>Parolni almashtirish</h2><form id="pwForm" class="stack"><div class="field"><label for="pw1">Yangi parol (kamida 6 belgi)</label><input id="pw1" type="password" autocomplete="new-password" minlength="6" required></div><div class="field"><label for="pw2">Yangi parolni takrorlang</label><input id="pw2" type="password" autocomplete="new-password" minlength="6" required></div>${formBtns('Saqlash')}</form>`);
  if (a === 'accTab') { acc.role = id; render(); return; }
  if (a === 'accNew') { const roles = [...(isSuper() ? [['admin', 'Admin (ikkinchi admin)']] : []), ['teacher', "O'qituvchi"], ['director', 'Direktor'], ['student', "O'quvchi"], ['parent', 'Ota-ona']];
    const sts = D.students.map(s => ({id: s.profile_id, n: D.P[s.profile_id]?.full_name || ''})).sort((x, y) => x.n.localeCompare(y.n));
    return modal(`<h2>Akkaunt ochish</h2><form id="accForm" class="stack"><div class="field"><label for="acR">Rol</label><select id="acR">${roles.map(([v, l]) => `<option value="${v}" ${v === 'teacher' ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="field"><label for="acN">Ism familiya (lotin)</label><input id="acN" required></div><div class="field"><label for="acL">Login (ixtiyoriy)</label><input id="acL" autocapitalize="none" placeholder="bo'sh qolsa ismdan yasaladi"></div>
      <div class="field" data-acr="student" style="display:none"><label for="acG">Guruh</label><select id="acG">${D.groups.map(g => `<option value="${g.id}">${esc((D.classes.find(c => c.id === g.class_id) || {}).name || '')} · ${esc(g.name)}</option>`).join('')}</select></div>
      <div class="field" data-acr="parent" style="display:none"><label for="acC">Farzandi (ixtiyoriy)</label><select id="acC"><option value="">—</option>${sts.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('')}</select></div>
      <p class="muted" style="margin:0;font-size:13px">Parol avtomatik beriladi. Foydalanuvchi kirgach «Parol» tugmasi orqali o'zi almashtiradi.</p>${formBtns('Ochish')}</form>`); }
  if (a === 'accReset') { const p = D.P[id]; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Yangi parol?'; return; } b.disabled = true;
    try { const u = await fn({action: 'reset_password', user_id: id}); modal(`<h2>Yangi parol · ${esc(p?.full_name || '')}</h2>${credsBox(u)}<button class="btn p" data-act="close">Tayyor</button>`); } catch (err) { toast(err.message); b.disabled = false; } return; }
  if (a === 'accActive') { const on = b.dataset.on === '1'; if (!on && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Rostdanmi?'; return; } b.disabled = true;
    try { await fn({action: 'set_active', user_id: id, active: on}); D.P[id].is_active = on; toast(on ? 'Faollashtirildi' : 'Bloklandi — endi tizimga kira olmaydi'); render(); } catch (err) { toast(err.message); b.disabled = false; } return; }
  if (a === 'msgOpen') return openThread(id, b.dataset.st || '');
  if (a === 'msgClose') { closeModal(); return render(); }
  if (a === 'msgNew') { const st = myGroups().flatMap(g => groupStudents(g.id)).map(s => ({s, par: (D.ps || []).filter(x => x.student_id === s.profile_id)})).filter(x => x.par.length);
    if (!st.length) return toast("O'quvchilaringizga hali ota-ona biriktirilmagan");
    return modal(`<h2>Ota-onaga yozish</h2><form id="msgNewForm" class="stack"><div class="field"><label for="mnP">Kimga</label><select id="mnP">${st.flatMap(({s, par}) => par.map(x => `<option value="${x.parent_id}|${s.profile_id}">${esc(D.P[s.profile_id]?.full_name || '')} — ${esc(D.P[x.parent_id]?.full_name || 'Ota-ona')}</option>`)).join('')}</select></div>${formBtns('Davom etish')}</form>`); }
  if (a === 'fbDone') { try { await q(sb.from('feedback').update({status: 'done'}).eq('id', id)); load(); } catch (err) { toast(err.message); } return; }
  if (a === 'ans') { const x = chal.q[chal.i], i = +b.dataset.i; chal.answers.push(i);
    document.querySelectorAll('.q-opt').forEach((o, j) => { o.disabled = true; if (j === x.a) o.classList.add('ok'); else if (j === i) o.classList.add('no'); });
    if (i === x.a) chal.score++;
    setTimeout(() => { chal.i++; if (chal.i >= 3) finishChallenge(); else drawChallenge(); }, 700); return; }
});
document.addEventListener('change', e => {
  if (e.target.id === 'kidSel') { D.active = e.target.value; load(); }
  if (e.target.id === 'acR') document.querySelectorAll('[data-acr]').forEach(x => { x.style.display = x.dataset.acr === e.target.value ? '' : 'none'; });
  if (e.target.id === 'hwK') document.querySelectorAll('[data-hk]').forEach(x => { x.style.display = x.dataset.hk === e.target.value ? '' : 'none'; });
  if (e.target.name === 'pm') document.querySelectorAll('[data-pm]').forEach(x => { x.style.display = x.dataset.pm === e.target.value ? '' : 'none'; });
});
document.addEventListener('input', e => { if (e.target.id === 'accQ') { acc.q = e.target.value; const l = $('#accList'); if (l) l.innerHTML = accTable(); } });
async function loadParents(sid) {
  const box = $('#parList'); if (!box) return;
  try { const rows = await q(sb.rpc('student_parents', {p_student: sid}));
    box.innerHTML = rows.length ? rows.map(r => `<div class="between"><div><b>${esc(r.full_name)}</b> <span class="muted">· ${esc(r.login)}</span><div class="muted" style="font-size:12px">Farzandlari: ${esc(r.children || '')}</div></div><button class="btn sm t" data-act="unlinkPar" data-id="${r.parent_id}" data-st="${sid}">Ajratish</button></div>`).join('') : `<div class="empty">Ota-ona biriktirilmagan</div>`;
  } catch (e) { box.innerHTML = `<div class="muted">${esc(e.message)}</div>`; }
}
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target; if (busy) return; busy = true;
  const btn = f.querySelector('[type=submit]'); if (btn) btn.disabled = true;
  try {
    if (f.id === 'loginForm') {
      const l = $('#lg').value.trim().toLowerCase(), p = $('#pw').value;
      const { error } = await sb.auth.signInWithPassword({email: l + '@northstar.local', password: p});
      if (error) { $('#lerr').textContent = "Login yoki parol noto'g'ri. Qaytadan kiriting."; return; }
      view = null; await boot(); return;
    }
    if (f.id === 'accForm') { const role = $('#acR').value; const body = {role, full_name: $('#acN').value.trim(), login: $('#acL').value.trim()};
      if (role === 'student') { if (!$('#acG').value) { toast('Avval sinf va guruh yarating'); return; } body.group_id = $('#acG').value; }
      if (role === 'parent' && $('#acC').value) body.child_id = $('#acC').value;
      const u = await fn(body); modal(`<h2>${esc(ROLE_UZ[role])} akkaunti ochildi</h2>${credsBox(u, u.full_name)}<button class="btn p" data-act="closeReload">Tayyor</button>`); return; }
    if (f.id === 'msgNewForm') { const [pid, sid] = $('#mnP').value.split('|'); openThread(pid, sid); return; }
    if (f.id === 'msgForm') { const t = $('#msgT').value.trim(); if (!t) return; const other = f.dataset.id, st = f.dataset.st || null;
      await q(sb.from('messages').insert({recipient_id: other, student_id: st, body: t})); await loadMsgs(); openThread(other, st || ''); return; }
    if (f.id === 'tForm') { const u = await fn({role: 'teacher', full_name: $('#tN').value.trim(), login: $('#tL').value.trim()}); modal(`<h2>O'qituvchi qo'shildi</h2>${credsBox(u)}<button class="btn p" data-act="closeReload">Tayyor</button>`); return; }
    if (f.id === 'cForm') { const c = await q(sb.from('classes').insert({name: $('#cN').value.trim(), created_by: me.id, level_id: null}).select().single()); if ($('#cT').value) await q(sb.from('class_teachers').insert({class_id: c.id, teacher_id: $('#cT').value})); closeModal(); toast('Sinf yaratildi'); load(); return; }
    if (f.id === 'atForm') { const ids = [...f.querySelectorAll('input:checked')].map(x => x.value); if (ids.length > 2) { toast("Ko'pi bilan 2 ta o'qituvchi"); return; } const cid = f.dataset.id;
      await q(sb.from('class_teachers').delete().eq('class_id', cid)); if (ids.length) await q(sb.from('class_teachers').insert(ids.map((t, i) => ({class_id: cid, teacher_id: t, is_primary: i === 0})))); closeModal(); load(); return; }
    if (f.id === 'gForm') { await q(sb.from('groups').insert({class_id: f.dataset.id, name: $('#gN').value.trim()})); closeModal(); toast('Guruh yaratildi'); load(); return; }
    if (f.id === 'sForm') { const n = $('#sN').value.trim(); const pm = (f.querySelector('input[name=pm]:checked') || {}).value || 'new';
      if (pm === 'old' && !$('#sPL').value.trim()) { toast('Ota-ona loginini yozing'); return; }
      const u = await fn({role: 'student', full_name: n, login: $('#sL').value.trim(), group_id: f.dataset.id}); let extra = '';
      try {
        if (pm === 'new') { const p = await fn({role: 'parent', full_name: $('#sPN').value.trim() || n + 'ning ota-onasi', login: 'ota.' + u.login, child_id: u.id}); extra = credsBox(p, 'Ota-ona'); }
        if (pm === 'old') { const r = await q(sb.rpc('link_parent', {p_login: $('#sPL').value.trim(), p_student: u.id})); extra = `<div class="ask"><b>Ota-ona biriktirildi</b><div>${esc(r.full_name)} (<b>${esc(r.login)}</b>)</div><span class="muted" style="font-size:13px">Endi u bitta login bilan ko'radi: ${esc(r.children)}</span></div>`; }
      } catch (err) { extra = `<div class="ask" style="color:var(--bad)">O'quvchi qo'shildi, lekin ota-ona bog'lanmadi: ${esc(err.message)}. «👪 Ota-ona» tugmasi orqali qayta urinib ko'ring.</div>`; }
      modal(`<h2>${esc(n)} qo'shildi</h2>${credsBox(u, "O'quvchi")}${extra}<button class="btn p" data-act="closeReload">Tayyor</button>`); return; }
    if (f.id === 'parLink') { const r = await q(sb.rpc('link_parent', {p_login: $('#plL').value.trim(), p_student: f.dataset.id})); toast(r.full_name + ' biriktirildi'); $('#plL').value = ''; loadParents(f.dataset.id); return; }
    if (f.id === 'parNew') { const sid = f.dataset.id; const st = D.P[sid] || {};
      const p = await fn({role: 'parent', full_name: $('#pnN').value.trim() || (st.full_name || '') + 'ning ota-onasi', login: 'ota.' + (st.login || 'user'), child_id: sid});
      modal(`<h2>Ota-ona logini yaratildi</h2>${credsBox(p, 'Ota-ona')}<button class="btn p" data-act="closeReload">Tayyor</button>`); return; }
    if (f.id === 'hwForm') { const kind = $('#hwK').value; let t = $('#hwT').value.trim();
      if (kind === 'quiz') { const tp = TOPICS[+$('#hwL').value]; if (!t) t = 'Test: ' + tp.t;
        await q(sb.from('assignments').insert({type: 'quiz', title: t, instructions: tp.quiz.length + " ta savollik test. Har savolga bitta javob tanlang.", quiz: tp.quiz.map(x => ({q: x.q, o: x.o, a: x.a})), lesson_id: tp.id || null, target_group_id: $('#hwG').value, due_at: new Date($('#hwD').value).toISOString(), created_by: me.id}));
      } else { if (!t) { toast('Vazifa nomini yozing'); return; }
        await q(sb.from('assignments').insert({type: 'written', title: t, instructions: $('#hwI').value.trim(), target_group_id: $('#hwG').value, due_at: new Date($('#hwD').value).toISOString(), created_by: me.id})); }
      closeModal(); view = 'homework'; toast('Vazifa berildi'); load(); return; }
    if (f.id === 'obsForm') { const row = {teacher_id: $('#obT').value, observer_id: me.id, observed_on: $('#obD').value || todayISO(), comment: $('#obC').value.trim() || null, next_step: $('#obN').value.trim() || null};
      OBS_K.forEach(([k]) => { row[k] = +$('#ob_' + k).value; });
      await q(sb.from('observations').insert(row)); closeModal(); view = 'observe'; toast('Kuzatuv saqlandi'); load(); return; }
    if (f.id === 'trForm') { const u = $('#trU').value.trim(); if (u && !/^https:\/\//.test(u)) { toast('Havola https:// bilan boshlansin'); return; }
      await q(sb.from('trainings').insert({title: $('#trT').value.trim(), description: $('#trD').value.trim() || null, starts_at: new Date($('#trS').value).toISOString(), google_meet_url: u || null, created_by: me.id})); closeModal(); view = 'trainings'; toast("Trening qo'shildi"); load(); return; }
    if (f.id === 'quizAns') { const as = D.assignments.find(x => x.id === f.dataset.id); const ans = as.quiz.map((x, i) => { const r = f.querySelector(`input[name=qq${i}]:checked`); return r ? +r.value : null; });
      const r = await q(sb.rpc('submit_quiz', {p_assignment: as.id, p_answers: ans})); if (r.score >= 80) setTimeout(celebrate, 200);
      modal(`<div style="text-align:center;display:grid;gap:10px"><div style="font-size:44px">${r.score >= 80 ? '🏆' : r.score >= 50 ? '👍' : '📚'}</div><h2>${r.correct}/${r.total} — ${r.score} ball</h2><p class="muted" style="margin:0">Xato javoblar «📒 Xatolarim» ga qo'shildi — Daily Challenge ularni qayta so'raydi.</p><button class="btn p" data-act="closeReload">Davom etish</button></div>`); return; }
    if (f.id === 'watchForm') { const url = ytEmbed($('#wtU').value); if (!url) { toast("YouTube havolasi noto'g'ri"); return; }
      const qs = $('#wtQ').value.split(/\n\s*\n/).map(bl => bl.split('\n').map(x => x.trim()).filter(Boolean)).filter(bl => bl.length >= 3).map(bl => { const o = bl.slice(1); const a = o.findIndex(x => x.startsWith('*')); return {q: bl[0], o: o.map(x => x.replace(/^\*\s*/, '')), a}; });
      if (!qs.length) { toast("Kamida 1 ta savol yozing (savol + 2 variant)"); return; }
      if (qs.some(x => x.a < 0)) { toast("Har savolda to'g'ri javob oldiga * qo'ying"); return; }
      await q(sb.from('watching_time').insert({week_start: weekStart(), class_id: $('#wtC').value, title: $('#wtT').value.trim(), youtube_embed_url: url, questions: qs, created_by: me.id})); closeModal(); view = 'watch'; toast('Video qo\'shildi'); load(); return; }
    if (f.id === 'watchAns') { const w = D.wt.find(x => x.id === f.dataset.id); const ans = (w.questions || []).map((x, i) => { const r = f.querySelector(`input[name=wq${i}]:checked`); return r ? +r.value : null; });
      const r = await q(sb.rpc('submit_watching', {p_id: w.id, p_answers: ans}));
      modal(`<div style="text-align:center;display:grid;gap:10px"><div style="font-size:44px">🎬</div><h2>${r.correct}/${r.total} to'g'ri (${r.percent}%)</h2><p style="margin:0">${r.bonus ? '+' + r.bonus + ' bonus ball haftalik reytingga!' : "Keyingi safar diqqat bilan ko'ring!"}</p><button class="btn p" data-act="closeReload">Davom etish</button></div>`); return; }
    if (f.id === 'badgeForm') { await q(sb.from('student_badges').insert({student_id: $('#bdS').value, badge_id: $('#bdB').value, awarded_by: me.id})); toast('Nishon berildi'); load(); return; }
    if (f.id === 'annForm') { const [aud, tid] = $('#annA').value.split(':'); const t = $('#annT').value.trim(), bd = $('#annB').value.trim();
      if (!t || !bd) { toast("Sarlavha va matnni yozing"); return; }
      await q(sb.from('announcements').insert({author_id: me.id, audience: aud, target_id: tid || null, title: t, body: bd})); closeModal(); view = 'announce'; toast("E'lon yuborildi"); load(); return; }
    if (f.id === 'liveForm') { const d = $('#lvD').value; if (!d) { toast('Vaqtni tanlang'); return; }
      const url = $('#lvU').value.trim(); if (url && !/^https:\/\//.test(url)) { toast('Havola https:// bilan boshlansin'); return; }
      await q(sb.from('live_sessions').insert({group_id: $('#lvG').value, teacher_id: me.id, starts_at: new Date(d).toISOString(), duration_minutes: Math.max(10, +$('#lvM').value || 45), google_meet_url: url || null})); closeModal(); view = 'live'; toast('Dars rejalashtirildi'); load(); return; }
    if (f.id === 'pwForm') { const p1 = $('#pw1').value, p2 = $('#pw2').value;
      if (p1.length < 6) { toast("Parol kamida 6 belgi bo'lsin"); return; } if (p1 !== p2) { toast('Parollar bir xil emas'); return; }
      if (/^demo\./.test(me.login || '')) { toast("Demo akkauntda parolni almashtirib bo'lmaydi"); return; }
      const { error } = await sb.auth.updateUser({password: p1}); if (error) { toast(error.message); return; }
      closeModal(); toast('Parol almashtirildi'); return; }
    if (f.id === 'fbForm') { const t = $('#fbT').value.trim(); if (t.length < 2) { toast('Fikringizni yozing'); return; } await q(sb.from('feedback').insert({author_id: me.id, page: ROLE_UZ[me.role] + ' · ' + (view || ''), body: t})); closeModal(); toast('Rahmat! Fikringiz yuborildi.'); return; }
    if (f.id === 'lsForm') { const title = $('#lsT').value.trim(); if (!title) { toast('Mavzuni yozing'); return; }
      const l = await q(sb.from('lessons').insert({owner_id: me.id, title, objective: $('#lsO').value.trim() || null, is_template: !!($('#lsTpl') && $('#lsTpl').checked), position: D.lessons.length + 1}).select().single());
      const url = $('#lsV').value.trim(); let pos = 0;
      const rows = Object.keys(SEC_UZ).map(k => ({k, t: $('#ls_' + k).value.trim()})).filter(x => x.t || (url && x.k === 'warm_up')).map(x => ({lesson_id: l.id, section_type: x.k, title: SEC_UZ[x.k], content: {text: x.t, ...(url && x.k === 'warm_up' ? {url} : {})}, position: ++pos}));
      if (url && !rows.length) rows.push({lesson_id: l.id, section_type: 'listening', title: 'Listening', content: {text: '', url}, position: 1});
      if (rows.length) await q(sb.from('lesson_sections').insert(rows));
      closeModal(); toast('Dars saqlandi'); load(); return; }
    if (f.id === 'subForm') { const t = $('#subT').value.trim(); const aid = f.dataset.id; const s = D.subs.find(x => x.assignment_id === aid);
      const files = [...($('#subF')?.files || [])];
      if (t.length < 5 && !files.length && !rec.blob) { toast('Javob yozing yoki rasm / ovoz qo\'shing'); return; }
      if (files.some(x => x.size > 10 * 1048576)) { toast('Har fayl 10 MB dan oshmasin'); return; }
      const up = async (blob, name) => { const path = `${me.id}/${aid}/${Date.now()}-${name.replace(/[^\w.-]/g, '_')}`; const { error } = await sb.storage.from('submissions').upload(path, blob, {contentType: blob.type || undefined, upsert: false}); if (error) throw error; return path; };
      const paths = []; for (const fl of files) paths.push(await up(fl, fl.name));
      const voice = rec.blob ? await up(rec.blob, 'voice.' + ((rec.blob.type || '').includes('ogg') ? 'ogg' : (rec.blob.type || '').includes('mp4') ? 'm4a' : 'webm')) : null;
      const extra = {}; if (paths.length) extra.file_paths = [...(s?.file_paths || []), ...paths]; if (voice) extra.voice_path = voice;
      if (s) { await q(sb.from('submissions').update({text_answer: t || null, ...extra}).eq('id', s.id)); closeModal(); toast("Yuborildi! O'qituvchi tekshiradi."); load(); if (t.length >= 5 || paths.length) aiCheck(s.id, true); return; }
      const ns = await q(sb.from('submissions').insert({assignment_id: aid, student_id: me.id, text_answer: t || null, ...extra}).select('id').single());
      closeModal(); toast("Yuborildi! O'qituvchi tekshiradi."); load(); if (t.length >= 5 || paths.length) aiCheck(ns.id, true); return; }
  } catch (err) { toast(err.message || 'Xato'); }
  finally { busy = false; if (btn) btn.disabled = false; }
});

sb.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT') { me = null; render(); } });
boot();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
