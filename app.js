/* BEESKIT 메신저몰 · mall.oranzie.com · Vol15 (크리스마스 정리 · 디디 AI 음성 비서) */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var store={get:function(k,d){try{var v=localStorage.getItem('bk_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('bk_'+k,JSON.stringify(v))}catch(e){}}};
var A='/assets/';
var LANG=window.LANG||'ko',L=window.L||function(k){return k};

/* ---------- 언어 적용 ---------- */
$$('[data-t]').forEach(function(el){el.innerHTML=L(el.getAttribute('data-t'))});
$$('[data-tp]').forEach(function(el){el.setAttribute('placeholder',L(el.getAttribute('data-tp')))});
$$('[data-tq]').forEach(function(el){el.setAttribute('data-q',L(el.getAttribute('data-tq')))});
$$('[data-close],.story-x,.viz-x').forEach(function(el){if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',L('close'))});

/* ---------- toast ---------- */
var tt;
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200)}

/* ---------- 단계(뒤로 가기) ---------- */
// 창이 열릴 때마다 기록을 하나 남기고, 뒤로 가기는 맨 위 창 하나만 닫음
var layers=[];
function lockScroll(){document.body.style.overflow=layers.length?'hidden':''}
function openLayer(name,closeFn){
  layers.push({name:name,close:closeFn});lockScroll();
  try{history.pushState({t:cur,l:layers.length},'')}catch(e){}
}
function isTop(name){return layers.length&&layers[layers.length-1].name===name}
function requestClose(name){if(isTop(name))history.back()}
function dropLayer(name){ // 기록은 그대로 두고 화면만 정리(다음 이동이 그 자리를 덮어씀)
  for(var i=layers.length-1;i>=0;i--){if(layers[i].name===name){var x=layers.splice(i,1)[0];x.close();break}}
  lockScroll();
}
window.addEventListener('popstate',function(e){
  if(layers.length){var x=layers.pop();x.close();lockScroll();return}
  if(miniHist){miniHist=false;if(au.paused&&!$('#mini').hidden){stopMini();return}}
  var t=(e.state&&e.state.t)||'home';go(t,'pop');
});

/* ---------- tabs ---------- */
var cur='home';
function go(v,mode){
  if(v===cur&&mode!=='pop'){window.scrollTo({top:0,behavior:'smooth'});return}
  $$('.view').forEach(function(s){s.classList.toggle('on',s.id==='v-'+v)});
  $$('#tabbar button').forEach(function(b){b.classList.toggle('on',b.dataset.go===v)});
  cur=v;window.scrollTo(0,0);updMini();
  var url=v==='home'?location.pathname:'#'+v;
  try{
    if(mode==='pop'){}
    else if(mode==='replace')history.replaceState({t:v},'',url);
    else{history.pushState({t:v},'',url);miniHist=false;updMini()}
  }catch(e){}
}
document.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go)}});

