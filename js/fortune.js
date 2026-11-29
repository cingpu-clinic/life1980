/* 1980 廟口籤：搖籤筒、文鳥叼籤、顯示結果。網址 #n=23 直接顯示那一支，不重抽也不計數。 */
'use strict';
(function(){
  const $ = id => document.getElementById(id);
  const CN = ['零','一','二','三','四','五','六','七','八','九'];
  function cnNum(n){
    if (n < 10) return CN[n];
    if (n === 10) return '十';
    if (n < 20) return '十' + CN[n % 10];
    const t = Math.floor(n / 10), o = n % 10;
    return CN[t] + '十' + (o ? CN[o] : '');
  }
  const GRADE = {
    '上': { label:'上籤', cls:'up',  note:'好運氣，收下吧' },
    '中': { label:'中籤', cls:'mid', note:'平平穩穩，剛剛好' },
    '下': { label:'下籤', cls:'low', note:'慢一點，也是一種走法' }
  };
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let busy = false;

  function readHash(){
    const m = /[#&?]n=(\d{1,2})(?:&|$)/.exec(location.hash || '');
    if (!m) return 0;
    const n = parseInt(m[1], 10);
    return n >= 1 && n <= 60 ? n : 0;
  }
  function randomInt(max){
    try {
      const a = new Uint32Array(1); crypto.getRandomValues(a);
      return a[0] % max;
    } catch(e){ return Math.floor(Math.random() * max); }
  }
  function pickNumber(){
    const skip = (typeof FORTUNE_SKIP_DRAW !== 'undefined' && FORTUNE_SKIP_DRAW) || [];
    const pool = [];
    for (let i = 1; i <= 60; i++) if (skip.indexOf(i) < 0) pool.push(i);
    if (!pool.length) for (let i = 1; i <= 60; i++) pool.push(i);
    return pool[randomInt(pool.length)];
  }
  function shareUrl(n){
    const u = new URL(location.href);
    u.hash = 'n=' + n; u.search = '';
    return u.toString();
  }
  function show(n){
    const f = FORTUNE_DATA[n - 1];
    const g = GRADE[f.g];
    $('slipNo').textContent = '第' + cnNum(n) + '籤';
    $('slipGz').textContent = f.gz + '籤';
    const ge = $('slipGrade'); ge.textContent = g.label; ge.className = 'grade ' + g.cls;
    $('gradeNote').textContent = g.note;
    const poem = $('poem'); poem.textContent = '';
    f.p.forEach(line => { const p = document.createElement('p'); p.textContent = line; poem.appendChild(p); });
    const st = $('story');
    if (f.s){ st.hidden = false; st.textContent = '籤頭故事：' + f.s; } else { st.hidden = true; st.textContent = ''; }
    $('jie').textContent = f.j;
    $('idle').hidden = true;
    const r = $('result'); r.hidden = false;
    const slip = $('slip'); slip.classList.remove('fade'); void slip.offsetWidth; slip.classList.add('fade');
    document.title = '第' + cnNum(n) + '籤・' + g.label + '｜1980 廟口籤';
    window.scrollTo(0, 0);
    shareBtn().dataset.n = String(n);
  }
  function shareBtn(){ return $('shareBtn'); }
  function showIdle(){
    $('result').hidden = true; $('idle').hidden = false;
    const st = $('stage'); st.classList.remove('shaking', 'picked');
    $('drawBtn').disabled = false; busy = false;
    document.title = '1980 廟口籤｜1980重來一次';
    try { history.replaceState(null, '', location.pathname + location.search); } catch(e){}
  }
  function draw(){
    if (busy) return; busy = true;
    $('drawBtn').disabled = true;
    const n = pickNumber();
    const st = $('stage');
    const finish = function(){
      try { history.replaceState(null, '', location.pathname + location.search + '#n=' + n); } catch(e){ location.hash = 'n=' + n; }
      if (typeof gcFortuneDraw === 'function') gcFortuneDraw();
      show(n); busy = false;
    };
    if (reduce){ setTimeout(finish, 200); return; }
    st.classList.add('shaking');
    setTimeout(function(){ st.classList.add('picked'); }, 1550);
    setTimeout(finish, 2250);
  }
  async function share(){
    const n = parseInt(shareBtn().dataset.n, 10); if (!n) return;
    const f = FORTUNE_DATA[n - 1];
    const url = shareUrl(n);
    const text = '【1980 廟口籤】第' + cnNum(n) + '籤・' + GRADE[f.g].label + '\n' + f.p.slice(0, 2).join('，') + '…\n' + url + '\n#1980重來一次 #1980模擬器';
    try { if (navigator.share){ await navigator.share({ title:'1980 廟口籤', text:text }); return; } } catch(e){ if (e && e.name === 'AbortError') return; }
    try {
      await navigator.clipboard.writeText(text);
      shareBtn().textContent = '已複製，貼給朋友吧';
    } catch(e){
      window.prompt('複製這段文字分享：', text);
    }
    setTimeout(function(){ shareBtn().textContent = '分享這支籤'; }, 2400);
  }
  $('drawBtn').addEventListener('click', draw);
  $('againBtn').addEventListener('click', function(){ showIdle(); draw(); });
  $('shareBtn').addEventListener('click', share);
  window.addEventListener('hashchange', function(){ const n = readHash(); if (n) show(n); });
  const first = readHash();
  if (first) show(first);
})();
