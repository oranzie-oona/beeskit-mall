/* BEESKIT 메신저몰 · mall.oranzie.com · Vol1 */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var store={get:function(k,d){try{var v=localStorage.getItem('bk_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem('bk_'+k,JSON.stringify(v))}catch(e){}}};
var APPLY='https://oranzie.com/beeskit-apply';
var A='/assets/';

/* ---------- toast ---------- */
var tt;
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200)}

/* ---------- tabs ---------- */
var cur='home';
function go(v){
  if(v===cur){window.scrollTo({top:0,behavior:'smooth'});return}
  $$('.view').forEach(function(s){s.classList.toggle('on',s.id==='v-'+v)});
  $$('#tabbar button').forEach(function(b){b.classList.toggle('on',b.dataset.go===v)});
  cur=v;window.scrollTo(0,0);updMini();
  if(history.replaceState)history.replaceState(null,'',v==='home'?'/':'#'+v);
}
document.addEventListener('click',function(e){var g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go)}});

/* ---------- product mockups (SVG) ---------- */
function bot(x,y,w){return '<image href="'+A+'c-front.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w*1.25)+'" preserveAspectRatio="xMidYMid meet"/>'}
var MK={
 tee:function(c){return '<svg viewBox="0 0 200 200"><path d="M70 28c8 10 52 10 60 0l40 18-14 34-18-8v104H62V72l-18 8-14-34z" fill="'+(c==='b'?'#2a2420':'#f3ebdf')+'"/><path d="M70 28c8 10 52 10 60 0" fill="none" stroke="'+(c==='b'?'#3a332d':'#d8cbb6')+'" stroke-width="3"/>'+bot(80,70,40)+'<text x="100" y="138" text-anchor="middle" font-size="9" font-weight="900" letter-spacing="2.4" fill="#ff8a2a" font-family="sans-serif">BEESKIT</text></svg>'},
 hood:function(){return '<svg viewBox="0 0 200 200"><path d="M72 30c4-14 52-14 56 0l42 20-12 44-16-6v100H58V88l-16 6-12-44z" fill="#f5832a"/><path d="M76 30c6 20 42 20 48 0" fill="#c95a0c"/><path d="M92 48v26M108 48v26" stroke="#fff3e4" stroke-width="2" stroke-linecap="round"/><rect x="70" y="140" width="60" height="26" rx="6" fill="#d9640e"/>'+bot(82,80,36)+'</svg>'},
 mug:function(){return '<svg viewBox="0 0 200 200"><ellipse cx="96" cy="168" rx="52" ry="8" fill="rgba(0,0,0,.35)"/><path d="M150 82c26 0 26 52 0 52" fill="none" stroke="#efe6d8" stroke-width="12"/><rect x="44" y="52" width="106" height="116" rx="12" fill="#f6efe4"/><ellipse cx="97" cy="54" rx="53" ry="9" fill="#e2d6c4"/><ellipse cx="97" cy="54" rx="46" ry="6" fill="#3b2414"/>'+bot(74,74,46)+'<text x="97" y="156" text-anchor="middle" font-size="8" font-weight="900" letter-spacing="2" fill="#ff8a2a" font-family="sans-serif">ORANGE RING</text></svg>'},
 key:function(){return '<svg viewBox="0 0 200 200"><circle cx="100" cy="34" r="16" fill="none" stroke="#d9cbb6" stroke-width="5"/><path d="M100 50v14" stroke="#d9cbb6" stroke-width="4"/><rect x="58" y="62" width="84" height="112" rx="28" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.35)" stroke-width="2"/>'+bot(70,70,60)+'</svg>'},
 sticker:function(){return '<svg viewBox="0 0 200 200"><rect x="36" y="44" width="110" height="130" rx="14" fill="#efe6d8" transform="rotate(-8 90 110)"/><rect x="54" y="30" width="110" height="130" rx="14" fill="#fff8ee"/><circle cx="84" cy="64" r="22" fill="#ff8a2a"/>'+bot(70,46,28)+'<circle cx="134" cy="66" r="16" fill="#ffd2a1"/><path d="M128 66l4 4 8-8" stroke="#120d0a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="66" y="98" width="86" height="20" rx="10" fill="#120d0a"/><text x="109" y="112" text-anchor="middle" font-size="9" font-weight="900" letter-spacing="2" fill="#ff8a2a" font-family="sans-serif">BEESKIT</text><path d="M80 134l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffb366"/><circle cx="134" cy="140" r="14" fill="none" stroke="#ff8a2a" stroke-width="5"/></svg>'}
};
var P=[
 {id:'s1',cat:'로봇',name:'BEESKIT S1',sub:'오렌지의 첫 번째 로봇 · 오직 33대',tag:'ONLY 33',img:A+'c-main.webp',desc:'높이 20cm, 빛나는 눈과 왕관을 가진 탁상 로봇. 한 대씩 만들어 12월 25일부터 차례로 보내 드려요.',opts:['오렌지','33대 한정'],apply:1},
 {id:'tee',cat:'의류',name:'오렌지링 티셔츠',sub:'코튼 반팔 · 크림',tag:'NEW',svg:MK.tee('c'),desc:'가슴에 비스킷과 BEESKIT 글자를 새긴 데일리 반팔 티셔츠.',opts:['S','M','L','XL']},
 {id:'hood',cat:'의류',name:'비스킷 후드',sub:'기모 후드 · 오렌지',svg:MK.hood(),desc:'비스킷 컬러 그대로의 오렌지 후드. 겨울 내내 함께해요.',opts:['M','L','XL']},
 {id:'mug',cat:'라이프',name:'오렌지링 머그컵',sub:'세라믹 · 350ml',svg:MK.mug(),desc:'아침마다 비스킷과 눈을 맞추는 세라믹 머그컵.',opts:['350ml']},
 {id:'key',cat:'컬렉션',name:'비스킷 아크릴 키링',sub:'투명 아크릴 · 6cm',svg:MK.key(),desc:'가방에 달고 다니는 작은 비스킷.',opts:['6cm']},
 {id:'sticker',cat:'컬렉션',name:'스티커팩',sub:'8종 · 방수 비닐',svg:MK.sticker(),desc:'노트북과 다이어리를 위한 비스킷 스티커 8종.',opts:['8종 1세트']},
 {id:'poster',cat:'컬렉션',name:'오렌지링 포스터',sub:'A2 · 무광 아트지',img:A+'p-arch-s.webp',cover:1,desc:'오렌지링 아치 아래의 비스킷. 방 한쪽을 밝혀 주는 포스터.',opts:['A2']}
];
function pimg(p){
  if(p.svg)return p.svg;
  if(p.id==='s1')return '<span style="position:absolute;inset:0;background:radial-gradient(60% 60% at 50% 55%,#ffb366,#ff8a2a 45%,#6a2c0e 100%)"></span><img src="'+p.img+'" alt="" loading="lazy" style="position:absolute;left:50%;bottom:4%;transform:translateX(-50%);width:auto;height:80%;object-fit:contain;filter:drop-shadow(0 10px 12px rgba(0,0,0,.5))">';
  return '<img src="'+p.img+'" alt="" loading="lazy">';
}
function card(p){
  return '<button class="pc" data-p="'+p.id+'"><div class="pimg">'+pimg(p)+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'</div><div class="pinfo"><b>'+p.name+'</b><span>'+p.sub+'</span><span class="price">Price –</span></div></button>';
}
var CATS=['전체','로봇','의류','라이프','컬렉션'],cat='전체';
function renderGrid(){$('#grid').innerHTML=P.filter(function(p){return p.id!=='s1'&&(cat==='전체'||p.cat===cat)}).map(card).join('')||'<p class="mu" style="grid-column:1/-1;padding:20px 0;text-align:center">위의 BEESKIT S1을 눌러 주세요</p>'}
$('#cats').innerHTML=CATS.map(function(c){return '<button class="'+(c===cat?'on':'')+'" data-c="'+c+'">'+c+'</button>'}).join('');
$('#cats').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$$('#cats button').forEach(function(x){x.classList.toggle('on',x===b)});renderGrid()});
renderGrid();
$('#homeMall').innerHTML=P.map(card).join('');

