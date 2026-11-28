'use strict';
(function(){
  try {
    const u = new URL(location.href);
    if (u.searchParams.get('s') || /[#&]s=/.test(u.hash || '')){
      location.replace('family/' + u.search + u.hash);
      return;
    }
  } catch(e){}
  if (typeof gcShowStartCount === 'function'){
    gcShowStartCount(document.getElementById('playcount'), { land: true });
  }
  const showNb = typeof PREVIEW_CFG !== 'undefined' && PREVIEW_CFG.EXTRA_ENABLED;
  const tiles = document.querySelector('.tiles');
  const a = document.getElementById('tile-line');
  if (showNb && tiles) tiles.classList.add('show-extra');
  if (!a) return;
  if (!showNb){
    a.setAttribute('hidden', '');
    a.setAttribute('aria-hidden', 'true');
    a.tabIndex = -1;
    return;
  }
  a.removeAttribute('hidden');
  a.removeAttribute('aria-hidden');
  a.tabIndex = 0;
  const url = PREVIEW_CFG.LINE_OA || '';
  if (!url || /TODO/i.test(url)){
    a.addEventListener('click', function(e){
      e.preventDefault();
      alert('LINE 官方帳號的加好友連結還在準備中，等正式網址來了再接上。');
    });
  } else {
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    const soon = a.querySelector('.t-soon');
    if (soon) soon.remove();
  }
})();
