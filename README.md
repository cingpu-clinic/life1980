# 1980重來一次

正式網址：https://cingpu-clinic.github.io/life1980/

你想回到 1980 年的哪一邊？

- **1980剛成家**（從 24 歲開始）：https://cingpu-clinic.github.io/life1980/family/
- **1980剛出生**（從 0 歲開始）：https://cingpu-clinic.github.io/life1980/born/
- **1980 廟口籤**（媽祖六十甲子籤，文鳥叼籤的小遊戲）：https://cingpu-clinic.github.io/life1980/fortune/
- **廟口講古**（包公斷案・七俠五義）：https://cingpu-clinic.github.io/life1980/jianggu/

首頁計數器顯示「已經有 N 人次回到 1980 年」，每按一次「1980剛成家」、「1980剛出生」、「抽一支 1980 廟口籤」、「廟口講古」或下方年代明信片就加 1，按的人通常會立刻看到數字跳動。這個總次數由 [Abacus](https://jasoncameron.dev/abacus/) 記錄，不經本站後端。分析事件仍送 [GoatCounter](https://life1980.goatcounter.com)，不放 cookie、不收集個人資料；GoatCounter 後台看到的是訪客數，與首頁總次數不同。

用瀏覽器開啟上面的網址，或直接打開本資料夾的 `index.html`。手機可用瀏覽器的「加到主畫面」。時間切片、計數、廟口籤與兩條路線的說明見 `docs/preview.md`，籤詩來源核對見 `research/fortune-sources.md`。

- 倉庫：https://github.com/cingpu-clinic/life1980
- 史實年表與來源：`research/timeline.md`
- 設計文件：`docs/design.md`
- 舊版單一路線（剛出生，玩到 46 歲）備份：`v1/`
- 測試：`cd tests && npm i && N=300 node sim.js`（剛出生）；`N=200 node sim-family.js`（剛成家）；`node preview-play.js`（需要 Chrome）

先前的 `/preview/` 網址會轉到正式站，並保留分享用的 `#s=`、`?s=`、`?slice=` 參數。

## PWA 與分享預覽

- `manifest.json`、`sw.js`、`icons/`（192 / 512 / maskable 512 / apple-touch 180 / favicon 32）：可「加到主畫面」，在 http/https 上第一次開啟後可離線遊玩。
- Service Worker 只在 http/https 註冊；直接雙擊 `index.html`（file://）照樣能玩，只是沒有離線快取。目前快取版本為 `life1980-v2.9`。改版時請把版本號往上加，舊快取會在啟動時清掉。
- `og-image.png`（1200×630）：LINE / Facebook / X 分享預覽圖。`index.html` 已填入絕對網址：
  - `og:url` = https://cingpu-clinic.github.io/life1980/
  - `og:image` / `twitter:image` = https://cingpu-clinic.github.io/life1980/og-image.png
- 已分享過的連結，LINE 會快取預覽；可用 https://poker.line.naver.jp/ 清除快取，Facebook 用 Sharing Debugger 重新抓取。

## 搜尋（SEO）

- 各頁已填入標題、說明、canonical、Open Graph / Twitter 卡片，以及 JSON-LD（首頁為 WebSite 與 VideoGame）。
- 網站地圖：https://cingpu-clinic.github.io/life1980/sitemap.xml
- 舊版 `/v1/` 與 `/preview/` 已設 `noindex`，不會出現在網站地圖裡。
- GitHub 專案站的 `robots.txt` 無法放在 `github.io` 網域根目錄（Google 只會讀 `https://cingpu-clinic.github.io/robots.txt`，那是整個帳號站的根，不是本專案），因此本專案不放 `robots.txt`。請在 Google Search Console 以網址前綴 `https://cingpu-clinic.github.io/life1980/` 驗證後，提交上面的網站地圖。
