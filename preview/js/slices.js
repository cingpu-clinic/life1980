/* 時間切片：親子各答一題，用分享連結跨裝置交換答案（無後端）。 */
'use strict';

const SLICES = [
  {id:'night', year:2026, pAge:70, cAge:46, title:'那一晚', tag:'虛構情節', featured:true,
    scene:'週日晚上，七十歲的爸爸突然頭痛得很厲害，還有一點想吐。他猶豫要不要傳訊給四十六歲的兒子——明天兒子有一場重要會議。',
    warn:'本關是虛構情節，不能取代急症處理。若出現突然劇烈頭痛、嘔吐，或臉歪、手腳無力、講話不清，請立即就醫或撥打 119，不要等到明天。國健署以「微笑、舉手、說你好」和口訣「臨微不亂」提醒：出現任一徵兆，記下時間並通知 119。',
    pQ:'這一刻，你會怎麼做？',
    pChoices:[
      {id:'text', t:'還是先傳「我頭很痛」給孩子', reasons:['不想吵醒他，但又不放心自己一個人','先讓他知道，再看要不要去醫院']},
      {id:'wait', t:'先忍一忍，等明天再算', reasons:['不想耽誤他明天的會議','覺得睡一覺可能就好了']},
      {id:'119', t:'直接打 119，或請身邊的人送醫', reasons:['突然頭痛又想吐，不能等','寧可白跑一趟，也不要拖到明天']}
    ],
    cQ:'你只看到爸爸傳來「我頭很痛」。明天又有重要會議，你會怎麼回？',
    cChoices:[
      {id:'ask', t:'先問清楚：是突然發生的嗎？有沒有想吐、臉歪、手腳無力？', reasons:['這些可能是中風警訊，要先弄清楚','問清楚再決定要不要叫 119']},
      {id:'tmr', t:'回他：明天再陪你去看', reasons:['會議真的推不掉，想早上再處理','以為只是普通頭痛']},
      {id:'call', t:'立刻打電話給爸爸，必要時幫他叫 119', reasons:['晚上頭痛還傳訊，一定不對勁','再重要的會議，也沒有健康要緊']}
    ]
  },
  {id:'money1985', year:1985, pAge:29, cAge:5, title:'家裡的第一筆大錢',
    scene:'家裡好不容易存了一筆錢。街上彩色電視越來越常見，鄰居也有人先買了機車。',
    pQ:'這筆錢，你想先用在哪裡？',
    pChoices:[
      {id:'tv', t:'買一台彩色電視，全家一起看老三台', reasons:['讓全家人有共同的晚上','孩子也很想看卡通']},
      {id:'bike', t:'先買機車，上下班方便些', reasons:['通勤真的太花時間','先顧工作，娛樂可以再等']},
      {id:'save', t:'先存起來，給孩子以後讀書用', reasons:['教育比東西重要','錢不多，想用在最長遠的地方']}
    ],
    cQ:'你希望家裡先有哪一樣？',
    cChoices:[
      {id:'tv', t:'希望有彩色電視，就可以看卡通了', reasons:['同學家都有了','想跟爸媽一起看電視']},
      {id:'bike', t:'希望爸媽上下班不要那麼趕', reasons:['看他們很累','有機車也許就能早點回家']},
      {id:'save', t:'聽大人的，錢先存著也好', reasons:['不太懂，但覺得存起來比較安心']}
    ]
  },
  {id:'lift1987', year:1987, pAge:31, cAge:7, title:'解嚴之後',
    scene:'解嚴了。報紙上在談探親，有的鄰居說對岸還有親戚。',
    pQ:'如果有親戚在對岸，你會想去看看嗎？',
    pChoices:[
      {id:'go', t:'想去看看，見面要趁還走得動', reasons:['有些人很久沒見了','想親眼看一看']},
      {id:'ask', t:'先打聽打聽，再決定要不要去', reasons:['消息還不多，想先問清楚','家裡要先安排好']},
      {id:'stay', t:'暫時不想去，家裡的事比較要緊', reasons:['孩子還小，走不開','先顧眼前的生活']}
    ],
    cQ:'你聽到大人在討論要不要去很遠的地方看親戚，你會怎麼想？',
    cChoices:[
      {id:'follow', t:'想跟著去，看看那是什麼地方', reasons:['覺得新鮮','想跟爸媽在一起']},
      {id:'fear', t:'有點怕，希望爸媽不要走太久', reasons:['不想家裡變空空的']},
      {id:'home', t:'聽不太懂，只希望爸媽在家', reasons:['只要他們在就好']}
    ]
  },
  {id:'stock1990', year:1990, pAge:34, cAge:10, title:'一萬點之後',
    scene:'股價從萬點跌下來，有人說鄰居套牢了。家裡的談話聲好像比平常小。',
    pQ:'家裡氣氛有點緊，你會怎麼跟孩子相處？',
    pChoices:[
      {id:'tell', t:'簡單跟他說：外面在漲跌，但我們還是好好過', reasons:['不想讓他胡思亂想','適度說明，比較誠實']},
      {id:'hide', t:'先不提錢的事，怕他擔心', reasons:['孩子還小，不必承受這個','想把焦慮留在大人這邊']},
      {id:'ice', t:'照常帶他去買一支冰淇淋，讓日子看起來沒變', reasons:['希望他記得的是平常的一天']}
    ],
    cQ:'你覺得家裡好像有心事。你會問嗎？',
    cChoices:[
      {id:'ask', t:'會問一句：你們是不是不開心？', reasons:['想知道發生什麼事']},
      {id:'quiet', t:'先不問，自己安靜一點', reasons:['怕問了他們更煩']},
      {id:'cheer', t:'想辦法逗爸媽笑', reasons:['希望家裡趕快恢復平常']}
    ]
  },
  {id:'exam1998', year:1998, pAge:42, cAge:18, title:'聯考志願',
    scene:'大學聯考結束了，要填志願。有人說要選就業的科系，有人說讓孩子選有興趣的。',
    pQ:'孩子的志願，你最想怎麼看？',
    pChoices:[
      {id:'free', t:'尊重他自己想讀的', reasons:['興趣才能走得遠','這是他自己的人生']},
      {id:'job', t:'希望他選比較好找工作的', reasons:['現實壓力真的在','希望他以後少一點擔憂']},
      {id:'talk', t:'想一起慢慢談，不急著一天決定', reasons:['兩邊都有道理，先聽完再說']}
    ],
    cQ:'填志願這件事，你最希望爸媽怎麼做？',
    cChoices:[
      {id:'free', t:'讓我自己決定，他們在旁邊加油就好', reasons:['想被信任']},
      {id:'job', t:'希望他們告訴我，哪些科系以後比較穩', reasons:['我也會擔心以後的工作']},
      {id:'talk', t:'希望他們聽我說完，再一起想', reasons:['不想被一句話就決定']}
    ]
  },
  {id:'eq1999', year:1999, pAge:43, cAge:19, title:'九二一那一晚',
    scene:'半夜，地劇烈地搖。電燈滅了，遠處有人在喊。這是一則關於那一晚的回憶題，不是災情報導。',
    pQ:'搖完之後，你第一個想確認的是什麼？',
    pChoices:[
      {id:'family', t:'先確認全家人都在、都沒事', reasons:['人比什麼都重要']},
      {id:'house', t:'先看房子還能不能待，再決定要不要離開', reasons:['想先判斷安不安全']},
      {id:'call', t:'先連絡親戚朋友，報個平安', reasons:['怕他們也在擔心我們']}
    ],
    cQ:'你會怎麼跟家人報平安？',
    cChoices:[
      {id:'stay', t:'第一時間回到或留在家人身邊', reasons:['想見到他們才放心']},
      {id:'phone', t:'先打電話、傳呼，報一聲「我沒事」', reasons:['讓他們少擔一分心']},
      {id:'help', t:'等天亮再聯絡，先跟身邊的人互相幫忙', reasons:['眼前可能有人更需要協助']}
    ]
  },
  {id:'sars2003', year:2003, pAge:47, cAge:23, title:'SARS 那年',
    scene:'街上有人戴口罩，新聞一直在談醫院和隔離。有的公司要人先不要回家。',
    pQ:'孩子還是往外跑工作或上課，你會怎麼做？',
    pChoices:[
      {id:'apart', t:'請他暫時少回家，彼此報平安就好', reasons:['想降低互相傳染的機會']},
      {id:'home', t:'還是希望他回家，只是進門先洗手、量體溫', reasons:['還是想看見他']},
      {id:'run', t:'全家盡量少出門，生活所需我來跑', reasons:['想把外出的風險留給自己']}
    ],
    cQ:'這段時間，你會怎麼跟家裡相處？',
    cChoices:[
      {id:'apart', t:'先少回家，怕把不確定的風險帶回去', reasons:['最怕害到爸媽']},
      {id:'home', t:'還是回家，但會把防疫手續做完', reasons:['想見他們，也會小心']},
      {id:'follow', t:'聽爸媽決定，我配合就好', reasons:['這時候聽家裡的安排比較妥當']}
    ]
  },
  {id:'cash2007', year:2007, pAge:51, cAge:27, title:'那一筆錢',
    scene:'外面開始有人擔心景氣。爸爸手上剛好有一筆錢。',
    pQ:'這筆錢你會怎麼用？',
    pChoices:[
      {id:'house', t:'拿去買房子，至少有個地方落腳', reasons:['覺得房子比較踏實']},
      {id:'stock', t:'買股票，覺得還可以再等一等', reasons:['想讓錢再工作一下']},
      {id:'cash', t:'先留現金，看清楚再決定', reasons:['局勢不明，想保持彈性']}
    ],
    cQ:'你會建議爸爸怎麼選？',
    cChoices:[
      {id:'house', t:'建議他買房，比較踏實', reasons:['有住所比較安心']},
      {id:'mix', t:'建議他分一點買股票，不要全押', reasons:['不想他一次押太多']},
      {id:'cash', t:'建議他先留現金，不要急', reasons:['可以再看看市場']}
    ]
  },
  {id:'twok2009', year:2009, pAge:53, cAge:29, title:'二十二Ｋ的那年',
    scene:'報紙上在談起薪二十二Ｋ。有的孩子剛出社會，薪水比自己當年想像的少。',
    pQ:'孩子跟你說薪水只有這樣，你會怎麼說？',
    pChoices:[
      {id:'listen', t:'先聽他說工作的事，再一起想下一步', reasons:['想先理解他的處境']},
      {id:'hold', t:'告訴他：先做著，邊做邊看機會', reasons:['起薪不能代表全部']},
      {id:'help', t:'想幫忙補一點生活費，讓他沒那麼辛苦', reasons:['希望他不用一個人扛']}
    ],
    cQ:'面對二十二Ｋ，你最想聽爸媽說什麼？',
    cChoices:[
      {id:'understand', t:'「我們理解，這不是你不夠努力」', reasons:['最怕被說不認真']},
      {id:'support', t:'「先穩住，我們支持你慢慢找方向」', reasons:['需要時間，也需要被支持']},
      {id:'home', t:'「回家吃飯就好，別把生活費擔心成一座山」', reasons:['有一個可以回去的地方，很重要']}
    ]
  },
  {id:'covid2020', year:2020, pAge:64, cAge:40, title:'過年回不回家',
    scene:'疫情的那一年冬天，過年將近。要不要回家團圓，家家戶戶都在問。',
    pQ:'孩子想回來，你會怎麼決定？',
    pChoices:[
      {id:'welcome', t:'歡迎回來，我們注意防疫就好', reasons:['還是想團圓']},
      {id:'video', t:'今年先視訊團圓，等情況穩一點再聚', reasons:['安全第一']},
      {id:'let', t:'讓孩子自己決定，無論回不回我都理解', reasons:['不想讓他有壓力']}
    ],
    cQ:'你會回家過年嗎？',
    cChoices:[
      {id:'go', t:'想回去，想親眼看爸媽', reasons:['一年就這麼一次']},
      {id:'video', t:'先不過去，改用視訊拜年', reasons:['怕把風險帶回家']},
      {id:'ask', t:'問過爸媽再決定', reasons:['尊重他們的想法']}
    ]
  }
];

