const { chromium } = require('playwright-core'); const path = require('path');
(async () => { const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
 const p = await (await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true })).newPage();
 await p.goto('file://' + path.resolve(__dirname,'../index.html')); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
 await p.screenshot({ path: path.resolve(__dirname,'../screenshots-v1/00-title.png') }); await b.close(); })();