/* ---------- sheet ---------- */
function openSheet(h){$('#sheetCard').innerHTML=h;$('#sheet').hidden=false;document.body.style.overflow='hidden'}
function closeSheet(){$('#sheet').hidden=true;document.body.style.overflow=''}
$('#sheet').addEventListener('click',function(e){
  if(e.target.closest('[data-close]'))return closeSheet();
  var n=e.target.closest('[data-notify]');
  if(n){var l=store.get('notify',[]),id=n.dataset.notify;if(l.indexOf(id)<0){l.push(id);store.set('notify',l)}n.textContent='알림 신청 완료';n.disabled=true;toast('출시 소식을 가장 먼저 알려 드릴게요')}
});
function showProduct(id){
  var p=P.filter(function(x){return x.id===id})[0];if(!p)return;
  var noted=store.get('notify',[]).indexOf(id)>=0;
  var btn=p.apply?'<a class="btn-or" href="'+APPLY+'" target="_blank" rel="noopener">구입 신청하기 ›</a>':'<button class="btn-or" data-notify="'+p.id+'"'+(noted?' disabled':'')+'>'+(noted?'알림 신청 완료':'출시 알림 받기')+'</button>';
  openSheet('<div class="sd-img" style="position:relative">'+pimg(p)+'</div><span class="eyebrow or sd-cat">'+p.cat+'</span><h3 class="sd-name">'+p.name+'</h3><p class="sd-desc">'+p.desc+'</p><div class="sd-price">Price –</div><div class="sd-opts">'+p.opts.map(function(o){return '<span>'+o+'</span>'}).join('')+'</div>'+btn);
}
document.addEventListener('click',function(e){var c=e.target.closest('[data-p]');if(c)showProduct(c.dataset.p)});
$('#s1Card').addEventListener('click',function(){showProduct('s1')});

