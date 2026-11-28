/* 生活點滴（隨機事件）：童年、校園、青春、工作、愛情、家庭、中年，以及「未來」 */
'use strict';
E([
/* ===== 0–5 歲 ===== */
{id:'r_shoujing', a:[1,5], title:'阿嬤帶你去收驚',
 tx:'你晚上一直哭鬧，阿嬤說你「著驚」了，抱著你去廟裡給師父收驚，還拿你的衣服在香爐上繞了三圈。',
 fx:{happy:3, health:2, parents:2}, r:'回家後你睡得特別香，阿嬤說：「有效喔！」'},
{id:'r_guaiguai', a:[2,7], title:'乖乖還是可樂果？',
 tx:'柑仔店的玻璃罐裡擺滿零食，媽媽給你五塊錢。',
 ch:[
  {t:'乖乖！裡面有玩具', fx:{happy:5}, r:'你拆到一個小小的塑膠玩具，開心了一整天。', mem:'小時候拿五塊錢去柑仔店買乖乖，最期待裡面的玩具。'},
  {t:'可樂果，豌豆酥一口接一口', fx:{happy:4}, r:'你吃到手指都是鹹鹹的味道。'},
  {t:'存起來放進小豬撲滿', fx:{money:5, smarts:2}, r:'你搖搖撲滿，聽見硬幣叮噹響。'}
 ]},
{id:'r_cartoon', a:[3,9], title:'晚上六點的卡通時間',
 tx:'晚上六點，卡通準時開播。你最愛看哪一部？',
 ch:[
  {t:'《小叮噹》', fx:{happy:5, smarts:2}, set:'cartoon_dora', r:'你好想要一個竹蜻蜓，飛去學校就不會遲到了。', mem:'每天傍晚準時看《小叮噹》。'},
  {t:'《無敵鐵金剛》', fx:{happy:5, health:1}, set:'cartoon_mazinger', r:'你拿紙箱做了一套鐵金剛裝，被媽媽丟進回收。'},
  {t:'《小甜甜》', fx:{happy:5, social:2}, set:'cartoon_candy', r:'你跟鄰居玩「誰是安東尼」的遊戲。'}
 ]},
{id:'r_tricycle', a:[2,5], title:'三輪車翻車',
 tx:'你騎著三輪車從騎樓衝下來，連人帶車翻了過去，膝蓋擦破一大塊皮。',
 ch:[
  {t:'放聲大哭', fx:{health:-2, parents:3}, r:'媽媽幫你擦紅藥水，痛得你哇哇叫。'},
  {t:'忍住，自己爬起來', fx:{health:-2, happy:2}, r:'鄰居阿伯說：「這个囡仔有骨氣！」'}
 ]},
{id:'r_vaccine', a:[0,2], title:'打預防針',
 tx:'衛生所的護士阿姨拿著針筒走過來，你看到針頭的瞬間就開始扭動。', fx:{health:4, happy:-2}, r:'打完後媽媽買了一支養樂多給你，你立刻忘記剛剛有多痛。'},
{id:'r_daigong', a:[3,11], cond:s => ['factory','grand','farmer','shop'].includes(s.fam) || s.bp === 'tpcounty', title:'家庭代工',
 tx:'客廳堆滿了一箱箱的聖誕燈泡和塑膠花，全家晚上一起做代工，做一個賺幾毛錢。',
 ch:[
  {t:'幫忙一起做', fx:{money:300, parents:5, happy:-1}, r:'你的手指被鐵絲戳了好幾次，但媽媽說你做得最快。', mem:'晚上全家一起做家庭代工，客廳堆滿聖誕燈泡。', mw:4},
  {t:'假裝寫功課偷看電視', fx:{happy:3, parents:-2}, r:'被抓包了，作業本被沒收一晚。'}
 ]},
{id:'r_market', a:[2,6], title:'跟阿嬤去菜市場',
 tx:'清晨跟著阿嬤去菜市場，豬肉攤、魚攤、賣菜的阿桑都在喊價。',
 fx:{social:4, happy:2}, r:'賣魚丸的阿姨每次都偷塞一顆給你吃，你成了市場的「吉祥物」。'},
{id:'r_newyear', a:[3,10], title:'過年放鞭炮',
 tx:'除夕夜，堂哥拿出一大把沖天炮和水鴛鴦。',
 ch:[
  {t:'跟著堂哥一起放', odds:{p:0.8, win:{fx:{happy:6}, r:'沖天炮咻一聲飛上天，你覺得自己是全世界最勇敢的小孩。', mem:'除夕夜跟堂哥放沖天炮。'}, lose:{fx:{health:-3, happy:-2}, r:'水鴛鴦在你腳邊炸開，你的新褲子破了一個洞。'}}},
  {t:'摀著耳朵躲在阿嬤後面', fx:{happy:2, parents:2}, r:'阿嬤塞給你一個大紅包。'}
 ]},
{id:'r_hongbao', a:[5,12], title:'紅包錢「媽媽先幫你存」',
 tx:'過年收到一大疊紅包，你數了一下，有好幾千塊！媽媽走過來：「來，媽媽先幫你存起來。」',
 ch:[
  {t:'乖乖交出去', fx:{parents:3, money:1000}, r:'那筆錢……你這輩子再也沒見過（媽媽說有存進你的郵局帳戶啦）。'},
  {t:'偷偷藏一個在枕頭下', fx:{happy:4, money:500}, r:'你用那五百塊買了一整套貼紙。'}
 ]},
{id:'r_blacktv', a:[0,5], title:'家裡換彩色電視了',
 tx:'爸爸搬回一台有木頭外殼、遙控器還有線的彩色電視，全家坐在前面看了一整晚。', fx:{happy:4}},
/* ===== 6–12 歲 ===== */
{id:'r_lunch', a:[6,12], title:'蒸便當的味道',
 tx:'早上把媽媽做的便當放進蒸飯箱，中午打開，整間教室都是滷蛋和高麗菜的味道。',
 ch:[
  {t:'跟同學交換菜色', fx:{social:4, happy:2}, r:'你的香腸換到了同學的炸排骨，覺得賺翻了。'},
  {t:'一個人默默吃完', fx:{health:2}, r:'媽媽的菜，一口都捨不得給別人。'}
 ]},
{id:'r_fulishe', a:[6,14], title:'福利社搶購',
 tx:'下課鐘一響，全班衝向福利社。今天要買什麼？',
 ch:[
  {t:'科學麵，捏碎撒調味粉', fx:{happy:4, health:-1}, r:'你把科學麵捏得粉碎，倒進嘴裡的那一刻最幸福。'},
  {t:'王子麵＋一瓶養樂多', fx:{happy:3}, r:'完美的下午茶組合。'},
  {t:'省錢，喝飲水機的水就好', fx:{money:20, smarts:1}, r:'你看著別人吃，口水默默吞下去。'}
 ]},
{id:'r_chuochuo', a:[6,12], title:'柑仔店的戳戳樂',
 tx:'柑仔店的牆上掛著一張戳戳樂，最大獎是一台遙控車！戳一次五塊錢。',
 ch:[
  {t:'戳！', odds:{p:0.1, win:{fx:{happy:10}, r:'大獎！遙控車是你的了！整條巷子的小孩都來你家玩。', mem:'戳戳樂戳中了遙控車大獎，成了巷子裡的英雄。', mw:4}, lose:{fx:{happy:-1, money:-5}, r:'戳到一顆小小的糖果。'}}},
  {t:'不戳，那是騙小孩的', fx:{smarts:2}, r:'老闆瞪了你一眼。'}
 ]},
{id:'r_famicom', a:[7,14], ys:[1987,1996], title:'紅白機／小霸王',
 tx:'同學家有一台紅白機，插上「超級瑪利歐」的卡匣，要先吹一吹才讀得到。',
 ch:[
  {t:'每天放學去同學家打', fx:{happy:6, social:4, smarts:-1}, r:'你們輪流玩，誰死了就換人。你終於救出了公主。', mem:'放學去同學家打紅白機，卡匣要先吹一吹。', mw:4},
  {t:'拜託爸媽買一台小霸王', if:s => s.wealth >= 1, fx:{happy:8, parents:-3, smarts:-2}, set:'console', r:'爸媽終於買了，條件是成績不能退步。（後來退步了）'},
  {t:'乖乖回家寫功課', fx:{smarts:3}, r:'你在作業簿上畫了一隻瑪利歐。'}
 ]},
{id:'r_dodge', a:[7,12], title:'躲避球大賽',
 tx:'體育課打躲避球，球速快到會「咻」一聲。你是哪一型？',
 ch:[
  {t:'外場殺手，專門K人', fx:{health:3, social:3}, r:'你一球打中隔壁班最強的人，全班歡呼。'},
  {t:'內場閃躲王，最後一個活著', fx:{health:3, happy:4}, r:'你一個人閃了五分鐘，大家都在喊你的名字。'},
  {t:'被打到臉，流鼻血', fx:{health:-2, happy:-2}, r:'你衛生紙塞著鼻孔回教室，同學說你很勇敢。'}
 ]},
{id:'r_summerhw', a:[7,14], title:'暑假作業最後一天',
 tx:'明天就開學了，暑假作業還有一半沒寫，日記更是一個字都沒寫。',
 ch:[
  {t:'熬夜趕工，日記全寫「今天天氣晴」', fx:{health:-2, smarts:1}, r:'你寫了三十篇「今天天氣晴，我很快樂」。老師批了一個「?」。', mem:'暑假最後一天熬夜趕作業，日記全寫天氣晴。'},
  {t:'跟同學借來「參考」', fx:{social:3, smarts:-2}, r:'你們抄到連錯字都一模一樣，一起被叫去罰站。'}
 ]},
{id:'r_100', a:[6,12], title:'考了一百分！',
 tx:'數學考卷發下來，紅筆寫著大大的「100」。',
 cond:s => s.st.smarts >= 50,
 ch:[
  {t:'拿回家給爸媽看', fx:{parents:5, happy:5}, r:'爸爸給了你十塊錢，媽媽把考卷貼在冰箱上。'},
  {t:'低調收進書包', fx:{smarts:2}, r:'你覺得考一百分是應該的。（有點欠揍）'}
 ]},
{id:'r_spank', a:[6,15], title:'被打手心',
 tx:'作業忘了帶，導師拿出藤條：「手伸出來。」那個年代，體罰還很常見。',
 ch:[
  {t:'乖乖伸手', fx:{health:-1, happy:-3, smarts:1}, r:'啪！啪！手心紅了一片。回家不敢說，怕又被打一次。', mem:'忘記帶作業被藤條打手心，回家不敢說。'},
  {t:'說作業被狗吃了', fx:{happy:-2, social:2}, r:'老師冷笑：「你家有養狗嗎？」全班大笑。你多挨了兩下。'}
 ]},
{id:'r_dialect', a:[6,10], ys:[1986,1990], title:'「請說國語」',
 tx:s => `下課時你跟同學用${BIRTHPLACES[s.bp].dialect}聊天，被風紀股長記了名字。有些學校說方言要罰錢或掛牌子。`,
 ch:[
  {t:'乖乖改說國語', fx:{smarts:1, happy:-2}, r:'你覺得好像有一部分的自己被收起來了。'},
  {t:'回家跟阿嬤講，阿嬤很生氣', fx:{parents:3, happy:1}, r:'阿嬤說：「講咱的話有什麼不對！」那天晚上你跟阿嬤講了好多話。', mem:s => `國小被規定「說國語」，回家跟阿嬤說了一整晚的${BIRTHPLACES[s.bp].dialect}。`, mw:4}
 ]},
{id:'r_monitor', a:[7,12], title:'班級幹部選舉',
 tx:'新學期選幹部，同學提名你當……',
 ch:[
  {t:'班長', fx:{social:5, happy:-1, smarts:1}, r:'你每天喊「起立、立正、敬禮」，喊到喉嚨沙啞。'},
  {t:'衛生股長', fx:{social:2, health:1}, r:'你負責檢查大家的手帕衛生紙，權力很大。'},
  {t:'什麼都不當，當個快樂的小學生', fx:{happy:4}, r:'不用負責任的人生，最輕鬆。'}
 ]},
{id:'r_cram', a:[8,15], title:'要不要去補習？',
 tx:'班上一半的同學放學後都去補習班，數學、英文、珠心算、作文……媽媽也在問你。',
 ch:[
  {t:'去補數學和英文', fx:{smarts:6, happy:-4, money:-2000}, set:'cram', r:'你每天晚上九點才回家，便利商店的御飯糰就是晚餐。'},
  {t:'去學珠心算', fx:{smarts:4, happy:-1}, r:'你在空中撥著看不見的算盤，同學覺得你很神。'},
  {t:'不要！我要玩', fx:{happy:5, health:2}, r:'你在巷子裡玩到天黑，媽媽在陽台喊你回家吃飯。'}
 ]},
{id:'r_comics', a:[9,17], title:'漫畫出租店',
 tx:'學校附近的漫畫店，一本兩塊錢，裡面擠滿了穿制服的學生。《七龍珠》出新的一集了！',
 ch:[
  {t:'看到店老闆趕人', fx:{happy:6, smarts:-1, money:-50}, r:'你一口氣看完十本，走出店門天已經黑了。', mem:'在漫畫出租店一口氣看完十本《七龍珠》。'},
  {t:'把漫畫藏在課本裡偷看', odds:{p:0.6, win:{fx:{happy:5}, r:'成功看完一整本！'}, lose:{fx:{happy:-4, parents:-2}, r:'被老師沒收了。期末才還你，而且還是借別人的。'}}}
 ]},
{id:'r_stickers', a:[6,11], title:'尪仔標與貼紙',
 tx:'下課時大家在地上拍尪仔標，贏的人可以把對方的拿走。',
 ch:[
  {t:'下場一決勝負', odds:{p:0.5, win:{fx:{happy:5, social:2}, r:'你贏了一整疊！鐵盒子塞得滿滿的。'}, lose:{fx:{happy:-3}, r:'輸光了。你發誓明天要報仇。'}}},
  {t:'在旁邊當裁判', fx:{social:3}, r:'公正的裁判，人人尊敬。'}
 ]},
{id:'r_rubber', a:[6,11], title:'跳橡皮筋',
 tx:'下課時同學把橡皮筋串成一條長繩，從腳踝、膝蓋、腰一路升到「舉手」高度。', fx:{health:3, social:3, happy:2}, r:'你跳到「頭頂」那一關，大家都叫你「跳高選手」。'},
{id:'r_trip', a:[7,12], title:'遠足',
 tx:'學校要遠足了！你前一晚興奮得睡不著。去哪裡呢？',
 ch:[
  {t:'九族文化村', fx:{happy:6, social:3}, r:'你在纜車上……喔不，那時還沒有纜車。你在園區裡跑了一整天。'},
  {t:'動物園', fx:{happy:5, smarts:2}, r:'你拍了一整卷底片，回家洗出來大部分都是模糊的。'},
  {t:'附近的山上', fx:{happy:4, health:3}, r:'媽媽準備的壽司跟滷蛋，在山頂吃最好吃。'}
 ]},
{id:'r_typhoon', a:[7,25], title:'颱風假',
 tx:'晚上十點，全家守在電視前等縣市長宣布明天放不放颱風假。',
 ch:[
  {t:'求神拜佛拜託放假', odds:{p:0.6, win:{fx:{happy:6}, r:'放假了！你高興得跳起來。結果隔天外面只有小雨，出大太陽。'}, lose:{fx:{happy:-3}, r:'沒放。隔天你頂著風雨去上學，雨傘開花。'}}}
 ]},
{id:'r_dog', a:[6,14], title:'撿到一隻小狗',
 tx:'放學路上，一隻小土狗一直跟著你，還搖著尾巴。',
 ch:[
  {t:'帶回家，拜託爸媽收留', odds:{p:0.6, win:{fx:{happy:8, health:2}, set:'dog', r:'爸媽終於點頭。你給牠取名「小黑」，牠成了你最好的朋友。', mem:'撿到小土狗「小黑」，牠陪你度過了整個童年。', mw:5}, lose:{fx:{happy:-4}, r:'媽媽說家裡太小養不下。你偷偷把便當的肉留給牠吃了一個月。'}}},
  {t:'摸摸牠的頭，說再見', fx:{happy:-1}, r:'你一步三回頭。'}
 ]},
{id:'r_bike', a:[6,10], title:'學騎腳踏車',
 tx:'爸爸在後面扶著腳踏車：「不要怕，我有扶著！」',
 fx:{health:4, happy:3, parents:3}, r:'騎了好遠你才發現爸爸早就放手了。你回頭看，他在遠遠的地方對你揮手。', mem:'學騎腳踏車，回頭發現爸爸早就放手了。', mw:4},
{id:'r_pencilbox', a:[6,10], title:'多功能鉛筆盒',
 tx:'同學有一個雙面開、會彈出削鉛筆機和放大鏡的鉛筆盒，全班都圍過去看。',
 ch:[
  {t:'吵著要買一樣的', fx:{happy:5, parents:-2, money:-150}, r:'你終於擁有了「變形金剛鉛筆盒」，上課一直按來按去。'},
  {t:'繼續用鐵製鉛筆盒', fx:{smarts:1}, r:'鐵鉛筆盒摔不壞，還可以當武器。'}
 ]},
{id:'r_flag', a:[7,17], title:'升旗典禮',
 tx:'週一早上升旗典禮，校長在台上講了半小時，太陽好大。', fx:{health:-1}, r:'隔壁班有人昏倒了，你羨慕他可以去保健室吹冷氣。'},
{id:'r_movie', a:[5,12], title:'第一次進電影院',
 tx:'爸媽帶你去戲院看電影，買了一包鹹酥雞和一瓶黑松汽水。', fx:{happy:5, parents:3}, r:'片子演什麼你忘了，但戲院的味道你記得一輩子。'},
/* ===== 12–18 歲 ===== */
{id:'r_hair', a:[12,17], ys:[1992,1998], title:'髮禁與教官',
 tx:'學校規定男生三分頭、女生耳下一公分，教官每天拿著尺在校門口量。',
 ch:[
  {t:'偷偷留長一點點', odds:{p:0.5, win:{fx:{happy:4}, r:'你成功躲過了一個月的檢查，覺得自己很帥／很美。'}, lose:{fx:{happy:-4}, r:'被教官抓到，當場被剃了一塊，只好回家剃光。', mem:'國中被教官抓到頭髮太長，當場剃掉一塊。'}}},
  {t:'乖乖遵守', fx:{smarts:1}, r:'你頂著標準的學生頭，拍了一張很「規矩」的畢業照。'}
 ]},
{id:'r_crush', a:[13,18], cond:s => !s.partner, title:'暗戀',
 tx:'隔壁班有個人，每次經過走廊你都會偷偷看。死黨說要幫你傳紙條。',
 ch:[
  {t:'寫一封情書', odds:{p:0.35, win:{fx:{happy:10, social:3}, set:'firstLove', r:'對方回信了！信紙上畫了一顆愛心。你們開始放學一起走路回家。', mem:'青春期第一封情書，對方回信畫了一顆愛心。', mw:5}, lose:{fx:{happy:-6}, r:'信被退回來了，上面寫著：「我們還是當朋友吧。」你在被窩裡哭了一晚。', mem:'寫了人生第一封情書，被退回來了。', mw:4}}},
  {t:'默默放在心裡', fx:{happy:-1, smarts:2}, r:'很多年後，你在同學會上看到對方，心跳還是漏了一拍。'}
 ]},
{id:'r_bbcall', a:[14,24], ys:[1993,2001], title:'BB.Call 掛腰上',
 tx:'大家腰上都掛著一台BB.Call，數字暗號滿天飛：「0000」是急事、「530」是我想你。',
 ch:[
  {t:'省下零用錢買一台', fx:{happy:5, social:5, money:-2500}, set:'bbcall', r:'每次BB.Call一響，你就衝去找公共電話。', mem:'腰上掛著BB.Call，一響就衝去找公共電話。', mw:4},
  {t:'不需要，有事打家裡電話', fx:{money:0}, r:'你同學打來你家，是你媽接的。氣氛很尷尬。'}
 ]},
{id:'r_cassette', a:[12,20], ys:[1990,2000], title:'金曲龍虎榜',
 tx:'唱片行裡放著最新的流行歌，張學友、劉德華、王傑、張雨生、張惠妹……你存了兩個月的零用錢。',
 ch:[
  {t:'買張學友《吻別》', fx:{happy:5}, r:'你在房間裡對著鏡子唱了一百遍。'},
  {t:'買張雨生〈大海〉', fx:{happy:5}, r:'「如果大海能夠~」你唱到破音。'},
  {t:'用錄音帶從廣播錄歌', fx:{happy:3, smarts:2}, r:'每首歌的開頭都有DJ的聲音，但這是你的獨家精選輯。', mem:'守在收音機前按錄音鍵，錄下最愛的歌。'}
 ]},
{id:'r_billiards', a:[14,19], title:'撞球間',
 tx:'學校附近有一家撞球間，同學說要帶你去「見見世面」。教官常常去那裡抓人。',
 ch:[
  {t:'跟去打幾局', odds:{p:0.7, win:{fx:{happy:5, social:4}, r:'你一桿進洞，從此迷上撞球。'}, lose:{fx:{happy:-5, parents:-5}, r:'教官出現在門口！你被記了一支警告，爸媽被叫到學校。'}}},
  {t:'不去，回家', fx:{smarts:1}, r:'隔天聽說有人被教官抓了。'}
 ]},
{id:'r_nanyang', a:[15,18], cond:s => s.edu === 'hs', title:'南陽街補習班',
 tx:'高二開始，同學都去南陽街（或各地的補習街）報名大學聯考衝刺班。名師的海報貼滿了騎樓。',
 ch:[
  {t:'報名名師班', fx:{smarts:6, happy:-4, money:-3000}, set:'nanyang', r:'一百多人擠在一間教室，你坐在最後一排看螢幕上的老師。', mem:'高中在補習班擠在最後一排看名師講課。'},
  {t:'自己唸，去圖書館占位', fx:{smarts:4, health:-1}, r:'圖書館開門前，門口已經排滿了人。'}
 ]},
{id:'r_military', a:[15,18], cond:s => ['hs','voc','5yr'].includes(s.edu), title:'軍訓課',
 tx:'軍訓課上，教官教大家拆槍、打綁腿，還要背〈國旗歌〉。', fx:{health:2}, r:'你學會了把軍訓服燙出筆直的線。'},
{id:'r_gradtrip', a:[14,17], title:'畢業旅行',
 tx:'畢業旅行三天兩夜，遊覽車上的卡拉OK從上車唱到下車。晚上在飯店……',
 ch:[
  {t:'跟同學枕頭大戰到天亮', fx:{happy:8, social:5, health:-2}, r:'老師敲門的時候，大家瞬間裝睡，打呼聲此起彼落。', mem:'畢業旅行枕頭大戰到天亮，老師來敲門大家一起裝睡。', mw:5},
  {t:'跑去別的房間聊心事', fx:{social:6, happy:5}, r:'那晚你說出了一個秘密，對方也是。你們成了一輩子的朋友。'}
 ]},
{id:'r_scooter', a:[16,20], title:'偷騎機車',
 tx:'同學借你他哥的機車，雖然你還沒有駕照……',
 ch:[
  {t:'騎去海邊兜風', odds:{p:0.75, win:{fx:{happy:7, social:3}, r:'風吹在臉上，你覺得自己是〈追風少年〉的主角。'}, lose:{fx:{happy:-5, money:-1800, parents:-4}, r:'被警察攔下來，罰單寄到家裡，爸爸臉都綠了。'}}},
  {t:'不要，等考到駕照', fx:{smarts:2, parents:2}, r:'十八歲那天你第一個去考駕照。'}
 ]},
{id:'r_radio', a:[13,20], title:'深夜電台',
 tx:'晚上一邊讀書一邊聽廣播，DJ溫柔地念著聽眾的來信。', fx:{happy:3, smarts:1}, r:'你寫了一封信去點歌，雖然最後沒被念到。'},
{id:'r_slamdunk', a:[13,18], ys:[1993,1998], title:'灌籃高手',
 tx:'《灌籃高手》讓全校男生都去打籃球，女生都在討論流川楓。',
 ch:[
  {t:'放學去打籃球', fx:{health:5, social:4}, r:'你練習「左手只是輔助」練到手腕痠痛。'},
  {t:'在家看漫畫到哭', fx:{happy:5}, r:'「教練，我想打籃球……」你哭得稀里嘩啦。', mem:'看《灌籃高手》看到哭。'}
 ]},
{id:'r_diary', a:[11,15], title:'交換日記',
 tx:'你和好朋友買了一本有鎖頭的日記本，每天輪流寫，再偷偷交換。', fx:{social:4, happy:3}, r:'日記裡寫滿了暗戀對象的代號、老師的壞話，還有貼紙。'},
{id:'r_penpal', a:[12,17], title:'筆友',
 tx:'雜誌最後一頁有「交筆友」專欄，你寄了一封信給另一個縣市的陌生人。',
 fx:{social:3, smarts:2}, r:'對方回信了！信紙香香的，你們通信了三年，卻從沒見過面。'},
{id:'r_internetcafe', a:[17,25], ys:[1998,2008], title:'網咖通宵',
 tx:'網咖裡煙霧瀰漫，大家在打《星海爭霸》《天堂》《CS》。',
 ch:[
  {t:'通宵練功', fx:{happy:6, health:-4, social:3, money:-300}, r:'早上走出網咖，陽光刺眼，你覺得自己像個吸血鬼。', mem:'在網咖通宵打電動，早上出來陽光好刺眼。'},
  {t:'只玩兩小時就走', fx:{happy:3}, r:'自律的人，前途無量。'}
 ]},
/* ===== 18–30：大學、青年 ===== */
{id:'r_dorm', a:[18,23], cond:s => s.stage === 'student', title:'宿舍生活',
 tx:'四人一間的宿舍，有人打呼、有人半夜打電動、有人養了一隻偷偷的倉鼠。', fx:{social:5, happy:3}, r:'半夜一起煮泡麵、聊人生，這是你大學最懷念的時光。', mem:'大學宿舍半夜一起煮泡麵聊人生。', mw:3},
{id:'r_lianyi', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[18,23], cond:s => s.stage === 'student' && !s.partner, title:'聯誼抽鑰匙',
 tx:'系上跟隔壁學校聯誼，男生把機車鑰匙丟進袋子，女生抽到誰的就坐誰的車。',
 ch:[
  {t:'參加！', odds:{p:0.5, win:{act:s => { makePartner(); applyFx({happy:10, social:4}); addMem(`聯誼抽鑰匙認識了${s.partner.nick}。`, 5); return `你和${s.partner.nick}一路聊到目的地，下車時你們交換了 MSN。`; }}, lose:{fx:{happy:2, social:4}, r:'一路上很尷尬，對方只回答「嗯」。但晚上烤肉很好吃。'}}},
  {t:'不參加，讀書要緊', fx:{smarts:2}, r:'室友回來說超好玩，你有點後悔。'}
 ]},
{id:'r_bbs', a:[18,28], ys:[1996,2010], title:'BBS／PTT',
 tx:'黑底白字的 BBS 畫面，你在 PTT 上看八卦、找美食，還在系版上吵架。',
 ch:[
  {t:'認真經營帳號，衝到「天」字輩', fx:{happy:3, smarts:2, social:2}, r:'你的文章被推爆了，第一次感受到網路的力量。'},
  {t:'只潛水不發文', fx:{smarts:2}, r:'你是最安靜的鄉民。'}
 ]},
{id:'r_msn', a:[19,32], ys:[1999,2012], title:'MSN 暱稱',
 tx:'MSN上，你的暱稱是什麼？大家都用暱稱表達心情。',
 ch:[
  {t:'「我只是個平凡人(Y)」', fx:{happy:2}, r:'沒人知道你在說什麼，但很有feel。'},
  {t:'放一首正在聽的歌', fx:{social:3}, r:'「♪ 正在聽：周杰倫－晴天」好多人來問你這首歌。'},
  {t:'用震動功能狂敲朋友', fx:{social:4, happy:3}, r:'對方的視窗抖個不停，回你一句：「幹嘛啦XD」'}
 ]},
{id:'r_wretch', a:[22,33], ys:[2003,2013], title:'無名小站',
 tx:'無名小站上，大家都在拍45度角自拍、寫網誌、比誰的相簿人氣高。',
 ch:[
  {t:'認真經營相簿，當網路正妹／型男', fx:{social:5, happy:3}, r:'你的相簿人氣破萬，走在路上真的有人認出你。'},
  {t:'寫心情網誌，文青路線', fx:{smarts:3, happy:2}, r:'十年後再看，你只想挖個洞鑽進去。'}
 ]},
{id:'r_parttime', a:[17,23], cond:s => s.stage === 'student', title:'打工',
 tx:'想要賺點零用錢，你去打工了。時薪大概就是基本工資算出來的數字。',
 ch:[
  {t:'速食店', fx:{money:20000, health:-2, social:3}, r:'你學會了在三十秒內做好一份套餐，下班全身都是薯條味。'},
  {t:'家教', if:s => s.st.smarts >= 55, fx:{money:30000, smarts:2}, r:'你教的國中生數學從40分進步到80分，家長送你一盒鳳梨酥。'},
  {t:'便利商店大夜班', fx:{money:25000, health:-4}, r:'凌晨三點的便利商店，什麼奇怪的客人都有。'}
 ]},
{id:'r_firstscooter', a:[18,24], title:'第一台機車',
 tx:'你終於買了第一台自己的機車，二手的、有點掉漆，但它是你的。', fx:{happy:6, money:-20000}, r:'你騎著它載朋友去夜市、去海邊、去看夜景。', mem:'買了第一台二手機車，載著朋友到處跑。'},
{id:'r_nokia', a:[20,27], ys:[2000,2006], title:'Nokia 3310',
 tx:'大家都換手機了，Nokia 3310 耐摔又能玩貪食蛇。',
 ch:[
  {t:'買一支，換殼還要換彩色的', fx:{happy:5, money:-6000, social:3}, r:'你玩貪食蛇破了宿舍紀錄。', mem:'用Nokia玩貪食蛇破紀錄。'},
  {t:'用預付卡就好', fx:{money:-1500}, r:'每個月只有一百塊通話費，講話都要很精簡。'}
 ]},
{id:'r_creditcard', a:[20,30], ys:[2001,2005], title:'銀行在路邊發卡',
 tx:'路邊擺攤的業務：「辦卡送行李箱！」現金卡廣告說「借錢是高尚的行為」。',
 ch:[
  {t:'辦！順便辦一張現金卡', fx:{happy:4, money:30000}, set:'cardDebt', r:'錢來得太容易了，你買了新手機、新衣服……帳單的事以後再說。'},
  {t:'只辦一張信用卡，每月繳清', fx:{smarts:2}, r:'你拿到了一個行李箱，從此成為「卡神」。'},
  {t:'不辦，現金最實在', fx:{smarts:1}, r:'業務瞪了你一眼。'}
 ]},
{id:'r_backpack', a:[20,32], title:'第一次出國',
 tx:'存了一筆錢，你計畫人生第一次出國。',
 ch:[
  {t:'日本自由行', fx:{happy:8, money:-35000, smarts:2}, r:'你在東京迷路了三次，但便利商店的飯糰好好吃。', mem:'人生第一次出國，在東京迷路三次。', mw:4},
  {t:'跟團去泰國', fx:{happy:6, money:-20000, social:3}, r:'導遊很搞笑，團員都是叔叔阿姨，大家把你當自己小孩照顧。'},
  {t:'錢先存起來', fx:{money:0, smarts:1}, r:'你在地圖上用紅筆圈了好多想去的地方。'}
 ]},
/* ===== 兵役期間 ===== */
{id:'r_army_juguang', army:true, a:[18,30], title:'莒光日',
 tx:'每週四是莒光日，全連坐在中山室看電視教學，還要寫心得。', fx:{smarts:1, happy:-1}, r:'你學會了睜著眼睛睡覺的技能。'},
{id:'r_army_guard', army:true, a:[18,30], title:'半夜站哨',
 tx:'凌晨兩點到四點的哨，星星很亮，蚊子很多。',
 ch:[
  {t:'認真站好', fx:{health:-1, smarts:1}, r:'你看著天空想了很多事，退伍後要做什麼、要去哪裡。'},
  {t:'偷偷打瞌睡', odds:{p:0.7, win:{fx:{health:2}, r:'沒被發現，賺到了。'}, lose:{fx:{happy:-6}, r:'被查哨的抓到，禁假一週。'}}}
 ]},
{id:'r_army_visit', army:true, a:[18,30], title:'懇親會',
 tx:'懇親會那天，爸媽帶了一大袋滷味、炸雞和水果來看你。', fx:{parents:8, happy:6}, r:'媽媽看你曬黑變瘦，眼眶都紅了。爸爸只說了一句：「有男子氣概了。」', mem:'當兵懇親會，媽媽帶了一大袋滷味來。', mw:4},
{id:'r_army_breakup', army:true, a:[18,30], cond:s => !!s.partner && !s.partner.married, title:'兵變危機',
 tx:s => `${s.partner.nick}的信越來越少，電話也常常沒人接……學長說：「兵變很正常啦。」`,
 ch:[
  {t:'放假衝去找對方', odds:{p:0.55, win:{fx:{love:15, happy:5}, r:'對方看到你出現在門口，哭著抱住你：「我以為你不在乎了。」'}, lose:{act:s => { const n = s.partner.nick; s.partner = null; s.exes++; applyFx({happy:-12}); addMem(`當兵時被兵變，${n}離開了。`, 4); return `${n}說：「對不起，我們不適合。」你在營區的公共電話前站了好久。`; }}}},
  {t:'相信對方，繼續寫信', fx:{love:5, happy:-2}, r:'你寫了一封很長的信，貼上了最好看的郵票。'}
 ]},
{id:'r_army_mantou', army:true, a:[18,30], title:'數饅頭',
 tx:'學長說，當兵就是數饅頭，吃完幾顆饅頭就退伍了。', fx:{happy:2, health:2}, r:'你在小冊子上畫了一個倒數表，每天劃掉一格。'},
/* ===== 工作 ===== */
{id:'r_firstpay', cond:s => s.stage === 'work' && s.workYears <= 1, title:'第一份薪水',
 tx:s => `第一份薪水入帳了，大約${fmtMoney(s.salary)}。你打算怎麼用？`,
 ch:[
  {t:'包一個紅包給爸媽', fx:{parents:12, happy:5, money:-5000}, r:'媽媽說不要不要，最後還是收下了，你看到她偷偷擦眼淚。', mem:'第一份薪水包紅包給爸媽，媽媽偷偷擦眼淚。', mw:5},
  {t:'犒賞自己，買想要很久的東西', fx:{happy:7, money:-8000}, r:'你買了一台隨身聽（或數位相機），覺得自己是個大人了。'},
  {t:'全部存起來', fx:{smarts:2}, r:'存摺上的數字第一次讓你有安全感。'}
 ]},
{id:'r_overtime', a:[22,46], cond:s => s.stage === 'work', title:'加班到深夜',
 tx:'晚上十點，辦公室只剩你和日光燈。老闆傳來訊息：「明天早上要看到簡報。」',
 ch:[
  {t:'拚了，熬夜做完', fx:{health:-4, perf:0.08, happy:-2}, r:'簡報做得很漂亮，老闆在會議上說「很好」。就這樣。'},
  {t:'先回家睡覺，明早再弄', fx:{health:2, perf:-0.03}, r:'你早上六點起床趕工，勉強過關。'}
 ]},
{id:'r_weiya', a:[22,46], cond:s => s.stage === 'work', repeat:true, gap:6, title:'尾牙抽獎',
 tx:'尾牙到了，舞台上主持人準備抽頭獎。你手裡握著摸彩券，心跳加速。',
 ch:[
  {t:'雙手合十祈禱', odds:{p:0.15, win:{fx:{happy:10, money:30000}, r:'頭獎！你上台領了一台機車（或現金三萬），同事都在起鬨要你請客。', mem:'尾牙抽中頭獎，被同事起鬨請客。', mw:4}, lose:{fx:{happy:1}, r:'你抽到了一包衛生紙。但吃飽喝足，也算值得。'}}},
  {t:'被主管拱上台表演', fx:{social:6, happy:3}, r:'你唱了一首〈愛拼才會贏〉，全場嗨翻。'}
 ]},
{id:'r_promo', a:[26,46], cond:s => s.stage === 'work' && s.career !== 'biz', title:'升遷機會',
 tx:'主管問你有沒有興趣帶團隊，薪水會加，但壓力也會更大。',
 ch:[
  {t:'接下來！', fx:{perf:0.2, happy:-2, health:-2, social:4}, r:'你成了小主管，開始理解為什麼以前的主管總是皺著眉頭。', mem:s => `${s.year}年升上主管。`},
  {t:'婉拒，想專心做事', fx:{happy:3, health:1}, r:'主管點點頭，說會尊重你的選擇。'}
 ]},
{id:'r_jobhop', a:[24,42], cond:s => s.stage === 'work' && ['service','trad','foreign','techop','free'].includes(s.career), title:'跳槽的機會',
 tx:'獵人頭打電話來，說有一個薪水高三成的職缺。',
 ch:[
  {t:'跳！', odds:{p:0.65, win:{fx:{perf:0.25, happy:4}, r:'新公司的環境不錯，薪水真的多了。'}, lose:{fx:{perf:0.1, happy:-6}, r:'薪水多了，但新主管很難搞。你開始懷念舊公司。'}}},
  {t:'留下來，穩定比較重要', fx:{happy:1}, r:'老闆知道後，年終多給了你一點。'}
 ]},
{id:'r_layoff', a:[24,46], cond:s => s.stage === 'work' && !['civil','biz','family'].includes(s.career) && (s.year === 2001 || s.year === 2002 || s.year === 2008 || s.year === 2009 || s.year === 2020 || chance(0.15)), title:'公司要裁員了',
 tx:'人資把你叫進會議室，桌上放著一盒面紙。',
 ch:[
  {t:'拿資遣費，休息一下再出發', act:s => { applyFx({money:s.salary * 3, happy:-8}); s.perf = Math.max(0.8, s.perf - 0.1); addMem(`${s.year}年被裁員，在會議室看著那盒面紙。`, 4); return '你抱著紙箱走出公司大門。三個月後，你找到了新工作，薪水少了一點，但人生沒有結束。'; }},
  {t:'乾脆轉行創業', act:s => { setCareer('biz'); applyFx({money:-300000, happy:2}); return '你拿資遣費加積蓄，開了一間自己的店。'; }}
 ]},
{id:'r_china', w:6, a:[25,42], ys:[2001,2012], cond:s => s.stage === 'work' && ['tech','trad','techop','foreign'].includes(s.career), title:'外派大陸？',
 tx:'公司要在東莞／上海設廠，問你願不願意外派，加給是原本薪水的一倍。',
 ch:[
  {t:'去！趁年輕闖一闖', act:s => { setCareer('china', s.perf + 0.1); s.flags.wasChina = 1; applyFx({parents:-4, love:-6, social:3}); addMem(`${s.year}年外派大陸，從此變成「台商」。`, 4); return '你提著行李去了對岸，一個月回台一次。台商圈的飯局多到吃不完。'; }},
  {t:'不去，家人比較重要', fx:{parents:3, love:4, perf:-0.03}, r:'你錯過了一個機會，但每天都能回家吃晚飯。'}
 ]},
{id:'r_china_back', a:[30,46], ys:[2010,2026], cond:s => s.career === 'china', title:'要不要回台灣？',
 tx:'對岸的薪資優勢越來越小，台商朋友一個個回流。家人也希望你回來。',
 ch:[
  {t:'回台灣', act:s => { setCareer('trad', 1.4); applyFx({parents:8, love:8, happy:4}); return '你回到台灣，進了一家中型企業當主管。終於能每天回家吃晚飯了。'; }},
  {t:'再撐幾年', fx:{money:200000, happy:-3}, r:'你繼續在兩岸之間飛來飛去。'}
 ]},
{id:'r_startup', w:5, a:[28,44], cond:s => s.stage === 'work' && s.career !== 'biz' && s.money > 300000, title:'創業的念頭',
 tx:'你看著巷口的手搖飲店天天大排長龍，心裡冒出一個念頭：「不如自己來開一間？」',
 ch:[
  {t:'辭職創業！', odds:{p:s => 0.4 + (s.st.social - 50) / 150 + (s.flags.z_money ? 0.1 : 0), win:{act:s => { setCareer('biz', 1.6); applyFx({money:-300000, happy:8}); addMem(`${s.year}年辭職創業，開了自己的店。`, 5); return '開幕那天門口排了一條龍，你在店裡忙到凌晨，累得很開心。'; }}, lose:{act:s => { setCareer('biz', 0.8); applyFx({money:-500000, happy:-6}); addMem(`${s.year}年創業，第一年就虧了五十萬。`, 4); return '開幕第一個月就發現，房租和人事成本比想像中高很多……'; }}}},
  {t:'想想就好，繼續上班', fx:{smarts:1}, r:'你在LINE群組裡跟朋友說：「哪天我也要開一間。」（大家都這樣說）'}
 ]},
{id:'r_biz_year', a:[25,60], cond:s => s.career === 'biz', repeat:true, gap:3, title:'當老闆的一年',
 tx:'創業不像想像中浪漫：房租漲了、員工離職、客人抱怨……但也有熟客每天來捧場。',
 ch:[
  {t:'推出新品、衝網路行銷', odds:{p:0.55, win:{fx:{perf:0.3, happy:5, social:3}, r:'新品在網路上爆紅，門口又排起長龍！'}, lose:{fx:{money:-100000, happy:-3}, r:'廣告費燒了不少，效果普普。'}}},
  {t:'穩穩經營就好', fx:{perf:0.05, health:1}, r:'細水長流，熟客就是最好的招牌。'},
  {t:'收起來，回去上班', act:s => { setCareer('trad', 1.1); applyFx({happy:-3, health:3}); return '你把店收了，重新當上班族。有點失落，但睡得比較好了。'; }}
 ]},
{id:'r_tech_bonus', w:30, ys:[2000,2007], cond:s => s.career === 'tech', title:'分紅配股',
 tx:'年中，公司發下分紅配股，同事都在算自己這次能分多少張。', fx:s => ({money:Math.round(s.salary * rnd(6, 18)), happy:6}), r:'你看著帳戶的數字揉了揉眼睛。竹科的傳說，原來是真的。', mem:'竹科分紅配股入帳，揉了揉眼睛確認數字。', mw:4},
{id:'r_tech_liver', a:[24,46], cond:s => s.career === 'tech', title:'爆肝工程師',
 tx:'機台出問題，半夜三點手機響了：「緊急，請進廠。」',
 ch:[
  {t:'衝進無塵室', fx:{health:-5, perf:0.1}, r:'穿上無塵衣，你在黃光下處理到天亮。走出廠房，太陽已經升起。'},
  {t:'請學弟先處理，你遠端支援', fx:{health:-1, social:-2}, r:'學弟成長很快，但你被主管念了一頓。'}
 ]},
{id:'r_civil_exam', a:[24,40], cond:s => s.career === 'civil', title:'公務員的日常',
 tx:'公文、會議、民眾陳情……鐵飯碗的日子平穩，有時也有點無聊。',
 ch:[
  {t:'準備升官等考試', fx:{smarts:4, perf:0.1, happy:-2}, r:'你考上了，職等升了一級。'},
  {t:'準時下班，經營生活', fx:{happy:5, health:2}, r:'你下班後學了烏克麗麗，週末去爬山。'}
 ]},
{id:'r_foreign_merge', a:[26,46], cond:s => s.career === 'foreign', title:'公司被併購',
 tx:'總部宣布被另一家跨國公司併購，台灣分公司要「整合」。', odds:null,
 ch:[
  {t:'努力表現，爭取留下', odds:{p:0.6, win:{fx:{perf:0.15, happy:2}, r:'你留下來了，還升了職。'}, lose:{act:s => { applyFx({money:s.salary * 4, happy:-6}); s.perf = Math.max(0.9, s.perf - 0.05); return '你被列入優退名單，拿了一筆不錯的資遣費，三個月後去了另一家外商。'; }}}},
  {t:'主動離開，換跑道', act:s => { setCareer(pick(['trad','free','biz']), 1.2); applyFx({happy:3}); return `你決定換跑道，成了${CAREERS[s.career].name}。`; }}
 ]},
{id:'r_abroad_life', a:[24,46], cond:s => s.career === 'abroad', title:'異鄉的過年',
 tx:'農曆新年，國外照常上班。你打視訊回家，家人正在圍爐。', fx:{parents:3, happy:-4}, r:'媽媽把鏡頭轉向餐桌：「你看，有你最愛的佛跳牆。」你吃著微波便當，眼眶有點熱。', mem:'在國外過年，視訊看家人圍爐。', mw:4},
{id:'r_service_kehsu', a:[20,46], cond:s => ['service','family'].includes(s.career), title:'奧客來了',
 tx:'一位客人在店裡大吼：「叫你們主管出來！」',
 ch:[
  {t:'耐心安撫', fx:{social:4, happy:-2, perf:0.05}, r:'客人最後消氣了，還在網路上給了五星好評。'},
  {t:'據理力爭', fx:{happy:2, perf:-0.03}, r:'你說得有理有據，客人摸摸鼻子走了。同事偷偷給你按讚。'}
 ]},
/* ===== 愛情與婚姻 ===== */
{id:'r_meet_msn', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[19,32], ys:[2000,2012], cond:s => !s.partner, title:'MSN 上的陌生人',
 tx:'朋友把你加進一個 MSN 群組，有一個人每天晚上都跟你聊到半夜。',
 ch:[
  {t:'約出來見面', odds:{p:0.6, win:{act:s => { makePartner(); applyFx({happy:10}); addMem(`在MSN上認識了${s.partner.nick}。`, 5); return `見面那天你們在咖啡廳聊了五個小時。${s.partner.nick}說：「你本人比大頭貼好看。」`; }}, lose:{fx:{happy:-3}, r:'見面後發現……跟想像中不太一樣。你們後來就沒再聊了。'}}},
  {t:'網路就是網路，不見面', fx:{smarts:1}, r:'你們繼續當網友，偶爾互相按讚。'}
 ]},
{id:'r_meet_work', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[23,38], cond:s => !s.partner && s.stage === 'work', title:'辦公室的那個人',
 tx:'隔壁部門有一個人，每次在茶水間遇到都會對你笑。今天他／她約你下班去吃飯。',
 ch:[
  {t:'答應！', odds:{p:0.6, win:{act:s => { makePartner(); applyFx({happy:10}); addMem(`在公司認識了${s.partner.nick}。`, 5); return `你們吃了一頓很長的晚餐。回家後收到訊息：「下次換我請。」`; }}, lose:{fx:{happy:-2}, r:'吃完飯才知道對方只是想問你能不能幫忙代班。'}}},
  {t:'婉拒，辦公室戀情很麻煩', fx:{smarts:1}, r:'你繼續在茶水間保持微笑。'}
 ]},
{id:'r_meet_blind', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[27,40], cond:s => !s.partner, title:'相親',
 tx:'媽媽說：「隔壁阿姨介紹了一個人，條件很好，你去見見啦！」',
 ch:[
  {t:'去就去', odds:{p:0.55, win:{act:s => { makePartner(); applyFx({happy:8, parents:8}); addMem(`相親認識了${s.partner.nick}，媽媽樂壞了。`, 5); return `沒想到${s.partner.nick}很有趣，你們聊到餐廳打烊。媽媽比你還開心。`; }}, lose:{fx:{happy:-3, parents:2}, r:'對方一直在講他的投資和房子，你整頓飯都在看時間。'}}},
  {t:'拒絕，我要自由戀愛', fx:{parents:-4, happy:2}, r:'媽媽嘆了一口氣：「你都幾歲了……」'}
 ]},
{id:'r_meet_app', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[30,46], ys:[2014,2026], cond:s => !s.partner, title:'交友軟體',
 tx:'朋友幫你下載了交友軟體，往右滑是喜歡，往左滑是不喜歡。',
 ch:[
  {t:'認真滑一滑', odds:{p:0.4, win:{act:s => { makePartner(); applyFx({happy:8}); addMem(`在交友軟體上認識了${s.partner.nick}。`, 4); return `配對成功！${s.partner.nick}跟你一樣是1980年出生，你們聊小虎隊聊到天亮。`; }}, lose:{fx:{happy:-3}, r:'滑了一個月，配對到的不是保險業務就是投資詐騙。'}}},
  {t:'刪掉，一個人也很好', fx:{happy:3}, r:'你決定把時間留給自己。'}
 ]},
{id:'r_meet_reunion', w:s => s.age >= 22 && s.age <= 34 ? 45 : 18, repeat:true, gap:3, a:[25,40], cond:s => !s.partner, title:'同學婚禮上的重逢',
 tx:'在大學同學的婚禮上，你被安排跟一位老同學同桌。對方好像比以前更有魅力了。',
 ch:[
  {t:'主動聊天、交換 LINE', odds:{p:0.5, win:{act:s => { makePartner(); applyFx({happy:9, social:3}); addMem(`在同學婚禮上和${s.partner.nick}重逢。`, 5); return `你們從新郎新娘的糗事聊到彼此的近況，散場時${s.partner.nick}說：「下次一起吃飯？」`; }}, lose:{fx:{social:3}, r:'聊得很愉快，但對方已經有對象了。'}}},
  {t:'專心吃辦桌', fx:{health:1, happy:2}, r:'佛跳牆跟龍蝦都很好吃。'}
 ]},
{id:'r_date', w:14, a:[18,46], cond:s => !!s.partner && !s.partner.married, title:'約會',
 tx:s => `週末，${s.partner.nick}問你想去哪裡約會。`,
 ch:[
  {t:'去夜市吃小吃', fx:{love:6, happy:4, money:-500}, r:'你們分食一份鹽酥雞，在射氣球攤贏了一隻娃娃。'},
  {t:'去 KTV 唱歌', fx:{love:5, happy:5, money:-1000}, r:'你們合唱了〈屋頂〉，唱到最後都笑場了。'},
  {t:'看夜景、騎機車兜風', fx:{love:8, happy:4}, r:'山上的夜景閃閃發亮，你們什麼都沒說，但很安心。', mem:s => `和${s.partner.nick}一起看夜景。`}
 ]},
{id:'r_quarrel', a:[18,46], cond:s => !!s.partner, repeat:true, gap:4, title:'吵架了',
 tx:s => `你和${s.partner.nick}為了一件小事吵起來，${s.partner.married ? '冷戰了三天' : '對方已讀不回'}。`,
 ch:[
  {t:'先道歉，買宵夜求和', fx:{love:6, happy:2, money:-300}, r:'對方看到你手上的豆花，噗哧一聲笑了出來。'},
  {t:'冷處理，等對方先開口', act:s => { applyFx({love:-10, happy:-3}); if (s.partner.love < 25 && !s.partner.married){ const n = s.partner.nick; s.partner = null; s.exes++; addMem(`和${n}分手了。`, 3); return `一週後，${n}傳來訊息：「我們分開吧。」`; } return '冷戰持續了好幾天，最後不了了之。'; }}
 ]},
{id:'r_propose', w:s => s.age >= 26 ? 70 : 35, repeat:true, gap:2, a:[24,46], cond:s => !!s.partner && !s.partner.married && s.partner.love >= 48 && s.year - s.partner.met >= 1, title:'要不要結婚？',
 tx:s => `交往一段時間了，你和${s.partner.nick}開始討論未來。雙方家長也在問：「什麼時候請喝喜酒？」`,
 ch:[
  {t:'求婚！辦一場傳統婚禮', act:s => { s.partner.married = true; s.partner.wed = s.year; applyFx({happy:12, love:12, parents:10, social:6, money:-(300000 + rnd(0, 300000))}); s.flags.indep = 1; addMem(`${s.year}年和${s.partner.nick}結婚了，辦桌請了三十桌。`, 7); return '訂婚、文定、迎娶、喜餅、聘金、辦桌三十桌……婚禮那天你累到腳軟，但看著身旁的人，覺得一切都值得。'; }},
  {t:'簡單登記，錢留著買房', act:s => { s.partner.married = true; s.partner.wed = s.year; applyFx({happy:8, love:10, parents:-3, money:-50000}); s.flags.indep = 1; addMem(`${s.year}年和${s.partner.nick}去戶政事務所登記結婚。`, 7); return '你們去戶政事務所登記，然後去吃了一頓好吃的晚餐。長輩有點微詞，但你們覺得很浪漫。'; }},
  {t:'再等等，還沒準備好', fx:{love:-6, happy:-1}, r:'對方點點頭，但眼神有點失落。'}
 ]},
{id:'r_honeymoon', a:[24,46], cond:s => married() && s.year === s.partner.wed + 1, title:'蜜月旅行',
 tx:'婚後一年，你們終於有空去補度蜜月。',
 ch:[
  {t:'峇里島', fx:{love:10, happy:8, money:-80000}, r:'在沙灘上看夕陽，你們拍了一百張照片。'},
  {t:'北海道', fx:{love:10, happy:8, money:-90000}, r:'雪地裡你們吃著哈密瓜冰淇淋，冷得發抖但很開心。'},
  {t:'環島就好', fx:{love:8, happy:6, money:-20000}, r:'從台北一路玩到墾丁，再從花東繞回來。原來台灣這麼美。'}
 ]},
{id:'r_baby', w:s => s.kids.length ? 25 : 60, repeat:true, gap:2, a:[25,44], cond:s => married() && !s.flags.expecting && s.kids.length < 3 && s.year - (s.kids.length ? s.kids[s.kids.length-1].born : 0) >= 2, title:s => S.kids.length ? '要不要再生一個？' : '要不要生小孩？',
 tx:s => s.kids.length ? `${s.kids[0].name}一個人好像有點孤單，長輩也在問要不要生個弟弟妹妹。` : '長輩們開始催生，你們也在想，要不要成為爸媽。',
 ch:[
  {t:'生吧！', act:s => { if (chance(s.age < 38 ? 0.8 : 0.45)){ s.flags.expecting = s.year; applyFx({happy:5, love:5}); return '驗孕棒出現了兩條線！全家都在準備迎接新成員。'; } applyFx({happy:-4}); return '努力了一陣子還沒有好消息。醫生說放輕鬆，緣分到了就會來。'; }},
  {t:'再等等，經濟壓力太大', fx:{money:0, happy:-1}, r:'你們算了算保母費和房租，決定再存一點錢。'},
  {t:'不生了，兩個人也很好', if:s => s.kids.length === 0, set:'dink', fx:{happy:3, love:2, parents:-6}, r:'你們決定當頂客族，把時間和錢留給彼此。'}
 ]},
{id:'r_divorce', a:[28,46], cond:s => married() && s.partner.love < 22, title:'婚姻亮紅燈',
 tx:s => `你和${s.partner.nick}已經很久沒有好好說話了，家裡安靜得只剩電視的聲音。`,
 ch:[
  {t:'去做婚姻諮商', fx:{love:15, money:-20000, happy:2}, r:'在諮商室裡，你們第一次把心裡的話說出來。'},
  {t:'和平分開', act:s => { const n = s.partner.nick; s.partner = null; s.flags.divorced = 1; applyFx({happy:-10, money:-Math.max(0, Math.round(s.money * 0.3))}); addMem(`${s.year}年和${n}離婚了。`, 5); return '簽字那天，你們一起吃了最後一頓飯，說好以後還是朋友。'; }}
 ]},
/* ===== 孩子 ===== */
{id:'r_kid_confine', k:'must', ord:12, repeat:true, gap:1, a:[20,50], cond:s => s.kids.some(k => k.born === s.year), title:'坐月子',
 tx:'要去月子中心還是在家坐月子？月子中心一個月好幾萬，婆婆／媽媽說在家坐就好。',
 ch:[
  {t:'月子中心', fx:{health:5, money:-150000, happy:3}, r:'專業護理、一天六餐，你覺得像住飯店。'},
  {t:'在家，長輩幫忙', fx:{health:3, parents:5, happy:-2}, r:'麻油雞、生化湯，一整個月不能洗頭，但很溫暖。'}
 ]},
{id:'r_kid_kinder', a:[25,46], cond:s => hasKidAged(3,4), title:s => `${kidAged(3,4).name}要上幼兒園了`,
 tx:'公幼要抽籤，私立的一個月好幾萬，雙語幼兒園更貴。',
 ch:[
  {t:'抽公幼', odds:{p:0.35, win:{fx:{happy:6, money:-20000}, r:'抽中了！你在抽籤現場跳起來，旁邊的家長投來羨慕的眼光。'}, lose:{fx:{happy:-3, money:-100000}, r:'沒抽中，只好去讀私立的。'}}},
  {t:'直接讀雙語幼兒園', fx:{money:-200000, happy:2}, r:'孩子回家會說「Thank you」，你覺得很值得（錢包不這麼覺得）。'}
 ]},
{id:'r_kid_school', a:[26,46], cond:s => hasKidAged(6,7), title:s => `${kidAged(6,7).name}上小學了`,
 tx:'開學第一天，你送孩子到校門口，想起了自己1986年第一天上學的樣子。',
 fx:{happy:6}, r:'孩子頭也不回地衝進教室。你站在校門口，有點欣慰也有點失落。', mem:s => `${s.year}年送孩子上小學，想起自己第一天上學的樣子。`, mw:4},
{id:'r_kid_cram', a:[30,46], cond:s => hasKidAged(8,14), title:'孩子的才藝和補習',
 tx:'班上同學都在學鋼琴、游泳、程式設計、英文……孩子也吵著要學。',
 ch:[
  {t:'全部報名，不能輸在起跑點', fx:{money:-120000, happy:-3}, r:'你每天下班就在各個補習班之間當司機。'},
  {t:'挑一樣孩子真正喜歡的', fx:{money:-40000, happy:3, love:2}, r:'孩子選了打鼓，家裡從此很熱鬧。'},
  {t:'讓孩子自由玩耍', fx:{happy:4}, r:'你想起自己小時候在巷子裡玩到天黑的日子。'}
 ]},
{id:'r_kid_phone', a:[32,46], cond:s => hasKidAged(10,16), title:'要不要給孩子手機？',
 tx:'孩子說：「全班只有我沒有手機！」', ch:[
  {t:'買給他／她，但約法三章', fx:{money:-10000, happy:2}, r:'約法三章維持了三天。'},
  {t:'不行，國中再說', fx:{love:0, smarts:1}, r:'孩子賭氣一整個晚上。你想起當年你吵著要BB.Call的樣子。'}
 ]},
{id:'r_kid_teen', a:[35,46], cond:s => hasKidAged(13,17), title:'孩子進入叛逆期',
 tx:'孩子回家就關進房間，問什麼都說「沒事」。',
 ch:[
  {t:'找時間一起去打球／逛街', fx:{happy:4, health:2}, r:'在球場上，孩子終於跟你說了學校的煩惱。'},
  {t:'給他／她空間', fx:{happy:1}, r:'你想起自己十四歲的時候，也是這樣。'}
 ]},
/* ===== 中年 ===== */
{id:'r_house', w:s => s.age >= 30 && s.age <= 42 ? 30 : 12, a:[27,46], repeat:true, gap:3, cond:s => !s.house && s.stage === 'work', title:'要不要買房？',
 tx:s => `你看了幾間房子，30坪左右的${north() ? '雙北' : '在地'}房子開價約${fmtMoney(housePrice())}，頭期款要兩成。你現在的存款是${fmtMoney(s.money)}。`,
 ch:[
  {t:'咬牙買下去', if:s => s.money >= housePrice() * 0.2, act:s => { const p = housePrice(); const down = Math.round(p * 0.2); const loan = p - down; s.money -= down; s.house = {value:p, loan, pay:Math.round(loan / 20 * 1.25), region:north() ? 'north' : 'other', bought:s.year}; s.flags.homeParents = 0; applyFx({happy:8, parents:4}); addMem(`${s.year}年買了房子，從此成為「房奴」。`, 6); return `簽約那天手都在抖。${fmtMoney(loan)}的房貸，要繳二十年。但拿到鑰匙的那一刻，你覺得一切都值得。`; }},
  {t:'買郊區小一點的（約六成價）', if:s => s.money >= housePrice() * 0.12 && s.money < housePrice() * 0.2, act:s => { const p = Math.round(housePrice() * 0.6); const down = Math.round(p * 0.2); const loan = p - down; s.money -= down; s.house = {value:p, loan, pay:Math.round(loan / 20 * 1.25), region:north() ? 'north' : 'other', bought:s.year}; s.flags.homeParents = 0; applyFx({happy:6}); addMem(`${s.year}年在郊區買了小房子，通勤變遠但有了自己的家。`, 6); return `你買了一間郊區的小房子，通勤時間多了半小時，但每晚回到自己的家，很踏實。房貸${fmtMoney(loan)}。`; }},
  {t:'跟爸媽借頭期款', if:s => s.wealth >= 1 && s.money < housePrice() * 0.12 && s.money >= housePrice() * 0.06, act:s => { const p = housePrice(); const down = Math.round(p * 0.2); const loan = p - down; s.money = Math.max(0, s.money - down * 0.5); s.house = {value:p, loan, pay:Math.round(loan / 20 * 1.25), region:north() ? 'north' : 'other', bought:s.year}; s.flags.homeParents = 0; applyFx({happy:6, parents:-3}); addMem(`${s.year}年靠爸媽幫忙付頭期款買了房。`, 5); return '爸媽拿出了養老金的一部分，你發誓一定要孝順他們。'; }},
  {t:'繼續租屋（或住家裡）', fx:{happy:-1}, r:'你看著房價一年比一年高，有時候想，是不是錯過了什麼。'}
 ]},
{id:'r_invest', a:[25,46], repeat:true, gap:4, cond:s => s.money >= 100000, title:'要不要投資股票？',
 tx:s => `存款有${fmtMoney(s.money)}了，同事都在討論${s.year >= 2003 ? 'ETF、0050、定期定額' : '電子股、明牌'}。`,
 ch:[
  {t:'拿一半存款投入股市', act:s => { const v = Math.round(s.money * 0.5); s.money -= v; s.stock += v; applyFx({happy:2}); return `你投入了${fmtMoney(v)}。從今天起，每天早上第一件事就是看盤。`; }},
  {t:'定期定額，慢慢買', act:s => { const v = Math.round(s.money * 0.2); s.money -= v; s.stock += v; applyFx({smarts:2}); return `你設定了每月定期定額，先投入${fmtMoney(v)}。`; }},
  {t:'錢放定存最安心', fx:{money:s => Math.round(s.money * 0.015)}, r:'你的錢安穩地躺在銀行裡。'}
 ]},
{id:'r_sellstock', a:[28,46], repeat:true, gap:5, cond:s => s.stock >= 200000, title:'要不要賣股票？',
 tx:s => `你的股票帳戶現在有${fmtMoney(s.stock)}。最近要用錢，也有人說要「獲利了結」。`,
 ch:[
  {t:'賣一半，落袋為安', act:s => { const v = Math.round(s.stock * 0.5); s.stock -= v; s.money += v; return `你賣出了${fmtMoney(v)}，存款變多了。`; }},
  {t:'長期持有，不動如山', fx:{smarts:1}, r:'巴菲特說要長期投資，你決定相信他。'}
 ]},
{id:'r_crypto', a:[37,46], ys:[2017,2022], cond:s => s.money >= 50000, title:'比特幣？',
 tx:'同事說比特幣一年漲了十倍，問你要不要一起買。',
 ch:[
  {t:'買一點試試', odds:{p:0.45, win:{fx:{money:80000, happy:5}, r:'賺了一筆！你請同事吃了一頓燒肉。'}, lose:{fx:{money:-50000, happy:-4}, r:'買在最高點，你決定把交易所 App 刪掉。'}}},
  {t:'看不懂的東西不碰', fx:{smarts:2}, r:'你還是乖乖買你的0050。'}
 ]},
{id:'r_shipping', a:[40,42], ys:[2021,2021], cond:s => s.money >= 100000, title:'航海王',
 tx:'2021年，貨櫃航運股狂飆，菜市場阿姨都在聊長榮、陽明、萬海。',
 ch:[
  {t:'跟著上船', odds:{p:0.5, win:{fx:{money:150000, happy:6}, r:'你及時下船，賺了一台機車的錢。'}, lose:{fx:{money:-100000, happy:-5}, r:'你在最高點上船，然後船就沉了。'}}},
  {t:'不追高', fx:{smarts:2}, r:'你在旁邊看著大家的心情洗三溫暖。'}
 ]},
{id:'r_reunion', a:[28,46], repeat:true, gap:8, title:'同學會',
 tx:'國中（或高中）同學會！LINE 群組裡已經有人在問：「當年的班長還記得我嗎？」',
 ch:[
  {t:'出席！', fx:{social:6, happy:6, money:-1500}, r:'有人禿了、有人胖了、有人變成了老闆。大家聊起當年被打手心、偷看漫畫，笑到肚子痛。', mem:'同學會上大家聊起被打手心的往事，笑到肚子痛。', mw:3},
  {t:'太忙了，下次吧', fx:{social:-2}, r:'看著群組裡的照片，你有點想念大家。'}
 ]},
{id:'r_facebook', a:[28,36], ys:[2008,2014], title:'開心農場',
 tx:'臉書上的開心農場風靡全台，大家半夜定鬧鐘起來收菜、偷菜。',
 ch:[
  {t:'半夜起來偷菜', fx:{happy:5, health:-3, social:3}, r:'你偷了主管的菜，隔天上班心虛了一整天。', mem:'半夜定鬧鐘起來玩開心農場偷菜。'},
  {t:'無聊，不玩', fx:{health:1}, r:'但你還是會幫媽媽收菜。'}
 ]},
{id:'r_line_elder', a:[33,46], ys:[2014,2026], title:'長輩圖',
 tx:'家族 LINE 群組裡，每天早上準時出現「早安」的荷花長輩圖，還有各種「轉發救命」的健康偏方。',
 ch:[
  {t:'也回一張長輩圖', fx:{parents:4, happy:2}, r:'媽媽開心地回了三個讚的貼圖。'},
  {t:'默默把群組設成靜音', fx:{happy:1}, r:'靜音後世界清靜了，但偶爾錯過了重要的家族聚餐通知。'},
  {t:'認真幫爸媽查證偏方', fx:{smarts:2, parents:2}, r:'你傳了一篇事實查核的連結，爸爸回：「喔。」'}
 ]},
{id:'r_checkup', a:[35,46], repeat:true, gap:5, title:'健康檢查紅字',
 tx:'公司健檢報告出來了，血壓、血脂、尿酸都是紅字。醫生說：「該運動了。」',
 ch:[
  {t:'開始慢跑', fx:{health:8, happy:2}, set:'runner', r:'第一天跑了五百公尺就喘到不行，三個月後你可以跑五公里了。'},
  {t:'改吃清淡、少喝手搖飲', fx:{health:5, happy:-3}, r:'戒掉珍奶全糖的第一週，你覺得人生好苦。'},
  {t:'沒事啦，大家都這樣', fx:{health:-3, happy:2}, r:'你一邊吃鹹酥雞一邊看報告。'}
 ]},
{id:'r_marathon', a:[33,46], ys:[2010,2026], cond:s => s.flags.runner || s.st.health >= 65, title:'報名馬拉松',
 tx:'路跑熱潮席捲全台，朋友揪你報名半程馬拉松。',
 ch:[
  {t:'報名！', odds:{p:0.7, win:{fx:{health:6, happy:8}, r:'衝過終點線的那一刻，你差點哭出來。', mem:s => `${s.year}年完成人生第一場半程馬拉松。`, mw:4}, lose:{fx:{health:-3, happy:-2}, r:'跑到第十五公里抽筋了，坐上收容車。'}}},
  {t:'我還是去吃早午餐好了', fx:{happy:3}, r:'你在臉書上幫朋友按讚加油。'}
 ]},
{id:'r_camping', a:[33,46], ys:[2015,2026], cond:s => s.kids.length > 0, title:'全家去露營',
 tx:'露營風潮正夯，同事推坑你買了一整套帳篷、天幕、蛋捲桌。',
 ch:[
  {t:'全家出發！', fx:{happy:7, love:5, money:-30000}, r:'夜晚的山上星星好多，孩子說：「這是我最棒的週末。」', mem:'全家去露營，孩子說是最棒的週末。', mw:4},
  {t:'搭帳篷好累，去住飯店', fx:{happy:3, money:-8000}, r:'飯店的床很軟，孩子在游泳池玩得很開心。'}
 ]},
{id:'r_japan', a:[30,46], ys:[2010,2026], repeat:true, gap:6, cond:s => s.money > 80000, title:'日本旅遊',
 tx:'廉航機票特價，同事都說「日本就像國內旅遊」。',
 ch:[
  {t:'訂機票！', fx:{happy:7, money:-40000}, r:'你在藥妝店買了一整箱東西，回程行李超重。'},
  {t:'國旅也很好', fx:{happy:4, money:-10000}, r:'你去了一趟花東，看到太平洋的日出。'}
 ]},
{id:'r_cat', a:[25,46], cond:s => !s.flags.cat, title:'養一隻貓？',
 tx:'朋友家的貓生了一窩小貓，問你要不要領養一隻。',
 ch:[
  {t:'領養！', fx:{happy:8, money:-5000}, set:'cat', r:'牠每天早上五點準時踩你的臉叫你起床。你從此變成了「貓奴」。', mem:'領養了一隻貓，從此成為貓奴。'},
  {t:'工作太忙，不適合', fx:{}, r:'你在IG上看貓咪影片看到半夜。'}
 ]},
{id:'r_insurance', a:[25,40], title:'保險業務的老同學',
 tx:'多年沒聯絡的國中同學突然約你喝咖啡，聊了十分鐘就拿出一份保單。',
 ch:[
  {t:'買一份，就當支持老同學', fx:{money:-30000, social:3, health:1}, r:'他很開心，從此每年生日都會傳訊息祝福你。'},
  {t:'婉拒', fx:{social:-2}, r:'咖啡錢是你付的。'}
 ]},
{id:'r_parents_sick', a:[32,46], ys:[2012,2026], title:'爸媽的身體',
 tx:'媽媽打電話來，說爸爸最近常常頭暈，要去大醫院檢查。',
 ch:[
  {t:'請假陪爸爸去看醫生', fx:{parents:10, money:-10000, perf:-0.02}, r:'在醫院的長廊上，你發現爸爸的背好像變駝了。還好檢查結果不嚴重。', mem:'請假陪爸爸去大醫院看病，發現他的背變駝了。', mw:5},
  {t:'工作走不開，請兄弟姊妹幫忙', fx:{parents:-4, happy:-3}, r:'你每天打電話問狀況，心裡很過意不去。'}
 ]},
{id:'r_parents_care', a:[38,46], ys:[2018,2026], cond:s => S.seen['r_parents_sick'], title:'長照的課題',
 tx:'爸媽年紀大了，需要有人照顧。家族群組裡大家在討論要怎麼分工。',
 ch:[
  {t:'把爸媽接來一起住', fx:{parents:12, happy:-2, money:-50000, love:-3}, r:'家裡變擠了，但每天晚餐桌上多了兩個人，很熱鬧。', mem:'把爸媽接來一起住。', mw:5},
  {t:'申請外籍看護', fx:{parents:5, money:-200000}, r:'看護阿妮很細心，爸媽跟她相處得很好，還學會了幾句印尼話。'},
  {t:'申請長照服務、兄弟姊妹輪流', fx:{parents:6, social:3, money:-30000}, r:'大家輪流回家，反而比以前更常見面了。'}
 ]},
{id:'r_midlife', a:[40,46], title:'中年危機',
 tx:'某天早上照鏡子，你發現了第一根白頭髮（或者其實已經很多根了）。你開始想：人生就這樣了嗎？',
 ch:[
  {t:'學一樣新東西（吉他、攝影、咖啡）', fx:{happy:6, smarts:3, money:-20000}, r:'你重新感受到學東西的樂趣，好像又回到了十八歲。'},
  {t:'買一台重機／跑車', fx:{happy:8, money:-300000}, r:'風吹過你稀疏的頭髮，你覺得自己還很年輕。'},
  {t:'接受它，平凡也是一種幸福', fx:{happy:4, health:2}, r:'你泡了一杯茶，坐在陽台看夕陽。'}
 ]},
{id:'r_presbyopia', a:[42,46], title:'老花眼',
 tx:'你發現看手機要拿得越來越遠，菜單上的字越來越小。', fx:{happy:-2}, r:'你配了第一副老花眼鏡。店員說：「很多1980年出生的都開始了喔。」'},
{id:'r_mahjong', a:[20,46], repeat:true, gap:5, title:'過年打麻將',
 tx:'過年回老家，叔叔伯伯們拉你上桌：「來來來，三缺一！」',
 ch:[
  {t:'上桌！', odds:{p:0.45, win:{fx:{happy:6, money:3000, social:3}, r:'自摸！清一色！叔叔伯伯們都說你「長大了」。'}, lose:{fx:{happy:-2, money:-3000, social:3}, r:'輸了一整個紅包的錢，但大家都很開心。'}}},
  {t:'去陪阿嬤包水餃', fx:{parents:5, happy:3}, r:'阿嬤說你包的水餃都破皮了，但還是吃了三個。'}
 ]},
{id:'r_wedding_invite', a:[24,38], title:'紅色炸彈',
 tx:'這個月收到第三張喜帖了，紅包行情是一千二、一千六、還是三千六？',
 ch:[
  {t:'人到紅包到，包三千六', fx:{money:-3600, social:5, happy:2}, r:'婚禮上遇到好多老同學，大家都說下一個就是你。'},
  {t:'人不到，禮到就好', fx:{money:-1200, social:1}, r:'你在LINE上傳了祝福貼圖。'}
 ]},
{id:'r_surprise', w:22, a:[25,42], cond:s => married() && !s.flags.expecting && !s.flags.dink && s.kids.length === 0, title:'意外的驚喜',
 tx:'最近總是想吃酸的、聞到油煙就想吐……一驗，兩條線！', act:s => { s.flags.expecting = s.year; applyFx({happy:6, love:6, parents:6}); return '雖然在計畫之外，但你們都很期待。長輩已經開始翻農民曆找好名字了。'; }},
{id:'r_kidsnack', a:[34,46], cond:s => s.kids.length > 0, title:'跟孩子分享童年',
 tx:'在懷舊柑仔店看到乖乖、王子麵、彈珠汽水，你買了一大袋要分享給孩子。',
 fx:{happy:6, love:2}, r:'孩子吃了一口：「這個好好吃！」你說：「這是爸爸／媽媽小時候的味道喔。」', mem:'帶孩子去懷舊柑仔店，分享自己童年的零食。', mw:4},
{id:'r_single_happy', a:[35,46], cond:s => !s.partner, title:'一個人的生活',
 tx:'週末一個人去咖啡廳、看展覽、吃燒肉。親戚問：「怎麼還不結婚？」',
 ch:[
  {t:'「一個人很自在啊！」', fx:{happy:5}, r:'親戚嘆了口氣，你繼續夾你的燒肉。'},
  {t:'其實有點寂寞', fx:{happy:-3, social:2}, r:'你決定多參加一些社團活動。'}
 ]},
/* ===== 未來（47歲以後，想像版） ===== */
{id:'f_retire', fut:true, a:[60,70], title:'（未來）退休了',
 tx:'你遞出了退休申請，同事們幫你辦了一場歡送會。', fx:{happy:8, health:3}, r:'第一天不用上班，你早上六點還是自己醒了。', mem:'退休那天，同事們幫你辦了歡送會。', mw:5},
{id:'f_grandkid', fut:true, a:[55,80], cond:s => s.kids.length > 0, title:'（未來）當阿公阿嬤了',
 tx:s => `${s.kids[0].name}抱著一個小嬰兒回家：「爸／媽，你當阿公／阿嬤了！」`, fx:{happy:12, parents:0}, mem:'第一次抱孫子，想起了自己的阿公阿嬤。', mw:6},
{id:'f_roundisland', fut:true, a:[50,75], title:'（未來）騎腳踏車環島',
 tx:'你決定完成年輕時的夢想：騎腳踏車環島。',
 ch:[
  {t:'出發！', odds:{p:0.7, win:{fx:{health:8, happy:10}, r:'十二天後回到起點，你在終點線前哭得像個孩子。', mem:'中年後完成單車環島。', mw:5}, lose:{fx:{health:-5}, r:'騎到第三天膝蓋受傷，只好搭火車回家。'}}},
  {t:'改坐火車環島', fx:{happy:6}, r:'慢慢看風景也很好。'}
 ]},
{id:'f_ai', fut:true, a:[47,90], title:'（未來）家裡來了 AI 管家',
 tx:'家裡的 AI 管家會提醒你吃藥、幫你訂菜，還會跟你聊1990年代的流行歌。', fx:{happy:4, health:3}, r:'你請它播小虎隊的〈青蘋果樂園〉，它還陪你一起唱。'},
{id:'f_reunion60', fut:true, a:[58,62], title:'（未來）60歲同學會',
 tx:'國中同學會，大家都六十歲了。有人已經是阿公阿嬤，有人還在上班，有人缺席了。', fx:{happy:5, social:5}, mem:'60歲同學會，大家還在聊當年的髮禁。', mw:5},
{id:'f_health', fut:true, a:[60,95], repeat:true, gap:5, title:'（未來）身體的警訊',
 tx:'醫生看著報告，推了推眼鏡：「最近要多注意一下。」',
 ch:[
  {t:'認真復健、運動', fx:{health:6, happy:-1}, r:'你每天去公園做甩手操，認識了一群「晨運夥伴」。'},
  {t:'順其自然', fx:{health:-4, happy:2}, r:'活到這個歲數，你覺得每一天都是賺到的。'}
 ]},
{id:'f_learn', fut:true, a:[50,85], title:'（未來）樂齡大學',
 tx:'社區大學開了「樂齡班」，有書法、AI 入門、台語歌唱班。',
 ch:[
  {t:'報名 AI 入門', fx:{smarts:6, happy:4}, r:'你學會了用 AI 幫自己寫回憶錄。'},
  {t:'報名台語歌唱班', fx:{happy:6, social:5}, r:'你唱〈愛拼才會贏〉得到全班最高分。'}
 ]},
{id:'f_memoir', fut:true, a:[65,95], title:'（未來）寫回憶錄',
 tx:'孫子問你：「阿公／阿嬤，你小時候是什麼樣子？」', fx:{happy:6, smarts:2}, r:'你從1980年開始說起：老三台、聯考、BB.Call、921……孫子聽得目瞪口呆。', mem:'跟孫子說1980年代的故事，他聽得目瞪口呆。', mw:6},
{id:'f_travel', fut:true, a:[50,80], repeat:true, gap:7, title:'（未來）出國旅行',
 tx:'終於有時間了，你想去哪裡？',
 ch:[
  {t:'歐洲自由行', fx:{happy:8, money:-200000}, r:'在巴黎鐵塔下，你想起年輕時說過「以後一定要來」。'},
  {t:'回日本泡溫泉', fx:{happy:6, health:2, money:-60000}, r:'泡在溫泉裡，你覺得人生很圓滿。'}
 ]},
{id:'f_garden', fut:true, a:[55,90], title:'（未來）頂樓種菜',
 tx:'你在頂樓種了地瓜葉、番茄和九層塔，每天早上澆水。', fx:{health:4, happy:5}, r:'你想起阿公在田裡的身影。'},
{id:'f_70', fut:true, a:[70,70], title:'（未來）70歲大壽',
 tx:'全家人幫你辦了七十大壽，桌上擺著壽桃和蛋糕。', fx:{happy:10, social:4}, mem:'70歲大壽，全家人一起唱生日快樂歌。', mw:6},
{id:'f_lastsong', fut:true, a:[75,95], title:'（未來）黃昏的收音機',
 tx:'收音機裡傳來張雨生的〈我的未來不是夢〉。你閉上眼睛，好像回到了1990年的夏天。', fx:{happy:6}, mem:'晚年聽到〈我的未來不是夢〉，好像回到了1990年的夏天。', mw:6}
]);
E([
{id:'r_ordinary', a:[0,46], repeat:true, gap:4, w:3, title:'平凡的一年',
 tx:s => s.age < 6 ? '吃飯、睡覺、在騎樓跑來跑去。這一年平平安安。' : s.age < 18 ? '上學、放學、寫功課、看電視。日子一天天過去，你又長高了一點。' : s.age < 30 ? '上班、下班、跟朋友吃飯。沒什麼大事，但也算充實。' : '工作、家庭、偶爾的小確幸。平凡，就是一種幸福。',
 fx:{happy:2, health:1}},
{id:'f_ordinary', fut:true, a:[47,99], repeat:true, gap:2, w:4, title:'（未來）安穩的一年',
 tx:'早上散步、中午看新聞、晚上跟家人視訊。日子慢慢地過，也很好。', fx:{happy:2}}
]);