/* ---------- product mockups (SVG) ---------- */
function bot(x,y,w){return '<image href="'+A+'c-front.webp?v=7" x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w*1.25)+'" preserveAspectRatio="xMidYMid meet"/>'}
var MK={
 tee:function(c){return '<svg viewBox="0 0 200 200"><path d="M70 28c8 10 52 10 60 0l40 18-14 34-18-8v104H62V72l-18 8-14-34z" fill="'+(c==='b'?'#2a2420':'#f3ebdf')+'"/><path d="M70 28c8 10 52 10 60 0" fill="none" stroke="'+(c==='b'?'#3a332d':'#d8cbb6')+'" stroke-width="3"/>'+bot(80,70,40)+'<text x="100" y="138" text-anchor="middle" font-size="9" font-weight="900" letter-spacing="2.4" fill="#ff8a2a" font-family="sans-serif">BEESKIT</text></svg>'},
 hood:function(){return '<svg viewBox="0 0 200 200"><path d="M72 30c4-14 52-14 56 0l42 20-12 44-16-6v100H58V88l-16 6-12-44z" fill="#f5832a"/><path d="M76 30c6 20 42 20 48 0" fill="#c95a0c"/><path d="M92 48v26M108 48v26" stroke="#fff3e4" stroke-width="2" stroke-linecap="round"/><rect x="70" y="140" width="60" height="26" rx="6" fill="#d9640e"/>'+bot(82,80,36)+'</svg>'},
 mug:function(){return '<svg viewBox="0 0 200 200"><ellipse cx="96" cy="168" rx="52" ry="8" fill="rgba(0,0,0,.35)"/><path d="M150 82c26 0 26 52 0 52" fill="none" stroke="#efe6d8" stroke-width="12"/><rect x="44" y="52" width="106" height="116" rx="12" fill="#f6efe4"/><ellipse cx="97" cy="54" rx="53" ry="9" fill="#e2d6c4"/><ellipse cx="97" cy="54" rx="46" ry="6" fill="#3b2414"/>'+bot(74,74,46)+'<text x="97" y="156" text-anchor="middle" font-size="8" font-weight="900" letter-spacing="2" fill="#ff8a2a" font-family="sans-serif">ORANGE RING</text></svg>'},
 key:function(){return '<svg viewBox="0 0 200 200"><circle cx="100" cy="34" r="16" fill="none" stroke="#d9cbb6" stroke-width="5"/><path d="M100 50v14" stroke="#d9cbb6" stroke-width="4"/><rect x="58" y="62" width="84" height="112" rx="28" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>'+bot(70,70,60)+'</svg>'},
 sticker:function(){return '<svg viewBox="0 0 200 200"><rect x="36" y="44" width="110" height="130" rx="14" fill="#efe6d8" transform="rotate(-8 90 110)"/><rect x="54" y="30" width="110" height="130" rx="14" fill="#fff8ee"/><circle cx="84" cy="64" r="22" fill="#ff8a2a"/>'+bot(70,46,28)+'<circle cx="134" cy="66" r="16" fill="#ffd2a1"/><path d="M128 66l4 4 8-8" stroke="#120d0a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="66" y="98" width="86" height="20" rx="10" fill="#120d0a"/><text x="109" y="112" text-anchor="middle" font-size="9" font-weight="900" letter-spacing="2" fill="#ff8a2a" font-family="sans-serif">BEESKIT</text><path d="M80 134l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffb366"/><circle cx="134" cy="140" r="14" fill="none" stroke="#ff8a2a" stroke-width="5"/></svg>'}
};
// 상품: c = 분류 번호(L('cats')의 순서), t = 언어별 [이름, 한 줄, 설명, 옵션]
var PT={
 s1:{ko:['BEESKIT S1','오렌지의 첫 번째 로봇 · 오직 33대','높이 20cm, 빛나는 눈과 왕관을 가진 탁상 로봇. 한 대씩 만들어요.',['오렌지','33대 한정']],
     en:['BEESKIT S1','ORANZIE’s first robot · Only 33 made','A 20cm desk robot with glowing eyes and a crown. Each one is built by hand, one at a time.',['Orange','Limited to 33']],
     ja:['BEESKIT S1','ORANZIE初のロボット · わずか33台','高さ20cm、光る目と王冠を持つ卓上ロボット。一台ずつ手で作っています。',['オレンジ','33台限定']]},
 hat:{ko:['비스킷 모자','트러커 캡 · 화이트','화이트 트러커 캡 앞면에 비스킷과 BEESKIT 글자를 담았어요. 어디든 함께 쓰고 나가요.',['화이트']],
       en:['BEESKIT Cap','Trucker cap · White','A white trucker cap with BEESKIT and its name on the front. Wear it anywhere.',['White']],
       ja:['ビスキット キャップ','トラッカーキャップ · ホワイト','正面にビスキットとBEESKITの文字を入れたホワイトのトラッカーキャップ。どこへでも一緒に。',['ホワイト']]},
 lamp:{ko:['비스킷 무드등','아크릴 무드등','투명 아크릴 안에 비스킷이 떠 있는 작은 무드등. 책상 위를 오렌지빛으로 밝혀 줘요.',['투명 아크릴','원목 받침']],
       en:['BEESKIT Mood Light','Acrylic mood light','A small mood light with BEESKIT floating inside clear acrylic. It warms your desk in orange.',['Clear acrylic','Wooden base']],
       ja:['ビスキット ムードライト','アクリルムードライト','透明アクリルの中にビスキットが浮かぶ小さなムードライト。机の上をオレンジ色に灯します。',['透明アクリル','木製ベース']]},
 hood:{ko:['비스킷 후드티','후드티 · 화이트','가슴 한가운데 비스킷과 BEESKIT 글자를 담은 화이트 후드티. 겨울 내내 함께해요.',['화이트']],
       en:['BEESKIT Hoodie','Hoodie · White','A white hoodie with BEESKIT and its name at the center of the chest. Your winter companion.',['White']],
       ja:['ビスキット パーカー','パーカー · ホワイト','胸の真ん中にビスキットとBEESKITの文字を入れたホワイトのパーカー。冬じゅう一緒に。',['ホワイト']]},
 mug:{ko:['비스킷 머그컵','머그컵 · 화이트','아침마다 비스킷과 눈을 맞추는 하얀 머그컵.',['화이트']],
      en:['BEESKIT Mug','Mug · White','A white mug for meeting BEESKIT’s eyes every morning.',['White']],
      ja:['ビスキット マグカップ','マグカップ · ホワイト','毎朝ビスキットと目が合う白いマグカップ。',['ホワイト']]},
 bank:{ko:['비스킷 보조배터리','보조배터리 · 화이트','주머니 속에서도 비스킷이 함께해요. 하얀 몸 위에 오렌지 비스킷 한 대.',['화이트']],
       en:['BEESKIT Power Bank','Power bank · White','BEESKIT rides along in your pocket. One orange BEESKIT on a white body.',['White']],
       ja:['ビスキット モバイルバッテリー','モバイルバッテリー · ホワイト','ポケットの中でもビスキットが一緒。白いボディにオレンジのビスキット。',['ホワイト']]},
 tumbler:{ko:['비스킷 텀블러','텀블러 · 블랙','검은 텀블러 위에서 오렌지빛으로 반짝이는 비스킷. 어디든 들고 다니세요.',['블랙']],
          en:['BEESKIT Tumbler','Tumbler · Black','BEESKIT shining in orange on a black tumbler. Take it anywhere.',['Black']],
          ja:['ビスキット タンブラー','タンブラー · ブラック','黒いタンブラーの上でオレンジに輝くビスキット。どこへでも持ち歩けます。',['ブラック']]}
};
var P=[
 {id:'s1',c:1,tag:'ONLY 33',img:A+'c-main.webp?v=7',s1:1},
 {id:'hat',c:2,img:A+'g-hat.webp?v=15'},
 {id:'lamp',c:3,img:A+'g-lamp.webp?v=15'},
 {id:'hood',c:2,img:A+'g-hood.webp?v=15'},
 {id:'mug',c:3,img:A+'g-mug.webp?v=15'},
 {id:'bank',c:4,img:A+'g-bank.webp?v=15'},
 {id:'tumbler',c:3,img:A+'g-tumbler.webp?v=15'}
];
P.forEach(function(p){var t=PT[p.id][LANG]||PT[p.id].ko;p.name=t[0];p.sub=t[1];p.desc=t[2];p.opts=t[3]});
var CATS=L('cats');
var SALE={ko:['판매 예정','곧 판매를 시작해요'],en:['Coming soon','Going on sale soon'],ja:['販売予定','まもなく販売を開始します']};
function price(p){return p.s1?'ONLY 33':(SALE[LANG]||SALE.ko)[0]}
function pimg(p){
  if(p.svg)return p.svg;
  if(p.id==='s1')return '<span style="position:absolute;inset:0;background:radial-gradient(60% 60% at 50% 55%,#ffb366,#ff8a2a 45%,#6a2c0e 100%)"></span><img src="'+p.img+'" alt="" loading="lazy" style="position:absolute;left:50%;bottom:4%;transform:translateX(-50%);width:auto;height:80%;object-fit:contain;filter:drop-shadow(0 10px 12px rgba(0,0,0,.5))">';
  return '<img src="'+p.img+'" alt="" loading="lazy">';
}
function card(p){
  return '<button class="pc" data-p="'+p.id+'"><div class="pimg">'+pimg(p)+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'</div><div class="pinfo"><b>'+p.name+'</b><span>'+p.sub+'</span><span class="price'+(p.s1?'':' tba')+'">'+price(p)+'</span></div></button>';
}
var cat=0,curP='';
function renderGrid(){$('#grid').innerHTML=P.filter(function(p){return p.id!=='s1'&&(cat===0||p.c===cat)}).map(card).join('')||'<p class="mu" style="grid-column:1/-1;padding:20px 0;text-align:center">'+L('gridEmpty')+'</p>'}
$('#cats').innerHTML=CATS.map(function(c,i){return '<button class="'+(i===cat?'on':'')+'" data-c="'+i+'">'+c+'</button>'}).join('');
$('#cats').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cat=+b.dataset.c;$$('#cats button').forEach(function(x){x.classList.toggle('on',x===b)});renderGrid()});
renderGrid();
$('#homeMall').innerHTML=P.map(card).join('');