/* ---------- stories ---------- */
var ST=[
 ['blueprint','설계도','오직 33대를 위해 그린 선'],
 ['xmas','크리스마스','12월 25일, 첫 비스킷이 출발해요'],
 ['gift','선물','상자를 여는 순간을 위해'],
 ['delivery','배송','동작 시험을 통과한 비스킷만'],
 ['theme','테마곡','오렌지링, 비스킷의 첫 노래'],
 ['message','메시지','하루에 한 번, 비스킷이 먼저 말을 걸어요'],
 ['room','비스킷의 방','오렌지빛 책상 위, 비스킷이 사는 곳'],
 ['factory','공방','금형 없이 한 대씩'],
 ['letter','편지','크리스마스에 열리는 편지'],
 ['together','함께','33명의 주인과 33대의 비스킷']
];
var seen=store.get('seen2',[]);
function renderStories(){$('#stories').innerHTML=ST.map(function(s,i){return '<button class="st'+(seen.indexOf(i)>=0?' seen':'')+'" data-st="'+i+'"><i><img src="'+A+'st-'+s[0]+'.webp" alt="" loading="lazy"></i><span>'+s[1]+'</span></button>'}).join('')}
renderStories();
var si=0,stT;
function showStory(i){
  if(i<0)i=0;if(i>=ST.length)return closeStory();
  si=i;var s=ST[i];
  $('#storyImg').src=A+'p-'+s[0]+'.webp';
  $('#storyCap').innerHTML='<b>'+s[1]+'</b><span>'+s[2]+'</span>';
  $('#storyBar').innerHTML=ST.map(function(_,k){return '<i class="'+(k<i?'done':k===i?'cur':'')+'"><b></b></i>'}).join('');
  if(seen.indexOf(i)<0){seen.push(i);store.set('seen2',seen)}
  clearTimeout(stT);stT=setTimeout(function(){showStory(si+1)},5000);
}
function closeStory(){clearTimeout(stT);$('#story').hidden=true;document.body.style.overflow='';renderStories()}
$('#stories').addEventListener('click',function(e){var b=e.target.closest('[data-st]');if(!b)return;$('#story').hidden=false;document.body.style.overflow='hidden';showStory(+b.dataset.st)});
$('#story').addEventListener('click',function(e){
  if(e.target.closest('[data-close-story]'))return closeStory();
  if(e.target.closest('.story-nav.prev'))return showStory(si-1);
  if(e.target.closest('.story-nav.next'))return showStory(si+1);
});

