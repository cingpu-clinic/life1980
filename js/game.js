/* 1980重來一次 — 遊戲引擎 */
'use strict';
const IS_FAMILY = (typeof window !== 'undefined' && window.PREVIEW_ROUTE === 'family')
  || (typeof globalThis !== 'undefined' && globalThis.PREVIEW_ROUTE === 'family');
const SAVE_KEYS = IS_FAMILY
  ? ['life1980_family_v1', 'life1980_preview_family_v1']
  : ['life1980_born_v1', 'life1980_preview_save_v1'];
const SAVE_KEY = SAVE_KEYS[0];
const PREF_KEY = 'life1980_prefs';
const PREF_KEYS = ['life1980_prefs', 'life1980_preview_prefs', 'life1980_born_prefs'];
const START_AGE = IS_FAMILY ? 24 : 0;
const END_AGE = IS_FAMILY ? 70 : 46;           // 2026
const BIRTH_YEAR = IS_FAMILY ? 1956 : 1980;
const STATN = {health:'健康', happy:'快樂', smarts:'智力', social:'人脈'};
const GIVEN_1956 = {
  M:['志明','文雄','建國','國強','榮華','明德','正雄','武雄','春生','金龍','家興','忠義'],
  F:['淑芬','美惠','秀英','麗華','玉蘭','美玲','淑惠','秀貞','素珍','秋桂','春嬌','惠美']
};
let S = null;