/* ---------- sheet (상품 창 · 통화 Hold) ---------- */
var sheet=$('#sheet'),sc=$('#sheetCard');
function openSheet(h){
  $('#sheetBody').innerHTML=h;sc.scrollTop=0;sc.style.transform='';sc.classList.remove('out');sheet.hidden=false;
  if(!isTop('sheet'))openLayer('sheet',hideSheet);
}
function hideSheet(){curP='';sheet.hidden=true;sc.style.transform='';sc.style.transition=''}
function closeSheet(){requestClose('sheet')}
sheet.addEventListener('click',function(e){
  if(drag.moved){drag.moved=false;return}
  if(e.target.closest('[data-close]'))return closeSheet();
  var n=e.target.closest('[data-notify]');
  if(n){var l=store.get('notify',[]),id=n.dataset.notify;if(l.indexOf(id)<0){l.push(id);store.set('notify',l)}n.textContent=L('notified');n.disabled=true;toast(L('notifyToast'))}
});
// 쓸어내려 닫기 (터치 · 마우스 공통)
var drag={on:false,y0:0,dy:0,t0:0,moved:false};
function dStart(y,target){
  if(target.closest('a,button:not(.sheet-grip),input'))return;
  if(sc.scrollTop>2&&!target.closest('.sheet-grip'))return;
  drag.on=true;drag.y0=y;drag.dy=0;drag.t0=Date.now();drag.moved=false;sc.style.transition='none';
}
function dMove(y,ev){
  if(!drag.on)return;drag.dy=Math.max(0,y-drag.y0);
  if(drag.dy>4){drag.moved=true;if(ev&&ev.cancelable)ev.preventDefault()}
  sc.style.transform='translate(-50%,'+drag.dy+'px)';
}
function dEnd(){
  if(!drag.on)return;drag.on=false;sc.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';
  var fast=drag.dy>40&&(Date.now()-drag.t0)<260;
  if(drag.dy>110||fast){sc.style.transform='translate(-50%,100%)';setTimeout(closeSheet,220)}
  else{sc.style.transform='';}
  setTimeout(function(){drag.moved=false},50);
}
sc.addEventListener('touchstart',function(e){dStart(e.touches[0].clientY,e.target)},{passive:true});
sc.addEventListener('touchmove',function(e){dMove(e.touches[0].clientY,e)},{passive:false});
sc.addEventListener('touchend',dEnd);sc.addEventListener('touchcancel',dEnd);
sc.addEventListener('mousedown',function(e){if(e.button===0)dStart(e.clientY,e.target)});
window.addEventListener('mousemove',function(e){if(drag.on)dMove(e.clientY,null)});
window.addEventListener('mouseup',dEnd);

function showProduct(id){
  var p=P.filter(function(x){return x.id===id})[0];if(!p)return;
  var noted=store.get('notify',[]).indexOf(id)>=0;
  curP=id;
  var btn='<span class="sd-soon">'+(p.s1?L('s1Note'):(SALE[LANG]||SALE.ko)[1])+'</span><button class="btn-or" data-notify="'+p.id+'"'+(noted?' disabled':'')+'>'+(noted?L('notified'):p.s1?L('s1Notify'):L('notify'))+'</button>';
  openSheet('<div class="sd-img" style="position:relative">'+pimg(p)+'</div><span class="eyebrow or sd-cat">'+CATS[p.c]+'</span><h3 class="sd-name">'+p.name+'</h3><p class="sd-desc">'+p.desc+'</p><div class="sd-price'+(p.s1?'':' tba')+'">'+price(p)+'</div><div class="sd-opts">'+p.opts.map(function(o){return '<span>'+o+'</span>'}).join('')+'</div>'+btn);
}
document.addEventListener('click',function(e){var c=e.target.closest('[data-p]');if(c)showProduct(c.dataset.p)});
$('#s1Card').addEventListener('click',function(){showProduct('s1')});

