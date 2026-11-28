const { chromium } = require('playwright-core');
const path = require('path');
const RUNS = +(process.env.RUNS || 6);
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
  page.on('dialog', d => d.accept());
  const url = 'file://' + path.resolve(__dirname, '../born/index.html');
  await page.goto(url);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const shots = process.env.SHOTS === '1';
  const outDir = path.resolve(__dirname, '../screenshots-v1');
  const results = [];
  for (let run = 0; run < RUNS; run++){
    await page.click('#new');
    if (run === 0 && shots) await page.screenshot({ path: outDir + '/01-create.png' });
    if (run % 3 === 1) await page.click('#reroll');
    await page.click('#go');
    let steps = 0, shotTaken = false, reloaded = false;
    while (steps++ < 2000){
      const phase = await page.evaluate(() => S && S.phase);
      if (phase !== 'play') break;
      const age = await page.evaluate(() => S.age);
      if (!reloaded && age === 20){ await page.reload(); await page.click('#cont'); reloaded = true; }
      if (shots && run === 0 && !shotTaken){
        const hasNews = await page.$('.card.k-hist.active');
        const yr = await page.evaluate(() => S.year);
        if (hasNews && yr === 1987){ await page.waitForTimeout(400); await page.evaluate(() => { const el = document.querySelector('.card.active'); const c = document.querySelector('.cal'); const hud = document.querySelector('.hud').offsetHeight; window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - hud - 8); }); await page.waitForTimeout(300); await page.screenshot({ path: outDir + '/02-year-news.png' }); shotTaken = true; }
      }
      const opts = await page.$$('.opt');
      if (opts.length){ await opts[Math.floor(Math.random() * opts.length)].click(); continue; }
      const nx = await page.$('#next');
      if (nx){ await nx.click(); continue; }
      errors.push('stuck at age ' + age); break;
    }
    const info = await page.evaluate(() => { const E = computeEnding(); return { name:S.name, g:S.gender, bp:S.bp, fam:S.fam, edu:S.edu, school:S.school, uni:S.uni, career:S.career, stage:S.stage, married:!!(S.partner&&S.partner.married), kids:S.kids.length, house:!!S.house, nw:Math.round(netWorth()/1e4)+'萬', money:Math.round(S.money/1e4)+'萬', title:E.main.t, mems:S.mem.length, events:Object.keys(S.seen).length, stats:S.st }; });
    results.push(info);
    if (run === 0 && shots){ await page.waitForTimeout(300); await page.screenshot({ path: outDir + '/03-ending.png', fullPage: true }); }
    // 下載圖卡測試
    if (run === 0){
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 5000 }).catch(() => null), page.click('#png')]);
      if (!dl) errors.push('no download'); else await dl.saveAs(path.resolve(__dirname, 'card-test.png'));
    }
    // 未來模式
    if (run === 1){
      await page.click('#future');
      for (let i = 0; i < 400; i++){
        const ph = await page.evaluate(() => S.phase); if (ph !== 'play') break;
        const opts = await page.$$('.opt'); if (opts.length){ await opts[0].click(); continue; }
        const nx = await page.$('#next'); if (nx){ await nx.click(); continue; } errors.push('future stuck'); break;
      }
      results[results.length-1].futureEnd = await page.evaluate(() => S.phase + '@' + S.age);
    }
    await page.evaluate(() => { clearSave(); S = null; renderTitle(); });
  }
  console.log(JSON.stringify(results, null, 1));
  console.log('ERRORS:', errors.length ? errors.join('\n') : 'none');
  await browser.close();
})();