/* ---------- 小工具 ---------- */
const $ = q => document.querySelector(q);
function rnd(a,b){ return a + Math.floor(Math.random()*(b-a+1)); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function chance(p){ return Math.random() < p; }
function clamp(v,a=0,b=100){ return Math.max(a, Math.min(b, Math.round(v))); }
function roc(y){ return y - 1911; }
function val(v){ return typeof v === 'function' ? v(S) : v; }
function esc(t){ return String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function fmtMoney(n){
  const neg = n < 0; n = Math.abs(Math.round(n)); let t;
  if (n >= 1e8) t = (n/1e8).toFixed(2).replace(/\.?0+$/,'') + '億';
  else if (n >= 1e4) t = (n/1e4).toFixed(n >= 1e6 ? 0 : 1).replace(/\.0$/,'') + '萬';
  else t = n + '元';
  return (neg ? '-' : '') + t;
}
function netWorth(s){ s = s || S; return s.money + s.stock + (s.house ? s.house.value - s.house.loan : 0); }
function kidCount(){ return S.kids.length; }
function hasKidAged(a,b){ return S.kids.some(k => S.year - k.born >= a && S.year - k.born <= b); }
function kidAged(a,b){ return S.kids.find(k => S.year - k.born >= a && S.year - k.born <= b); }
function married(){ return !!(S.partner && S.partner.married); }
function working(){ return S.stage === 'work'; }
function student(){ return S.stage === 'student'; }
function flag(f){ return !!S.flags[f]; }
function setF(f, v){ S.flags[f] = v === undefined ? 1 : v; }
function north(){ return BIRTHPLACES[S.bp].region === 'north' || S.flags.movedNorth; }
function addMem(text, w){ text = String(text).replace(new RegExp('^' + S.year + '年[，,、]?'), ''); if (!text) return; S.mem.push({y:S.year, age:S.age, t:text, w:w||3}); }
function serviceYears(y){ if (y < 2000) return 2; if (y < 2004) return 2; if (y < 2006) return 2; if (y < 2008) return 1; return 1; }
function serviceLabel(y){ if (y < 2000) return '2年'; if (y < 2004) return '1年10個月'; if (y < 2005) return '1年8個月'; if (y < 2006) return '1年6個月'; if (y < 2007) return '1年4個月'; if (y < 2008) return '1年2個月'; return '1年'; }
function topSchool(){ const o = SCHOOL_BP[S.bp] || SCHOOLS[BIRTHPLACES[S.bp].region] || SCHOOLS.north; return o[S.gender]; }
function housePrice(region){ return Math.round(housePerPing(region || (north() ? 'north' : 'other'), S.year) * 30 * 10000); }

function setCareer(key, perf){
  S.career = key; S.stage = 'work'; S.perf = perf || 1; S.workStart = S.year; S.workYears = 0;
  S.salary = calcSalary();
  return '';
}
function calcSalary(){
  const c = CAREERS[S.career]; if (!c) return 0;
  const exp = Math.min(S.workYears, 20);
  return Math.round(c.base * minWage(S.year) * (1 + c.g * exp) * S.perf / 100) * 100;
}
function makePartner(){
  const g = S.gender === 'M' ? 'F' : 'M';
  S.partner = {gender:g, love:60, married:false, met:S.year};
  const full = pick(SURNAMES) + pick(GIVEN[g]);
  S.partner.name = full; S.partner.nick = full.slice(1);
  return S.partner;
}
function addKid(){
  const g = chance(0.5) ? 'M' : 'F';
  const used = S.kids.map(k => k.name);
  const pool = KIDNAMES[g].filter(n => !used.includes(n));
  const k = {name: pick(pool.length ? pool : KIDNAMES[g]), g, born:S.year};
  S.kids.push(k); S.flags.expecting = 0;
  return k;
}

/* ---------- 文字樣板 ---------- */
function tpl(t){
  t = val(t); if (t == null) return '';
  const k0 = S.kids[0], kl = S.kids[S.kids.length-1];
  const map = {
    name:S.name, given:S.given, city:BIRTHPLACES[S.bp].city, place:BIRTHPLACES[S.bp].name,
    dialect:BIRTHPLACES[S.bp].dialect, age:S.age, year:S.year, roc:roc(S.year),
    pa:S.partner ? S.partner.nick : '另一半', paFull:S.partner ? S.partner.name : '另一半',
    kid:k0 ? k0.name : '孩子', kidL:kl ? kl.name : '孩子', school:S.school || '學校',
    job:CAREERS[S.career] ? CAREERS[S.career].name : '工作', mw:minWage(S.year).toLocaleString(),
    ta:S.gender === 'M' ? '他' : '她', boygirl:S.gender === 'M' ? '男生' : '女生',
    hubby:S.partner ? (S.partner.gender === 'M' ? '老公' : '老婆') : '另一半',
    top:topSchool(), salary:fmtMoney(S.salary), house:fmtMoney(housePrice())
  };
  return String(t).replace(/\{(\w+)\}/g, (m,k) => map[k] != null ? map[k] : m);
}

/* ---------- 狀態效果 ---------- */
function applyFx(fx){
  if (!fx) return;
  fx = val(fx);
  for (const k in fx){
    const v = val(fx[k]);
    if (k in S.st){ let d = v; if (d > 0 && S.st[k] > 50) d = d * Math.max(0.15, 1 - (S.st[k] - 50) / 60); S.st[k] = clamp(S.st[k] + d); } // 越高越難再往上
    else if (k === 'money') S.money += v;
    else if (k === 'stock') S.stock = Math.max(0, S.stock + v);
    else if (k === 'parents') S.parents = clamp(S.parents + v);
    else if (k === 'love') { if (S.partner) S.partner.love = clamp(S.partner.love + v); }
    else if (k === 'perf') S.perf = Math.max(0.5, Math.min(3, S.perf + v));
  }
}
function snap(){ return {health:S.st.health, happy:S.st.happy, smarts:S.st.smarts, social:S.st.social, money:S.money, stock:S.stock, parents:S.parents, love:S.partner ? S.partner.love : null}; }
function diff(a, b){
  const out = [];
  for (const k of ['health','happy','smarts','social']) { const d = b[k]-a[k]; if (d) out.push([STATN[k], d, d > 0 ? '+' + d : String(d)]); }
  const dm = b.money - a.money; if (Math.abs(dm) >= 100) out.push(['存款', dm, (dm > 0 ? '+' : '') + fmtMoney(dm)]);
  const ds = b.stock - a.stock; if (Math.abs(ds) >= 100) out.push(['投資', ds, (ds > 0 ? '+' : '') + fmtMoney(ds)]);
  const dp = b.parents - a.parents; if (dp) out.push(['親子', dp, (dp > 0 ? '+' : '') + dp]);
  if (a.love != null && b.love != null && b.love !== a.love) { const d = b.love - a.love; out.push(['感情', d, (d > 0 ? '+' : '') + d]); }
  return out;
}
function runOutcome(o){
  if (!o) return '';
  applyFx(o.fx);
  if (o.set) for (const f of [].concat(o.set)) setF(f);
  let t = o.r ? tpl(o.r) : '';
  if (o.act){ const r = o.act(S); if (typeof r === 'string' && r) t = t ? t + '\n' + tpl(r) : tpl(r); }
  if (o.mem){ const m = tpl(o.mem); if (m) addMem(m, o.mw || 3); }
  return t;
}

/* ---------- 事件挑選 ---------- */
let EVMAP = {};
function indexEvents(){ EVMAP = {}; for (const e of EVENTS){ if (EVMAP[e.id]) console.warn('dup id', e.id); EVMAP[e.id] = e; } }
function eligible(e){
  if (e.y != null && e.y !== S.year) return false;
  if (e.ys && (S.year < e.ys[0] || S.year > e.ys[1])) return false;
  if (e.a && (S.age < e.a[0] || S.age > e.a[1])) return false;
  if (e.g && e.g !== S.gender) return false;
  if (!e.repeat && S.seen[e.id]) return false;
  if (e.repeat && S.seen[e.id] && S.year - S.seen[e.id] < (e.gap || 3)) return false;
  if (S.future && !e.fut && e.k !== 'must' && !(e.a && e.a[1] >= S.age)) return false;
  if (!S.future && e.fut) return false;
  if (S.stage === 'army' && e.k === 'rand' && !e.army && !e.any) return false;
  if (S.stage !== 'army' && e.army) return false;
  try { if (e.cond && !e.cond(S)) return false; } catch(err){ console.error('cond error', e.id, err); return false; }
  return true;
}
function wpick(pool){
  let tot = 0; for (const e of pool) tot += val(e.w == null ? 10 : e.w);
  let r = Math.random() * tot;
  for (const e of pool){ r -= val(e.w == null ? 10 : e.w); if (r <= 0) return e; }
  return pool[pool.length-1];
}
function selectEvents(){
  const all = EVENTS.filter(eligible);
  const must = all.filter(e => e.k === 'must').sort((a,b) => (a.ord||50) - (b.ord||50));
  let hist = all.filter(e => e.k === 'hist');
  hist.sort((a,b) => (b.p||0) - (a.p||0) || Math.random() - 0.5);
  hist = hist.slice(0, must.length ? 2 : 3);
  const fixed = must.length + hist.length;
  let target = rnd(1, 3);
  if (S.age <= 2) target = Math.min(target, 2);
  let n = Math.max(0, Math.min(target, 3) - fixed);
  if (fixed === 0) n = Math.max(1, n);
  if (fixed >= 3) n = 0;
  const pool = all.filter(e => e.k === 'rand' || e.k == null);
  const rands = [];
  while (rands.length < n && pool.length){
    const e = wpick(pool); rands.push(e); pool.splice(pool.indexOf(e), 1);
  }
  const first = must.filter(e => (e.ord||50) < 10), late = must.filter(e => (e.ord||50) >= 10);
  return [...first, ...hist, ...rands, ...late];
}

/* ---------- 回合流程 ---------- */
function startYear(){
  const q = selectEvents();
  for (const e of q) S.seen[e.id] = S.year;
  const items = q.map(e => ({id:e.id}));
  if (!S.future && window.Slices && typeof Slices.itemForYear === 'function'){
    const sl = Slices.itemForYear(S.year, S);
    if (sl) items.push(sl);
  }
  S.cur = {year:S.year, age:S.age, items:items, summary:null};
  save();
  render();
}
function activate(it){
  if (it.k === 'slice') return;
  if (it.title != null) return;
  const e = EVMAP[it.id];
  it.k = e.k || 'rand';
  it.title = tpl(e.title);
  it.tx = tpl(e.tx);
  if (e.ch){
    const opts = [];
    e.ch.forEach((c,i) => { let ok = true; try { ok = !c.if || c.if(S); } catch(err){ ok = false; } if (ok) opts.push({i, t:tpl(c.t), hint:c.hint ? tpl(c.hint) : ''}); });
    it.opts = opts.length ? opts : null;
  }
}
function resolve(it, ci){
  const e = EVMAP[it.id];
  const before = snap();
  let t = '';
  try {
    if (ci == null){
      t = runOutcome({fx:e.fx, set:e.set, act:e.act, mem:e.mem, mw:e.mw, r:e.r});
    } else {
      const c = e.ch[ci];
      it.chosen = tpl(c.t);
      if (c.odds){
        const p = val(c.odds.p);
        const win = Math.random() < p;
        t = runOutcome(win ? c.odds.win : c.odds.lose);
        it.luck = win ? 'win' : 'lose';
      } else t = runOutcome(c);
    }
  } catch(err){ console.error('event error', e.id, err); t = t || '（這段記憶有點模糊了……）'; }
  it.res = t; it.delta = diff(before, snap()); it.done = true;
}
function chainMust(){
  // 事件結果可能讓新的人生大事成立（例如：畢業→兵單→退伍→找工作），當年立刻接上
  const inQ = new Set(S.cur.items.map(i => i.id));
  const add = EVENTS.filter(e => e.k === 'must' && !inQ.has(e.id) && eligible(e)).sort((a,b) => (a.ord||50) - (b.ord||50));
  for (const e of add){ S.seen[e.id] = S.year; S.cur.items.push({id:e.id}); }
}
function progress(){
  if (!S.cur) return;
  for (let guard = 0; guard < 50; guard++){
    const it = S.cur.items.find(x => !x.done);
    if (!it) return null;
    activate(it);
    if (it.opts) return it;
    resolve(it, null);
    chainMust();
  }
  return null;
}
function choose(ci){
  const it = S.cur.items.find(x => !x.done);
  if (!it || !it.opts) return;
  resolve(it, ci);
  chainMust();
  progress();
  save();
  render(true);
}

function yearEconomy(){
  const lines = [];
  const y = S.year, mw = minWage(y);
  let income = 0, cost = 0;
  if (S.stage === 'work'){
    S.salary = calcSalary();
    if (S.career === 'biz'){
      const luck = Math.random() * 1.6 + 0.3 + (S.perf - 1);
      income = Math.round(S.salary * 12 * luck);
      lines.push(`生意${luck > 1.3 ? '興隆' : luck < 0.7 ? '慘淡' : '普普'}，今年收入約 ${fmtMoney(income)}`);
    } else {
      income = S.salary * 13;
      lines.push(`${CAREERS[S.career].name}，月薪約 ${fmtMoney(S.salary)}（含年終一年約 ${fmtMoney(income)}）`);
    }
    S.workYears++;
  } else if (S.stage === 'retired'){
    const last = S.salary || mw * 1.6;
    const rate = S.flags.civilPension ? 0.65 : 0.35;
    income = Math.round(last * 12 * rate);
    lines.push(`退休金／勞保給付，今年約 ${fmtMoney(income)}`);
  } else if (S.stage === 'army'){ income = 6000 * 12; lines.push('當兵薪餉（勉強夠買菸跟飲料）'); }
  else if (S.stage === 'abroad'){ cost += 250000; lines.push('海外留學生活費 -25萬'); }
  else if (S.stage === 'seek' || S.stage === 'jobless'){ cost += mw * 6; lines.push(IS_FAMILY ? '待業中，靠存款和身邊的人接濟' : '待業中，靠存款和爸媽接濟'); }
  if (S.age >= 18 && (S.stage === 'work' || S.stage === 'retired' || S.flags.indep)){
    const deps = IS_FAMILY ? S.kids.filter(k => S.year - k.born < 22).length : kidCount();
    let living = mw * 12 * 0.8 + (S.salary || mw) * 12 * (S.stage === 'retired' ? 0.15 : 0.3) + deps * mw * 12 * 0.35;
    if (!S.house && !S.flags.homeParents) living += mw * 12 * 0.3;
    cost += Math.round(living);
    lines.push(`生活開銷${deps ? '（含養小孩）' : ''} -${fmtMoney(living)}`);
  }
  if (S.flags.studentLoan && S.stage === 'student'){ cost += 50000; lines.push('就學貸款與學費 -5萬'); }
  if (S.house && S.house.loan > 0){
    const pay = Math.min(S.house.loan * 1.02, S.house.pay);
    cost += pay; S.house.loan = Math.max(0, Math.round(S.house.loan - pay * 0.8));
    lines.push(`房貸 -${fmtMoney(pay)}（剩 ${fmtMoney(S.house.loan)}）`);
  }
  S.money += income - cost;
  if (S.stock > 0){
    const r = (TAIEX[y] != null ? TAIEX[y] : rnd(-10, 15)) + rnd(-6, 6);
    const d = Math.round(S.stock * r / 100); S.stock = Math.max(0, S.stock + d);
    lines.push(`股票${d >= 0 ? '賺' : '賠'} ${fmtMoney(Math.abs(d))}（大盤約 ${r >= 0 ? '+' : ''}${r}%）`);
  }
  if (S.house){ const g = (housePerPing(S.house.region, y+1) / housePerPing(S.house.region, y)) - 1; S.house.value = Math.round(S.house.value * (1 + g)); }
  // 老化與心情回歸（成家路線會把抽菸、血壓、運動等選擇算進去）
  let drain = 0;
  if (IS_FAMILY){
    if (S.age >= 30) drain += (S.age >= 60 ? 1.8 : S.age >= 50 ? 1.5 : S.age >= 43 ? 1.2 : S.age >= 37 ? 1 : 0.7);
    if (S.flags.smoker) drain += 0.8;
    if (S.flags.htn && !S.flags.htnMeds) drain += 1.0;
    else if (S.flags.htn && S.flags.htnMeds) drain += 0.35;
    if (S.flags.diabetes && !S.flags.dmCare) drain += 1.4;
    else if (S.flags.diabetes && S.flags.dmCare) drain += 0.35;
    if (S.flags.exercise) drain -= 0.8;
    if (S.flags.lowSalt) drain -= 0.25;
  } else if (S.age >= 30){
    drain += (S.age >= 43 ? 2 : S.age >= 37 ? 1.5 : 1);
  }
  if (S.future && S.age >= 60) drain += (S.age >= 75 ? 4 : 2);
  if (drain) S.st.health = clamp(S.st.health - drain);
  S.st.happy = clamp(S.st.happy + (55 - S.st.happy) * 0.12);
  if (S.age >= 18){ S.st.smarts = clamp(S.st.smarts + (55 - S.st.smarts) * 0.04); S.st.social = clamp(S.st.social + (55 - S.st.social) * 0.07); }
  if (S.partner){ S.partner.love = clamp(S.partner.love - 1 + (S.st.happy > 60 ? 1 : 0)); }
  if (S.money < 0){ S.st.happy = clamp(S.st.happy - 4); lines.push('⚠️ 存款見底，欠了一屁股債，心情很差'); }
  if (S.st.health <= 5){
    S.st.health = 30; S.money -= 150000; S.flags.hospital = (S.flags.hospital || 0) + 1;
    lines.push('🏥 身體撐不住住院了一陣子 -15萬，醫生說要好好照顧自己');
    addMem(`${S.year}年住院，第一次覺得健康比什麼都重要。`, 3);
  }
  return lines;
}
function endYear(){
  progress();
  if (S.cur.items.some(x => !x.done)) return;
  const lines = yearEconomy();
  S.diary.push({y:S.year, age:S.age, items:S.cur.items.map(it => it.title + (it.chosen ? `（${it.chosen}）` : ''))});
  S.nw.push([S.year, netWorth()]);
  S.cur.summary = lines;
  S.year++; S.age++;
  if (!S.future && S.age > END_AGE){
    S.phase = 'end'; S.cur = null;
    if (!S.flags) S.flags = {};
    if (!S.flags.countedFinish){ S.flags.countedFinish = 1; if (typeof gcEvent === 'function') gcEvent('event/finish','finish'); }
    save(); render(); window.scrollTo(0,0); return;
  }
  if (S.future && (S.age > S.maxAge || S.st.health <= 0)){ S.phase = 'over'; S.cur = null; save(); render(); window.scrollTo(0,0); return; }
  S.lastSummary = {y:S.year-1, lines};
  startYear();
  window.scrollTo(0,0);
}

/* ---------- 角色建立 ---------- */
let draft = null;
function drawDraft(keepGender){
  const gender = keepGender && draft ? draft.gender : (chance(0.5) ? 'M' : 'F');
  const bpk = pick(Object.keys(BIRTHPLACES));
  const fams = Object.keys(FAMILIES).filter(k => !FAMILIES[k].bp || FAMILIES[k].bp.includes(bpk));
  const famk = bpk === 'juancun' && chance(0.6) ? 'military' : pick(fams);
  const sur = pick(SURNAMES), giv = pick((IS_FAMILY ? GIVEN_1956 : GIVEN)[gender]);
  draft = {gender, bp:bpk, fam:famk, sur, given:giv, rolls:(draft ? draft.rolls : 0)};
}
function newGame(){
  const d = draft, bp = BIRTHPLACES[d.bp], fam = FAMILIES[d.fam];
  const name = (d.customName || (d.sur + d.given));
  const given = (d.customName ? d.customName.slice(-2) : d.given);
  if (IS_FAMILY){
    S = {
      ver:1, route:'family', name, given, gender:d.gender, bp:d.bp, fam:d.fam,
      wealth:fam.wealth, year:1980, age:24,
      st:{health:rnd(66,86), happy:rnd(58,76), smarts:rnd(42,68), social:rnd(44,70)},
      money:0, stock:0, house:null, parents:70, partner:null, exes:0, kids:[],
      stage:'seek', edu:'', school:'', uni:'', career:'', salary:0, perf:1, workYears:0,
      flags:{indep:1}, seen:{}, mem:[], diary:[], nw:[], cur:null, phase:'play', future:false, maxAge:0
    };
    applyFx(bp.fx); applyFx(fam.fx);
    S.money = [80000, 220000, 450000, 900000][S.wealth];
    const sg = d.gender === 'M' ? 'F' : 'M';
    const sn = pick(GIVEN_1956[sg]);
    S.partner = {name: pick(SURNAMES)+sn, nick:sn, gender:sg, love:rnd(72,90), married:true, wed:1980};
    const kg = chance(0.5) ? 'M' : 'F';
    S.kids = [{name: pick(GIVEN[kg]), gender:kg, born:1980}];
  } else {
  S = {
    ver:1, name, given, gender:d.gender, bp:d.bp, fam:d.fam,
    wealth:fam.wealth, year:1980, age:0,
    st:{health:rnd(60,78), happy:rnd(55,70), smarts:rnd(36,56), social:rnd(40,58)},
    money:0, stock:0, house:null, parents:72, partner:null, exes:0, kids:[],
    stage:'child', edu:'', school:'', uni:'', career:'', salary:0, perf:1, workYears:0,
    flags:{homeParents:1}, seen:{}, mem:[], diary:[], nw:[], cur:null, phase:'play', future:false, maxAge:0
  };
  applyFx(bp.fx); applyFx(fam.fx);
  S.money = [0, 20000, 60000, 150000][S.wealth]; // 爸媽幫你存的「紅包錢」
  }
  let rec = (typeof getAB === 'function') ? getAB() : null;
  const replaying = !!(rec && rec.started);
  if (typeof markABStarted === 'function') rec = markABStarted();
  if (typeof Track !== 'undefined'){ if (replaying) Track.replay(); else Track.start(); }
  if (typeof gcCountStart === 'function') gcCountStart();
  else if (typeof gcEvent === 'function') gcEvent('event/start','start');
  startYear();
}

/* ---------- 結局 ---------- */
function computeEnding(){
  const nw = netWorth();
  const st = S.st;
  const cands = [];
  const add = (t, sc, d) => cands.push({t, sc, d});
  add('1980年的平凡英雄', 30, '沒有驚天動地，但每一年都認真活過。');
  if (nw >= 30000000) add('人生勝利組・財富自由', 60 + nw/1e6, '存款數字多到要用「千萬」來算。');
  if (S.career === 'tech') add(nw >= 15000000 ? '護國神山爆肝戰士' : '竹科工程師', 55, '從分紅配股到 AI 熱潮，青春都獻給了晶圓。');
  if (S.career === 'civil') add('鐵飯碗守護者', 50, '穩定就是幸福，年金改革也撐過來了。');
  if (S.career === 'biz' && nw >= 8000000) add('白手起家頭家', 62, '從一間小店做到有自己的招牌。');
  if (S.career === 'biz' && nw < 8000000) add('越挫越勇創業魂', 48, '倒過、賠過，還是愛當老闆。');
  if (S.career === 'china') add('台商一代', 52, '在對岸打拚過的青春，有說不完的故事。');
  else if (S.flags.wasChina) add('台商一代', 40, '在對岸打拚過的青春，有說不完的故事。');
  if (S.career === 'service') add('服務業的微笑天使', 45, '奧客見多了，笑容依然專業。');
  if (S.career === 'trad') add('中小企業的鐵螺絲', 45, '台灣經濟的骨幹，就是你這種默默打拚的人。');
  if (S.career === 'techop') add('科技廠輪班鐵人', 45, '做四休二、日夜顛倒，撐起了護國神山的產線。');
  if (S.career === 'family') add('家業傳承人', 46, '爸媽打下的基礎，在你手上繼續發光。');
  if (S.career === 'free') add('自由接案斜槓族', 45, '不打卡的人生，自由但也自律。');
  if (S.career === 'abroad') add('海外遊子', 52, '在地球另一端，想念鹽酥雞跟珍奶。');
  if (S.career === 'foreign') add('外商菁英', 47, '英文簡報信手拈來，但最想念的還是巷口的滷肉飯。');
  if (st.happy >= 80 && nw < 5000000) add('小確幸達人', 52, '錢不多，但笑容很多。');
  if (st.happy >= 88) add('快樂至上主義者', 50, '你的快樂指數讓同學都羨慕。');
  if (st.social >= 88) add('人脈王・喜帖收集家', 50, '你的 LINE 群組多到要分資料夾。');
  if (st.smarts >= 88) add('學霸永遠是學霸', 51, '從聯考到中年，腦袋一直很靈光。');
  if (st.health >= 75) add(S.gender === 'M' ? '凍齡男神' : '凍齡女神', 50, IS_FAMILY ? '七十歲還能自己去市場買菜，鄰居都要討教保養方法。' : '46歲看起來像36歲，同學會被追問保養祕訣。');
  if (IS_FAMILY && S.stage === 'retired') add('終於能歇一歇', 48, '退休以後，時間開始屬於自己和家人。');
  if (IS_FAMILY && S.flags.htnMeds) add('把身體當功課在做的人', 47, '該量血壓就量，該回診就回診，日子反而比較穩。');
  if (IS_FAMILY && S.flags.exercise && st.health >= 60) add('公園裡的常客', 44, '散步、甩手、曬太陽，你比以前更認識自己的身體。');
  if (IS_FAMILY && S.kids.some(k => k.child)) add('阿公阿嬤實習合格', 52, '孫子一喊，比什麼都有勁。');
  if (IS_FAMILY && S.stage === 'work' && S.age >= 65) add('還在戰場上的七十歲', 50, '別人問你怎麼還在忙，你說動手才踏實。');
  if (kidCount() >= 3) add('爸媽界扛霸子', 60, '三個孩子，家裡永遠熱鬧。');
  else if (kidCount() >= 1) add(S.gender === 'M' ? '超級奶爸' : '超級媽媽', 44, '孩子是你這輩子最驕傲的作品。');
  if (!S.partner && !S.flags.divorced) add('自由自在單身貴族', 46, '一個人吃飯、旅行、追劇，自在得很。');
  if (S.flags.divorced) add('重新出發的勇者', 45, '經歷過分開，才更懂得自己要什麼。');
  if (S.money < -500000) add('還在跟債務拔河', 57, '人生還長，翻身的機會還有。');
  else if (S.money < 0) add('還在跟債務拔河', 43, '人生還長，翻身的機會還有。');
  if (S.flags.volunteer921 && S.flags.shovel) add('熱血志工魂', 47, '921和光復鄉都有你的身影，哪裡需要你就出現在哪裡。');
  else if (S.flags.volunteer921 || S.flags.shovel) add('熱血志工魂', 41, '哪裡需要你，你就出現在哪裡。');
  cands.sort((a,b) => b.sc - a.sc);
  const main = cands[0];
  const badges = cands.slice(1, 4).map(c => c.t);
  // 關鍵回憶：先從每個人生階段（童年／青春／青年／中年）各挑權重最高的一則，再依權重補滿五則
  const mems = [...S.mem].sort((a,b) => b.w - a.w || Math.random() - 0.5);
  const bands = IS_FAMILY ? [[24,35],[36,50],[51,60],[61,200]] : [[0,12],[13,22],[23,34],[35,200]];
  const chosen = [];
  for (const [lo,hi] of bands){ const m = mems.find(x => x.age >= lo && x.age <= hi); if (m) chosen.push(m); }
  for (const m of mems){ if (chosen.length >= 5) break; if (!chosen.includes(m)) chosen.push(m); }
  chosen.sort((a,b) => a.y - b.y);
  return {main, badges, mems:chosen, nw};
}
function lifeSummaryText(){
  const parts = [];
  parts.push(IS_FAMILY
    ? `${S.name}，1956年前後生於${BIRTHPLACES[S.bp].name}，${FAMILIES[S.fam].name}出身，1980年二十四歲成家。`
    : `${S.name}，1980年生於${BIRTHPLACES[S.bp].name}，${FAMILIES[S.fam].name}出身。`);
  if (S.school) parts.push(`高中讀${S.school}${S.uni ? `，後來進了${S.uni}` : ''}。`);
  else if (S.uni) parts.push(`後來進了${S.uni}。`);
  if (S.gender === 'M' && S.flags.served) parts.push(S.flags.altService ? '服過替代役。' : S.flags.kinmen ? '抽到「金馬獎」，在外島當過兵。' : '當過兵，饅頭數完也退伍了。');
  if (S.stage === 'retired') parts.push(S.career && CAREERS[S.career] ? `已經從「${CAREERS[S.career].name}」的崗位上退休。` : '已經退休，過自己的日子。');
  else if (S.career) parts.push(`現在是${CAREERS[S.career].name}。`);
  if (married()) parts.push(`和${S.partner.nick}結婚${S.year - (S.partner.wed || S.year)}年${kidCount() ? `，有${kidCount()}個孩子（${S.kids.map(k => k.name).join('、')}）` : ''}。`);
  else if (S.partner) parts.push(`和${S.partner.nick}交往中。`);
  else parts.push('目前單身，自在過日子。');
  if (S.house) parts.push(`名下有一間房子，市值約${fmtMoney(S.house.value)}${S.house.loan > 0 ? `，房貸還剩${fmtMoney(S.house.loan)}` : '，房貸已繳清'}。`);
  return parts.join('');
}

/* ---------- 存檔 ---------- */
function save(){ try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch(e){} }
function load(){
  try {
    for (const k of SAVE_KEYS){
      const t = localStorage.getItem(k);
      if (!t) continue;
      const s = JSON.parse(t);
      if (s && s.ver === 1){
        if (k !== SAVE_KEY){ try { localStorage.setItem(SAVE_KEY, t); } catch(e){} }
        return s;
      }
    }
    return null;
  } catch(e){ return null; }
}
function clearSave(){ try { SAVE_KEYS.forEach(k => localStorage.removeItem(k)); } catch(e){} }
function prefs(){
  for (const k of PREF_KEYS){
    try {
      const t = localStorage.getItem(k);
      if (t){ const o = JSON.parse(t); if (o && typeof o === 'object') return o; }
    } catch(e){}
  }
  return {};
}
function setPref(k, v){ const p = prefs(); p[k] = v; try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch(e){} }

/* ---------- 未來模式 ---------- */
function startFuture(){
  S.future = true; S.phase = 'play'; S.maxAge = rnd(78, 92);
  addMem('46歲那年決定：人生下半場，繼續精彩。', 2);
  startYear(); window.scrollTo(0,0);
}

if (typeof module !== 'undefined') module.exports = {};