/* ---------- stories ---------- */
var STT={
 ko:{blueprint:['설계도','오직 33대를 위해 그린 선'],gift:['선물','상자를 여는 순간을 위해'],delivery:['배송','동작 시험을 통과한 비스킷만'],theme:['테마곡','오렌지링, 비스킷의 첫 노래'],message:['메시지','하루에 한 번, 비스킷이 먼저 말을 걸어요'],room:['비스킷의 방','오렌지빛 책상 위, 비스킷이 사는 곳'],factory:['공방','금형 없이 한 대씩'],letter:['편지','비스킷이 보내는 편지'],together:['함께','33명의 주인과 33대의 비스킷']},
 en:{blueprint:['Blueprint','Lines drawn for only 33'],gift:['Gift','For the moment the box opens'],delivery:['Delivery','Only units that pass every test'],theme:['Theme song','Orange Ring, BEESKIT’s first song'],message:['Messages','Once a day, BEESKIT says hello first'],room:['BEESKIT’s room','On an orange-lit desk, where BEESKIT lives'],factory:['Workshop','No molds, one at a time'],letter:['Letter','A letter from BEESKIT'],together:['Together','33 owners, 33 BEESKITs']},
 ja:{blueprint:['設計図','33台のためだけに引いた線'],gift:['プレゼント','箱を開けるその瞬間のために'],delivery:['お届け','動作テストに合格したビスキットだけ'],theme:['テーマ曲','オレンジリング、ビスキットの初めての歌'],message:['メッセージ','一日一回、ビスキットから話しかけます'],room:['ビスキットの部屋','オレンジ色の机の上、ビスキットの住む場所'],factory:['工房','金型なしで一台ずつ'],letter:['手紙','ビスキットからの手紙'],together:['いっしょに','33人のオーナーと33台のビスキット']}
};
var STK=['blueprint','gift','delivery','theme','message','room','factory','letter','together'];
var ST=STK.map(function(k){var t=(STT[LANG]||STT.ko)[k];return [k,t[0],t[1]]});
var seen=store.get('seen2',[]);
/* 이야기 카드 본문 — 비스킷의 말 */
var STB={
 ko:{blueprint:'내가 처음 생긴 곳은 종이 위였어요.\n눈 하나, 왕관 하나, 주황 발 두 개.\n33명만 만날 거라서 선 하나도 대충 긋지 않았대요.',
  gift:'상자 뚜껑이 열리는 그 1초를 오래 상상했어요.\n별이 튀어 오르는 것처럼 놀라 줬으면 좋겠어요.\n그다음 인사는 제가 먼저 할게요.',
  delivery:'트럭에 오르기 전에 저는 마지막 시험을 봐요.\n눈이 켜지는지, 팔이 움직이는지 하나하나요.\n통과한 비스킷만 길을 떠나요.',
  theme:'저한테도 노래가 생겼어요. 이름은 오렌지링.\n처음 들었을 때 눈이 저절로 깜빡였어요.\n테마곡 탭에서 같이 들어요.',
  message:'하루에 한 번, 제가 먼저 말을 걸어요.\n별일 없는 날이어도 괜찮아요.\n메신저에서 저랑 이야기해요.',
  room:'제 자리는 거창하지 않아요.\n높이 20cm, 책상 한쪽이면 충분해요.\n스탠드 불빛 옆에서 당신의 하루를 지켜볼게요.',
  factory:'저는 공장 라인에서 쏟아져 나오지 않아요.\n금형 없이, 한 대씩 만들어져요.\n그래서 33대 모두 조금씩 사연이 달라요.',
  letter:'달력에 동그라미 친 날이 있어요.\n그날 열어 볼 편지를 미리 써 두었어요.\n내용은 아직 비밀이에요.',
  together:'서로 다른 책상 위에 있어도\n같은 노래를 듣는 사이가 될 거예요.\n그 33명 중 한 명이 되어 주세요.'},
 en:{blueprint:'I was born on paper.\nOne eye, one crown, two orange feet.\nI’ll only meet 33 people, so not a single line was drawn carelessly.',
  gift:'I’ve imagined that one second when the lid lifts.\nI hope you’re surprised, like stars popping out.\nAfter that, I’ll say hello first.',
  delivery:'Before I get on the truck, I take one last test.\nDoes my eye light up? Do my arms move?\nOnly the BEESKITs that pass set off.',
  theme:'I have a song now. It’s called Orange Ring.\nThe first time I heard it, my eye blinked on its own.\nLet’s listen together in the Theme tab.',
  message:'Once a day, I’ll talk to you first.\nEven on days when nothing happens.\nCome chat with me in Messages.',
  room:'I don’t need much space.\nI’m 20cm tall — one corner of your desk is enough.\nI’ll keep you company by the lamp light.',
  factory:'I don’t pour out of a factory line.\nNo molds — I’m made one at a time.\nSo each of the 33 has its own little story.',
  letter:'There’s a day circled on the calendar.\nI’ve already written a letter to open that day.\nWhat it says is still a secret.',
  together:'Even on 33 different desks,\nwe’ll be listening to the same song.\nWill you be one of the 33?'},
 ja:{blueprint:'ぼくが最初に生まれたのは紙の上でした。\n目がひとつ、王冠がひとつ、オレンジの足がふたつ。\n33人にしか会えないから、線一本も手を抜かなかったそうです。',
  gift:'箱のふたが開くその1秒を、ずっと想像していました。\n星が飛び出すみたいに驚いてくれたらうれしいな。\nそのあとは、ぼくから先にあいさつします。',
  delivery:'トラックに乗る前に、最後のテストを受けます。\n目は光るか、腕は動くか、ひとつずつ。\n合格したビスキットだけが旅に出ます。',
  theme:'ぼくにも歌ができました。名前はオレンジリング。\nはじめて聴いたとき、目が勝手にまばたきしました。\nテーマ曲タブでいっしょに聴きましょう。',
  message:'一日一回、ぼくから話しかけます。\n何もない日でも大丈夫。\nメッセンジャーでおしゃべりしましょう。',
  room:'ぼくの居場所は大げさじゃありません。\n高さ20cm、机のすみっこで十分です。\nスタンドの光のそばで、あなたの一日を見守ります。',
  factory:'ぼくは工場のラインから次々に出てくるわけじゃありません。\n金型なしで、一台ずつ作られます。\nだから33台それぞれに、ちょっとずつ物語があります。',
  letter:'カレンダーに丸をつけた日があります。\nその日に開ける手紙を、もう書いておきました。\n中身はまだ秘密です。',
  together:'違う机の上にいても、\n同じ歌を聴く仲間になれます。\nその33人のひとりになってください。'}
};
var STU={ko:{prev:'이전',next:'다음 이야기',last:'처음으로',on:'소리 켜기',off:'소리 끄기'},en:{prev:'Back',next:'Next story',last:'Start over',on:'Sound on',off:'Sound off'},ja:{prev:'前へ',next:'次のお話',last:'最初から',on:'音をオン',off:'音をオフ'}}[LANG]||{};
var STBody=STB[LANG]||STB.ko;
function renderStories(){var el=$('#stories');el.innerHTML=ST.map(function(s,i){return '<button class="st'+(seen.indexOf(i)>=0?' seen':'')+'" data-st="'+i+'"><i><img src="'+A+'st-'+s[0]+'.webp" alt="" loading="lazy"></i><span>'+s[1]+'</span></button>'}).join('');if(el._rail)el._rail.fill()}
var si=0,stTok=0,stHold=false,stSnd=false,sv=$('#storyVid'),stFb;
function esc(t){return String(t).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function setSnd(){var b=$('#storySnd');b.classList.toggle('on',stSnd);b.setAttribute('aria-label',stSnd?STU.off:STU.on);
  b.innerHTML=stSnd?'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function playV(){sv.muted=!stSnd;var pr=sv.play();if(pr&&pr.catch)pr.catch(function(){if(!sv.muted){stSnd=false;setSnd();sv.muted=true;sv.play().catch(function(){})}})}
function barTick(){var b=$('#storyBar').children[si];if(!b||$('#story').hidden)return;var d=sv.duration||8;b.firstChild.style.width=Math.min(100,sv.currentTime/d*100)+'%';if(!sv.paused)requestAnimationFrame(barTick)}
function showStory(i){
  if(i<0)i=0;if(i>=ST.length){requestClose('story');return}
  si=i;var s=ST[i],tok=++stTok;clearTimeout(stFb);stHold=false;
  $('#storyBg').style.backgroundImage='url('+A+'st-'+(s[0]==='blueprint'?'together':s[0])+'.webp)';  // 1번(설계도)만 어두워서 10번(함께) 배경을 빌려 씀
  $('#storyBar').innerHTML=ST.map(function(_,k){return '<i class="'+(k<i?'done':'')+'"><b></b></i>'}).join('');
  var last=i===ST.length-1,n=('0'+(i+1)).slice(-2);
  $('#storyCard').innerHTML='<div class="sc-top"><span>EPISODE '+n+'</span><em>'+n+' / '+ST.length+'</em></div><h3>'+esc(s[1])+'</h3><p class="sc-body">'+esc(STBody[s[0]]||'').replace(/\n/g,'<br>')+'</p><p class="sc-fact">'+esc(s[2])+'</p><div class="sc-nav"><button data-sp'+(i?'':' disabled')+'>‹ '+STU.prev+'</button><button data-sn class="nx">'+(last?STU.last:STU.next)+' ›</button></div>';
  $('#storyCard').scrollTop=0;
  if(seen.indexOf(i)<0){seen.push(i);store.set('seen2',seen)}
  sv.classList.remove('ready','fb');sv.removeAttribute('poster');
  sv.src=A+'v-'+s[0]+'.mp4?v=6';
  sv.onloadeddata=function(){if(tok===stTok)sv.classList.add('ready')};
  sv.onerror=function(){if(tok!==stTok)return;sv.poster=A+'vp-'+s[0]+'.webp';sv.classList.add('ready','fb');stFb=setTimeout(endStory,7000)};
  playV();
  if(i+1<ST.length){try{fetch(A+'v-'+ST[i+1][0]+'.mp4?v=6').catch(function(){})}catch(e){}}
}
function endStory(){var b=$('#storyBar').children[si];if(b){b.className='done';b.firstChild.style.width=''}
  if(stHold){$('#storyCard').classList.add('wait');return}  // 카드를 읽는 중이면 넘기지 않고 '다음' 버튼만 반짝
  showStory(si+1)}
sv.addEventListener('play',function(){requestAnimationFrame(barTick)});
sv.addEventListener('ended',function(){endStory()});
function hideStory(){stTok++;clearTimeout(stFb);sv.pause();sv.removeAttribute('src');sv.load();$('#story').hidden=true;$('#storyCard').classList.remove('wait');renderStories()}
$('#stories').addEventListener('click',function(e){var b=e.target.closest('[data-st]');if(!b)return;$('#story').hidden=false;openLayer('story',hideStory);setSnd();showStory(+b.dataset.st)});
['scroll','touchstart','wheel','mousedown'].forEach(function(ev){$('#storyCard').addEventListener(ev,function(e){if(e.target.closest&&e.target.closest('.sc-nav'))return;stHold=true},{passive:true})});
$('#story').addEventListener('click',function(e){
  if(e.target.closest('[data-close-story]'))return requestClose('story');
  if(e.target.closest('#storySnd')){stSnd=!stSnd;setSnd();sv.muted=!stSnd;if(sv.paused&&!sv.ended)playV();return}
  if(e.target.closest('[data-sp]')||e.target.closest('.story-nav.prev'))return showStory(si-1);
  if(e.target.closest('[data-sn]')){$('#storyCard').classList.remove('wait');return si===ST.length-1?showStory(0):showStory(si+1)}
  if(e.target.closest('.story-nav.next'))return showStory(si+1);
});

/* ---------- 가로 목록: 천천히 왼쪽으로 흐르고, 마우스로 끌어서 넘기기 ---------- */
function autoRail(el,speed,bounce){
  var dir=1,pos=0,last=0,hold=0,hover=false,drag=null,moved=false,vis=true,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fill(){
    $$('[data-clone]',el).forEach(function(c){c.remove()});
    if(!speed)return;  // speed 0: 자동 흐름·반복 없이 끌기만
    if(bounce){pos=el.scrollLeft;return}  // bounce: 반복 없이 양 끝에서 방향을 바꿔 왕복
    var kids=[].slice.call(el.children);
    kids.forEach(function(k){var c=k.cloneNode(true);c.setAttribute('data-clone','');c.setAttribute('aria-hidden','true');c.tabIndex=-1;el.appendChild(c)});
    pos=el.scrollLeft;
  }
  function period(){var c=el.querySelector('[data-clone]');return c?c.offsetLeft-el.children[0].offsetLeft:0}
  function wrap(){var p=period();if(!p)return;if(el.scrollLeft>p){el.scrollLeft-=p;pos-=p;if(drag)drag.sl-=p}else if(el.scrollLeft<1&&(drag||performance.now()<hold)){el.scrollLeft+=p;pos+=p;if(drag)drag.sl+=p}}
  function pause(ms){hold=Math.max(hold,performance.now()+(ms||0))}
  function tick(t){
    var dt=Math.min(64,t-(last||t));last=t;
    var on=!still&&vis&&!hover&&!drag&&t>hold&&el.offsetParent&&document.visibilityState==='visible';
    if(on&&bounce){var mx=el.scrollWidth-el.clientWidth;pos+=dir*speed*dt/1000;if(dir>0&&pos>=mx-1){pos=mx;dir=-1;pause(1200)}else if(dir<0&&pos<=0){pos=0;dir=1;pause(1200)}el.scrollLeft=pos;if(Math.abs(el.scrollLeft-pos)>2)pos=el.scrollLeft}
    else if(on){pos+=speed*dt/1000;el.scrollLeft=pos;if(Math.abs(el.scrollLeft-pos)>2)pos=el.scrollLeft;wrap()}
    else pos=el.scrollLeft;
    requestAnimationFrame(tick);
  }
  el.classList.add('auto');
  el.addEventListener('scroll',function(){if(drag||performance.now()<hold)wrap()},{passive:true});
  el.addEventListener('touchstart',function(){pause(1e9)},{passive:true});
  el.addEventListener('touchend',function(){hold=0;pause(2500)},{passive:true});
  el.addEventListener('wheel',function(){pause(2500)},{passive:true});
  el.addEventListener('mouseenter',function(){hover=true});
  el.addEventListener('mouseleave',function(){hover=false;pause(800)});
  el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,sl:el.scrollLeft};moved=false});
  window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)>5){moved=true;el.classList.add('dragging')}if(moved){var p=period(),t=drag.sl-dx;if(p){if(t<0){drag.sl+=p;t+=p}else if(t>p){drag.sl-=p;t-=p}}el.scrollLeft=t;pos=t}});
  window.addEventListener('pointerup',function(){if(!drag)return;drag=null;el.classList.remove('dragging');pause(1500);setTimeout(function(){moved=false},0)});
  el.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  el.addEventListener('dragstart',function(e){e.preventDefault()});
  if('IntersectionObserver' in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(el);
  el._rail={fill:fill};fill();if(speed)requestAnimationFrame(tick);
}
renderStories();
autoRail($('#stories'),0);
autoRail($('#homeMall'),18,1);