function sliceById(id){ return SLICES.find(s => s.id === id); }
function sliceChoices(sl, role){ return role === 'p' ? sl.pChoices : sl.cChoices; }
function sliceQ(sl, role){ return role === 'p' ? sl.pQ : sl.cQ; }
function otherRole(role){ return role === 'p' ? 'c' : 'p'; }
function roleName(role){ return role === 'p' ? '1980剛成家' : '1980剛出生'; }

function b64enc(str){
  return btoa(unescape(encodeURIComponent(str))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function b64dec(s){
  s = String(s||'').replace(/-/g,'+').replace(/_/g,'/');
  while (s.length % 4) s += '=';
  return decodeURIComponent(escape(atob(s)));
}
function encodeSlice(obj){ return b64enc(JSON.stringify(obj)); }
function decodeSlice(s){
  try { const o = JSON.parse(b64dec(s)); return o && o.v === 1 && o.id ? o : null; } catch(e){ return null; }
}
function readIncoming(){
  try {
    const u = new URL(location.href);
    const q = u.searchParams.get('s');
    if (q) return decodeSlice(q);
    const h = u.hash || '';
    const m = h.match(/[#&]s=([^&]+)/);
    if (m) return decodeSlice(decodeURIComponent(m[1]));
  } catch(e){}
  return null;
}
function shareUrl(payload){
  const base = previewBase();
  const u = new URL(base);
  u.searchParams.set('src', 'share');
  u.hash = 's=' + encodeSlice(payload);
  return u.toString();
}
function lineShareHref(url, text){
  return 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url);
}
function lineTextHref(url, text){
  return 'https://line.me/R/msg/text/?' + encodeURIComponent((text || '我想跟你玩一題《1980重來一次》的時間切片') + '\n' + url);
}
function clip(s, n){ s = String(s||'').trim(); return s.length > n ? s.slice(0,n) : s; }

let sliceCtx = { mode:'idle', returnTo:null };

function markSliceDone(id){
  if (typeof S !== 'undefined' && S && S.flags) S.flags['slice_'+id] = 1;
}

function sliceItemForYear(year, state){
  if (!state || state.future) return null;
  const sl = SLICES.find(s => s.year === year);
  if (!sl) return null;
  if (state.flags && state.flags['slice_'+sl.id]) return null;
  return {
    id: 'slice:'+sl.id, k:'slice', sliceId: sl.id, done:false,
    title: '時間切片・' + sl.year + ' ' + sl.title,
    tx: sl.scene + (sl.warn ? '\n（這一題是家人對話，不是遊戲勝負。）' : ''),
    opts: 'custom'
  };
}

function spk(text){ return (window.Voice && Voice.spkBtn) ? Voice.spkBtn(text) : ''; }
function vbar(){ return (window.Voice && Voice.bar) ? Voice.bar() : ''; }
function bindVoice(parts){ if (window.Voice && Voice.bind) Voice.bind(document.getElementById('app') || document, parts || []); }

function renderInvite(where, after){
  const ab = getAB();
  if (typeof Track !== 'undefined') Track.inviteImpression(where);
  const html = `<main class="slice">
    <p class="s-kicker">和家人一起</p>
    <h2>想把這一題傳給家人，看他會怎麼選嗎？</h2>
    <p class="lead">加入我們的 LINE，以後有新的時間切片，就能在聊天裡收到「家人在等你回答」的提醒。現在先略過也沒關係，進度都在。</p>
    ${vbar()}
    <a class="big" id="inv-line" href="${PREVIEW_CFG.LINE_OA}" target="_blank" rel="noopener">加入 LINE，和家人一起玩</a>
    <p class="todo-note">（加好友連結尚未設定，之後會換成正式的官方帳號。）</p>
    <button class="big ghost" id="inv-skip">先繼續玩</button>
  </main>`;
  $('#app').innerHTML = html;
  bindVoice(['想把這一題傳給家人，看他會怎麼選嗎？加入我們的 LINE，以後有新的時間切片，就能在聊天裡收到提醒。']);
  const go = () => { if (after) after(); else if (sliceCtx.returnTo) sliceCtx.returnTo(); else if (window.PREVIEW_ROUTE === 'family') renderParentHub(); else if (window.PREVIEW_HOME) location.href=window.PREVIEW_HOME; else renderTitle(); };
  $('#inv-line').onclick = ev => {
    ev.preventDefault();
    if (typeof Track !== 'undefined') Track.inviteClick(where);
    if (/TODO/i.test(PREVIEW_CFG.LINE_OA)){
      alert('LINE 官方帳號的加好友連結還是占位，等正式網址來了再換上。你可以先繼續玩。');
    } else {
      window.open(PREVIEW_CFG.LINE_OA, '_blank', 'noopener');
    }
    go();
  };
  $('#inv-skip').onclick = () => { if (typeof Track !== 'undefined') Track.inviteSkip(where); go(); };
}

function maybeInvite(where, after){
  const ab = getAB();
  const showA = ab.group === 'A' && where === 'night';
  const showB = ab.group === 'B' && where === 'ending';
  if (showA || showB){ renderInvite(where, after); return true; }
  if (after) after();
  return false;
}

function choiceLabel(sl, role, cid){
  const c = sliceChoices(sl, role).find(x => x.id === cid);
  return c ? c.t : cid;
}
function reasonLabel(sl, role, cid, kid, text){
  const c = sliceChoices(sl, role).find(x => x.id === cid);
  if (text) return text;
  if (c && kid){ const r = (c.reasons||[])[+kid] || (c.reasons||[]).find(x => x === kid); if (typeof r === 'string') return r; if (c.reasons && c.reasons[kid]) return c.reasons[kid]; }
  return '';
}

function renderSliceMenu(){
  sliceCtx = { mode:'menu', returnTo: renderTitle };
  const cards = SLICES.map(s => `<button class="slice-card ${s.featured?'feat':''}" data-id="${s.id}">
    <span class="sc-y">${s.year}</span>
    <span class="sc-t">${esc(s.title)}</span>
    ${s.tag ? `<span class="sc-tag">${esc(s.tag)}</span>` : ''}
    <small>剛成家 ${s.pAge} 歲・剛出生 ${s.cAge} 歲</small>
  </button>`).join('');
  $('#app').innerHTML = `<main class="slice">
    <button class="link" id="s-back">← 回首頁</button>
    <h2>時間切片</h2>
    <p class="lead">選一年，再選你要用「1980剛出生」還是「1980剛成家」來回答。答完可以把這一題傳給家人，等兩邊都選了，再並排揭曉。</p>
    ${vbar()}
    <div class="slice-list">${cards}</div>
  </main>`;
  bindVoice(['時間切片。選一年，再選你要用「1980剛出生」還是「1980剛成家」來回答。答完可以把這一題傳給家人，等兩邊都選了，再並排揭曉。']);
  $('#s-back').onclick = renderTitle;
  document.querySelectorAll('.slice-card').forEach(b => b.onclick = () => renderRolePick(b.dataset.id));
}

function renderRolePick(id){
  const sl = sliceById(id); if (!sl) return renderSliceMenu();
  $('#app').innerHTML = `<main class="slice">
    <button class="link" id="s-back">${openedFromChip() ? '← 回首頁' : '← 切片清單'}</button>
    <p class="s-kicker">${sl.year}・民國 ${sl.year-1911} 年</p>
    <h2>${esc(sl.title)}</h2>
    <p>${esc(sl.scene)}</p>
    ${sl.warn ? `<aside class="s-warn">${esc(sl.warn)}</aside>` : ''}
    ${vbar()}
    <p class="lead">你要用哪一條路線來答？</p>
    <button class="big" id="r-c">1980剛出生<small>孩子，這年 ${sl.cAge} 歲</small></button>
    <button class="big ghost" id="r-p">1980剛成家<small>爸媽，這年 ${sl.pAge} 歲</small></button>
  </main>`;
  bindVoice([sl.title, sl.scene, sl.warn||'']);
  $('#s-back').onclick = openedFromChip() ? backFromChip : (window.PREVIEW_ROUTE === 'family' ? renderParentHub : renderSliceMenu);
  $('#r-c').onclick = () => startSliceAnswer(sl, 'c', null, false);
  $('#r-p').onclick = () => startSliceAnswer(sl, 'p', null, false);
}

function startSliceAnswer(sl, role, incoming, fromGame){
  sliceCtx = { mode:'answer', sl, role, incoming, fromGame, returnTo: fromGame ? () => { if (typeof render === 'function') render(true); else if (window.PREVIEW_ROUTE === 'family') renderParentHub(); else if (window.PREVIEW_HOME) location.href=window.PREVIEW_HOME; else renderTitle(); } : (openedFromChip() ? backFromChip : (window.PREVIEW_ROUTE === 'family' ? renderParentHub : renderSliceMenu)) };
  const qs = sliceQ(sl, role);
  const ch = sliceChoices(sl, role);
  const opts = ch.map(c => `<label class="s-opt"><input type="radio" name="ch" value="${c.id}"><span><b>${esc(c.t)}</b></span></label>`).join('');
  $('#app').innerHTML = `<main class="slice">
    <button class="link" id="s-back">← 返回</button>
    <p class="s-kicker">${sl.year} ${esc(sl.title)}・${roleName(role)}</p>
    <h2>${esc(qs)} ${spk(qs)}</h2>
    <p>${esc(sl.scene)}</p>
    ${sl.warn ? `<aside class="s-warn">${esc(sl.warn)}</aside>` : ''}
    ${vbar()}
    <form id="s-form">
      <div class="s-opts">${opts}</div>
      <div id="s-reasons" class="s-reasons" hidden></div>
      <label class="s-lab" for="s-free">想補充一句的話（選填，會出現在分享連結裡）</label>
      <input id="s-free" maxlength="80" placeholder="最多八十字">
      <label class="s-lab" for="s-nick">怎麼稱呼你（選填，例如小名）</label>
      <input id="s-nick" maxlength="8" placeholder="選填">
      <button type="submit" class="big" id="s-go">送出我的選擇</button>
    </form>
  </main>`;
  bindVoice([sl.title, sl.scene, qs, sl.warn||'']);
  $('#s-back').onclick = () => {
    if (fromGame) { if (typeof render === 'function') render(true); }
    else if (incoming) { location.href = (window.PREVIEW_HOME || '../'); }
    else if (openedFromChip()) renderRolePick(sl.id);
    else if (window.PREVIEW_ROUTE === 'family') renderParentHub();
    else renderRolePick(sl.id);
  };
  const reasonsBox = $('#s-reasons');
  document.querySelectorAll('input[name=ch]').forEach(r => r.onchange = () => {
    const c = ch.find(x => x.id === r.value);
    if (!c || !c.reasons || !c.reasons.length){ reasonsBox.hidden = true; reasonsBox.innerHTML=''; return; }
    reasonsBox.hidden = false;
    reasonsBox.innerHTML = '<p class="s-lab" style="margin-top:0">可以選一個理由（選填）</p>' + c.reasons.map((t,i) => `<label class="s-opt thin"><input type="radio" name="rs" value="${i}"><span>${esc(t)}</span></label>`).join('');
  });
  $('#s-form').onsubmit = ev => {
    ev.preventDefault();
    const cid = (document.querySelector('input[name=ch]:checked')||{}).value;
    if (!cid){ alert('請先選一個答案。'); return; }
    const kid = (document.querySelector('input[name=rs]:checked')||{}).value;
    const ans = { r: role, c: cid, k: kid || '', t: clip($('#s-free').value, 80), n: clip($('#s-nick').value, 8) };
    finishSliceAnswer(sl, ans, incoming, fromGame);
  };
}

function finishSliceAnswer(sl, ans, incoming, fromGame){
  markSliceDone(sl.id);
  if (typeof Track !== 'undefined') Track.levelComplete(sl.id, ans.r);
  if (typeof gcEvent === 'function') gcEvent('event/slice-'+sl.id, 'slice '+sl.id);
  const first = incoming && incoming.a ? incoming.a : null;
  if (first && first.r !== ans.r){
    const payload = { v:1, id: sl.id, a: first, b: ans };
    showReveal(sl, payload, true, fromGame);
    return;
  }
  const payload = { v:1, id: sl.id, a: ans };
  showShare(sl, payload, fromGame);
}

function describePayload(sl, payload){
  const lines = [`時間切片：${sl.year} ${sl.title}（虛構情節）`];
  const one = (label, a) => {
    if (!a) return;
    let s = `${label}選了：${choiceLabel(sl, a.r, a.c)}`;
    const r = reasonLabel(sl, a.r, a.c, a.k, a.t);
    if (r) s += `。理由：${r}`;
    if (a.n) s += `（${a.n}）`;
    lines.push(s);
  };
  one(roleName(payload.a.r), payload.a);
  if (payload.b) one(roleName(payload.b.r), payload.b);
  lines.push('連結裡只有這一題的選擇和理由，沒有健康資料。');
  return lines;
}

function showShare(sl, payload, fromGame){
  const url = shareUrl(payload);
  const other = otherRole(payload.a.r);
  const preview = describePayload(sl, payload).map(esc).join('<br>');
  const text = `我想跟你玩《1980重來一次》的時間切片「${sl.title}」。請用${roleName(other)}回答，兩邊都選了才會揭曉。`;
  $('#app').innerHTML = `<main class="slice">
    <p class="s-kicker">傳給家人</p>
    <h2>先預覽，再傳出這一題</h2>
    <p>請家人用「${esc(roleName(other))}」回答。等他也選完，再把揭曉連結傳回來，你就能並排看見兩人的選擇。</p>
    <div class="s-preview"><h3>這個連結裡會帶什麼</h3><p>${preview}</p></div>
    ${vbar()}
    <a class="big" id="sh-line" target="_blank" rel="noopener" href="${lineShareHref(url, text)}">用 LINE 傳給家人</a>
    <a class="big ghost" id="sh-text" target="_blank" rel="noopener" href="${lineTextHref(url, text)}">用 LINE 文字訊息傳送</a>
    <button class="big ghost" id="sh-copy">複製連結</button>
    <button class="link" id="sh-next">先繼續玩</button>
    <p class="fine" id="sh-url" style="word-break:break-all">${esc(url)}</p>
  </main>`;
  bindVoice(['先預覽，再傳出這一題。請家人用另一個視角回答。等他也選完，再把揭曉連結傳回來。']);
  $('#sh-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(url); alert('已複製連結，可以貼到 LINE。'); }
    catch(e){ prompt('請複製這個連結：', url); }
  };
  const cont = () => {
    const after = () => { if (fromGame && typeof render === 'function') render(true); else if (openedFromChip()) backFromChip(); else if (window.PREVIEW_ROUTE === 'family') renderParentHub(); else renderSliceMenu(); };
    if (sl.id === 'night') maybeInvite('night', after); else after();
  };
  $('#sh-next').onclick = cont;
}

function showReveal(sl, payload, iAmSecond, fromGame){
  const block = (a) => {
    if (!a) return '<p class="muted">還沒有這一方的答案。</p>';
    const r = reasonLabel(sl, a.r, a.c, a.k, a.t);
    return `<h3>${esc(roleName(a.r))}${a.n ? '・'+esc(a.n) : ''}</h3>
      <p class="s-pick">${esc(choiceLabel(sl, a.r, a.c))}</p>
      ${r ? `<p class="s-why">「${esc(r)}」</p>` : ''}`;
  };
  const url = shareUrl(payload);
  const text = `我們在《1980重來一次》的「${sl.title}」都選好了，來看看彼此的答案吧。`;
  const back = iAmSecond ? `<p class="lead">把揭曉連結傳回去，家人就能看到和你一樣的對照。</p>
    <a class="big" target="_blank" rel="noopener" href="${lineShareHref(url, text)}">用 LINE 傳回揭曉結果</a>
    <button class="big ghost" id="rv-copy">複製揭曉連結</button>` : '';
  $('#app').innerHTML = `<main class="slice">
    <p class="s-kicker">${sl.year} ${esc(sl.title)}・揭曉</p>
    <h2>你們各自怎麼選</h2>
    <p>${esc(sl.scene)}</p>
    ${sl.warn ? `<aside class="s-warn">${esc(sl.warn)}</aside>` : ''}
    ${vbar()}
    <div class="s-reveal">
      <article>${block(payload.a && payload.a.r==='p' ? payload.a : payload.b && payload.b.r==='p' ? payload.b : payload.a)}</article>
      <article>${block(payload.a && payload.a.r==='c' ? payload.a : payload.b && payload.b.r==='c' ? payload.b : payload.b)}</article>
    </div>
    ${back}
    <button class="big" id="rv-nb">先繼續玩</button>
    <button class="big ghost" id="rv-later">這次先到這裡</button>
  </main>`;
  bindVoice([sl.title, sl.scene, '你們各自怎麼選', sl.warn||'']);
  const later = () => {
    const after = () => { if (fromGame && typeof render === 'function') render(true); else if (openedFromChip()) backFromChip(); else if (window.PREVIEW_ROUTE === 'family') renderParentHub(); else if (window.PREVIEW_HOME) location.href=window.PREVIEW_HOME; else renderTitle(); };
    if (sl.id === 'night') maybeInvite('night', after); else after();
  };
  const nb = $('#rv-nb');
  if (nb) nb.onclick = () => {
    if (typeof Track !== 'undefined') Track.companionOpen();
    if (typeof gcEvent === 'function') gcEvent('event/companion','companion');
    if (/TODO/i.test(PREVIEW_CFG.EXTRA_URL)){
      alert('1980重來一次的網址還是占位，等正式頁面來了再接上。');
    } else {
      window.open(PREVIEW_CFG.EXTRA_URL, '_blank', 'noopener');
    }
  };
  $('#rv-later').onclick = later;
  const cp = $('#rv-copy');
  if (cp) cp.onclick = async () => {
    try { await navigator.clipboard.writeText(url); alert('已複製揭曉連結。'); }
    catch(e){ prompt('請複製這個連結：', url); }
  };
}

function readOpenSliceId(){
  try {
    const u = new URL(location.href);
    const q = u.searchParams.get('slice');
    if (q) return q;
    const h = u.hash || '';
    const m = h.match(/[#&]slice=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  } catch(e){ return null; }
}
function openedFromChip(){
  return !!readOpenSliceId();
}
function backFromChip(){
  const home = window.PREVIEW_HOME || '../';
  location.href = home;
}

function SlicesBoot(){
  const inc = readIncoming();
  if (inc){
    const sl = sliceById(inc.id);
    if (!sl){ alert('這個分享連結已無法開啟，可能是較舊的版本。'); return true; }
    if (inc.a && inc.b){ showReveal(sl, inc, false, false); return true; }
    if (inc.a){
      const role = otherRole(inc.a.r);
      startSliceAnswer(sl, role, inc, false);
      return true;
    }
  }
  const sl = sliceById(readOpenSliceId() || '');
  if (!sl) return false;
  renderRolePick(sl.id);
  return true;
}


function renderParentHub(){
  sliceCtx = { mode:'parent-hub', returnTo: renderTitle };
  const cards = SLICES.map(s => `<button class="slice-card ${s.featured?'feat':''}" data-id="${s.id}">
    <span class="sc-y">${s.year}</span>
    <span class="sc-t">${esc(s.title)}</span>
    ${s.tag ? `<span class="sc-tag">${esc(s.tag)}</span>` : ''}
    <small>這年你 ${s.pAge} 歲</small>
  </button>`).join('');
  $('#app').innerHTML = `<main class="slice parent-hub">
    <a class="back-home" href="${window.PREVIEW_HOME || '../'}">← 回首頁</a>
    <p class="s-kicker">從 24 歲開始</p>
    <h2>1980剛成家</h2>
    <p>1980 年，你大約二十四歲，剛成家，孩子也在這一年出生。下面這些時間切片，請用爸媽的視角來選，選完可以傳給家人，看「1980剛出生」會怎麼答。</p>
    <aside class="s-note">完整的「剛成家」人生路線還在準備中。現在先從這些當年的選擇開始。</aside>
    ${vbar()}
    <div class="slice-list">${cards}</div>
  </main>`;
  bindVoice(['1980剛成家。1980 年，你大約二十四歲，剛成家，孩子也在這一年出生。下面這些時間切片，請用爸媽的視角來選。完整的剛成家人生路線還在準備中。']);
  document.querySelectorAll('.slice-card').forEach(b => b.onclick = () => {
    const sl = sliceById(b.dataset.id);
    if (sl) startSliceAnswer(sl, 'p', null, false);
  });
}

window.Slices = {
  list: SLICES,
  menu: renderSliceMenu,
  parentHub: renderParentHub,
  boot: SlicesBoot,
  itemForYear: sliceItemForYear,
  openFromGame(id){
    const sl = sliceById(id);
    if (!sl) return;
    startSliceAnswer(sl, 'c', null, true);
  },
  maybeInviteEnding(after){ return maybeInvite('ending', after); },
  shareUrl, encode: encodeSlice, decode: decodeSlice
};
