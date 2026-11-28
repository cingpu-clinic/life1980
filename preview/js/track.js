/* 分析事件鉤子：預設不送出任何網路請求。?debug=1 時寫入 console 與 localStorage。永不記錄自由填寫的理由。 */
'use strict';
const TRACK_KEY = 'life1980_preview_track_v1';
const Track = (() => {
  const queueCap = 200;
  function baseProps(){
    const ab = (typeof getAB === 'function') ? getAB() : {};
    return { group: ab.group || null, anon: ab.id || null, entry: (typeof entrySrc === 'function') ? entrySrc() : 'direct', time: new Date().toISOString() };
  }
  function allowed(props){
    const out = {};
    const ban = /reason|text|free|memo|note|health|name|nick/i;
    if (!props) return out;
    for (const k of Object.keys(props)){
      if (ban.test(k)) continue;
      const v = props[k];
      if (typeof v === 'string' && v.length > 40) continue;
      out[k] = v;
    }
    return out;
  }
  function track(event, props){
    const row = Object.assign({ event }, baseProps(), allowed(props));
    // 以後要接計數端點：在這裡用 fetch(POST) 送出 row。預設關閉，確定保留期與資料範圍後再開。
    if (typeof PREVIEW_CFG !== 'undefined' && PREVIEW_CFG.ENDPOINT && PREVIEW_CFG.TRACK_ON){
      try { fetch(PREVIEW_CFG.ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(row), keepalive:true }); } catch(e){}
    }
    if (typeof isDebug === 'function' && isDebug()){
      try { console.info('[track]', row); } catch(e){}
      try {
        const arr = JSON.parse(localStorage.getItem(TRACK_KEY) || '[]');
        arr.push(row);
        localStorage.setItem(TRACK_KEY, JSON.stringify(arr.slice(-queueCap)));
      } catch(e){}
    }
  }
  return {
    track,
    open(){ track('open'); },
    start(){ track('start'); },
    replay(){ track('replay'); },
    levelComplete(sliceId, role){ track('level_complete', { slice: sliceId, role }); },
    inviteImpression(where){ track('invite_impression', { where }); },
    inviteClick(where){ track('invite_click', { where }); },
    inviteSkip(where){ track('invite_skip', { where }); },
    companionOpen(){ track('companion_open'); }
  };
})();