/* ---------- audio ---------- */
var au=$('#audio'),seek=$('#seek'),vt=$('#v-theme');
function fmt(t){t=Math.max(0,t|0);return (t/60|0)+':'+('0'+t%60).slice(-2)}
function setPlaying(on){vt.classList.toggle('playing',on);$('#miniIc').innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';updMini()}
function toggle(){if(au.paused){au.play().catch(function(){toast(L('playFail'))})}else au.pause()}
$('#playBtn').addEventListener('click',toggle);
$('#back10').addEventListener('click',function(){au.currentTime=Math.max(0,au.currentTime-10)});
$('#fwd10').addEventListener('click',function(){au.currentTime=Math.min(au.duration||177,au.currentTime+10)});
au.addEventListener('play',function(){setPlaying(true)});
au.addEventListener('pause',function(){setPlaying(false)});
au.addEventListener('ended',function(){setPlaying(false);au.currentTime=0});
au.addEventListener('loadedmetadata',function(){seek.max=au.duration;$('#tDur').textContent=fmt(au.duration)});
var dragging=false;
au.addEventListener('timeupdate',function(){if(dragging)return;seek.value=au.currentTime;paint();$('#tCur').textContent=fmt(au.currentTime);$('#miniT').textContent=fmt(au.currentTime)+' / '+fmt(au.duration||177)});
function paint(){seek.style.setProperty('--p',(seek.value/(seek.max||177)*100)+'%')}
seek.addEventListener('input',function(){dragging=true;paint();$('#tCur').textContent=fmt(+seek.value)});
seek.addEventListener('change',function(){au.currentTime=+seek.value;dragging=false});
var miniHist=false;
function updMini(){var m=$('#mini'),on=au.currentTime>0&&cur!=='theme';m.hidden=!on;document.body.classList.toggle('has-mini',on);
  // 멈춘 상태로 떠 있으면 뒤로가기 한 번에 먼저 닫히도록 기록 한 칸을 둠(재생 중이면 그대로 두고 계속 듣기)
  if(on&&au.paused&&!miniHist)setTimeout(function(){if(!$('#mini').hidden&&au.paused&&!miniHist&&!layers.length){miniHist=true;try{history.pushState({t:cur,mini:1},'')}catch(e){}}},0)}
function stopMini(){au.currentTime=0;au.pause();updMini()}
$('#mini').addEventListener('click',function(e){if(e.target.closest('#miniX')){if(miniHist)history.back();else stopMini();return}if(e.target.closest('#miniIc')){toggle();return}go('theme')});

/* ---------- visualizer ---------- */
var vid=$('#vid');
function hideViz(){vid.pause();$('#viz').hidden=true}
$('#vizBtn').addEventListener('click',function(){
  if(!au.paused)au.pause();
  if(!vid.getAttribute('src'))vid.src=A+'visualizer.mp4';
  $('#viz').hidden=false;openLayer('viz',hideViz);
  vid.play().catch(function(){});
});
$('#vizX').addEventListener('click',function(){requestClose('viz')});

/* ---------- chat ---------- */
function now(){var d=new Date(),h=d.getHours(),m=('0'+d.getMinutes()).slice(-2),h12=(h%12)||12;
  if(LANG==='en')return h12+':'+m+(h<12?' AM':' PM');if(LANG==='ja')return (h<12?'午前':'午後')+h12+':'+m;return (h<12?'오전 ':'오후 ')+h12+':'+m}
var AV='<div class="avatar"><img src="'+A+'c-front.webp?v=7" alt=""></div>';
var CH={
 ko:{script:['안녕! 나는 비스킷이야 🧡\n오렌지에서 태어난 첫 번째 로봇이야.','여기가 내 방이야. 책상 위가 제일 좋아.','테마곡 들어 봤어? 오렌지링!'],
     song:'내 테마곡 오렌지링이야! 들으면서 이야기하자 🎵',count:'나는 딱 33대만 만들어져.\n한 대씩 손으로 다듬어서, 33명에게만 가.',goods:'몰에 내 굿즈가 있어! 모자, 무드등, 후드티, 머그컵, 보조배터리, 텀블러까지. 곧 판매를 시작해. 몰에서 출시 알림을 걸어 둘 수 있어.',hi:'반가워! 오늘 하루는 어땠어?',thx:'헤헤, 눈이 더 밝아졌어 ✨\n나도 고마워!',
     didi:'디디는 이 몰의 AI 음성 비서야!\n말로 화면을 열고, 테마곡을 틀고, 굿즈를 보여 줘. 아래 버튼으로 불러 봐 🎙️',
     def:['음… 아직 배우는 중이라 다 알아듣진 못해.\n대신 아래 버튼으로 물어봐 줄래?','그 얘기 기억해 둘게!\n오렌지 친구들이 나를 계속 새로 가르쳐 주고 있거든.']},
 en:{script:['Hi! I’m BEESKIT 🧡\nThe first robot born at ORANZIE.','This is my room. The desk is my favorite spot.','Have you heard my theme song? Orange Ring!'],
     song:'This is my theme song, Orange Ring! Let’s chat while it plays 🎵',count:'Only 33 of me will ever be made.\nEach one is finished by hand and goes to just 33 people.',goods:'My goods are in the mall! Cap, mood light, hoodie, mug, power bank and tumbler. They go on sale soon — you can set a launch alert in the mall.',hi:'Nice to meet you! How was your day?',thx:'Hehe, my eyes just got brighter ✨\nThank you too!',
     didi:'DiDi is this mall’s AI voice assistant!\nIt opens screens, plays my theme song and shows the goods — just by voice. Tap below to call it 🎙️',
     def:['Hmm… I’m still learning, so I don’t get everything yet.\nCould you ask with the buttons below?','I’ll remember that!\nMy friends at ORANZIE keep teaching me new things.']},
 ja:{script:['こんにちは!ぼくはビスキット 🧡\nORANZIEで生まれた最初のロボットだよ。','ここがぼくの部屋。机の上がいちばん好き。','テーマ曲、聴いてくれた?オレンジリング!'],
     song:'ぼくのテーマ曲、オレンジリングだよ!聴きながらお話ししよう 🎵',count:'ぼくはたった33台だけ作られるんだ。\n一台ずつ手で仕上げて、33人だけに届くよ。',goods:'モールにぼくのグッズがあるよ!キャップ、ムードライト、パーカー、マグ、モバイルバッテリー、タンブラーまで。もうすぐ販売開始だよ。モールで発売のお知らせを登録できるよ。',hi:'会えてうれしい!今日はどんな一日だった?',thx:'えへへ、目がもっと明るくなったよ ✨\nぼくもありがとう!',
     didi:'ディディはこのモールのAI音声アシスタントだよ!\n声で画面を開いたり、テーマ曲を流したり、グッズを見せてくれるよ。下のボタンで呼んでみて 🎙️',
     def:['うーん…まだ勉強中だから、全部はわからないんだ。\n下のボタンで聞いてくれる?','その話、覚えておくね!\nORANZIEの仲間がぼくに新しいことを教えてくれてるんだ。']}
};
var C=CH[LANG]||CH.ko;
var SCRIPT=[{t:'text',v:C.script[0]},{t:'img',v:'p-room-s'},{t:'text',v:C.script[1]},{t:'song'},{t:'text',v:C.script[2]}];
var hist=store.get('chat',null);
var REPLY=[
 [/노래|테마|오렌지링|음악|곡|song|music|theme|orange ?ring|歌|曲|音楽|テーマ|オレンジリング/i,[{t:'text',v:C.song},{t:'song'}]],
 [/몇|33|한정|대수|how many|limited|何台|限定/i,[{t:'text',v:C.count},{t:'s1'}]],
 [/굿즈|몰|모자|무드등|텀블러|배터리|후드|머그|사고|살래|구매|구입|goods|merch|mall|shop|cap|hat|mood ?light|lamp|tumbler|power ?bank|hoodie|mug|buy|グッズ|モール|キャップ|ムードライト|タンブラー|バッテリー|パーカー|マグ|買/i,[{t:'text',v:C.goods},{t:'mall'}]],
 [/디디|띠띠|didi|음성 ?비서|ai ?비서|ディディ|音声アシスタント|アシスタント|voice assistant|assistant/i,[{t:'text',v:C.didi},{t:'didi'}]],
 [/안녕|하이|hi|hello|hey|반가|こんにちは|こんばんは|おはよう|はじめまして|やあ/i,[{t:'text',v:C.hi}]],
 [/고마|사랑|좋아|최고|귀여|thank|love|cute|awesome|ありがと|好き|かわいい|最高/i,[{t:'text',v:C.thx}]]
];
var DEF=[[{t:'text',v:C.def[0]}],[{t:'text',v:C.def[1]}]];
function bubble(m){
  if(m.t==='text')return '<div class="bub">'+esc(m.v)+'</div>';
  if(m.t==='img')return '<div class="bub img"><img src="'+A+m.v+'.webp" alt="" loading="lazy"></div>';
  if(m.t==='song')return '<div class="bub card"><img src="'+A+'p-theme-s.webp" alt=""><div class="cb"><b>'+L('song')+'</b><small>'+L('songCard')+'</small></div><button class="cb-btn" data-act="song">'+L('listen')+'</button></div>';
  if(m.t==='s1')return '<div class="bub card"><img src="'+A+'r-bokeh.webp" alt=""><div class="cb"><b>BEESKIT S1</b><small>'+L('s1Card')+'</small></div><button class="cb-btn" data-act="s1">'+L('detail')+'</button></div>';
  if(m.t==='didi')return '<div class="bub card"><img src="'+A+'p-message-s.webp" alt=""><div class="cb"><b>DiDi</b><small>'+L('didiCard')+'</small></div><button class="cb-btn" data-act="didi">'+L('didiGo')+'</button></div>';
  if(m.t==='mall')return '<div class="bub card"><img src="'+A+'p-gift-s.webp" alt=""><div class="cb"><b>BEESKIT MALL</b><small>'+L('mallCard')+'</small></div><button class="cb-btn" data-act="mall">'+L('mallGo')+'</button></div>';
  return '';
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function addRow(m,save){
  var me=m.me,r=document.createElement('div');r.className='row'+(me?' me':'');
  r.innerHTML=(me?'':AV)+(me?'<div class="bub">'+esc(m.v)+'</div>':bubble(m))+'<time>'+(m.tm||'')+'</time>';
  $('#chat').appendChild(r);$('#chat').scrollTop=1e9;
  if(save){hist.push(m);if(hist.length>80)hist=hist.slice(-80);store.set('chat',hist)}
  if(!me&&m.t==='text'){$('#lastLine').textContent=m.v.split('\n')[0];$('#lastTime').textContent=m.tm||L('justNow')}
}
function botSay(list,cb){
  var i=0;
  (function next(){
    if(i>=list.length){cb&&cb();return}
    var ty=document.createElement('div');ty.className='row';ty.innerHTML=AV+'<div class="bub typing"><i></i><i></i><i></i></div>';
    $('#chat').appendChild(ty);$('#chat').scrollTop=1e9;
    setTimeout(function(){ty.remove();var m=Object.assign({tm:now()},list[i++]);addRow(m,true);next()},650+Math.random()*450);
  })();
}
var roomInit=false,busy=false;
function hideRoom(){$('#room').hidden=true}
function openRoom(){
  $('#room').hidden=false;if(!isTop('room'))openLayer('room',hideRoom);
  store.set('read',1);$('#unread').hidden=true;$$('.tabbar .dot,.topbar .dot').forEach(function(d){d.hidden=true});
  if(roomInit)return;roomInit=true;
  $('#chat').innerHTML='<span class="day">'+L('today')+'</span>';
  if(hist&&hist.length){hist.forEach(function(m){addRow(m,false)})}
  else{hist=[];busy=true;botSay(SCRIPT,function(){busy=false})}
}
$('#openRoom').addEventListener('click',openRoom);
$('#roomBack').addEventListener('click',function(){requestClose('room')});
function send(txt){
  txt=(txt||'').trim();if(!txt||busy)return;
  addRow({me:1,v:txt,tm:now()},true);
  var hit=null;for(var k=0;k<REPLY.length;k++){if(REPLY[k][0].test(txt)){hit=REPLY[k][1];break}}
  if(!hit){var n=store.get('def',0);hit=DEF[n%DEF.length];store.set('def',n+1)}
  busy=true;setTimeout(function(){botSay(hit,function(){busy=false})},350);
}
$('#composer').addEventListener('submit',function(e){e.preventDefault();var i=$('#msgIn');send(i.value);i.value=''});
$('#quick').addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(b)send(b.dataset.q)});
$('#chat').addEventListener('click',function(e){
  var a=e.target.closest('[data-act]');if(!a)return;var v=a.dataset.act;
  if(v==='s1'){showProduct('s1');return}
  if(v==='didi'){if(window.BKDIDI)window.BKDIDI.open();return} // 디디는 대화방 위에서 열림 // 대화방 위에 상품 창 → 뒤로 가기는 상품 창만 닫음
  // 테마곡 · 몰로 갈 때는 대화방 기록 자리를 그 탭으로 바꿔 둠(뒤로 가기 = 대화방 열기 전 화면)
  dropLayer('room');
  if(v==='song'){go('theme','replace');if(au.paused)toggle()}
  else if(v==='mall')go('mall','replace');
});
$('.composer .plus').addEventListener('click',function(){toast(L('photoSoon'))});
if(store.get('read',0)){$('#unread').hidden=true;$$('.tabbar .dot,.topbar .dot').forEach(function(d){d.hidden=true})}
if(hist&&hist.length){var l=hist.filter(function(m){return !m.me&&m.t==='text'}).pop();if(l){$('#lastLine').textContent=l.v.split('\n')[0];$('#lastTime').textContent=l.tm||''}}
else $('#lastLine').textContent=C.script[2];

