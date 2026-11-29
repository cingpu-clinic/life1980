/* GoatCounter 分析事件 + 首頁總次數（Abacus）。?debug=1、localhost、file:// 不送出。不收集個資、不放 cookie。 */
'use strict';
const GC_SITE = 'https://life1980.goatcounter.com';
const PLAY_HIT_API = 'https://abacus.jasoncameron.dev';
const PLAY_HIT_NS = 'cingpu-clinic.github.io';
const PLAY_HIT_KEY = 'life1980-start-presses';
const FORTUNE_HIT_KEY = 'life1980-fortune-draws';
const PLAY_SEEN_KEY = 'life1980_start_presses_seen';
const PLAY_EXPECT_KEY = 'life1980_start_presses_expect';
let playCountShown = 0;
let playCountLand = false;
function gcShouldCount(){
  try { if (new URL(location.href).searchParams.get('debug') === '1') return false; } catch(e){}
  const h = location.hostname || '';
  if (!h || h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' || h.endsWith('.local')) return false;
  if (location.protocol === 'file:') return false;
  return true;
}
function gcPixelUrl(path, title){
  const p = new URLSearchParams();
  p.set('p', path);
  p.set('t', title || path);
  p.set('e', 'true');
  p.set('rnd', Math.random().toString(36).slice(2, 8));
  try {
    if (window.screen && screen.width) p.set('s', String(screen.width));
    if (location.search) p.set('q', location.search);
    if (document.referrer) p.set('r', document.referrer);
  } catch(e){}
  return GC_SITE + '/count?' + p.toString();
}
/* count.js 若沒載到（廣告阻擋、部分 in-app 瀏覽器），改走官方計數像素 GET。 */
function gcSendPixel(path, title){
  const url = gcPixelUrl(path, title);
  let beaconed = false;
  try { if (navigator.sendBeacon) beaconed = !!navigator.sendBeacon(url); } catch(e){}
  if (beaconed) return;
  try {
    const img = new Image();
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.referrerPolicy = 'no-referrer-when-downgrade';
    img.src = url;
  } catch(e){}
  try { fetch(url, { mode: 'no-cors', keepalive: true, cache: 'no-store', credentials: 'omit' }); } catch(e){}
}
function gcSendNow(path, title){
  if (!gcShouldCount()) return;
  gcSendPixel(path, title);
  if (window.goatcounter && typeof window.goatcounter.count === 'function'){
    window.goatcounter.count({ path: path, title: title || path, event: true });
  }
}
const GC_START_KEY = 'life1980_preview_counted_start';
function gcDidCountStart(){
  try { return sessionStorage.getItem(GC_START_KEY) === '1'; } catch(e){ return false; }
}
function gcMarkStartCounted(){
  try { sessionStorage.setItem(GC_START_KEY, '1'); } catch(e){}
}
/* 預覽首頁按鈕／路線選擇送 event/start；同一分頁稍後按「開始新的人生」不會再送。 */
function gcCountStart(route){
  if (!gcDidCountStart()){
    gcSendNow('event/start', 'start');
    gcMarkStartCounted();
  }
  if (route === 'family') gcSendNow('event/route-family', 'route family');
  else if (route === 'born') gcSendNow('event/route-born', 'route born');
}
function gcPlainClick(ev){
  return ev && ev.button === 0 && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey;
}
function gcCountStartAndGo(href, route){
  gcCountStart(route);
  if (!href) return;
  setTimeout(function(){ location.href = href; }, 250);
}
function gcGoAfterCount(href){
  if (!href) return;
  setTimeout(function(){ location.href = href; }, 250);
}
function gcEvent(path, title){
  if (!gcShouldCount()) return;
  const send = () => {
    if (window.goatcounter && typeof window.goatcounter.count === 'function'){
      window.goatcounter.count({ path: path, title: title || path, event: true });
      return true;
    }
    return false;
  };
  if (send()) return;
  let n = 0;
  const t = setInterval(() => {
    if (send()){ clearInterval(t); return; }
    if (++n >= 100){ clearInterval(t); gcSendPixel(path, title); }
  }, 100);
}
function playCountUrl(action){
  return PLAY_HIT_API + '/' + action + '/' + encodeURIComponent(PLAY_HIT_NS) + '/' + encodeURIComponent(PLAY_HIT_KEY);
}
function playCountReadSeen(){
  try {
    const n = parseInt(localStorage.getItem(PLAY_SEEN_KEY) || '0', 10);
    return n > 0 ? n : 0;
  } catch(e){ return 0; }
}
function playCountWriteSeen(n){
  if (!(n > 0)) return;
  try { localStorage.setItem(PLAY_SEEN_KEY, String(n)); } catch(e){}
}
function playCountReadExpect(){
  try {
    const n = parseInt(sessionStorage.getItem(PLAY_EXPECT_KEY) || '0', 10);
    return n > 0 ? n : 0;
  } catch(e){ return 0; }
}
function playCountWriteExpect(n){
  if (!(n > 0)) return;
  try { sessionStorage.setItem(PLAY_EXPECT_KEY, String(n)); } catch(e){}
}
function playCountParse(d){
  const n = parseInt(d && d.value != null ? d.value : '0', 10);
  return n > 0 ? n : 0;
}
function gcPaintPlayCount(el, n, land){
  if (!el || !(n > 0)) return;
  playCountShown = n;
  el.className = 'playcount playcount-on';
  el.hidden = false;
  const num = n.toLocaleString('zh-TW');
  const label = land ? '人次回到 1980 年' : '人次開始重來一次';
  el.innerHTML = '<span class="pc-kicker">已經有</span><span class="pc-num">' + num + '</span><span class="pc-label">' + label + '</span>';
}
function gcShowStartCount(el, opts){
  if (!el) return;
  opts = opts || {};
  const land = !!opts.land;
  playCountLand = land;
  const fallbackText = land ? '快來當第一批回到 1980 年的人' : '快來當第一批重來一次的人';
  const fallback = () => {
    el.className = 'playcount playcount-wait';
    el.hidden = false;
    el.innerHTML = '<span class="pc-fallback">' + fallbackText + '</span>';
  };
  const expect = playCountReadExpect();
  const seen = playCountReadSeen();
  const hint = Math.max(expect, seen);
  if (hint) gcPaintPlayCount(el, hint, land);
  else fallback();
  fetch(playCountUrl('get'), { mode: 'cors', cache: 'no-store', credentials: 'omit' }).then(function(r){
    if (r.ok) return r.json();
    if (r.status === 404) return { value: 0 };
    throw new Error('playcount');
  }).then(function(d){
    const n = playCountParse(d);
    if (n > 0) playCountWriteSeen(n);
    const show = Math.max(n, playCountReadExpect());
    if (show) gcPaintPlayCount(el, show, land);
    else fallback();
  }).catch(function(){
    if (!hint) fallback();
  });
}
/* 首頁兩個遊戲入口、廟口籤入口、廟口講古入口或明信片每按一次加 1。同一分頁先樂觀顯示 +1，回來時至少看到自己剛按的數字。 */
function gcBumpPlayCount(){
  const el = document.getElementById('playcount');
  const base = playCountShown || playCountReadExpect() || playCountReadSeen();
  const next = base + 1;
  playCountWriteExpect(next);
  if (el) gcPaintPlayCount(el, next, playCountLand);
  if (!gcShouldCount()) return;
  fetch(playCountUrl('hit'), { mode: 'cors', keepalive: true, cache: 'no-store', credentials: 'omit' }).then(function(r){
    if (!r.ok) throw new Error('playcount-hit');
    return r.json();
  }).then(function(d){
    const n = playCountParse(d);
    if (!n) return;
    playCountWriteSeen(n);
    playCountWriteExpect(Math.max(n, playCountReadExpect()));
    if (el) gcPaintPlayCount(el, Math.max(n, playCountReadExpect()), playCountLand);
  }).catch(function(){});
}
/* 廟口籤：每抽一次送 GoatCounter event/fortune-draw，並在另一個 Abacus 計數鍵加 1。這與首頁「人次」分開；人次只在首頁按籤入口時加（見 landing.js），結局頁「抽一支籤」或帶 #n= 打開都不會加人次。 */
function gcFortuneDraw(){
  if (!gcShouldCount()) return;
  gcEvent('event/fortune-draw', 'fortune draw');
  try {
    fetch(PLAY_HIT_API + '/hit/' + encodeURIComponent(PLAY_HIT_NS) + '/' + encodeURIComponent(FORTUNE_HIT_KEY),
      { mode: 'cors', keepalive: true, cache: 'no-store', credentials: 'omit' }).catch(function(){});
  } catch(e){}
}