/* ---------- audio ---------- */
var au=$('#audio'),seek=$('#seek'),vt=$('#v-theme');
function fmt(t){t=Math.max(0,t|0);return (t/60|0)+':'+('0'+t%60).slice(-2)}
function setPlaying(on){vt.classList.toggle('playing',on);$('#miniIc').innerHTML=on?'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';updMini()}
function toggle(){if(au.paused){au.play().catch(function(){toast('재생을 시작하지 못했어요. 다시 눌러 주세요')})}else au.pause()}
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
function updMini(){var m=$('#mini');m.hidden=!(au.currentTime>0&&cur!=='theme')}
$('#mini').addEventListener('click',function(e){if(e.target.closest('#miniIc')){toggle();return}go('theme')});

/* ---------- visualizer ---------- */
var vid=$('#vid');
$('#vizBtn').addEventListener('click',function(){
  if(!au.paused)au.pause();
  if(!vid.getAttribute('src'))vid.src=A+'visualizer.mp4';
  $('#viz').hidden=false;document.body.style.overflow='hidden';
  vid.play().catch(function(){});
});
$('#vizX').addEventListener('click',function(){vid.pause();$('#viz').hidden=true;document.body.style.overflow=''});

/* ---------- chat ---------- */
function now(){var d=new Date(),h=d.getHours();return (h<12?'오전 ':'오후 ')+((h%12)||12)+':'+('0'+d.getMinutes()).slice(-2)}
var AV='<div class="avatar"><img src="'+A+'c-front.webp" alt=""></div>';
var SCRIPT=[
 {t:'text',v:'안녕! 나는 비스킷이야 🧡\n오렌지에서 태어난 첫 번째 로봇이야.'},
 {t:'img',v:'p-room-s'},
 {t:'text',v:'여기가 내 방이야. 책상 위가 제일 좋아.'},
 {t:'song'},
 {t:'text',v:'테마곡 들어 봤어? 오렌지링!'}
];
var hist=store.get('chat',null);
var REPLY=[
 [/노래|테마|오렌지링|음악|곡/,[{t:'text',v:'내 테마곡 오렌지링이야! 들으면서 이야기하자 🎵'},{t:'song'}]],
 [/몇|33|한정|대수/,[{t:'text',v:'나는 딱 33대만 만들어져.\n한 대씩 손으로 다듬어서, 33명에게만 가.'},{t:'s1'}]],
 [/굿즈|몰|티셔츠|후드|머그|키링|스티커|포스터|사고|살래|구매|구입/,[{t:'text',v:'몰에 내 굿즈가 있어! 티셔츠, 후드, 머그컵, 키링, 스티커, 포스터까지.'},{t:'mall'}]],
 [/크리스마스|12|25|성탄|선물|편지/,[{t:'img',v:'p-xmas-s'},{t:'text',v:'12월 25일에 첫 비스킷들이 출발해.\n그날 이 방에 편지도 하나 열어 둘게 🎁'}]],
 [/안녕|하이|hi|hello|반가/i,[{t:'text',v:'반가워! 오늘 하루는 어땠어?'}]],
 [/고마|사랑|좋아|최고|귀여/,[{t:'text',v:'헤헤, 눈이 더 밝아졌어 ✨\n나도 고마워!'}]]
];
var DEF=[[{t:'text',v:'음… 아직 배우는 중이라 다 알아듣진 못해.\n대신 아래 버튼으로 물어봐 줄래?'}],[{t:'text',v:'그 얘기 기억해 둘게!\n오렌지 친구들이 나를 계속 새로 가르쳐 주고 있거든.'}]];
function bubble(m){
  if(m.t==='text')return '<div class="bub">'+esc(m.v)+'</div>';
  if(m.t==='img')return '<div class="bub img"><img src="'+A+m.v+'.webp" alt="" loading="lazy"></div>';
  if(m.t==='song')return '<div class="bub card"><img src="'+A+'p-theme-s.webp" alt=""><div class="cb"><b>오렌지링</b><small>테마곡 · 2분 57초</small></div><button class="cb-btn" data-act="song">▶ 지금 듣기</button></div>';
  if(m.t==='s1')return '<div class="bub card"><img src="'+A+'p-gift-s.webp" alt="" style="display:none"><img src="'+A+'r-bokeh.webp" alt=""><div class="cb"><b>BEESKIT S1</b><small>오직 33대 · Price –</small></div><button class="cb-btn" data-act="s1">자세히 보기</button></div>';
  if(m.t==='mall')return '<div class="bub card"><img src="'+A+'p-gift-s.webp" alt=""><div class="cb"><b>BEESKIT MALL</b><small>공식 굿즈 7종</small></div><button class="cb-btn" data-act="mall">몰 둘러보기</button></div>';
  return '';
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function addRow(m,save){
  var me=m.me,r=document.createElement('div');r.className='row'+(me?' me':'');
  r.innerHTML=(me?'':AV)+(me?'<div class="bub">'+esc(m.v)+'</div>':bubble(m))+'<time>'+(m.tm||'')+'</time>';
  $('#chat').appendChild(r);$('#chat').scrollTop=1e9;
  if(save){hist.push(m);if(hist.length>80)hist=hist.slice(-80);store.set('chat',hist)}
  if(!me&&m.t==='text'){$('#lastLine').textContent=m.v.split('\n')[0];$('#lastTime').textContent=m.tm||'방금'}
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
function openRoom(){
  $('#room').hidden=false;document.body.style.overflow='hidden';
  store.set('read',1);$('#unread').hidden=true;$$('.tabbar .dot,.topbar .dot').forEach(function(d){d.hidden=true});
  if(roomInit)return;roomInit=true;
  $('#chat').innerHTML='<span class="day">오늘</span>';
  if(hist&&hist.length){hist.forEach(function(m){addRow(m,false)})}
  else{hist=[];busy=true;botSay(SCRIPT,function(){busy=false})}
}
$('#openRoom').addEventListener('click',openRoom);
$('#roomBack').addEventListener('click',function(){$('#room').hidden=true;document.body.style.overflow=''});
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
  $('#room').hidden=true;document.body.style.overflow='';
  if(v==='song'){go('theme');if(au.paused)toggle()}
  else if(v==='mall')go('mall');
  else if(v==='s1')showProduct('s1');
});
$('.composer .plus').addEventListener('click',function(){toast('사진 보내기는 곧 열려요')});
if(store.get('read',0)){$('#unread').hidden=true;$$('.tabbar .dot,.topbar .dot').forEach(function(d){d.hidden=true})}
if(hist&&hist.length){var l=hist.filter(function(m){return !m.me&&m.t==='text'}).pop();if(l){$('#lastLine').textContent=l.v.split('\n')[0];$('#lastTime').textContent=l.tm||''}}

