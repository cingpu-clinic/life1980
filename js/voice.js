/* 共用朗讀：Web Speech API、優先 zh-TW、預設慢速、iOS 首次點擊解鎖、Chrome 9 秒續唸。不支援時自動隱藏。 */
'use strict';
const Voice = (() => {
  const KEY = 'life1980_preview_voice_v1';
  const RATE = { slow: 0.7, mid: 0.95, fast: 1.2 };
  const has = (typeof window !== 'undefined') && ('speechSynthesis' in window) && (typeof SpeechSynthesisUtterance === 'function');
  let pref = { auto:false, rate:'slow' };
  try { const t = localStorage.getItem(KEY); if (t) pref = Object.assign(pref, JSON.parse(t)); } catch(e){}
  let voice = null, unlocked = false, keep = null, pageParts = [], activeBtn = null;

  function save(){ try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch(e){} }
  function loadVoices(){
    if (!has) return;
    const list = speechSynthesis.getVoices() || [];
    const rank = v => {
      const id = v.lang + ' ' + v.name;
      if (/zh-TW/i.test(v.lang) || /Taiwan|台灣|臺灣|Mei-Jia|Meijia|Hanhan|Yating|Hsiao|Ting-Ting|Tingting/i.test(id)) return 3;
      if (/^zh/i.test(v.lang) || /Chinese|中文/i.test(id)) return 2;
      if (/zh-HK|yue/i.test(v.lang)) return 1;
      return 0;
    };
    let best = null, bestR = 0;
    for (const v of list){ const r = rank(v); if (r > bestR){ best = v; bestR = r; } }
    voice = best;
  }
  function unlock(){
    if (!has || unlocked) return;
    try { const u = new SpeechSynthesisUtterance('　'); u.volume = 0; u.rate = 1; speechSynthesis.speak(u); speechSynthesis.cancel(); unlocked = true; } catch(e){}
  }
  function clean(t){
    return String(t || '').replace(/[💰📈🏠❤️👪😊🤝📋🏭💼🔬🍜🧵👦👧👍🎲▶⏩❓📤🔁🔊⏹⏩💡📊💴💍📚🏡📺]/g,'')
      .replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
  }
  function stopKeep(){ if (keep){ clearInterval(keep); keep = null; } }
  function startKeep(){
    stopKeep();
    if (!has) return;
    keep = setInterval(() => {
      try { if (!speechSynthesis.speaking){ stopKeep(); return; } speechSynthesis.pause(); speechSynthesis.resume(); } catch(e){}
    }, 9000);
  }
  function stop(){
    stopKeep();
    if (has){ try { speechSynthesis.cancel(); } catch(e){} }
    if (activeBtn){ activeBtn.classList.remove('talk'); activeBtn.textContent = '🔊'; activeBtn = null; }
    const b = document.getElementById('b-readpage'); if (b) b.textContent = '🔊 唸這頁';
  }
  function speakQueue(parts, btn){
    if (!has) return;
    unlock();
    const texts = (Array.isArray(parts) ? parts : [parts]).map(clean).filter(t => t.length > 1);
    if (!texts.length) return;
    stop();
    if (btn){ activeBtn = btn; btn.classList.add('talk'); btn.textContent = '⏹'; }
    const rp = document.getElementById('b-readpage'); if (rp) rp.textContent = '⏹ 停止';
    let i = 0;
    const next = () => {
      if (i >= texts.length){ stop(); return; }
      try {
        const u = new SpeechSynthesisUtterance(texts[i++]);
        loadVoices();
        if (voice){ u.voice = voice; u.lang = voice.lang || 'zh-TW'; } else u.lang = 'zh-TW';
        u.rate = RATE[pref.rate] || 0.7; u.pitch = 1; u.volume = 1;
        u.onend = () => next(); u.onerror = () => next();
        speechSynthesis.speak(u); startKeep();
      } catch(e){ next(); }
    };
    next();
  }
  function toggleBtn(btn){
    if (activeBtn === btn && has && (speechSynthesis.speaking || speechSynthesis.pending)){ stop(); return; }
    speakQueue(btn.getAttribute('data-spk') || '', btn);
  }
  function spkBtn(text){
    if (!has) return '';
    const t = String(text || '').replace(/\s+/g,' ');
    return `<button type="button" class="spk" data-spk="${esc(t)}" aria-label="唸給我聽" title="唸給我聽">🔊</button>`;
  }
  function bar(){
    if (!has) return '';
    return `<div class="voicebar" id="voicebar">
      <button type="button" class="vbtn" id="b-readpage">🔊 唸這頁</button>
      <button type="button" class="vbtn ${pref.auto ? 'on' : ''}" id="b-auto">自動朗讀：${pref.auto ? '開' : '關'}</button>
      <span class="vspeeds">速度
        <button type="button" data-rate="slow" class="${pref.rate==='slow'?'on':''}">慢</button>
        <button type="button" data-rate="mid" class="${pref.rate==='mid'?'on':''}">中</button>
        <button type="button" data-rate="fast" class="${pref.rate==='fast'?'on':''}">快</button>
      </span>
    </div>`;
  }
  function bind(root, parts){
    if (!has) return;
    pageParts = parts || [];
    const box = root || document;
    box.querySelectorAll('.spk').forEach(b => { b.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); toggleBtn(b); }; });
    const rp = box.querySelector('#b-readpage');
    if (rp) rp.onclick = () => { if (speechSynthesis.speaking || speechSynthesis.pending) stop(); else speakQueue(pageParts); };
    const au = box.querySelector('#b-auto');
    if (au) au.onclick = () => {
      pref.auto = !pref.auto; save();
      au.classList.toggle('on', pref.auto); au.textContent = '自動朗讀：' + (pref.auto ? '開' : '關');
      if (pref.auto) speakQueue(pageParts); else stop();
    };
    box.querySelectorAll('.vspeeds button').forEach(b => {
      b.onclick = () => {
        pref.rate = b.dataset.rate; save();
        box.querySelectorAll('.vspeeds button').forEach(x => x.classList.toggle('on', x.dataset.rate === pref.rate));
      };
    });
    if (pref.auto && pageParts.length) speakQueue(pageParts);
  }
  function init(){
    if (!has){ document.body.classList.add('no-speech'); return; }
    document.body.classList.add('has-speech');
    loadVoices();
    try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch(e){}
    document.addEventListener('click', unlock, { once:true, capture:true });
  }
  return { has, init, stop, bar, spkBtn, bind, speak: speakQueue, setPageParts(p){ pageParts = p || []; } };
})();