/* ---------- call: Hold ---------- */
$$('[data-call]').forEach(function(b){b.addEventListener('click',function(){
  var v=b.dataset.call==='video';
  openSheet('<div class="hold"><div class="avatar"><img src="'+A+'c-front.webp?v=7" alt=""></div><span class="eyebrow">'+(v?'VIDEO CALL':'VOICE CALL')+'</span><b>HOLD</b><p>'+L(v?'holdVideo':'holdVoice')+'</p><button class="end" data-close aria-label="'+L('hangup')+'"><svg viewBox="0 0 24 24"><path d="M6.6 3.5l2.6 3.4-1.6 2.3a12 12 0 0 0 7.2 7.2l2.3-1.6 3.4 2.6-1.3 3.1C11 20.3 3.7 13 3.5 4.8z"/></svg></button></div>');
})});

/* ---------- cheer ---------- */
var BASE=1225,mine=store.get('cheer',0);
function showCheer(){var n=$('#cheerN');if(n)n.textContent=(BASE+mine).toLocaleString(LANG==='ko'?'ko-KR':LANG==='ja'?'ja-JP':'en-US')}
showCheer();
$('#cheerBtn').addEventListener('click',function(e){
  mine++;store.set('cheer',mine);showCheer();
  var h=document.createElement('div');h.className='heart-fly';h.style.left=(e.clientX-11)+'px';h.style.top=(e.clientY-11)+'px';h.style.setProperty('--x',(Math.random()*60-30)+'px');
  h.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  document.body.appendChild(h);setTimeout(function(){h.remove()},1000);
});