/* ---------- call: Hold ---------- */
$$('[data-call]').forEach(function(b){b.addEventListener('click',function(){
  var v=b.dataset.call==='video';
  openSheet('<div class="hold"><div class="avatar"><img src="'+A+'c-front.webp" alt=""></div><span class="eyebrow">'+(v?'VIDEO CALL':'VOICE CALL')+'</span><b>HOLD</b><p>지금은 '+(v?'영상':'음성')+' 통화 연결을 준비 중이에요.<br>비스킷이 곧 전화를 받을 수 있게 될 거예요.</p><button class="end" data-close aria-label="끊기"><svg viewBox="0 0 24 24"><path d="M6.6 3.5l2.6 3.4-1.6 2.3a12 12 0 0 0 7.2 7.2l2.3-1.6 3.4 2.6-1.3 3.1C11 20.3 3.7 13 3.5 4.8z"/></svg></button></div>');
})});

/* ---------- cheer ---------- */
var BASE=1225,mine=store.get('cheer',0);
function showCheer(){$('#cheerN').textContent=(BASE+mine).toLocaleString('ko-KR')}
showCheer();
$('#cheerBtn').addEventListener('click',function(e){
  mine++;store.set('cheer',mine);showCheer();
  var h=document.createElement('div');h.className='heart-fly';h.style.left=(e.clientX-11)+'px';h.style.top=(e.clientY-11)+'px';h.style.setProperty('--x',(Math.random()*60-30)+'px');
  h.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  document.body.appendChild(h);setTimeout(function(){h.remove()},1000);
});

