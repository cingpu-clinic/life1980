// 純 Node 模擬 1980剛成家：200 次人生，檢查錯誤與壞字
const fs = require('fs'), path = require('path');
global.window = { PREVIEW_ROUTE:'family', addEventListener(){}, scrollTo(){} };
global.PREVIEW_ROUTE = 'family';
global.document = {};
const store = {};
global.localStorage = { getItem:k => store[k] || null, setItem:(k,v) => store[k] = v, removeItem:k => delete store[k] };
const root = path.join(__dirname, '../preview/js');
const src = ['data','game','events-family'].map(f => fs.readFileSync(path.join(root, f+'.js'),'utf8')).join('\n');
const N = +(process.env.N || 200);
global.BAD = /\{\w+\}|undefined|NaN|\[object Object\]/;
const code = src + `
;function render(){}
indexEvents();
const out = []; const errs = [];
const origErr = console.error; console.error = (...a) => errs.push(a.join(' '));
const origWarn = console.warn; console.warn = (...a) => { if (String(a[0]).includes('dup id')) errs.push(a.join(' ')); };
const seenAll = new Set();
const SECRET = /健康家庭聯絡簿|記一件健康近況|記一件近況|聯絡簿|69年次/;
for (let i = 0; i < ${N}; i++){
  try {
    draft = null; drawDraft(); newGame();
    if (S.age !== 24 || S.year !== 1980) errs.push('start state '+S.age+' '+S.year);
    if (!S.partner || !S.partner.married) errs.push('not married at start');
    if (!S.kids.length || S.kids[0].born !== 1980) errs.push('missing 1980 child');
    let guard = 0;
    while (S.phase === 'play' && guard++ < 4000){
      const it = progress();
      if (it){
        const t = [it.title, it.tx, ...(it.opts||[]).map(o=>o.t)].join('|');
        if (BAD.test(t)) errs.push('BADTEXT '+it.id+': '+t.slice(0,200));
        if (SECRET.test(t)) errs.push('SECRET '+it.id);
        const o = it.opts[Math.floor(Math.random() * it.opts.length)];
        choose(o.i);
      } else {
        for (const x of S.cur.items){
          const t = [x.title, x.tx, x.res, x.chosen, ...(x.opts||[]).map(o=>o.t)].join('|');
          if (BAD.test(t)) errs.push('BADTEXT '+x.id+': '+t.slice(0,200));
          if (SECRET.test(t)) errs.push('SECRET '+x.id);
        }
        endYear();
      }
    }
    if (S.phase !== 'end' && S.phase !== 'over') errs.push('did not finish, phase='+S.phase+' age='+S.age+' guard='+guard);
    if (S.age < 70) errs.push('ended early age='+S.age);
    Object.keys(S.seen).forEach(k => seenAll.add(k));
    const E = computeEnding();
    if (!E || !E.main || !E.main.t) errs.push('no ending title');
    if (SECRET.test((E.main.t||'')+(E.main.d||'')+lifeSummaryText())) errs.push('SECRET ending');
    out.push({career:S.career, stage:S.stage, married:married(), kids:S.kids.length, house:!!S.house, nw:netWorth(), title:E.main.t, st:Object.assign({},S.st), htn:!!S.flags.htn, htnMeds:!!S.flags.htnMeds, smoker:!!S.flags.smoker, retired:S.stage==='retired', seen:Object.keys(S.seen)});
  } catch(e){ errs.push('throw '+e.message); }
}
console.error = origErr; console.warn = origWarn;
const cnt = f => { const m = {}; out.forEach(o => { const k = f(o); m[k] = (m[k]||0)+1; }); return m; };
const med = a => { a = a.slice().sort((x,y)=>x-y); return a[Math.floor(a.length/2)] || 0; };
console.log('runs', out.length);
console.log('stage', cnt(o => o.stage));
console.log('career', cnt(o => o.career||'(none)'));
console.log('married', cnt(o => o.married), 'kids', cnt(o => o.kids), 'house', cnt(o => o.house), 'retired', cnt(o => o.retired), 'htn', cnt(o => o.htn), 'htnMeds', cnt(o => o.htnMeds));
console.log('median nw(萬)', Math.round(med(out.map(o=>o.nw))/1e4), 'p10', Math.round(out.map(o=>o.nw).sort((a,b)=>a-b)[Math.floor(out.length*0.1)]/1e4), 'p90', Math.round(out.map(o=>o.nw).sort((a,b)=>a-b)[Math.floor(out.length*0.9)]/1e4));
console.log('titles', cnt(o => o.title));
['health','happy','smarts','social'].forEach(k => console.log(k, 'median', med(out.map(o=>o.st[k]))));
const never = EVENTS.filter(e => !seenAll.has(e.id)).map(e => e.id);
console.log('never triggered', never.length, never.join(','));
console.log('errors', errs.length);
if (errs.length) console.log(errs.slice(0,25).join('\\n'));
if (errs.length) process.exit(1);
`;
eval(code);
