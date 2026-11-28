# 1980年在台灣出生｜69年次人生模擬器（v1 原型）

- 遊玩：直接用瀏覽器開啟 `index.html`（離線可玩），或把整個資料夾放到任何靜態主機（GitHub Pages、Netlify、Cloudflare Pages…）。
- 史實年表與來源：`research/timeline.md`
- 設計文件（數值、事件格式、如何新增事件、v2 點子）：`docs/design.md`
- 測試：`cd tests && npm i && N=500 node sim.js`（純 Node 模擬）；`RUNS=3 SHOTS=1 node play.js`（需要 Chrome，路徑寫在 play.js）

## v1.1：PWA 與分享預覽

- `manifest.json`、`sw.js`、`icons/`（192 / 512 / maskable 512 / apple-touch 180 / favicon 32）：可「加到主畫面」，在 http/https 上第一次開啟後可離線遊玩。
- Service Worker 只在 http/https 註冊；直接雙擊 `index.html`（file://）照樣能玩，只是沒有離線快取。
- `og-image.png`（1200×630）：LINE / Facebook / X 分享預覽圖。
- **上線後必做**（index.html 的 `<head>` 裡有標 `TODO` 的註解）：
  1. 把 `https://YOUR-DOMAIN.example/` 換成正式網址，取消註解 `og:url` 與 `og:image` 這兩行（LINE 需要絕對網址才抓得到圖）。
  2. `twitter:image` 也改成同一個絕對網址。
  3. 每次改版請把 `sw.js` 的 `CACHE` 版本號往上加（例如 `life1980-v1.2`）。
  4. 已分享過的連結，LINE 會快取預覽；可用 https://poker.line.naver.jp/ 清除快取，Facebook 用 Sharing Debugger 重新抓取。
- 素材產生腳本：`tests/make-assets.js`；PWA 測試：`tests/pwa-test.js`。
