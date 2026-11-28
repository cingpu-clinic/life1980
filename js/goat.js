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
  const t = setInterval(() => { if (send() || ++n > 50) clearInterval(t); }, 100);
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
