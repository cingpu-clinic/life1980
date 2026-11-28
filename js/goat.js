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
function gcShowStartCount(el){
  if (!el) return;
  el.hidden = true;
  const url = GC_SITE + '/counter/' + encodeURIComponent('event/start') + '.json';
  fetch(url, { mode: 'cors' }).then(r => r.json()).then(d => {
    const n = parseInt(String(d && d.count != null ? d.count : '0').replace(/[^\d]/g, ''), 10);
    if (!n) return;
    el.textContent = '已有 ' + n.toLocaleString('zh-TW') + ' 人開始重來一次';
    el.hidden = false;
  }).catch(() => {});
}
