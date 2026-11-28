# 1980重來一次：路線、時間切片與計數

正式網址：https://cingpu-clinic.github.io/life1980/

這個站是兩頁結構。第一頁是入口首頁，第二頁才是選中的路線。

- **1980剛成家**（從 24 歲開始）：約 1956 年出生，1980 年 24 歲成家，玩法與「剛出生」相同：隨機出身、逐年選擇、稱號與結果圖卡。故事從 24 歲走到 2026 年 70 歲，並穿插健檢、血壓、血糖、膝蓋與中風警訊等健康選擇（皆為虛構情節，不能代替就醫）。網址：`family/`
- **1980剛出生**（從 0 歲開始）：1980 年出生，從 0 歲走到約 46 歲。網址：`born/`

舊版單一「剛出生」遊戲（玩到 46 歲）仍可在 `v1/` 打開，首頁不會特別放這個入口。先前的預覽網址 `preview/`、`preview/born/`、`preview/family/` 會轉到對應的新網址，並保留 `?slice=`、`#s=`、`?s=` 等分享參數。

首頁對話框與兩個入口按鈕正中間，用米色圓角卡片、細 sage 綠框顯示「已經有／N／人回到 1980 年」。

## 時間切片

首頁下方「那些年，你怎麼選？」是可橫向滑動的年代明信片。點進去後選擇「1980剛成家」或「1980剛出生」的視角作答，選完可以傳給家人，兩邊都答了才並排揭曉。

第一人作答後，答案寫進網址雜湊（`#s=`），分享前可預覽內容。用 LINE 分享（`social-plugins.line.me/lineit/share` 或文字訊息）。對方開啟後先回答自己的視角，兩邊都送出才並排揭曉，再把揭曉連結傳回。連結只帶虛構關卡的選擇、預設或自填理由、選填稱呼，不含健康資料。

## 追蹤 hook（預設關閉）

`Track.track(event, props)` 事件：`open`、`start`、`replay`、`level_complete`、`invite_impression`、`invite_click`、`invite_skip`。屬性含 group、匿名代號、時間、`?src=` 入口。永不記錄自由填寫的理由。

預設不送網路請求。加上 `?debug=1` 才寫入 console 與 localStorage。以後若要接自己的計數端點，在 `PREVIEW_CFG.ENDPOINT` 與 `PREVIEW_CFG.TRACK_ON` 打開即可（見 `js/track.js`）。這與 GoatCounter 公開人數是分開的。

## 公開遊玩人數（GoatCounter）

本站接 [GoatCounter](https://life1980.goatcounter.com)，不放 cookie、不收個資。關閉自動頁面瀏覽，只送自訂事件：

- `event/start`：首頁按下「1980剛成家」或「1980剛出生」，或在時間切片裡選了其中一條路線。同一分頁稍後再按「開始新的人生」不會再送（用 sessionStorage 記住）。若直接打開遊戲頁、沒經過首頁按鈕，則仍在「開始新的人生」時計算。舊版 `v1/` 仍在「開始新的人生」時計算。
- `event/route-family`、`event/route-born`：用來區分按了哪一條路線（不影響首頁人數）。
- `event/finish`：走到結局（剛出生約 46 歲，剛成家 70 歲）
- 另送 `event/slice-{id}`：完成一則時間切片作答

`?debug=1`、localhost、`file://` 不會送出。若官方 count.js 未能及時載入，或即將離開頁面，會改送 GoatCounter 的計數像素（`/count?p=event/start&e=true`），並用 `sendBeacon` 或稍等再跳轉，避免點了按鈕卻沒算到。

數字來自 `https://life1980.goatcounter.com/counter/event%2Fstart.json` 的 `count`。讀取失敗、尚未有資料，或公開計數仍為 0 時，顯示溫暖的後備文案「快來當第一批回到 1980 年的人」，不留空白，也不顯示假數字。公開計數器最多可能快取四小時，所以剛玩完不一定立刻看到數字增加。

**這個 N 代表什麼：** GoatCounter 文件寫明，公開計數器的 `count` 是「訪客數」（visitors），`count_unique` 與它相同。系統用 IP 與瀏覽器類型在記憶體裡辨認工作階段（最多約 8 小時），同一人在短時間內重覆開始，通常只會算一次。因此標題用「人」而不是「人次」，避免讓人以為每一次點擊都會加一。

## 語音

可選朗讀（Web Speech API，優先 zh-TW，預設慢速）。不支援的裝置會自動隱藏按鈕。iOS 需先點一下才能出聲；Chrome 長句每 9 秒續唸一次。