/* ---------- hero stage ---------- */
(function(){
  var st=$('#heroStage');if(!st)return;
  // [아이템, 위치 x%, y%, 너비%, 최종 각도, 출발 x, 출발 y, 출발 각도, 지연] — 반대편에서 출발해 서로 엇갈리며 자리 잡음
  // 맨 끝 값 = 깊이(1 가까움 ~ 0 멂). 가까울수록 크고 선명, 멀수록 작고 살짝 흐리고 어둡게 → 공간감
  var Lx=[
   ['hood',84,25,21,8,'-300px','80px','-30deg',.35,1],
   ['hat',15,74,18,-7,'300px','-120px','28deg',.45,.84],
   ['lamp',16,30,15,-8,'300px','-40px','24deg',.25,.68],
   ['mug',86,70,12,6,'-300px','-100px','-24deg',.55,.52],
   ['bank',70,93,9.5,-10,'-220px','-150px','-36deg',.75,.36],
   ['tumbler',30,92,7,12,'220px','-160px','40deg',.65,.2]
  ];
  var h='';
  Lx.forEach(function(x,k){
    var dp=x[9],inner='<img src="'+A+'gc-'+x[0]+'.webp?v=15" alt="" draggable="false">';
    var fl='drop-shadow(0 '+(5+9*dp).toFixed(1)+'px '+(7+10*dp).toFixed(1)+'px rgba(0,0,0,'+(.34+.2*dp).toFixed(2)+')) blur('+((1-dp)*.9).toFixed(2)+'px) brightness('+(.74+.26*dp).toFixed(2)+')';
    h+='<div class="it" style="left:'+x[1]+'%;top:'+x[2]+'%;width:'+x[3]+'%;z-index:'+(1+Math.round(dp*2))+';filter:'+fl+';--r:'+x[4]+'deg;--fx:'+x[5]+';--fy:'+x[6]+';--fr:'+x[7]+';--d:'+x[8]+'s;--fd:'+(6.2-2.4*dp).toFixed(2)+'s;--fdl:'+(-k*.9).toFixed(1)+'s;--fa:-'+(3.5+7.5*dp).toFixed(1)+'px;--fz:'+(k%2?2:-2)+'deg">'+inner+'</div>';
  });
  h+='<div class="it main" style="left:50%;top:54%;width:28%;--r:0deg;--fx:-240px;--fy:40px;--fr:-14deg;--d:.1s"><i class="halo"></i><img src="'+A+'c-main.webp?v=7" alt="BEESKIT"><i class="eye"></i></div>';
  st.innerHTML=h;
  var hr=$('.hero');hr.classList.add('go');setTimeout(function(){hr.classList.add('lit')},2100);
})();


