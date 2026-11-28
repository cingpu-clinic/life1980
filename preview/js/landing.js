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
  const a = document.getElementById('tile-line');
  if (!a) return;
  const url = (typeof PREVIEW_CFG !== 'undefined') ? PREVIEW_CFG.LINE_OA : '';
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