/* ---------- splash ---------- */
(function(){
  var sp=$('#splash');if(!sp)return;
  var gone=false;function hide(){if(gone)return;gone=true;sp.classList.add('out');setTimeout(function(){sp.remove()},550);setTimeout(function(){window.__heroGo&&window.__heroGo()},150)}
  var t0=Date.now();
  window.addEventListener('load',function(){setTimeout(hide,Math.max(0,1100-(Date.now()-t0)))});
  setTimeout(hide,2600);sp.addEventListener('click',hide);
})();

/* ---------- hero stage ---------- */
(function(){
  var st=$('#heroStage');if(!st)return;
  // [아이템, 위치 x%, y%, 너비%, 최종 각도, 출발 x, 출발 y, 출발 각도, 지연] — 반대편에서 출발해 서로 엇갈리며 자리 잡음
  var L=[
   ['poster',16,30,20,-8,'300px','-40px','24deg',.25],
   ['tee',84,25,21,8,'-300px','80px','-30deg',.35],
   ['hood',15,74,21,-7,'300px','-120px','28deg',.45],
   ['mug',86,70,17,6,'-300px','-100px','-24deg',.55],
   ['key',30,92,10,12,'220px','-160px','40deg',.65],
   ['sticker',70,93,14,-10,'-220px','-150px','-36deg',.75]
  ];
  var h='';
  L.forEach(function(x){
    var inner=x[0]==='poster'?'<img src="'+A+'p-arch-s.webp" alt="">':MK[x[0]]('c');
    h+='<div class="it'+(x[0]==='poster'?' poster':'')+'" style="left:'+x[1]+'%;top:'+x[2]+'%;width:'+x[3]+'%;--r:'+x[4]+'deg;--fx:'+x[5]+';--fy:'+x[6]+';--fr:'+x[7]+';--d:'+x[8]+'s">'+inner+'</div>';
  });
  h+='<div class="it main" style="left:50%;top:54%;width:28%;--r:0deg;--fx:-240px;--fy:40px;--fr:-14deg;--d:.1s"><i class="halo"></i><img src="'+A+'c-main.webp" alt="BEESKIT"><i class="eye"></i></div>';
  st.innerHTML=h;
  window.__heroGo=function(){var hr=$('.hero');if(hr.classList.contains('go'))return;hr.classList.add('go');setTimeout(function(){hr.classList.add('lit')},2100)};
  if(!$('#splash'))window.__heroGo();
})();

/* ---------- esc / hash ---------- */
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(!$('#viz').hidden)$('#vizX').click();else if(!$('#story').hidden)closeStory();else if(!$('#sheet').hidden)closeSheet();else if(!$('#room').hidden)$('#roomBack').click()});
var h=location.hash.slice(1);if(['msg','theme','mall','about'].indexOf(h)>=0)go(h);
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}
})();
