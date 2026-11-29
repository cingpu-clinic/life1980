/* 1980重來一次 — 畫面 */
'use strict';

function isFamily(){ return (typeof window !== 'undefined' && window.PREVIEW_ROUTE === 'family') || !!(S && S.route === 'family'); }
function bar(label, v, cls){
  return `<div class="stat ${cls}"><span class="sl">${label}</span><span class="sb"><i style="width:${v}%"></i></span><span class="sv">${v}</span></div>`;
}
function statsHeader(){
  const rel = [];
  rel.push(`👨‍👩‍👧 親子 ${S.parents}`);
  if (S.partner) rel.push(`${married() ? '💍' : '💕'} ${esc(S.partner.nick)} ${S.partner.love}`);
  if (S.kids.length) rel.push(`👶 ${S.kids.map(k => esc(k.name)).join('、')}`);
  return `<header class="hud">
    <div class="hud-top"><b class="who">${esc(S.name)}</b><span class="age">${S.age} 歲</span><span class="money" title="存款">💰 ${fmtMoney(S.money)}</span></div>
    <div class="stats">${bar('健康', S.st.health, 'h')}${bar('快樂', S.st.happy, 'p')}${bar('智力', S.st.smarts, 's')}${bar('人脈', S.st.social, 'c')}</div>
    <div class="rel">${rel.join('<span class="dot">・</span>')}${S.stock > 0 ? `<span class="dot">・</span>📈 股票 ${fmtMoney(S.stock)}` : ''}${S.house ? `<span class="dot">・</span>🏠 ${fmtMoney(S.house.value)}` : ''}</div>
  </header>`;
}
function calendar(){
  const info = YEARINFO[S.year];
  const fut = S.future;
  return `<section class="cal ${fut ? 'future' : ''}">
    <div class="cal-rings"><i></i><i></i></div>
    <div class="cal-roc">${fut ? '未來想像・' : ''}民國 ${roc(S.year)} 年</div>
    <div class="cal-year">${S.year}</div>
    <div class="cal-age">${esc(S.name)} ・ ${S.age} 歲 ${stageLabel()}</div>
    ${info ? `<div class="cal-info"><p>📰 ${esc(info.fad)}</p><p class="small">基本工資 ${minWage(S.year).toLocaleString()} 元／月 ・ 便當 ${info.bento}</p></div>` : `<div class="cal-info"><p class="small">基本工資（遊戲推估）${minWage(S.year).toLocaleString()} 元／月</p></div>`}
  </section>`;
}
function stageLabel(){
  const m = {child:'', student:'・學生', army:'・阿兵哥', work:'・' + (CAREERS[S.career] ? CAREERS[S.career].name : '上班族'), seek:'・找工作中', abroad:'・海外留學', jobless:'・待業中', retired:'・已退休'};
  if (S.stage === 'child') return S.age < 6 ? '・小屁孩' : S.age < 12 ? '・國小生' : S.age < 15 ? '・國中生' : '';
  return m[S.stage] || '';
}
function chips(delta){
  if (!delta || !delta.length) return '';
  return `<div class="chips">${delta.map(([l,d,t]) => `<span class="chip ${d > 0 ? 'up' : 'down'}">${l} ${t}</span>`).join('')}</div>`;
}
function itemCard(it, active){
  if (it.k === 'slice'){
    const kindLabel = '<span class="tag slice">時間切片</span>';
    let body = `<h3>${esc(it.title)}</h3><p class="tx">${esc(it.tx).replace(/\n/g,'<br>')}</p>`;
    if (it.done){
      body += `<p class="picked">👉 ${esc(it.chosen || '已看過這一題')}</p>`;
    } else if (active){
      body += `<div class="opts">
        <button type="button" class="opt slice-open">打開這一題，傳給家人</button>
        <button type="button" class="opt slice-skip">這題先跳過</button>
      </div>`;
    }
    return `<article class="card k-slice ${it.done ? 'done' : ''} ${active ? 'active' : ''}">${kindLabel}${body}</article>`;
  }
  const kindLabel = it.k === 'hist' ? '<span class="tag news">📺 新聞快報</span>' : it.k === 'must' ? '<span class="tag must">人生大事</span>' : '<span class="tag">生活點滴</span>';
  let body = `<h3>${esc(it.title)}</h3><p class="tx">${esc(it.tx).replace(/\n/g,'<br>')}</p>`;
  if (it.done){
    if (it.chosen) body += `<p class="picked">👉 ${esc(it.chosen)}</p>`;
    if (it.res) body += `<p class="res">${esc(it.res).replace(/\n/g,'<br>')}</p>`;
    body += chips(it.delta);
  } else if (active && it.opts){
    body += `<div class="opts">${it.opts.map(o => `<button class="opt" data-ci="${o.i}">${esc(o.t)}${o.hint ? `<small>${esc(o.hint)}</small>` : ''}</button>`).join('')}</div>`;
  }
  return `<article class="card k-${it.k} ${it.done ? 'done' : ''} ${active ? 'active' : ''}">${kindLabel}${body}</article>`;
}
function renderGame(scrollToActive){
  progress();
  const items = S.cur.items;
  const active = items.find(x => !x.done);
  let feed = '';
  for (const it of items){
    if (!it.done && it !== active) break;
    feed += itemCard(it, it === active);
  }
  const last = S.lastSummary && S.lastSummary.y === S.year - 1 ? `<details class="last"><summary>📋 ${S.lastSummary.y} 年結算</summary><ul>${S.lastSummary.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul></details>` : '';
  const nextLabel = !S.future && S.age === END_AGE ? '走完 2026 年，看看人生總結 →' : `過完 ${S.year} 年 →`;
  const next = active ? '' : `<button id="next" class="big">${nextLabel}</button>`;
  $('#app').innerHTML = statsHeader() + `<main class="play">${calendar()}${last}<div id="feed">${feed}</div>${next}</main>` + toolbar();
  bindToolbar();
  const open = document.querySelector('.slice-open');
  if (open) open.onclick = () => {
    const it = S.cur && S.cur.items.find(x => !x.done && x.k === 'slice');
    if (it && window.Slices) Slices.openFromGame(it.sliceId);
  };
  const sk = document.querySelector('.slice-skip');
  if (sk) sk.onclick = () => {
    const it = S.cur && S.cur.items.find(x => !x.done && x.k === 'slice');
    if (it){ it.done = true; it.chosen = '這題先跳過'; if (S.flags) S.flags['slice_'+it.sliceId] = 1; save(); render(true); }
  };
  document.querySelectorAll('.opt').forEach(b => {
    if (b.classList.contains('slice-open') || b.classList.contains('slice-skip')) return;
    b.onclick = () => choose(+b.dataset.ci);
  });
  const n = $('#next'); if (n) n.onclick = endYear;
  if (window.Voice && Voice.bar){
    const cal = document.querySelector('.cal');
    if (cal && !document.getElementById('voicebar')) cal.insertAdjacentHTML('afterend', Voice.bar());
    const parts = [document.querySelector('.cal-year') && (S.year+'年'), document.querySelector('.card.active h3') && document.querySelector('.card.active h3').textContent, document.querySelector('.card.active .tx') && document.querySelector('.card.active .tx').textContent].filter(Boolean);
    Voice.bind(document.getElementById('app'), parts);
  }
  if (scrollToActive){
    const el = document.querySelector('.card.active') || n || document.querySelector('.card.done:last-of-type');
    if (el && el.scrollIntoView) el.scrollIntoView({behavior:'smooth', block:'center'});
  }
}
function toolbar(){
  return `<nav class="toolbar"><button data-act="diary">📖 人生日記</button><button data-act="font">🔠 字體</button><button data-act="menu">🏠 選單</button></nav>`;
}
function bindToolbar(){
  document.querySelectorAll('.toolbar button').forEach(b => b.onclick = () => {
    const a = b.dataset.act;
    if (a === 'diary') showDiary();
    if (a === 'font') cycleFont();
    if (a === 'menu') { if (confirm('回到首頁？（進度已自動存檔）')) { renderTitle(); } }
  });
}
function cycleFont(){
  const sizes = ['', 'fs-l', 'fs-xl'];
  const cur = prefs().font || '';
  const nx = sizes[(sizes.indexOf(cur) + 1) % sizes.length];
  setPref('font', nx); applyFont();
}
function applyFont(){ document.documentElement.className = prefs().font || ''; }
function showDiary(){
  const rows = S.diary.slice().reverse().map(d => `<li><b>${d.y}（${d.age}歲）</b>${d.items.map(esc).join('、')}</li>`).join('') || '<li>還沒有日記，先過完第一年吧！</li>';
  const mems = S.mem.map(m => `<li><b>${m.y}</b> ${esc(m.t)}</li>`).join('') || '<li>還沒有特別的回憶。</li>';
  modal(`<h2>📖 人生日記</h2><h3>珍藏回憶</h3><ul class="diary">${mems}</ul><h3>逐年紀錄</h3><ul class="diary">${rows}</ul>`);
}
function modal(html){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="sheet">${html}<button class="big close">關閉</button></div>`;
  m.onclick = e => { if (e.target === m || e.target.classList.contains('close')) m.remove(); };
  document.body.appendChild(m);
}

/* ---------- 首頁與角色建立 ---------- */
function renderTitle(){
  const saved = load();
  const home = window.PREVIEW_HOME || '../';
  const fam = isFamily() || (typeof window !== 'undefined' && window.PREVIEW_ROUTE === 'family');
  const title = fam ? '1980剛成家' : '1980剛出生';
  const lead = fam ? '從 24 歲開始，把剛成家以後的這段路再走一次，一直到 70 歲。' : '從 0 歲開始，把這四十六年再走一次。';
  $('#app').innerHTML = `<main class="title route-enter">
    <a class="back-home" href="${home}">← 回首頁</a>
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    ${fam ? '<p class="hint">遊戲中的健康情節是虛構的，不能代替就醫。若身體不適，請尋求醫療協助。</p>' : ''}
    ${saved ? `<button id="cont" class="big">繼續上次的人生（${esc(saved.name)}・${saved.phase === 'play' ? saved.age + '歲' : '已完結'}）</button>` : ''}
    <button id="new" class="big ${saved ? 'ghost' : ''}">開始新的人生</button>
  </main>`;
  if (saved) $('#cont').onclick = () => { S = saved; render(true); };
  $('#new').onclick = () => { if (saved && !confirm('開始新的「'+title+'」會覆蓋舊存檔，確定嗎？')) return; draft = null; drawDraft(); renderCreate(); };
}

function renderCreate(){
  const d = draft, bp = BIRTHPLACES[d.bp], fam = FAMILIES[d.fam];
  const bpOpts = Object.entries(BIRTHPLACES).map(([k,v]) => `<option value="${k}" ${k === d.bp ? 'selected' : ''}>${v.name}</option>`).join('');
  const famOpts = Object.entries(FAMILIES).filter(([k,v]) => !v.bp || v.bp.includes(d.bp)).map(([k,v]) => `<option value="${k}" ${k === d.fam ? 'selected' : ''}>${v.name}</option>`).join('');
  $('#app').innerHTML = `<main class="create">
    <h2>📝 ${isFamily() || window.PREVIEW_ROUTE==='family' ? '成家登記' : '出生登記'}</h2>
    <p class="lead small">${isFamily() || window.PREVIEW_ROUTE==='family' ? '命運抽籤決定你的出身。1980 年你二十四歲，剛成家，第一個孩子也在這年出生。' : '命運抽籤決定你的起點，也可以自己挑。'}</p>
    <div class="form">
      <label>性別</label>
      <div class="seg"><button data-g="M" class="${d.gender === 'M' ? 'on' : ''}">👦 男生</button><button data-g="F" class="${d.gender === 'F' ? 'on' : ''}">👧 女生</button></div>
      <label for="nm">名字</label>
      <input id="nm" maxlength="6" value="${esc(d.customName || (d.sur + d.given))}">
      <p class="hint">${isFamily() || window.PREVIEW_ROUTE==='family' ? '1950 年代常見的名字：男生「志明、文雄、建國」，女生「淑芬、美惠、秀英」' : '1980年最常見的名字：男生「家豪、志明、俊傑」，女生「怡君、雅婷、淑芬」'}</p>
      <label for="bp">出生地</label>
      <select id="bp">${bpOpts}</select>
      <p class="desc">${esc(bp.desc)}</p>
      <label for="fam">家庭背景</label>
      <select id="fam">${famOpts}</select>
      <p class="desc">${esc(fam.desc)}（家境：${['清苦','小康','小康','優渥'][fam.wealth]}）</p>
    </div>
    <button id="reroll" class="big ghost">🎲 命運重抽</button>
    ${isFamily() || window.PREVIEW_ROUTE==='family' ? '<p class="hint">遊戲中的健康情節是虛構的，不能代替就醫。若身體不適，請尋求醫療協助。</p>' : ''}
    <button id="go" class="big">${isFamily() || window.PREVIEW_ROUTE==='family' ? '成家立業！' : '呱呱落地！'}</button>
    <button id="back" class="link">← 回首頁</button>
  </main>`;
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { d.gender = b.dataset.g; if (!d.customName) d.given = pick(GIVEN[d.gender]); renderCreate(); });
  $('#nm').oninput = e => { const v = e.target.value.trim(); d.customName = v && v !== d.sur + d.given ? v : ''; };
  $('#bp').onchange = e => { d.bp = e.target.value; const f = FAMILIES[d.fam]; if (f.bp && !f.bp.includes(d.bp)) d.fam = 'shop'; renderCreate(); };
  $('#fam').onchange = e => { d.fam = e.target.value; renderCreate(); };
  $('#reroll').onclick = () => { const cn = d.customName; drawDraft(); draft.customName = cn; renderCreate(); };
  $('#go').onclick = () => { const v = $('#nm').value.trim(); if (v && v !== d.sur + d.given) d.customName = v; newGame(); };
  $('#back').onclick = renderTitle;
}

/* ---------- 結局 ---------- */
function sparkline(){
  const pts = S.nw.filter(p => p[0] <= 2026);
  if (pts.length < 2) return '';
  const vals = pts.map(p => p[1]); const mn = Math.min(0, ...vals), mx = Math.max(...vals, 1);
  const W = 300, H = 80;
  const path = pts.map((p,i) => `${(i/(pts.length-1)*W).toFixed(1)},${(H - (p[1]-mn)/(mx-mn)*H).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" class="spark" preserveAspectRatio="none"><polyline points="${path}" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><p class="small center">淨資產走勢 1980 → 2026（最高 ${fmtMoney(mx)}）</p>`;
}
function renderEnd(){
  const E = computeEnding(); S.ending = {title:E.main.t};
  save();
  const over = S.phase === 'over';
  if (!over && window.Slices && !S.flags.inviteShownB){
    const ab = (typeof getAB === 'function') ? getAB() : null;
    if (ab && ab.group === 'B'){
      S.flags.inviteShownB = 1; save();
      Slices.maybeInviteEnding(() => renderEnd());
      return;
    }
  }
  $('#app').innerHTML = `<main class="end">
    <div class="result" id="card">
      <div class="r-head"><span>${over ? '人生謝幕' : (isFamily() ? '七十歲的成績單' : '人生期中考成績單')}</span><span>民國${roc(over ? S.year - 1 : 2026)}年</span></div>
      <div class="r-name">${esc(S.name)} <small>${over ? `享壽 ${S.age - 1} 歲` : (isFamily() ? '70 歲' : '46 歲')}・${isFamily() ? '1956 年前後出生' : '1980年出生'}</small></div>
      <div class="r-title"><small>稱號</small>${esc(E.main.t)}</div>
      <p class="r-desc">${esc(E.main.d)}</p>
      ${E.badges.length ? `<div class="r-badges">${E.badges.map(b => `<span>${esc(b)}</span>`).join('')}</div>` : ''}
      <div class="r-stats">${bar('健康', S.st.health, 'h')}${bar('快樂', S.st.happy, 'p')}${bar('智力', S.st.smarts, 's')}${bar('人脈', S.st.social, 'c')}</div>
      <p class="r-nw">淨資產 <b>${fmtMoney(E.nw)}</b></p>
      <h4>人生總結</h4><p class="r-sum">${esc(lifeSummaryText())}</p>
      <h4>關鍵回憶</h4><ol class="r-mem">${E.mems.map(m => `<li><b>${m.y}・${m.age}歲</b> ${esc(m.t)}</li>`).join('')}</ol>
      ${over ? '' : sparkline()}
      <p class="r-foot">《1980重來一次》</p>
    </div>
    <button id="png" class="big">🖼️ 下載結果圖卡</button>
    <button id="share" class="big ghost">📤 分享／複製結果文字</button>
    ${over || isFamily() ? '' : '<button id="future" class="big ghost">🔮 繼續看「未來」（47歲以後・想像版）</button>'}
    <button id="diary" class="big ghost">📖 翻翻人生日記</button>
    <button id="again" class="big ghost">🔁 再活一次</button>
    <p class="fortune-end"><a href="${(window.PREVIEW_HOME || '../') + 'fortune/'}">抽一支籤</a><small>媽祖六十甲子籤・好玩的文化小遊戲</small></p>
  </main>`;
  $('#png').onclick = () => downloadCard(E);
  $('#share').onclick = () => shareText(E);
  if ($('#future')) $('#future').onclick = startFuture;
  $('#diary').onclick = showDiary;
  $('#again').onclick = () => { if (confirm('重新投胎？目前的人生會被覆蓋。')) { clearSave(); S = null; draft = null; drawDraft(); renderCreate(); } };
}
function shareTextBody(E){
  return `【1980重來一次】我是${S.name}，${S.phase === 'over' ? '走完了一生' : (isFamily() ? '活到70歲' : '活到46歲')}，得到稱號「${E.main.t}」！\n${lifeSummaryText()}\n關鍵回憶：\n${E.mems.slice(0,3).map(m => `・${m.y}年 ${m.t}`).join('\n')}\n#1980重來一次 ${isFamily() ? '#1980剛成家' : '#1980年出生'}${location.protocol.startsWith('http') ? '\n' + location.href.split('#')[0] : ''}`;
}
async function shareText(E){
  const t = shareTextBody(E);
  try { if (navigator.share) { await navigator.share({title:'1980重來一次', text:t}); return; } } catch(e){}
  try { await navigator.clipboard.writeText(t); alert('已複製結果文字，可以貼到 LINE 或臉書囉！'); }
  catch(e){ modal(`<h2>複製這段文字</h2><textarea class="copy" rows="10">${esc(t)}</textarea>`); }
}
function wrapText(ctx, text, x, y, maxW, lh, maxLines){
  let line = '', lines = 0;
  for (const ch of text){
    if (ctx.measureText(line + ch).width > maxW){ ctx.fillText(line, x, y); y += lh; line = ch; lines++; if (maxLines && lines >= maxLines){ return y; } }
    else line += ch;
  }
  if (line){ ctx.fillText(line, x, y); y += lh; }
  return y;
}
function drawCard(E){
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1500;
  const x = c.getContext('2d');
  const F = '"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif';
  x.fillStyle = '#f4ecd8'; x.fillRect(0,0,1080,1500);
  x.fillStyle = '#c0392b'; x.fillRect(0,0,1080,150);
  x.fillStyle = '#fff'; x.font = `bold 52px ${F}`; x.fillText('1980重來一次', 60, 95);
  x.font = `32px ${F}`; x.fillText(S.phase === 'over' ? '人生謝幕' : (isFamily() ? '七十歲的成績單・民國115年' : '人生期中考成績單・民國115年'), 600, 95);
  x.fillStyle = '#2c3e50'; x.font = `bold 72px ${F}`; x.fillText(S.name, 60, 260);
  x.font = `36px ${F}`; x.fillStyle = '#555'; x.fillText(S.phase === 'over' ? `享壽 ${S.age-1} 歲・1980年出生` : '46 歲・1980年出生', 60, 320);
  x.fillStyle = '#1f4e79'; x.fillRect(60, 360, 960, 150);
  x.fillStyle = '#ffd966'; x.font = `30px ${F}`; x.fillText('稱號', 90, 405);
  x.fillStyle = '#fff'; x.font = `bold 60px ${F}`; x.fillText(E.main.t, 90, 480);
  x.fillStyle = '#333'; x.font = `32px ${F}`;
  let y = wrapText(x, E.main.d, 60, 570, 960, 46, 2);
  const st = [['健康',S.st.health,'#27ae60'],['快樂',S.st.happy,'#e67e22'],['智力',S.st.smarts,'#2980b9'],['人脈',S.st.social,'#8e44ad']];
  y += 10;
  st.forEach(([l,v,col],i) => { const yy = y + i*52; x.fillStyle = '#333'; x.font = `30px ${F}`; x.fillText(l, 60, yy+28); x.fillStyle = '#ddd'; x.fillRect(150, yy+6, 760, 28); x.fillStyle = col; x.fillRect(150, yy+6, 7.6*v, 28); x.fillStyle = '#333'; x.fillText(String(v), 930, yy+30); });
  y += 4*52 + 30;
  x.font = `bold 36px ${F}`; x.fillStyle = '#c0392b'; x.fillText(`淨資產 ${fmtMoney(E.nw)}`, 60, y); y += 60;
  x.font = `28px ${F}`; x.fillStyle = '#333'; y = wrapText(x, lifeSummaryText(), 60, y, 960, 42, 5) + 10;
  x.font = `bold 34px ${F}`; x.fillStyle = '#1f4e79'; x.fillText('關鍵回憶', 60, y); y += 50;
  x.font = `28px ${F}`; x.fillStyle = '#333';
  for (const m of E.mems.slice(0,5)){ if (y > 1400) break; y = wrapText(x, `・${m.y}年 ${m.t}`, 60, y, 960, 40, 2); }
  x.fillStyle = '#c0392b'; x.fillRect(0, 1440, 1080, 60);
  x.fillStyle = '#fff'; x.font = `26px ${F}`; x.fillText('#1980重來一次  #1980年出生', 60, 1480);
  return c;
}
function downloadCard(E){
  try {
    const c = drawCard(E);
    const a = document.createElement('a'); a.download = `1980重來一次_${S.name}.png`; a.href = c.toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
  } catch(e){ alert('圖卡產生失敗，請改用截圖分享。'); }
}

function render(scroll){
  applyFont();
  if (!S) return renderTitle();
  if (S.phase === 'end' || S.phase === 'over') return renderEnd();
  if (!S.cur) startYear(); else renderGame(scroll);
}

window.addEventListener('DOMContentLoaded', () => {
  indexEvents(); applyFont();
  if (window.Voice && Voice.init) Voice.init();
  if (typeof Track !== 'undefined') Track.open();
  if (window.Slices && Slices.boot()) return;
  renderTitle();
});
