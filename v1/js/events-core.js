/* 人生大事（必定觸發的里程碑）：出生、求學、聯考、兵役、就業 */
'use strict';
const EVENTS = [];
function E(list){ for (const e of list) EVENTS.push(e); }

function graduate(s){
  s.stage = (s.gender === 'M' && !s.flags.served) ? 'preArmy' : 'seek';
  if (s.stage === 'seek') s.flags.indep = 1;
}
function uniName(tier){
  if (tier === 3) return pick(['台大','清大','交大','成大','政大']);
  if (tier === 2) return pick(['中興大學','中央大學','中正大學','中山大學','師大','海洋大學']);
  if (tier === 1) return pick(['輔仁大學','東吳大學','淡江大學','逢甲大學','文化大學','東海大學','中原大學']);
  return pick(['台北科大','雲林科大','高雄第一科大','台科大','屏東科大']);
}
function enterUni(s, tier, years){
  s.edu = 'univ'; s.uni = uniName(tier); s.uniTier = tier; s.stage = 'student'; s.studyEnd = s.year + (years || 4);
  if (['台大','政大','師大','輔仁大學','東吳大學','淡江大學','文化大學','台北科大','台科大','海洋大學','清大','交大','中原大學','中央大學'].includes(s.uni)) s.flags.movedNorth = 1;
  if (s.wealth === 0 || (tier === 1 && s.wealth <= 1)) s.flags.studentLoan = 1;
}

