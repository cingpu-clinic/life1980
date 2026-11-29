/* 1980 廟口籤：本機與（FORTUNE_LIVE=1）正式站的瀏覽器測試。需要 Chrome。 */
const { chromium } = require('playwright-core');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const SHOT = path.join(ROOT, 'screenshots-v2');
const LIVE = process.env.FORTUNE_LIVE === '1';
const PORT = 8771;
const BASE = LIVE ? 'https://cingpu-clinic.github.io/life1980/' : `http://127.0.0.1:${PORT}/`;
(async () => {
  fs.mkdirSync(SHOT, { recursive: true });
  const srv = LIVE ? null : spawn('python3', ['-m','http.server', String(PORT), '--bind','127.0.0.1'], { cwd: ROOT, stdio:'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
  const errs = [], log = [];
  const tag = LIVE ? 'live-' : '';
  function watch(page){
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type()==='error' && !/goatcounter|zgo\.at|Failed to load resource/.test(m.text())) errs.push('console.error: '+m.text()); });
    page.on('response', r => { if (r.status() >= 400 && !/goatcounter|zgo\.at/.test(r.url())) errs.push('HTTP '+r.status()+' '+r.url()); });
    page.on('request', r => { if (/abacus|goatcounter/.test(r.url()) && !/gc\.zgo\.at/.test(r.url())) log.push(r.method()+' '+r.url().replace(/&rnd=[^&]*/,'')); });
  }
  const mob = await browser.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true, locale:'zh-TW' });
  const desk = await browser.newContext({ viewport:{width:1280,height:900}, locale:'zh-TW' });
  const pm = await mob.newPage(); watch(pm);
  const pd = await desk.newPage(); watch(pd);

  // 1. 首頁
  await pm.goto(BASE, { waitUntil:'networkidle' }); await pm.waitForTimeout(600);
  await pm.screenshot({ path: path.join(SHOT, `${tag}10-landing-fortune-mobile.png`), fullPage:true });
  await pd.goto(BASE, { waitUntil:'networkidle' }); await pd.waitForTimeout(600);
  await pd.screenshot({ path: path.join(SHOT, `${tag}10-landing-fortune-desktop.png`), fullPage:true });
  const geo = await pm.evaluate(() => {
    const b = s => { const r = document.querySelector(s).getBoundingClientRect(); return {w:Math.round(r.width), h:Math.round(r.height), top:Math.round(r.top+scrollY)}; };
    return { born:b('.pill-born'), home:b('.pill-home'), fortune:b('.pill-fortune') };
  });
  console.log('GEOM', JSON.stringify(geo));
  const counterBefore = (await pm.locator('#playcount').innerText()).replace(/\s+/g,' ');
  console.log('LANDING counter', counterBefore);

  // 2. 抽籤頁：閒置、動畫中、結果（動畫版）
  log.length = 0;
  await pm.click('a.pill-fortune'); await pm.waitForLoadState('networkidle');
  console.log('AFTER FORTUNE CLICK url', pm.url(), 'network:', JSON.stringify(log));
  await pm.waitForTimeout(500);
  await pm.screenshot({ path: path.join(SHOT, `${tag}11-fortune-idle-mobile.png`), fullPage:true });
  log.length = 0;
  await pm.click('#drawBtn'); await pm.waitForTimeout(900);
  await pm.screenshot({ path: path.join(SHOT, `${tag}11-fortune-shaking-mobile.png`) });
  await pm.waitForSelector('#result:not([hidden])', { timeout: 6000 });
  const drawn = await pm.evaluate(() => ({ hash:location.hash, no:document.getElementById('slipNo').textContent, grade:document.getElementById('slipGrade').textContent }));
  console.log('DRAWN', JSON.stringify(drawn), 'network:', JSON.stringify(log));
  await pm.waitForTimeout(700);
  // reload must not redraw
  log.length = 0;
  await pm.reload({ waitUntil:'networkidle' }); await pm.waitForTimeout(500);
  const afterReload = await pm.evaluate(() => ({ hash:location.hash, no:document.getElementById('slipNo').textContent, resultHidden:document.getElementById('result').hidden }));
  console.log('RELOAD', JSON.stringify(afterReload), 'drawNetwork:', JSON.stringify(log.filter(x => /fortune|hit/.test(x))));

  // 3. 指定籤的截圖
  for (const [n, name] of [[23,'mid'],[1,'up'],[42,'low'],[56,'poem56']]){
    await pm.goto(BASE + 'fortune/#n=' + n, { waitUntil:'networkidle' }); await pm.reload({ waitUntil:'networkidle' }); await pm.waitForTimeout(700);
    await pm.screenshot({ path: path.join(SHOT, `${tag}12-fortune-${name}-mobile.png`), fullPage:true });
  }
  await pd.goto(BASE + 'fortune/#n=23', { waitUntil:'networkidle' }); await pd.reload({ waitUntil:'networkidle' }); await pd.waitForTimeout(700);
  await pd.screenshot({ path: path.join(SHOT, `${tag}12-fortune-result-desktop.png`), fullPage:true });
  await pd.goto(BASE + 'fortune/', { waitUntil:'networkidle' }); await pd.waitForTimeout(500);
  await pd.screenshot({ path: path.join(SHOT, `${tag}11-fortune-idle-desktop.png`), fullPage:true });

  // 4. 六十支全部能顯示、文字與資料一致、無溢出
  const all = await pm.evaluate(async () => {
    const out = [];
    for (let n = 1; n <= 60; n++){
      location.hash = 'n=' + n; await new Promise(r => setTimeout(r, 30));
      const lines = Array.from(document.querySelectorAll('#poem p')).map(p => p.textContent);
      const f = FORTUNE_DATA[n-1];
      const ok = lines.join('|') === f.p.join('|') && document.getElementById('jie').textContent === f.j && !document.getElementById('result').hidden;
      const card = document.getElementById('slip');
      out.push({ n, ok, over: card.scrollWidth > card.clientWidth + 1 });
    }
    return out;
  });
  console.log('ALL60', all.filter(x => !x.ok || x.over).length === 0 ? 'ok' : JSON.stringify(all.filter(x => !x.ok || x.over)));

  // 5. 減少動態
  const rctx = await browser.newContext({ viewport:{width:390,height:844}, reducedMotion:'reduce' });
  const pr = await rctx.newPage(); watch(pr);
  await pr.goto(BASE + 'fortune/', { waitUntil:'networkidle' });
  const t0 = Date.now(); await pr.click('#drawBtn'); await pr.waitForSelector('#result:not([hidden])', { timeout: 3000 });
  console.log('REDUCED-MOTION reveal ms', Date.now() - t0, 'anim classes:', await pr.evaluate(() => document.getElementById('stage').className));

  // 6. 結局畫面上的連結（兩條路線）
  for (const route of ['born','family']){
    await pm.goto(BASE + route + '/' + (LIVE ? '?debug=1' : ''), { waitUntil:'networkidle' });
    await pm.evaluate(() => localStorage.clear()); await pm.reload({ waitUntil:'networkidle' });
    pm.on('dialog', d => d.accept());
    await pm.click('#new'); await pm.click('#go');
    await pm.evaluate(() => { let g=0; while (S.phase==='play' && g++<8000){ const sk=document.querySelector('.slice-skip'); if (sk){ sk.click(); continue; } const o=document.querySelectorAll('.opt:not(.slice-open)'); if (o.length){ o[Math.floor(Math.random()*o.length)].click(); continue; } const nx=document.querySelector('#next'); if (nx){ nx.click(); continue; } const sn=document.querySelector('#sh-next'); if (sn){ sn.click(); continue; } const sf=document.querySelector('#s-form'); if (sf){ const r=sf.querySelector('input[type=radio]'); if (r) r.click(); sf.querySelector('button').click(); continue; } const cont=document.querySelector('#cont'); if (cont){ cont.click(); continue; } const iv=document.querySelector('#inv-skip'); if (iv){ iv.click(); continue; } break; } const iv2=document.querySelector('#inv-skip'); if (iv2) iv2.click(); });
    await pm.waitForSelector('.fortune-end a', { timeout: 5000 });
    const href = await pm.evaluate(() => document.querySelector('.fortune-end a').href);
    console.log('END LINK', route, href);
    await pm.evaluate(() => document.querySelector('.fortune-end').scrollIntoView({block:'end'}));
    await pm.screenshot({ path: path.join(SHOT, `${tag}14-${route}-end-fortune-link-mobile.png`) });
    if (route === 'born'){ await pm.click('.fortune-end a'); await pm.waitForURL(/fortune\/?$/); console.log('END LINK navigates ->', pm.url()); }
    await pm.evaluate(() => { try { clearSave(); } catch(e){} localStorage.clear(); });
  }
  console.log('ERRORS', JSON.stringify(errs));
  await browser.close(); if (srv) srv.kill();
})().catch(e => { console.error(e); process.exit(1); });
