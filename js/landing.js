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
    const a = ev.target && ev.target.closest && ev.target.closest('a.pill-home, a.pill-born');
    if (!a || typeof gcCountStart !== 'function') return;
    const route = routeOf(a) || (a.classList.contains('pill-home') ? 'family' : 'born');
    if (!gcPlainClick(ev) || (a.target && a.target !== '' && a.target !== '_self')){
      gcCountStart(route);
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();
    gcCountStartAndGo(a.href, route);
  }, true);
})();