E([
/* ===== 出生與童年 ===== */
{id:'m_birth', k:'must', y:1980, ord:0, title:'哇——！你出生了',
 tx:s => `1980年（民國69年），你在${BIRTHPLACES[s.bp].name}呱呱落地。${FAMILIES[s.fam].desc}\n${s.gender==='M' ? '阿公樂得到處發紅蛋：「是查埔的！」' : '阿嬤抱著你直說：「這个查某囡仔生做足古錐！」'}`,
 mem:'1980年，在{place}呱呱落地。', mw:1},
{id:'m_zhuazhou', k:'must', a:[1,1], title:'抓周大典',
 tx:'週歲生日，大人在竹篩上擺了書、算盤、印章、雞腿和一支玩具麥克風，全家屏息看你要抓什麼。',
 ch:[
  {t:'一把抓起書本', fx:{smarts:5}, set:'z_book', r:'阿公大喜：「以後是讀冊人，考狀元啦！」', mem:'抓周抓到書本，全家都說你會讀書。'},
  {t:'緊緊握住算盤', fx:{social:3}, set:'z_money', r:'爸爸笑說：「會賺錢！以後當老闆！」', mem:'抓周抓到算盤，被預言會當老闆。'},
  {t:'抓雞腿直接啃', fx:{happy:6, health:3}, set:'z_food', r:'全家笑翻：「這个囡仔有食福！」', mem:'抓周直接啃雞腿，從小就是吃貨。'},
  {t:'拿起麥克風咿咿呀呀', fx:{social:5}, set:'z_mic', r:'媽媽說你以後一定是綜藝咖，比豬哥亮還會講。', mem:'抓周抓到麥克風，被說以後要上《綜藝一百》。'}
 ]},
{id:'m_kinder', k:'must', a:[4,4], title:'要上幼稚園了',
 tx:'巷口的幼稚園娃娃車每天早上「叭叭」兩聲經過家門口。爸媽在討論要不要讓你去上學。',
 ch:[
  {t:'坐娃娃車去幼稚園', fx:{smarts:3, social:4, money:-3000}, r:'第一天哭著不下車，第三天已經在搶溜滑梯了。'},
  {t:'跟著阿公阿嬤，在家裡／田裡／店裡長大', fx:{health:4, happy:3}, set:'grandmaRaised', r:'你學會了跟阿嬤去市場殺價，還認識每一個攤販。', mem:'跟著阿嬤長大，市場阿姨都認識你。'}
 ]},
{id:'m_school', k:'must', y:1986, ord:60, title:'國小一年級，揹著新書包上學去',
 tx:'新制服、新書包、胸前別著寫了班級座號的名牌，媽媽還在你手帕上別了一根別針。九月一號，你踏進了國民小學。',
 ch:[
  {t:'抱著媽媽大腿哭不放', fx:{happy:-2, parents:4}, r:'導師把你抱進教室，塞給你一顆森永牛奶糖，你就不哭了。', mem:'國小開學第一天，抱著媽媽的大腿哭。'},
  {t:'自己衝進教室搶第一排', fx:{smarts:3, happy:2}, r:'老師覺得你很有精神，第一週就叫你當排長。'},
  {t:'跟隔壁同學交換香香橡皮擦', fx:{social:5}, r:'你交到了第一個好朋友，下課一起去福利社。', mem:'國小第一天就用香香橡皮擦交到好朋友。'}
 ]},
{id:'m_jhs', k:'must', y:1992, ord:60, title:'國中入學與能力分班',
 tx:'升上國中，男生理三分頭、女生剪耳下一公分的西瓜皮。開學沒多久就要「能力分班」，大家都在傳哪一班是好班、哪一班是放牛班。',
 ch:[
  {t:'認真考分班考試', odds:{p:s => (s.st.smarts - 20) / 60,
    win:{fx:{smarts:6, happy:-4}, set:'goodclass', r:'你進了「好班」——每天考不完的試、寫不完的參考書，第八節課是常態。', mem:'國中被分到好班，每天考試考到天黑。'},
    lose:{fx:{happy:5, social:4}, r:'你分到普通班。老師比較不管，同學很講義氣，下課打躲避球打到流汗。'}}},
  {t:'拜託爸媽去學校「喬」一下', if:s => s.wealth >= 2, fx:{smarts:3, parents:-3, happy:-2}, set:'goodclass', r:'爸媽提著水果禮盒去找主任，你如願進了好班，但總覺得同學看你的眼神怪怪的。'},
  {t:'隨緣，分到哪就讀哪', fx:{happy:4}, r:'你分到普通班，認識了一群一起看《灌籃高手》的死黨。', mem:'國中跟死黨傳閱《灌籃高手》。'}
 ]},
{id:'m_hsexam', k:'must', y:1995, ord:60, title:'高中聯考',
 tx:'七月，烈日當頭。考場外面擠滿了撐陽傘、拿著冰毛巾和蠻牛……喔不，是拿著保溫瓶的家長。人生第一場大考，你要怎麼選？',
 ch:[
  {t:'拚高中，目標第一志願（{top}）', act:s => {
    const sc = s.st.smarts + rnd(-12,12) + (s.flags.cram ? 6 : 0) + (s.flags.goodclass ? 5 : 0);
    s.stage = 'student';
    if (sc >= 86){ s.edu='hs'; s.school=topSchool(); s.hsTier=3; applyFx({happy:10, parents:10, social:3}); addMem(`高中聯考考上${s.school}，爸媽在親戚面前笑得合不攏嘴。`, 5); return `放榜那天，你在報紙榜單上找到自己的名字——${s.school}！巷口鞭炮聲響個不停，阿公還請全村吃辦桌。`; }
    if (sc >= 70){ s.edu='hs'; s.school='公立高中'; s.hsTier=2; applyFx({happy:5, parents:4}); return '考上公立高中，雖然不是第一志願，但爸媽還是鬆了一口氣，晚餐多了一隻滷雞腿。'; }
    if (sc >= 56){ s.edu='hs'; s.school='私立高中'; s.hsTier=1; applyFx({happy:-3, money:s.wealth >= 2 ? 0 : -20000}); return '分數只夠上私立高中，學費比較貴，但校規也比較……嚴格。'; }
    s.edu='voc'; s.school='高職'; s.hsTier=0; applyFx({happy:-5}); return '分數不理想，你最後去讀了高職。媽媽說：「學一技之長也很好。」你暗自決定要讓大家刮目相看。'; }},
  {t:'考五專，五年一貫比較穩', act:s => { s.stage='student'; s.edu='5yr'; s.school=pick(['明志工專','台中商專','高雄工專','嘉南藥專','屏東商專']); applyFx({happy:4, smarts:2}); addMem(`1995年考上${s.school}，開始五年的專科生活。`, 3); return `你考上了${s.school}。五專生不用再拚大學聯考，社團、聯誼、機車，自由得很。`; }},
  {t:'讀高職，早點學一技之長', act:s => { s.stage='student'; s.edu='voc'; s.school=pick(['高工電子科','高商資處科','高職餐飲科','高工機械科','高家幼保科']); applyFx({happy:3, health:2}); return `你選擇了${s.school}。實習課弄得滿手油污，但你發現自己很會動手做。`; }}
 ]},
{id:'m_uniexam', k:'must', y:1998, ord:60, cond:s => s.edu === 'hs', title:'大學聯考',
 tx:'七月一、二、三日，大學聯考。三年的參考書疊起來比你還高。考前一晚，媽媽煮了一碗加了蔥（聰明）跟芹菜（勤快）的麵。',
 ch:[
  {t:'拚了！照常應考', act:s => uniExamResult(s, 0)},
  {t:'參加推薦甄選，先搶一張門票', if:s => s.st.smarts >= 62 || s.hsTier >= 2, odds:{p:s => 0.25 + (s.st.smarts - 50) / 100 + (s.hsTier || 0) * 0.08,
    win:{act:s => { enterUni(s, s.hsTier >= 3 ? 3 : 2); applyFx({happy:10, parents:6}); addMem(`1998年推甄上${s.uni}，三月就放暑假了。`, 5); return `推甄上了${s.uni}！三月就確定有學校，同學在拚聯考，你在家打電動。`; }},
    lose:{act:s => '推甄沒上，只好回去跟大家一起拚七月聯考。\n' + uniExamResult(s, -3)}}}
 ]},
{id:'m_unifail', k:'must', ord:15, repeat:true, gap:1, cond:s => s.flags.failUni === s.year, title:'落榜了，下一步？',
 tx:'放榜，名單上沒有你的名字。南陽街的補習班傳單已經塞爆信箱。',
 ch:[
  {t:'去南陽街重考一年', act:s => { s.flags.retake = s.year + 1; s.stage = 'student'; s.flags.movedNorth = 1; applyFx({happy:-6, smarts:4, money:s.wealth >= 1 ? 0 : -60000}); return '你住進補習班附近的雅房，每天早上七點進教室，晚上十點出來吃一碗麵線。'; }},
  {t:'讀私立大學夜間部，邊讀邊打工', act:s => { enterUni(s, 1); s.uni += '（夜間部）'; applyFx({social:4, health:-2}); return `白天在便利商店打工，晚上去${s.uni}上課。很累，但很踏實。`; }},
  {t:'不讀了，先去社會闖', act:s => { s.edu = 'hs'; graduate(s); applyFx({happy:2}); return '你決定提早出社會。阿公說：「讀冊無一定出頭天，認真做才是真的。」'; }}
 ]},
{id:'m_retake', k:'must', ord:60, cond:s => s.flags.retake === s.year, title:'重考生的第二次大學聯考',
 tx:'經過一年補習班地獄，你又回到同一個考場。這次，你發誓一定要拿到那張紅色的成績單。',
 ch:[{t:'放手一搏', act:s => { s.flags.retake = 0; return uniExamResult(s, 8); }}]},
{id:'m_voc', k:'must', y:1998, ord:60, cond:s => s.edu === 'voc', title:'高職畢業，四技二專還是就業？',
 tx:'高職三年一下子就過了。同學有人準備考四技二專，有人已經找好工廠或店家上班。',
 ch:[
  {t:'考四技二專，繼續升學', act:s => {
    const sc = s.st.smarts + rnd(-10, 12) + 6;
    if (sc >= 58){ enterUni(s, 0, 4); applyFx({happy:8, smarts:4}); addMem(`1998年考上${s.uni}，高職生也能讀大學！`, 4); return `考上${s.uni}！誰說高職生只能當黑手？`; }
    s.edu = 'voc2'; s.uni = '二專'; s.stage = 'student'; s.studyEnd = s.year + 2; applyFx({happy:2}); return '考上二專，再讀兩年也不錯，至少多了一張文憑。'; }},
  {t:'直接就業，早點賺錢', act:s => { graduate(s); applyFx({happy:3}); return '你決定直接工作。第一份薪水要拿去買一支 BB.Call。'; }}
 ]},
{id:'m_5yr', k:'must', y:2000, ord:5, cond:s => s.edu === '5yr', title:'五專畢業了',
 tx:'五年專科生活結束，畢業典禮上大家唱著〈驪歌〉，也唱著〈朋友〉。下一步呢？',
 ch:[
  {t:'考二技／插大，拚個大學學歷', odds:{p:s => (s.st.smarts - 25) / 55,
    win:{act:s => { enterUni(s, 0, 2); s.uni = pick(['台科大','台北科大','雲林科大']) + '二技'; applyFx({smarts:4, happy:5}); return `考上${s.uni}，再讀兩年就是大學畢業生了！`; }},
    lose:{act:s => { graduate(s); applyFx({happy:-3}); return '沒考上，算了，先出社會吧。'; }}}},
  {t:'畢業就出社會', act:s => { graduate(s); applyFx({happy:3, social:2}); return '專科畢業，技術在手，你覺得已經準備好了。'; }}
 ]},
{id:'m_grad', k:'must', ord:10, repeat:true, gap:1, cond:s => s.stage === 'student' && s.studyEnd === s.year, title:s => s.edu === 'grad' ? '研究所畢業，碩士帽拋上天' : '畢業典禮',
 tx:s => s.edu === 'grad' ? '論文口試通過，指導教授拍拍你的肩：「辛苦了，碩士。」' : `${s.uni || '學校'}的畢業典禮，學士服底下穿的是拖鞋。大家在MSN上改暱稱：「畢業了，我們都要好好的。」`,
 ch:[
  {t:'考研究所，再讀兩年', if:s => s.edu === 'univ' && s.year >= 1999, odds:{p:s => (s.st.smarts - 45) / 60 + (s.uniTier || 1) * 0.04,
    win:{act:s => { s.edu = 'grad'; s.studyEnd = s.year + 2; applyFx({smarts:6, happy:2}); addMem(`${s.year}年考上研究所。`, 2); return '考上研究所！又可以當兩年學生，順便延後當兵（或延後面對社會）。'; }},
    lose:{act:s => { graduate(s); applyFx({happy:-4}); return '研究所沒考上，只好收拾行李，準備出社會。'; }}}},
  {t:'準備出社會！', act:s => { graduate(s); applyFx({happy:3}); return s.gender === 'M' && !s.flags.served ? '畢業了，但男生的第一站通常不是公司，是部隊。' : '你把履歷投進104人力銀行，等待第一通面試電話。'; }}
 ]},
{id:'m_service', k:'must', ord:20, g:'M', cond:s => s.stage === 'preArmy', title:'兵單來了',
 tx:s => `信箱裡躺著一張兵單。今年的役期是${serviceLabel(s.year)}。媽媽把你的頭髮摸了又摸：「要剃了喔……」`,
 ch:[
  {t:'抽籤入伍，當個義務役', act:s => armyStart(s, false)},
  {t:'考預官（預備軍官）', if:s => s.edu === 'univ' || s.edu === 'grad', odds:{p:s => (s.st.smarts - 30) / 50,
    win:{act:s => { s.flags.officer = 1; applyFx({social:5}); return '考上預官！肩上的槓槓讓你在部隊裡多了一點尊嚴。\n' + armyStart(s, true); }},
    lose:{act:s => '預官沒考上，乖乖當大頭兵。\n' + armyStart(s, false)}}},
  {t:'申請替代役', if:s => s.year >= 2000, act:s => { s.flags.altService = 1; applyFx({happy:3}); const r = armyStart(s, true); return `你成了第一批替代役男之一，到${pick(['警察局','消防隊','國小','醫院','鄉公所'])}服勤。\n` + r; }},
  {t:'申請研發替代役，直接進科技公司', if:s => s.edu === 'grad' && s.year >= 2001, act:s => { s.flags.served = 1; s.flags.altService = 1; s.flags.rdao = 1; setCareer('tech', 1.1); applyFx({happy:6, smarts:3}); addMem(`${s.year}年用研發替代役進了竹科，一邊服役一邊當工程師。`, 4); return '研發替代役！你直接進了竹科的半導體廠，三年服役期間就領工程師薪水。'; }}
 ]},
{id:'m_discharge', k:'must', ord:30, cond:s => s.stage === 'army' && s.armyEnd === s.year, title:'退伍了！',
 tx:'饅頭數完了。最後一天，學弟幫你提行李，你回頭看了一眼營區大門，突然有點捨不得（只有一點點）。',
 act:s => { s.flags.served = 1; s.stage = 'seek'; s.flags.indep = 1; applyFx({happy:8, health:3}); return '你換上便服走出營區，第一件事是去吃一碗加滷蛋的牛肉麵。'; },
 mem:'退伍那天，外面的空氣特別香。', mw:3},
{id:'m_job', k:'must', ord:40, repeat:true, gap:1, cond:s => s.stage === 'seek', title:s => s.flags.jobTried ? '再試一次：找工作' : '找第一份工作',
 tx:s => `${s.year}年的就業市場${s.year >= 2001 && s.year <= 2003 ? '不太好，網路泡沫破了，失業率創新高' : s.year >= 2008 && s.year <= 2009 ? '被金融海嘯打得七零八落' : '還算熱絡'}。報紙求才版、104人力銀行、親戚介紹……你打算往哪裡去？`,
 ch:[
  {t:'進竹科當工程師', if:s => (s.edu === 'univ' || s.edu === 'grad') && s.st.smarts >= 50, act:s => { setCareer('tech', s.edu === 'grad' ? 1.15 : 1); s.flags.movedNorth = 1; applyFx({happy:4}); addMem(`${s.year}年進竹科，開始每天看著無塵室的黃光。`, 4); return '你進了竹科的科技大廠。新竹的風很大，宿舍很小，識別證掛在胸前很有面子。'; }},
  {t:'考公務員／老師，捧鐵飯碗', if:s => s.edu !== '', odds:{p:s => (s.st.smarts - 25) / 70 + (s.flags.z_seal ? 0.05 : 0),
    win:{act:s => { setCareer('civil'); applyFx({happy:6, parents:8}); addMem(`${s.year}年考上公職，爸媽終於放心了。`, 4); return '放榜，你考上了！爸媽逢人就說：「阮囡仔考著公務人員啊！」'; }},
    lose:{act:s => { s.flags.jobTried = 1; applyFx({happy:-5}); return '差了幾分落榜。補習班老師說：「明年再來，很多人考三年才上。」'; }}}},
  {t:'進外商公司', if:s => (s.edu === 'univ' || s.edu === 'grad') && (s.st.social >= 50 || s.st.smarts >= 60), act:s => { setCareer('foreign'); s.flags.movedNorth = 1; applyFx({social:4}); return '你進了台北的外商公司，英文名字叫 Kevin（或 Vivian），每天開會講一半中文一半英文。'; }},
  {t:'出國留學（美國／英國）', if:s => (s.edu === 'univ' || s.edu === 'grad') && (s.wealth >= 2 || s.money >= 500000), act:s => { s.stage = 'abroad'; s.abroadEnd = s.year + 2; applyFx({money:s.wealth >= 3 ? -100000 : -500000, smarts:6, parents:-3}); addMem(`${s.year}年出國留學，在機場跟爸媽揮手。`, 4); return '托福、GRE、申請信……你拿到了國外研究所的入學許可。行李箱裡塞了一整箱泡麵和肉鬆。'; }},
  {t:'進科技廠當技術員', act:s => { setCareer('techop'); applyFx({health:-2}); return '你進了科技廠輪班，做四休二，夜班的時候整個廠區像一座不睡的城市。'; }},
  {t:'到傳產／中小企業上班', act:s => { setCareer('trad'); applyFx({social:3}); return '老闆是黑手起家的阿伯，嗓門很大，但年終包得很實在。'; }},
  {t:'做服務業（百貨／餐飲／零售）', act:s => { setCareer('service'); applyFx({social:5, health:-1}); return '你學會了九十度鞠躬和「歡迎光臨」，也學會了怎麼面對奧客。'; }},
  {t:'回家接手家業', if:s => ['shop','farmer','fisher','boss'].includes(s.fam), act:s => { setCareer('family', s.fam === 'boss' ? 1.6 : 1); applyFx({parents:10, happy:2}); return s.fam === 'boss' ? '你回到爸爸的工廠，從基層做起，老員工還是叫你「少年仔」。' : '你回家幫忙，爸媽嘴上嫌你，心裡偷笑。'; }},
  {t:'去大陸發展', if:s => s.year >= 1996, act:s => { setCareer('china'); s.flags.wasChina = 1; applyFx({parents:-5, social:4}); addMem(`${s.year}年隻身去對岸工作。`, 4); return `你被派到${pick(['東莞','昆山','上海','深圳'])}的台資工廠當幹部，宿舍外面一片工地。`; }}
 ]},
{id:'m_abroad_back', k:'must', ord:40, cond:s => s.stage === 'abroad' && s.year >= s.abroadEnd, title:'拿到學位了，留下還是回來？',
 tx:'畢業典禮那天，你在異國的陽光下拍了一張照片傳給爸媽。下一步呢？',
 ch:[
  {t:'留在國外工作', act:s => { setCareer('abroad'); applyFx({parents:-6, social:-3, smarts:3}); addMem(`${s.year}年決定留在國外工作，從此過年都在視訊。`, 4); return '你拿到工作簽證，開始在異鄉打拚。每次吃到難吃的中國菜，就好想念夜市。'; }},
  {t:'回台灣發展', act:s => { setCareer(s.st.smarts >= 60 ? 'tech' : 'foreign', 1.2); s.flags.movedNorth = 1; applyFx({parents:6, happy:4}); return '你帶著洋學位回台灣，履歷上的海外經歷讓你起薪比同學高。'; }}
 ]},
{id:'m_kidborn', k:'must', ord:8, repeat:true, gap:1, cond:s => s.flags.expecting && s.flags.expecting < s.year, title:'小寶貝誕生了！',
 tx:s => s.gender === 'F' ? '產房裡，你聽到那聲響亮的哭聲，所有的辛苦都值得了。' : '你在產房外走來走去，護理師抱出一個皺巴巴的小嬰兒：「恭喜，母子／母女均安！」',
 act:s => { const k = addKid(); applyFx({happy:12, health:s.gender === 'F' ? -6 : -2, money:-60000, love:5, parents:8}); addMem(`${s.year}年，${k.name}出生了，你當${s.gender === 'M' ? '爸爸' : '媽媽'}了。`, 6); return `你們給${k.g === 'M' ? '他' : '她'}取名叫「${k.name}」。坐月子中心、尿布、奶粉……錢包開始失血，但你看著${k.g === 'M' ? '他' : '她'}的睡臉就傻笑。`; }},
{id:'m_matchmake', k:'must', ord:70, a:[27,33], cond:s => !s.partner && !s.flags.single && s.stage === 'work' && chance(0.5), title:'過年被催婚',
 tx:'過年圍爐，三姑六婆輪番上陣：「有對象沒？」「要不要介紹？」「你同學都生第二胎了喔！」',
 ch:[
  {t:'好啦，去相親看看', odds:{p:0.7, win:{act:s => { makePartner(); applyFx({happy:6, parents:8}); addMem(`${s.year}年過年被催婚，相親認識了${s.partner.nick}。`, 5); return `被阿姨拉去相親，沒想到${s.partner.nick}很談得來，你們約了第二次、第三次……`; }}, lose:{fx:{happy:-3, parents:3}, r:'對方整頓飯都在滑手機。你回家跟媽媽說：「下一位。」'}}},
  {t:'主動報名朋友揪的聯誼', odds:{p:0.6, win:{act:s => { makePartner(); applyFx({happy:8, social:3}); addMem(`${s.year}年在聯誼認識了${s.partner.nick}。`, 5); return `在聯誼的烤肉活動上，你和${s.partner.nick}一起顧烤爐，顧著顧著就顧出感情了。`; }}, lose:{fx:{social:4}, r:'沒遇到對的人，但交到幾個新朋友。'}}},
  {t:'「我單身很快樂！」', set:'single', fx:{happy:3, parents:-5}, r:'你夾了一塊雞肉給阿姨，成功轉移話題。'}
 ]},
{id:'m_46', k:'must', y:2026, ord:90, title:'46歲生日',
 tx:s => `2026年，你46歲了。回頭看，從老三台到 AI，從聯考到 LINE 群組，你走過了一整個時代。${s.kids.length ? `${s.kids[0].name}已經${2026 - s.kids[0].born}歲了。` : ''}這個生日想怎麼過？`,
 ch:[
  {t:'約國中死黨去吃熱炒，聊當年', fx:{happy:8, social:5}, r:'三杯下肚，大家又開始講國中誰暗戀誰。原來，我們都老了，也都沒變。', mem:'46歲生日，和國中死黨在熱炒店聊到打烊。', mw:4},
  {t:'回家陪爸媽吃頓飯', fx:{happy:6, parents:10}, r:'媽媽還是煮了你小時候最愛的菜，爸爸默默幫你夾了一塊肉。', mem:'46歲生日，回家吃媽媽煮的菜。', mw:4},
  {t:'一個人去看海，想想下半場', fx:{happy:5, health:3, smarts:3}, r:'海風吹過來，你想起小時候的夏天。人生下半場，就照自己的步調走吧。', mem:'46歲生日，一個人去看海。', mw:4}
 ]}
]);

