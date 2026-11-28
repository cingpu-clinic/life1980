const fs = require('fs'), path = require('path');
global.window = { addEventListener(){}, scrollTo(){} }; global.document = {}; const store = {};
global.localStorage = { getItem:k => store[k] || null, setItem:(k,v) => store[k] = v, removeItem:k => delete store[k] };
const src = ['data','game','events-core','events-history','events-life'].map(f => fs.readFileSync(path.join(__dirname,'../js/'+f+'.js'),'utf8')).join('\n');
eval(src + `;function render(){}; indexEvents();
let wedAges=[], babyCnt=0, babyYes=0, marriedN=0;
for (let i=0;i<300;i++){ draft=null; drawDraft(); newGame(); let g=0;
  while (S.phase==='play' && g++<3000){ const it=progress(); if (it){ const o=it.opts[Math.floor(Math.random()*it.opts.length)]; if (it.id==='r_baby'){babyCnt++; if(o.t==='生吧！')babyYes++;} choose(o.i);} else endYear(); }
  if (S.partner && S.partner.married){ marriedN++; wedAges.push(S.partner.wed-1980); }
}
wedAges.sort((a,b)=>a-b);
console.log('married',marriedN,'wed age median',wedAges[Math.floor(wedAges.length/2)],'babyEvents',babyCnt,'yes',babyYes);
`);
