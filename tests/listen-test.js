/* 廟口籤「念給我聽」按鈕測試：本機（預設）或正式站（LISTEN_LIVE=1）。國語用假的 speechSynthesis 驗邏輯；台語播真的 mp3。 */
const { chromium } = require('playwright-core');
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const SHOT = path.join(ROOT, 'screenshots-v2');
const LIVE = process.env.LISTEN_LIVE === '1';
const BASE = LIVE ? 'https://cingpu-clinic.github.io/life1980/' : 'http://127.0.0.1:8777/';
const tag = LIVE ? 'live-' : '';
const N = parseInt(process.env.LISTEN_N || '23', 10);
(async () => {
  fs.mkdirSync(SHOT, { recursive: true });
  const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true, locale:'zh-TW', serviceWorkers:'block' });
  await ctx.addInitScript(() => {
    const spoken = (window.__spoken = []);
    const fake = {
      speaking:false, _t:null,
      getVoices(){ return [{ lang:'zh-TW', name:'Fake Mei-Jia' }]; },
      addEventListener(){}, cancel(){ clearTimeout(this._t); this.speaking = false; },
      speak(u){ spoken.push(u.text); this.speaking = true; this._t = setTimeout(() => { this.speaking = false; u.onend && u.onend(); }, 60); }
    };
    Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable:true });
    window.SpeechSynthesisUtterance = function(t){ this.text = t; };
  });
  const net = [], errs = [];
  const page = await ctx.newPage();
  page.on('request', r => { if (/abacus|goatcounter/.test(r.url()) && !/gc\.zgo\.at/.test(r.url())) net.push(r.url()); });
  page.on('pageerror', e => errs.push(e.message));
  const state = () => page.evaluate(() => ({
    listenHidden: document.getElementById('listen').hidden,
    zhHidden: document.getElementById('spkZh').hidden, twHidden: document.getElementById('spkTw').hidden,
    zhOn: document.getElementById('spkZh').classList.contains('playing'), twOn: document.getElementById('spkTw').classList.contains('playing'),
    zhTxt: document.querySelector('#spkZh .spk-tx').textContent, twTxt: document.querySelector('#spkTw .spk-tx').textContent,
    note: document.getElementById('listenNote').textContent, status: document.getElementById('listenStatus').textContent
  }));
  // 1. 一般玩家：只看得到國語
  await page.goto(BASE + 'fortune/?debug=1#n=' + N, { waitUntil:'networkidle' }); await page.waitForTimeout(500);
  console.log('PLAIN', JSON.stringify(await state()));
  // 2. 試用旗標
  await page.goto(BASE + 'fortune/?debug=1&tts=1#n=' + N, { waitUntil:'networkidle' }); await page.reload({ waitUntil:'networkidle' }); await page.waitForTimeout(600);
  console.log('TRIAL', JSON.stringify(await state()));
  await page.locator('#spkTw').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(SHOT, tag + '15-fortune-listen-mobile.png'), fullPage:true });
  await page.locator('#listen').screenshot({ path: path.join(SHOT, tag + '15-fortune-listen-buttons.png') });
  // 3. 國語：播放→再按停止
  await page.click('#spkZh'); await page.waitForTimeout(80);
  console.log('ZH start', JSON.stringify(await state()));
  await page.click('#spkZh'); await page.waitForTimeout(80);
  console.log('ZH stop', JSON.stringify(await state()));
  await page.click('#spkZh'); await page.waitForTimeout(1500);
  console.log('ZH spoken', JSON.stringify(await page.evaluate(() => window.__spoken.slice(-9))), 'after-end', JSON.stringify(await state()));
  // 4. 台語：播真的 mp3
  await page.click('#spkTw'); await page.waitForTimeout(1200);
  const au = async () => page.evaluate(() => { const a = Array.from(document.querySelectorAll('audio')); return 'n/a'; });
  console.log('TW start', JSON.stringify(await state()));
  // 切到國語：台語要停
  await page.click('#spkZh'); await page.waitForTimeout(100);
  console.log('SWITCH to ZH', JSON.stringify(await state()));
  await page.click('#spkTw'); await page.waitForTimeout(300);
  await page.click('#spkTw'); await page.waitForTimeout(200);
  console.log('TW toggled off', JSON.stringify(await state()));
  // 5. 再抽一支（換籤）要停止播放
  await page.click('#spkTw'); await page.waitForTimeout(300);
  await page.click('#againBtn'); await page.waitForSelector('#result:not([hidden])', { timeout: 8000 });
  console.log('AFTER AGAIN', JSON.stringify(await state()));
  console.log('NET', JSON.stringify(net), 'ERRS', JSON.stringify(errs));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