function uniExamResult(s, bonus){
  const sc = s.st.smarts + rnd(-12, 12) + bonus + (s.hsTier || 1) * 3 + (s.flags.nanyang ? 5 : 0);
  if (sc >= 93){ enterUni(s, 3); applyFx({happy:12, parents:10, social:4}); addMem(`${s.year}年大學聯考考上${s.uni}，名字登上報紙榜單。`, 6); return `電話語音查榜：「……錄取，${s.uni}。」你握著話筒愣了三秒，然後尖叫。`; }
  if (sc >= 81){ enterUni(s, 2); applyFx({happy:7, parents:5}); addMem(`${s.year}年考上${s.uni}。`, 4); return `考上${s.uni}！國立的，學費便宜，爸媽很滿意。`; }
  if (sc >= 68){ enterUni(s, 1); applyFx({happy:3}); return `考上${s.uni}。私立學費比較貴，但校園生活一樣精彩。`; }
  s.flags.failUni = s.year; applyFx({happy:-8}); return '成績單寄來，總分落在最低錄取標準以下……你落榜了。';
}
function armyStart(s, soft){
  const yrs = serviceYears(s.year);
  s.stage = 'army'; s.armyEnd = s.year + yrs;
  let t = `${serviceLabel(s.year)}的兵役開始了。`;
  if (!s.flags.altService && chance(0.2)){ s.flags.kinmen = 1; applyFx({health:3, happy:-3}); addMem(`${s.year}年抽籤抽到「金馬獎」，到外島當兵。`, 5); t += '新訓中心抽籤，你抽到了「金馬獎」——外島！全連為你鼓掌（同情的那種）。'; }
  else if (!s.flags.altService){ t += `新訓在${pick(['成功嶺','台南大內','金六結','關東橋','車籠埔'])}，你學會了五分鐘洗澡、三分鐘吃飯。`; applyFx({health:4}); }
  return t;
}
