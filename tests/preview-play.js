const { chromium } = require('playwright-core');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const SHOT = path.join(ROOT, 'screenshots-v2');
const PORT = 8766;
const BASE = `http://127.0.0.1:${PORT}/preview/`;

function collect(page, bag){
  page.on('pageerror', e => bag.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type()==='error' && !/goatcounter|zgo\.at|Failed to load resource/.test(m.text())) bag.push('console.error: '+m.text()); });
  page.on('response', r => { if (r.status() >= 400 && !/goatcounter|zgo\.at/.test(r.url())) bag.push('HTTP '+r.status()+' '+r.url()); });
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
  const titleInfo = await p1.evaluate(() => ({
    title: document.title,
    h1: (document.querySelector('h1')||{}).innerText,
    nianci: document.documentElement.innerText.includes('年次'),
    hasSlices: !!document.getElementById('slices')
  }));
  if (titleInfo.nianci) errs.push('年次 on title');
  if (!titleInfo.hasSlices) errs.push('missing 時間切片 button');
  await p1.screenshot({ path: path.join(SHOT, '00-preview-title.png') });

  await p1.click('#slices');
  await p1.waitForSelector('.slice-card');
  await p1.locator('.slice-card').first().click(); // 那一晚
  await p1.click('#r-c'); // 孩子視角
  await p1.waitForSelector('#s-form');
  await p1.screenshot({ path: path.join(SHOT, '01-slice-question.png') });
  await p1.locator('input[name=ch]').first().check();
  await p1.waitForTimeout(200);
  const rs = p1.locator('input[name=rs]');
  if (await rs.count()) await rs.first().check();
  await p1.fill('#s-nick', '小宇');
  await p1.click('#s-go');
  await p1.waitForSelector('#sh-url');
  const shareUrl = (await p1.locator('#sh-url').innerText()).trim();
  if (!shareUrl.includes('s=') && !shareUrl.includes('#s')) errs.push('share url missing payload: '+shareUrl);
  // localhost must not call goat
  const goatCalls = [];
  p1.on('request', r => { if (/goatcounter|zgo\.at/.test(r.url())) goatCalls.push(r.url()); });

  // second person
  const ctx2 = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true });
  const p2 = await ctx2.newPage(); collect(p2, errs);
  await p2.goto(shareUrl, { waitUntil:'networkidle', timeout:30000 });
  await p2.waitForSelector('#s-form');
  const role = await p2.locator('.s-kicker').innerText();
  if (!/爸媽/.test(role)) errs.push('second role not parent: '+role);
  // should not already show first person's choice
  const body2 = await p2.locator('main').innerText();
  if (body2.includes('你們各自怎麼選')) errs.push('reveal shown before second answer');
  await p2.locator('input[name=ch]').last().check();
  await p2.waitForTimeout(200);
  if (await p2.locator('input[name=rs]').count()) await p2.locator('input[name=rs]').first().check();
  await p2.fill('#s-nick', '爸爸');
  await p2.click('#s-go');
  await p2.waitForSelector('.s-reveal');
  const reveal = await p2.locator('main').innerText();
  if (!reveal.includes('你們各自怎麼選')) errs.push('no reveal');
  if (reveal.includes('年次')) errs.push('年次 on reveal');
  await p2.evaluate(() => window.scrollTo(0,0)); await p2.screenshot({ path: path.join(SHOT, '02-slice-reveal.png'), fullPage: true });

  // return link should also reveal in a third context
  const back = await p2.evaluate(() => document.querySelector('#sh-url, .fine') ? null : (document.querySelector('a[href*="s="], a[href*="lineit"]') && true));
  const revealUrl = await p2.evaluate(() => {
    const a = document.querySelector('a[href*="lineit/share"]');
    if (!a) return '';
    const u = new URL(a.href).searchParams.get('url');
    return u || '';
  });
  if (!revealUrl) errs.push('missing return reveal url');
  else {
    const p3 = await ctx2.newPage(); collect(p3, errs);
    await p3.goto(revealUrl, { waitUntil:'networkidle', timeout:30000 });
    await p3.waitForSelector('.s-reveal');
    const t = await p3.locator('main').innerText();
    if (!t.includes('你們各自怎麼選')) errs.push('return link did not reveal');
  }

  // Invite: force group A, complete 那一晚 again
  await p1.goto(BASE, { waitUntil:'networkidle' });
  await p1.evaluate(() => localStorage.setItem('life1980_preview_ab_v1', JSON.stringify({group:'A', id:'testA', assignedAt:Date.now(), started:true})));
  await p1.goto(BASE, { waitUntil:'networkidle' });
  await p1.click('#slices');
  await p1.locator('.slice-card').first().click();
  await p1.click('#r-c');
  await p1.locator('input[name=ch]').nth(1).check();
  await p1.click('#s-go');
  await p1.waitForSelector('#sh-next');
  await p1.click('#sh-next');
  await p1.waitForSelector('#inv-skip, #inv-line');
  const inv = await p1.locator('main').innerText();
  if (!inv.includes('想把這一題傳給家人')) errs.push('invite not shown for group A');
  if (inv.includes('年次')) errs.push('年次 on invite');
  await p1.screenshot({ path: path.join(SHOT, '03-invite.png') });
  await p1.click('#inv-skip');

  console.log(JSON.stringify({ titleInfo, shareOk: /s=/.test(shareUrl), role, revealHasBoth: reveal.includes('爸媽') && reveal.includes('孩子'), goatCallsOnLocalhost: goatCalls.length, errors: errs }, null, 2));
  await browser.close();
  srv.kill();
  process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
