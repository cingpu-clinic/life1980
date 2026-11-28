/* 1980重來一次・預覽版 — 站台設定（占位請標 TODO，等正式連結再換） */
'use strict';
const PREVIEW_CFG = {
  // Optional official account URL. Unused while EXTRA_ENABLED is false.
  LINE_OA: '',
  // Optional companion feature. Keep false in public builds.
  EXTRA_ENABLED: false,
  EXTRA_URL: '',
  AB_KEY: 'life1980_preview_ab_v1',
  SLICE_KEY: 'life1980_preview_slices_v1'
};
function previewBase(){
  const u = new URL(location.href);
  u.hash = '';
  u.search = '';
  let path = u.pathname;
  if (!/index\.html$/i.test(path)){
    if (!path.endsWith('/')) path += '/';
    path += 'index.html';
  }
  u.pathname = path;
  return u.toString();
}
function entrySrc(){
  try { return new URL(location.href).searchParams.get('src') || 'direct'; } catch(e){ return 'direct'; }
}
function isDebug(){
  try { return new URL(location.href).searchParams.get('debug') === '1'; } catch(e){ return false; }
}
function assignAB(){
  try {
    const raw = localStorage.getItem(PREVIEW_CFG.AB_KEY);
    if (raw){
      const o = JSON.parse(raw);
      if (o && (o.group === 'A' || o.group === 'B') && o.id) return o;
    }
  } catch(e){}
  const rec = {
    group: Math.random() < 0.5 ? 'A' : 'B',
    id: 'u' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4),
    assignedAt: Date.now(),
    started: false
  };
  try { localStorage.setItem(PREVIEW_CFG.AB_KEY, JSON.stringify(rec)); } catch(e){}
  return rec;
}
function getAB(){ return assignAB(); }
function markABStarted(){
  const rec = assignAB();
  rec.started = true;
  try { localStorage.setItem(PREVIEW_CFG.AB_KEY, JSON.stringify(rec)); } catch(e){}
  return rec;
}
