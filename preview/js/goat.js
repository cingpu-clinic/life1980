/* GoatCounter 公開計數：不算頁面瀏覽，只送自訂事件。?debug=1、localhost、file:// 不送出。不收集個資、不放 cookie。 */
'use strict';
const GC_SITE = 'https://life1980.goatcounter.com';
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
  if (window.goatcounter && typeof window.goatcounter.count === 'function'){
    window.goatcounter.count({ path: path, title: title || path, event: true });
    return;
  }
  gcSendPixel(path, title);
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
function gcShowStartCount(el, opts){
  if (!el) return;
  opts = opts || {};
  const land = !!opts.land;
  const fallbackText = land ? '快來當第一批回到 1980 年的人' : '快來當第一批重來一次的人';
  const fallback = () => {
    el.className = 'playcount playcount-wait';
    el.hidden = false;
    el.innerHTML = '<span class="pc-fallback">' + fallbackText + '</span>';
  };
  const show = (n) => {
    el.className = 'playcount playcount-on';
    el.hidden = false;
    const num = n.toLocaleString('zh-TW');
    if (land){
      el.innerHTML = '<span class="pc-kicker">已經有</span><span class="pc-num">' + num + '</span><span class="pc-label">人回到 1980 年</span>';
    } else {
      el.innerHTML = '<span class="pc-kicker">已經有</span><span class="pc-num">' + num + '</span><span class="pc-label">人開始重來一次</span>';
    }
  };
  fallback();
  const url = GC_SITE + '/counter/' + encodeURIComponent('event/start') + '.json';
  fetch(url, { mode: 'cors' }).then(function(r){ return r.json(); }).then(function(d){
    const n = parseInt(String(d && d.count != null ? d.count : '0').replace(/[^\d]/g, ''), 10);
    if (!n) fallback(); else show(n);
  }).catch(fallback);
}
