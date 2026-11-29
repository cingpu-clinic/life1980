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
  function routeOf(a){
    if (!a) return '';
    if (a.classList.contains('pill-home') || /family/.test(a.getAttribute('href')||'')) return 'family';
    if (a.classList.contains('pill-born') || /born/.test(a.getAttribute('href')||'')) return 'born';
    return '';
  }
  document.addEventListener('click', function(ev){
    const a = ev.target && ev.target.closest && ev.target.closest('a.pill-home, a.pill-born, a.pill-fortune, a.pill-jianggu, a.postcard');
    if (!a) return;
    const isPostcard = a.classList.contains('postcard');
    const isFortune = a.classList.contains('pill-fortune');
    const isJianggu = a.classList.contains('pill-jianggu');
    const route = (isFortune || isJianggu) ? '' : (routeOf(a) || (a.classList.contains('pill-home') ? 'family' : (a.classList.contains('pill-born') ? 'born' : 'family')));
    if (isJianggu && typeof gcEvent === 'function') gcEvent('event/jianggu-play', 'jianggu play');
    if (typeof gcBumpPlayCount === 'function') gcBumpPlayCount();
    if (typeof gcPlainClick !== 'function') return;
    const modified = !gcPlainClick(ev) || (a.target && a.target !== '' && a.target !== '_self');
    if (modified){
      if (!isPostcard && typeof gcCountStart === 'function') gcCountStart(route);
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    if (isPostcard){
      if (typeof gcGoAfterCount === 'function') gcGoAfterCount(a.href);
      else location.href = a.href;
      return;
    }
    if (typeof gcCountStartAndGo === 'function') gcCountStartAndGo(a.href, route);
    else {
      if (typeof gcCountStart === 'function') gcCountStart(route);
      location.href = a.href;
    }
  }, true);
})();
