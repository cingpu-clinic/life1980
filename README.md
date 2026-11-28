# 1980重來一次（v1.4）

正式網址：https://cingpu-clinic.github.io/life1980/

- 預覽版（入口首頁、1980剛成家、1980剛出生、時間切片）：https://cingpu-clinic.github.io/life1980/preview/　說明見 `docs/preview.md`

遊玩人數以 [GoatCounter](https://life1980.goatcounter.com) 統計，不放 cookie、不收集個人資料；頁面上的數字是「開始一局」的訪客數，不是網頁被打開的次數。

從 BB.Call、聯考到 22K……你 1980 年出生的人生，重來一次會一樣嗎？玩到 46 歲，看你拿到什麼人生稱號。

- 遊玩：用瀏覽器開啟上面的網址，或直接打開本資料夾的 `index.html`（離線可玩）。手機可用瀏覽器的「加到主畫面」。
- 倉庫：https://github.com/cingpu-clinic/life1980
- 史實年表與來源：`research/timeline.md`
- 設計文件（數值、事件格式、如何新增事件、v2 點子）：`docs/design.md`
- 測試：`cd tests && npm i && N=500 node sim.js`（純 Node 模擬）；`RUNS=3 SHOTS=1 node play.js`（需要 Chrome，路徑寫在 play.js）

## PWA 與分享預覽

- `manifest.json`、`sw.js`、`icons/`（192 / 512 / maskable 512 / apple-touch 180 / favicon 32）：可「加到主畫面」，在 http/https 上第一次開啟後可離線遊玩。
- Service Worker 只在 http/https 註冊；直接雙擊 `index.html`（file://）照樣能玩，只是沒有離線快取。目前快取版本為 `life1980-v1.5`。
- `og-image.png`（1200×630）：LINE / Facebook / X 分享預覽圖。`index.html` 已填入絕對網址：
  - `og:url` = https://cingpu-clinic.github.io/life1980/
  - `og:image` / `twitter:image` = https://cingpu-clinic.github.io/life1980/og-image.png
- 之後若改網域或改版，請記得：
  1. 同步更新 `og:url`、`og:image`、`twitter:image` 的絕對網址（LINE 需要絕對網址才抓得到圖）。
  2. 每次改版請把 `sw.js` 的 `CACHE` 版本號往上加（例如 `life1980-v1.5`）。
  3. 已分享過的連結，LINE 會快取預覽；可用 https://poker.line.naver.jp/ 清除快取，Facebook 用 Sharing Debugger 重新抓取。
- 素材產生腳本：`tests/make-assets.js`；PWA 測試：`tests/pwa-test.js`。
