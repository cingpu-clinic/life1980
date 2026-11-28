const { chromium } = require('playwright-core');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const SHOT = path.join(ROOT, 'screenshots-v2');
const PORT = 8766;
const BASE = `http://127.0.0.1:${PORT}/`;

function collect(page, bag){
  page.on('pageerror', e => bag.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type()==='error' && !/goatcounter|zgo\.at|Failed to load resource/.test(m.text())) bag.push('console.error: '+m.text()); });
  page.on('response', r => { if (r.status() >= 400 && !/goatcounter|zgo\.at/.test(r.url())) bag.push('HTTP '+r.status()+' '+r.url()); });
}

async function shot(page, name){
  await page.evaluate(() => window.scrollTo(0,0));
  await page.screenshot({ path: path.join(SHOT, name), fullPage: true });
}

(async () => {
  fs.mkdirSync(SHOT, { recursive: true });
  const srv = spawn('python3', ['-m','http.server', String(PORT), '--bind','127.0.0.1'], { cwd: ROOT, stdio:'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
  const errs = [];
  const ctx1 = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true });
  const p1 = await ctx1.newPage(); collect(p1, errs);
  await p1.goto(BASE, { waitUntil:'networkidle', timeout:30000 });
  const land = await p1.evaluate(() => {
    const t = document.documentElement.innerText;
    const cards = Array.from(document.querySelectorAll('.postcard')).map(a => a.innerText);
    return {
      hasHiddenTile: !!document.getElementById('tile-line'),

      title: document.title,
      nianci: t.includes('年次'),
      wo: t.includes('我剛'),
      xiaoyu: t.includes('小宇'),
      family: /1980\s*剛成家/.test(t) && t.includes('從 24 歲開始'),
      born: /1980\s*剛出生/.test(t) && t.includes('從 0 歲開始'),
      counter: t.includes('已經有') || t.includes('快來當第一批回到 1980'),
      bubble: t.includes('你想回到 1980 年的哪一邊？'),
      header: (document.querySelector('.head')||{}).innerText === '1980重來一次',
      kicker: t.includes('那些年，你怎麼選？'),
      cardCount: cards.length,
      has921: cards.some(s => s.includes('1999') && s.includes('九二一')),
      hasJieyan: cards.some(s => s.includes('1987') && s.includes('解嚴')),
      has2008: cards.some(s => s.includes('2008') && s.includes('金融海嘯')),
      pills: document.querySelectorAll('a.pill').length
    };
  });
  if (land.nianci) errs.push('年次 on landing');
  if (land.wo) errs.push('我剛 still on landing');
  if (land.xiaoyu) errs.push('小宇 on landing');
  if (!land.family) errs.push('missing 1980剛成家 tile');
  if (!land.born) errs.push('missing 1980剛出生 tile');
  if (!land.counter) errs.push('missing counter copy');
  if (!land.bubble) errs.push('missing bubble');
  if (!land.header) errs.push('missing header');
  if (land.hasHiddenTile) errs.push('optional companion tile still in landing DOM');
  if (land.title !== '1980重來一次') errs.push('landing title: '+land.title);
  if (land.pills !== 2) errs.push('expected 2 route pills, got '+land.pills);
  if (!land.kicker) errs.push('missing timeline kicker');
  if (land.cardCount !== 8) errs.push('expected 8 postcards, got '+land.cardCount);
  if (!land.has921 || !land.hasJieyan || !land.has2008) errs.push('missing event postcards');
  await shot(p1, '00-preview-title.png');
  await shot(p1, '00-landing-mobile.png');

  const desk = await browser.newContext({ viewport:{width:1280,height:800} });
  const pd = await desk.newPage(); collect(pd, errs);
  await pd.goto(BASE, { waitUntil:'networkidle', timeout:30000 });
  await shot(pd, '00-landing-desktop.png');

  await p1.click('a.postcard[href*="eq1999"]');
  await p1.waitForSelector('#r-c, #s-form');
  const chipOpen = await p1.locator('main').innerText();
  if (!/九二一/.test(chipOpen)) errs.push('chip did not open 九二一切片: '+chipOpen.slice(0,80));
  if (!/1980剛成家/.test(chipOpen) || !/1980剛出生/.test(chipOpen)) errs.push('chip missing role pick');
  await shot(p1, '07-event-chip.png');
  await p1.click('#s-back');
  await p1.waitForSelector('a.pill-home');

  await p1.click('a.pill-home');
  await p1.waitForSelector('#new, main.title');
  const famText = await p1.locator('body').innerText();
  if (!/1980剛成家/.test(famText)) errs.push('family page missing title');
  if (!/從 24 歲開始/.test(famText)) errs.push('family missing subtitle');
  if (/小宇|我剛|即將推出|還在準備中|健康家庭聯絡簿|記一件近況/.test(famText)) errs.push('bad copy on family title');
  if (!/虛構/.test(famText)) errs.push('family missing fiction note');
  await shot(p1, '04-family-mobile.png');
  await pd.goto(BASE + 'family/', { waitUntil:'networkidle' });
  await pd.waitForSelector('#new, main.title');
  await shot(pd, '04-family-desktop.png');

  await p1.click('#new');
  await p1.waitForSelector('#go');
  const createText = await p1.locator('body').innerText();
  if (!/成家登記/.test(createText)) errs.push('family create missing 成家登記');
  if (/呱呱落地|出生登記/.test(createText)) errs.push('family create still uses birth copy');
  await shot(p1, '04b-family-create-mobile.png');
  await p1.click('#go');
  await p1.waitForSelector('.hud, main');
  const playText = await p1.locator('body').innerText();
  if (!/24\s*歲/.test(playText)) errs.push('family game did not start at 24: '+playText.slice(0,120));
  if (!/1980|民國 69/.test(playText)) errs.push('family game missing 1980 start year');
  await shot(p1, '04c-family-play-mobile.png');
  await pd.goto(BASE + 'family/', { waitUntil:'networkidle' });
  await pd.waitForSelector('#new, #cont, main');
  if (await pd.locator('#new').count()) await pd.click('#new');
  if (await pd.locator('#go').count()) await pd.click('#go');
  await pd.waitForSelector('.hud, main');
  await shot(pd, '04c-family-play-desktop.png');

  await p1.goto(BASE + 'family/?slice=eq1999', { waitUntil:'networkidle' });
  await p1.waitForSelector('#r-p, #s-form');
  if (await p1.locator('#r-p').count()) await p1.click('#r-p');
  await p1.waitForSelector('#s-form');
  const kicker = await p1.locator('.s-kicker').innerText();
  if (!/1980剛成家/.test(kicker)) errs.push('first role not parent: '+kicker);
  await shot(p1, '01-slice-question.png');
  await p1.locator('input[name=ch]').first().check();
  await p1.waitForTimeout(200);
  const rs = p1.locator('input[name=rs]');
  if (await rs.count()) await rs.first().check();
  // 稱呼選填，不填發明的名字
  await p1.click('#s-go');
  await p1.waitForSelector('#sh-url');
  const shareUrl = (await p1.locator('#sh-url').innerText()).trim();
  if (!shareUrl.includes('s=') && !shareUrl.includes('#s')) errs.push('share url missing payload: '+shareUrl);

  const goatCalls = [];
  p1.on('request', r => { if (/goatcounter|zgo\.at/.test(r.url())) goatCalls.push(r.url()); });

  const ctx2 = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true });
  const p2 = await ctx2.newPage(); collect(p2, errs);
  await p2.goto(shareUrl, { waitUntil:'networkidle', timeout:30000 });
  await p2.waitForSelector('#s-form');
  const role = await p2.locator('.s-kicker').innerText();
  if (!/1980剛出生/.test(role)) errs.push('second role not child route: '+role);
  const body2 = await p2.locator('main').innerText();
  if (body2.includes('你們各自怎麼選')) errs.push('reveal shown before second answer');
  if (body2.includes('小宇') || body2.includes('我剛')) errs.push('bad name on second form');
  await p2.locator('input[name=ch]').last().check();
  await p2.waitForTimeout(200);
  if (await p2.locator('input[name=rs]').count()) await p2.locator('input[name=rs]').first().check();
  await p2.fill('#s-nick', '爸爸');
  await p2.click('#s-go');
  await p2.waitForSelector('.s-reveal');
  const reveal = await p2.locator('main').innerText();
  if (!reveal.includes('你們各自怎麼選')) errs.push('no reveal');
  if (reveal.includes('年次') || reveal.includes('小宇') || reveal.includes('我剛')) errs.push('bad copy on reveal');
  await shot(p2, '02-slice-reveal.png');

  const revealUrl = await p2.evaluate(() => {
    const a = document.querySelector('a[href*="lineit/share"]');
    if (!a) return '';
    return new URL(a.href).searchParams.get('url') || '';
  });
  if (!revealUrl) errs.push('missing return reveal url');
  else {
    const p3 = await ctx2.newPage(); collect(p3, errs);
    await p3.goto(revealUrl, { waitUntil:'networkidle', timeout:30000 });
    await p3.waitForSelector('.s-reveal');
    const t = await p3.locator('main').innerText();
    if (!t.includes('你們各自怎麼選')) errs.push('return link did not reveal');
  }

  await p1.goto(BASE, { waitUntil:'networkidle' });
  await p1.evaluate(() => localStorage.setItem('life1980_preview_ab_v1', JSON.stringify({group:'A', id:'testA', assignedAt:Date.now(), started:true})));
  await p1.goto(BASE + 'family/?slice=night', { waitUntil:'networkidle' });
  await p1.waitForSelector('#r-p, #s-form');
  if (await p1.locator('#r-p').count()) await p1.click('#r-p');
  await p1.waitForSelector('#s-form');
  await p1.locator('input[name=ch]').nth(1).check();
  await p1.click('#s-go');
  await p1.waitForSelector('#sh-next');
  await p1.click('#sh-next');
  await p1.waitForSelector('#inv-skip, #inv-line');
  const inv = await p1.locator('main').innerText();
  if (!inv.includes('想把這一題傳給家人')) errs.push('invite not shown for group A');
  if (!inv.includes('和家人一起玩')) errs.push('invite missing 和家人一起玩');
  if (inv.includes('加入 LINE，和家人一起玩')) errs.push('old official-account invite copy');
  if (inv.includes('年次') || inv.includes('小宇')) errs.push('bad copy on invite');
  await shot(p1, '03-invite.png');
  await p1.click('#inv-skip');


  await p1.goto(`http://127.0.0.1:${PORT}/preview/family/?slice=eq1999`, { waitUntil:'networkidle', timeout:30000 });
  await p1.waitForSelector('#r-p, #s-form, #r-c', { timeout:20000 });
  const redir = p1.url();
  if (!/\/family\//.test(redir) || /\/preview\/family/.test(redir)) errs.push('preview family slice did not redirect: '+redir);
  if (await p1.locator('#r-p').count()) await p1.click('#s-back').catch(()=>{});

  await p1.goto(BASE + 'born/', { waitUntil:'networkidle' });
  await p1.waitForSelector('#new, main');
  const bornText = await p1.locator('body').innerText();
  if (!/1980剛出生/.test(bornText)) errs.push('born page missing title');
  if (/小宇|我剛/.test(bornText)) errs.push('bad name on born');
  if (!/回首頁/.test(bornText)) errs.push('born missing back link');
  await shot(p1, '06-born-mobile.png');
  await pd.goto(BASE + 'born/', { waitUntil:'networkidle' });
  await pd.waitForSelector('#new, main');
  await shot(pd, '06-born-desktop.png');

  const bodyScan = land.xiaoyu || land.wo;
  console.log(JSON.stringify({ land, shareOk: /s=/.test(shareUrl), role, revealHasBoth: reveal.includes('1980剛成家') && reveal.includes('1980剛出生'), goatCallsOnLocalhost: goatCalls.length, errors: errs }, null, 2));
  await browser.close();
  srv.kill();
  process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
