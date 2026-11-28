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
  function bind(sel, route){
    document.querySelectorAll(sel).forEach(function(a){
      a.addEventListener('click', function(ev){
        if (typeof gcCountStart !== 'function') return;
        if (!gcPlainClick(ev) || (a.target && a.target !== '' && a.target !== '_self')){
          gcCountStart(route);
          return;
        }
        ev.preventDefault();
        gcCountStartAndGo(a.href, route);
      });
    });
  }
  bind('a.pill-home', 'family');
  bind('a.pill-born', 'born');
})();
