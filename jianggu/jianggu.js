/* 廟口講古播放頁。不計入首頁人次；人次只在首頁按入口時加。 */
'use strict';
(function(){
  const audio = document.getElementById('audio');
  const btn = document.getElementById('playBtn');
  const ic = document.getElementById('playIc');
  const tx = document.getElementById('playTx');
  const seek = document.getElementById('seek');
  const cur = document.getElementById('cur');
  const durEl = document.getElementById('dur');
  if (!audio || !btn) return;

  function fmt(s){
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + String(r).padStart(2, '0');
  }
  function paintTimes(){
    cur.textContent = fmt(audio.currentTime || 0);
    if (isFinite(audio.duration) && audio.duration > 0) durEl.textContent = fmt(audio.duration);
  }
  function paintSeek(){
    if (seek._drag) return;
    const d = audio.duration;
    if (!isFinite(d) || d <= 0){ seek.value = 0; return; }
    seek.value = String(Math.round((audio.currentTime / d) * 1000));
  }
  function setPlaying(on){
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    ic.textContent = on ? '❚❚' : '▶';
    tx.textContent = on ? '暫停' : '播放';
  }
  btn.addEventListener('click', function(){
    if (audio.paused){
      const p = audio.play();
      if (p && p.catch) p.catch(function(){});
    } else {
      audio.pause();
    }
  });
  audio.addEventListener('play', function(){ setPlaying(true); });
  audio.addEventListener('pause', function(){ setPlaying(false); });
  audio.addEventListener('ended', function(){
    setPlaying(false);
    audio.currentTime = 0;
    paintSeek();
    paintTimes();
  });
  audio.addEventListener('timeupdate', function(){ paintSeek(); paintTimes(); });
  audio.addEventListener('loadedmetadata', function(){ paintTimes(); paintSeek(); });
  audio.addEventListener('durationchange', function(){ paintTimes(); });
  seek.addEventListener('input', function(){
    seek._drag = true;
    const d = audio.duration;
    if (isFinite(d) && d > 0){
      audio.currentTime = (Number(seek.value) / 1000) * d;
      paintTimes();
    }
  });
  seek.addEventListener('change', function(){ seek._drag = false; });
  paintTimes();
})();
