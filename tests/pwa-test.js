const { chromium } = require('playwright-core'); const { spawn } = require('child_process');
(async () => {
  const srv = spawn('python3', ['-m','http.server','8765','--bind','127.0.0.1'], { cwd: require('path').resolve(__dirname,'..'), stdio:'ignore' });
  await new Promise(r=>setTimeout(r,800));
  const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
  const ctx = await b.newContext({ viewport:{width:390,height:844} }); const p = await ctx.newPage();
  const logs=[]; p.on('console', m=>{ if(['error','warning'].includes(m.type()) && !/goatcounter|zgo\.at/.test(m.text())) logs.push(m.type()+': '+m.text()); }); p.on('pageerror', e=>logs.push('pageerror: '+e.message));
  p.on('response', r=>{ if(r.status()>=400 && !/goatcounter|zgo\.at/.test(r.url())) logs.push('HTTP '+r.status()+' '+r.url()); });
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(()=>true), null, {timeout:10000});
  const info = await p.evaluate(async()=>{ const reg = await navigator.serviceWorker.ready; const keys = await caches.keys(); const c = keys.length ? await caches.open(keys[0]) : null; const n=c? (await c.keys()).length : 0;
    const m = await (await fetch(document.querySelector('link[rel=manifest]').href)).json(); return {scope:reg.scope, active:!!reg.active, caches:keys, cached:n, manifestName:m.name, icons:m.icons.length, title:document.title}; });
  console.log('SW', JSON.stringify(info));
  if (info.manifestName !== '1980重來一次') throw new Error('manifest name: '+info.manifestName);
  if (/預覽/.test(info.manifestName) || /預覽/.test(info.title)) throw new Error('preview wording leaked');
  if (!info.caches.includes('life1980-v2.0')) console.warn('cache not yet life1980-v2.0', info.caches);
  await p.reload(); await ctx.setOffline(true); await p.reload(); const t = await p.title(); const pills = await p.locator('a.pill').count();
  console.log('OFFLINE title:', t, 'pills:', pills); await ctx.setOffline(false);
  const p2 = await ctx.newPage(); const l2=[]; p2.on('pageerror',e=>l2.push(e.message)); await p2.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p2.waitForTimeout(500);
  console.log('FILE pills:', await p2.locator('a.pill').count(), 'SW controller:', await p2.evaluate(()=>!!(navigator.serviceWorker&&navigator.serviceWorker.controller)), 'errors:', l2);
  console.log('LOGS:', JSON.stringify(logs));
  if (pills < 2) { await b.close(); srv.kill(); process.exit(1); }
  await b.close(); srv.kill();
})().catch(e => { console.error(e); process.exit(1); });
