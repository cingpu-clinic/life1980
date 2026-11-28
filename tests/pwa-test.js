const { chromium } = require('playwright-core'); const { spawn } = require('child_process');
(async () => {
  const srv = spawn('python3', ['-m','http.server','8765','--bind','127.0.0.1'], { cwd: require('path').resolve(__dirname,'..'), stdio:'ignore' });
  await new Promise(r=>setTimeout(r,800));
  const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
  const ctx = await b.newContext({ viewport:{width:390,height:844} }); const p = await ctx.newPage();
  const logs=[]; p.on('console', m=>{ if(['error','warning'].includes(m.type())) logs.push(m.type()+': '+m.text()); }); p.on('pageerror', e=>logs.push('pageerror: '+e.message));
  p.on('response', r=>{ if(r.status()>=400) logs.push('HTTP '+r.status()+' '+r.url()); });
  await p.goto('http://127.0.0.1:8765/index.html');
  await p.waitForFunction(()=>navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(()=>true), null, {timeout:10000});
  const info = await p.evaluate(async()=>{ const reg = await navigator.serviceWorker.ready; const keys = await caches.keys(); const c = await caches.open(keys[0]); const n=(await c.keys()).length;
    const m = await (await fetch(document.querySelector('link[rel=manifest]').href)).json(); return {scope:reg.scope, active:!!reg.active, caches:keys, cached:n, manifestName:m.name, icons:m.icons.length}; });
  console.log('SW', JSON.stringify(info));
  // 離線測試
  await p.reload(); await ctx.setOffline(true); await p.reload(); const t = await p.title(); const btn = await p.locator('button').count();
  console.log('OFFLINE title:', t, 'buttons:', btn); await ctx.setOffline(false);
  // file:// 測試
  const p2 = await ctx.newPage(); const l2=[]; p2.on('pageerror',e=>l2.push(e.message)); await p2.goto('file://'+require('path').resolve(__dirname,'../index.html')); await p2.waitForTimeout(500);
  console.log('FILE buttons:', await p2.locator('button').count(), 'SW controller:', await p2.evaluate(()=>!!(navigator.serviceWorker&&navigator.serviceWorker.controller)), 'errors:', l2);
  console.log('LOGS:', JSON.stringify(logs)); await b.close(); srv.kill();
})().catch(e=>{console.error(e);process.exit(1)});
