// 純 Node 模擬：不開瀏覽器，快速跑大量人生檢查平衡與錯誤
const fs = require('fs'), path = require('path');
global.window = { addEventListener(){}, scrollTo(){} };
global.document = {}; const store = {};
global.localStorage = { getItem:k => store[k] || null, setItem:(k,v) => store[k] = v, removeItem:k => delete store[k] };
const src = ['data','game','events-core','events-history','events-life'].map(f => fs.readFileSync(path.join(__dirname,'../js/'+f+'.js'),'utf8')).join('\n');
const N = +(process.env.N || 300);
global.BAD = /\{\w+\}|undefined|NaN|null|\[object/;
const code = src + `
;function render(){}
indexEvents();
const out = []; const errs = []; const origErr = console.error; console.error = (...a) => errs.push(a.join(' '));
const seenAll = new Set();
for (let i = 0; i < ${N}; i++){
  draft = null; drawDraft(); newGame();
  let guard = 0;
  while (S.phase === 'play' && guard++ < 3000){
    const it = progress();
    if (it){ const o = it.opts[Math.floor(Math.random() * it.opts.length)]; choose(o.i); }
    else { for (const x of S.cur.items){ const t = [x.title, x.tx, x.res, x.chosen, ...(x.opts||[]).map(o=>o.t)].join('|'); if (BAD.test(t)) errs.push('BADTEXT ' + x.id + ': ' + t.slice(0,200)); } endYear(); }
    if (S.phase === 'end' && process.env.FUT === '1' && !S.future){ startFuture(); }
  }
  Object.keys(S.seen).forEach(k => seenAll.add(k));
  const E = computeEnding();
  out.push({career:S.career, stage:S.stage, edu:S.edu, married:married(), kids:S.kids.length, house:!!S.house, nw:netWorth(), money:S.money, title:E.main.t, st:S.st, served:S.gender==='M'?!!S.flags.served:null, partner:!!S.partner});
}
console.error = origErr;
const cnt = f => { const m = {}; out.forEach(o => { const k = f(o); m[k] = (m[k]||0)+1; }); return m; };
const med = a => { a = a.slice().sort((x,y)=>x-y); return a[Math.floor(a.length/2)]; };
console.log('runs', out.length);
console.log('stage', cnt(o => o.stage));
console.log('career', cnt(o => o.career));
console.log('edu', cnt(o => o.edu));
console.log('married', cnt(o => o.married), 'partner', cnt(o=>o.partner), 'kids', cnt(o => o.kids), 'house', cnt(o => o.house));
console.log('males served', cnt(o => o.served));
console.log('median nw(萬)', Math.round(med(out.map(o=>o.nw))/1e4), 'p10', Math.round(out.map(o=>o.nw).sort((a,b)=>a-b)[Math.floor(out.length*0.1)]/1e4), 'p90', Math.round(out.map(o=>o.nw).sort((a,b)=>a-b)[Math.floor(out.length*0.9)]/1e4));
console.log('titles', cnt(o => o.title));
['health','happy','smarts','social'].forEach(k => console.log(k, 'median', med(out.map(o=>o.st[k]))));
const never = EVENTS.filter(e => !seenAll.has(e.id)).map(e => e.id);
console.log('never triggered', never.length, never.join(','));
console.log('errors', errs.length, errs.slice(0,10).join('\\n'));
`;
eval(code);
