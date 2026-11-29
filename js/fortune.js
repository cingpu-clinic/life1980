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
  let curN = 0;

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
    curN = n;
    Listen.reset(n);
  }
  function shareBtn(){ return $('shareBtn'); }
  function showIdle(){
    Listen.stop(); curN = 0;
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

  /* ===== 念給我聽 =====
     國語：手機內建的語音（Web Speech API，zh-TW 優先），念「第N籤、上中下籤、籤詩、白話解籤」。
     台語：預先合成的 mp3（audio/taigi/NN.mp3），念「第N籤、上中下籤、台語白話解籤」；試用中，只有網址帶 ?tts=1 才顯示。
     兩個按鈕同時只會有一個在播，再按一次就停。不呼叫任何外部語音服務，也不計次。 */
  const Listen = (function(){
    const synth = ('speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function') ? window.speechSynthesis : null;
    let mode = '';          // '', 'zh', 'tw'
    let token = 0, audio = null, voice = null, n = 0;
    const btnZh = () => $('spkZh'), btnTw = () => $('spkTw');
    function flag(){
      try {
        const q = new URLSearchParams(location.search).get('tts');
        if (q === '1') sessionStorage.setItem('life1980_tts', '1');
        else if (q === '0') sessionStorage.removeItem('life1980_tts');
        return sessionStorage.getItem('life1980_tts') === '1';
      } catch(e){ return false; }
    }
    const trial = flag();
    function pickVoice(){
      if (!synth) return;
      const rank = v => {
        const id = v.lang + ' ' + v.name;
        if (/zh[-_]TW/i.test(v.lang) || /Taiwan|台灣|臺灣|Mei-Jia|Meijia|Hanhan|Yating|Hsiao|Ting-Ting|Tingting/i.test(id)) return 3;
        if (/^zh/i.test(v.lang) || /Chinese|中文/i.test(id)) return 2;
        return 0;
      };
      let best = null, br = 0;
      (synth.getVoices() || []).forEach(v => { const r = rank(v); if (r > br){ best = v; br = r; } });
      voice = best;
    }
    if (synth){ pickVoice(); try { synth.addEventListener('voiceschanged', pickVoice); } catch(e){} }
    function status(msg){ const s = $('listenStatus'); s.textContent = msg || ''; s.hidden = !msg; }
    function paint(){
      [['zh', btnZh(), '國語念給我聽'], ['tw', btnTw(), '台語念給我聽']].forEach(a => {
        const on = mode === a[0];
        a[1].classList.toggle('playing', on);
        a[1].setAttribute('aria-pressed', on ? 'true' : 'false');
        a[1].querySelector('.spk-tx').textContent = on ? '停止播放' : a[2];
        a[1].querySelector('.spk-ic').textContent = on ? '⏹' : '🔊';
      });
    }
    function stop(){
      token++; mode = '';
      if (synth){ try { synth.cancel(); } catch(e){} }
      if (audio){ try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch(e){} audio = null; }
      paint();
    }
    function zhParts(num){
      const f = FORTUNE_DATA[num - 1], g = GRADE[f.g];
      const parts = ['第' + cnNum(num) + '籤，' + g.label + '。'];
      parts.push(f.p[0] + '，' + f.p[1] + '。');
      parts.push(f.p[2] + '，' + f.p[3] + '。');
      parts.push('白話解籤。');
      (f.j.match(/[^。！？]+[。！？]?/g) || []).forEach(s => { s = s.trim(); if (s) parts.push(s); });
      return parts;
    }
    function playZh(){
      if (!synth) return;
      const my = ++token; mode = 'zh'; paint(); status('');
      try { synth.cancel(); } catch(e){}
      const parts = zhParts(n);
      let i = 0;
      const next = () => {
        if (my !== token) return;
        if (i >= parts.length){ mode = ''; paint(); return; }
        const u = new SpeechSynthesisUtterance(parts[i++]);
        if (!voice) pickVoice();
        if (voice){ u.voice = voice; u.lang = voice.lang || 'zh-TW'; } else u.lang = 'zh-TW';
        u.rate = 0.85; u.pitch = 1; u.volume = 1;
        u.onend = next; u.onerror = next;
        try { synth.speak(u); } catch(e){ next(); }
      };
      next();
    }
    function playTw(){
      const my = ++token; mode = 'tw'; paint(); status('');
      const a = new Audio('../audio/taigi/' + String(n).padStart(2, '0') + '.mp3');
      audio = a;
      a.onended = () => { if (my === token){ mode = ''; audio = null; paint(); } };
      a.onerror = () => { if (my === token){ mode = ''; audio = null; paint(); status('這支籤的台語還在準備中'); } };
      const pr = a.play();
      if (pr && pr.catch) pr.catch(() => { if (my === token){ mode = ''; audio = null; paint(); status('播放失敗，請再按一次'); } });
    }
    function toggle(which){
      if (mode === which){ stop(); return; }
      stop();
      if (which === 'zh') playZh(); else playTw();
    }
    function show(num){
      n = num;
      const hasTw = trial && typeof TAIGI_AUDIO !== 'undefined' && TAIGI_AUDIO.indexOf(num) >= 0;
      btnZh().hidden = !synth;
      btnTw().hidden = !hasTw;
      const note = [];
      if (synth) note.push('國語由手機內建的語音朗讀。');
      if (hasTw) note.push('台語語音：意傳科技 臺灣媠聲（試用）。');
      $('listenNote').textContent = note.join('');
      $('listen').hidden = btnZh().hidden && btnTw().hidden;
    }
    function reset(num){ stop(); status(''); show(num); }
    btnZh().addEventListener('click', () => toggle('zh'));
    btnTw().addEventListener('click', () => toggle('tw'));
    window.addEventListener('pagehide', stop);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    return { reset, stop };
  })();
  $('drawBtn').addEventListener('click', draw);
  $('againBtn').addEventListener('click', function(){ showIdle(); draw(); });
  $('shareBtn').addEventListener('click', share);
  window.addEventListener('hashchange', function(){ const n = readHash(); if (n) show(n); });
  const first = readHash();
  if (first) show(first);
})();