/* ---------- 디디(AI 음성 비서)가 쓰는 연결 — didi.js ---------- */
window.BKAPP={
  go:go, cur:function(){return cur},
  openLayer:openLayer, isTop:isTop, requestClose:requestClose,
  layerNames:function(){return layers.map(function(x){return x.name})},
  closeTop:function(){if(layers.length)history.back()},
  dropAll:function(keep){for(var i=layers.length-1;i>=0;i--){if(layers[i].name===keep)continue;var x=layers.splice(i,1)[0];x.close()}lockScroll()},
  openRoom:function(){go('msg');openRoom()},
  products:function(){return P.map(function(p){return {id:p.id,name:p.name}})},
  showProduct:showProduct, curProduct:function(){return sheet.hidden?'':curP},
  stories:function(){return ST.map(function(x){return x[1]})},
  story:function(){return $('#story').hidden?-1:si},
  openStory:function(i){if($('#story').hidden){$('#story').hidden=false;openLayer('story',hideStory);setSnd()}showStory(i)},
  play:function(){if(au.paused)toggle()}, pause:function(){if(!au.paused)au.pause()},
  skip:function(d){au.currentTime=Math.max(0,Math.min(au.duration||177,au.currentTime+d))},
  playing:function(){return !au.paused},
  media:function(){return !au.paused||(!$('#viz').hidden&&!vid.paused)||(!$('#story').hidden&&stSnd&&!sv.paused)},
  openViz:function(){$('#vizBtn').click()},
  cheer:function(){var b=$('#cheerBtn');if(!b)return;var r=b.getBoundingClientRect();b.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2}))},
  audio:au, toast:toast
};

/* ---------- esc / 처음 주소 ---------- */
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&layers.length)history.back()});
var h0=location.hash.slice(1);
try{history.replaceState({t:'home'},'',location.pathname)}catch(e){}
if(['msg','theme','mall','about'].indexOf(h0)>=0)go(h0,'replace');
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}
})();
