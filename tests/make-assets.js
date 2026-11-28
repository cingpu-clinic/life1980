const { chromium } = require('playwright-core'); const path = require('path');
const F = "'PingFang TC','Noto Sans TC','Noto Sans CJK TC','Microsoft JhengHei',sans-serif";
const icon = (size, maskable) => `<html><body style="margin:0"><div style="width:${size}px;height:${size}px;background:#c0392b;display:flex;align-items:center;justify-content:center;font-family:${F}">
<div style="width:${size*(maskable?0.62:0.78)}px;height:${size*(maskable?0.56:0.70)}px;background:#5b4636;border-radius:${size*0.09}px;box-shadow:0 ${size*0.025}px 0 #3d2e23;display:flex;flex-direction:column;padding:${size*0.035}px;box-sizing:border-box">
<div style="flex:1;background:radial-gradient(ellipse at center,#fdf6e3 0%,#e8dcc0 75%,#cdbf9f 100%);border:${size*0.018}px solid #2b211a;border-radius:${size*0.1}px/${size*0.08}px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">
<div style="font-size:${size*(maskable?0.17:0.21)}px;font-weight:900;color:#c0392b;font-family:Georgia,serif;letter-spacing:-0.02em">1980</div>
<div style="font-size:${size*(maskable?0.075:0.09)}px;font-weight:900;color:#1f3a5f;margin-top:${size*0.02}px">台灣出生</div></div>
<div style="display:flex;justify-content:flex-end;gap:${size*0.03}px;padding-top:${size*0.02}px"><i style="width:${size*0.05}px;height:${size*0.05}px;border-radius:50%;background:#c9a66b;border:${size*0.008}px solid #2b211a"></i><i style="width:${size*0.05}px;height:${size*0.05}px;border-radius:50%;background:#c9a66b;border:${size*0.008}px solid #2b211a"></i></div>
</div></div></body></html>`;
const og = `<html><body style="margin:0"><div style="width:1200px;height:630px;background:#f6efe0;background-image:repeating-linear-gradient(0deg,transparent 0 31px,rgba(31,58,95,.07) 31px 32px);font-family:${F};position:relative;overflow:hidden;display:flex;align-items:center">
<div style="position:absolute;top:0;left:0;right:0;height:22px;background:#c0392b"></div><div style="position:absolute;bottom:0;left:0;right:0;height:22px;background:#1f3a5f"></div>
<div style="margin-left:60px;width:520px;height:440px;background:#5b4636;border-radius:44px;box-shadow:0 12px 0 #3d2e23,0 20px 40px rgba(0,0,0,.25);padding:26px;box-sizing:border-box;display:flex;flex-direction:column">
<div style="flex:1;background:radial-gradient(ellipse at center,#fdf6e3 0%,#e8dcc0 70%,#cdbf9f 100%);border:9px solid #2b211a;border-radius:70px/50px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden">
<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.05) 0 2px,transparent 2px 4px)"></div>
<div style="color:#1f3a5f;letter-spacing:.25em;font-size:22px">民國六十九年・西元一九八〇</div>
<div style="font-size:78px;font-weight:900;color:#c0392b;line-height:1.15;text-align:center;text-shadow:3px 3px 0 #fff;letter-spacing:.06em">1980年<br>在台灣出生</div></div>
<div style="display:flex;justify-content:flex-end;gap:18px;padding-top:14px"><i style="width:32px;height:32px;border-radius:50%;background:#c9a66b;border:4px solid #2b211a"></i><i style="width:32px;height:32px;border-radius:50%;background:#c9a66b;border:4px solid #2b211a"></i></div></div>
<div style="margin-left:56px;width:520px">
<div style="display:inline-block;background:#c0392b;color:#fff;font-weight:900;font-size:30px;padding:6px 20px;border-radius:12px">69年次人生模擬器</div>
<div style="font-size:42px;font-weight:900;color:#2b2b2b;line-height:1.35;margin-top:22px">重新活一次<br>你的46年</div>
<div style="font-size:26px;color:#5a5048;line-height:1.6;margin-top:18px">老三台・聯考・BB.Call・921<br>MSN・SARS・22K・疫情</div>
<div style="margin-top:26px;display:flex;gap:12px">${['解嚴','聯考','兵役','買房','12強'].map(t=>`<span style="border:3px solid #1f3a5f;color:#1f3a5f;border-radius:30px;padding:2px 14px;font-size:22px;font-weight:700">${t}</span>`).join('')}</div>
</div></div></body></html>`;
(async () => {
  const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--no-sandbox'] });
  const out = path.resolve(__dirname, '..');
  const jobs = [['icons/icon-192.png',192,icon(192)],['icons/icon-512.png',512,icon(512)],['icons/icon-maskable-512.png',512,icon(512,true)],['icons/apple-touch-icon.png',180,icon(180)],['icons/favicon-32.png',32,icon(32)]];
  for (const [f,s,h] of jobs){ const p = await b.newPage({viewport:{width:s,height:s}}); await p.setContent(h); await p.screenshot({path:path.join(out,f)}); await p.close(); }
  const p = await b.newPage({viewport:{width:1200,height:630}}); await p.setContent(og); await p.waitForTimeout(200); await p.screenshot({path:path.join(out,'og-image.png')});
  await b.close();
})();
