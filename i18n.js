/* BEESKIT 메신저몰 · 언어 사전 (기기 언어: 한국어 → ko, 일본어 → ja, 그 밖 → en) */
(function(){
var l=((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase();
var LANG=l.indexOf('ko')===0?'ko':l.indexOf('ja')===0?'ja':'en';
document.documentElement.lang=LANG;
var T={
ko:{
 title:'BEESKIT 메신저몰',appName:'비스킷몰',
 h1:'BEESKIT <span>메신저몰</span>',heroSub:'오렌지의 첫 번째 로봇 · 오직 33대',btnMsg:'메시지 보내기',btnTheme:'테마곡 듣기',
 pfSub:'@beeskit · 테이블 위의 작은 동반자',st1:'오직 33대',st2:'탁상 로봇',st3:'테마곡',st4:'AI 음성 비서',
 secStory:'비스킷 이야기',tapView:'눌러서 보기',ftTag:'테마곡',song:'오렌지링',ftMeta:'BEESKIT · 2분 57초 · 비주얼라이저 감상',seeAll:'전체 보기 ›',
 letterT:'비스킷이 보내는 편지',letterS:'비스킷이 준비한 이야기가 메신저로 도착해요',
 msgs:'메시지',bot:'비스킷',lounge:'오렌지링 라운지',loungeS:'비스킷 S1 주인들의 대화방 · 준비 중',listNote:'대화는 이 기기에만 남아요.',active:'지금 활동 중',
 q1:'테마곡 들려줘',q1l:'테마곡 들려줘',q2:'비스킷은 몇 대야?',q2l:'몇 대야?',q3:'굿즈 보여줘',q3l:'굿즈 보여줘',q4:'디디가 뭐야?',q4l:'디디',ph:'비스킷에게 메시지 보내기',
 vizT:'비주얼라이저 감상',vizS:'세로 영상 · 2분 57초',cSong:'곡',cGenre:'장르',cLen:'길이',cVoc:'노래',cSongV:'오렌지링 (Orange Ring)',cGenreV:'유로팝',cLenV:'2분 57초',
 goodsN:'공식 굿즈 · 7',hpSub:'오렌지의 첫 번째 로봇',hpBtn:'자세히 보기 ›',shipT:'굿즈 출시 알림',shipS:'마음에 드는 굿즈에 알림을 걸어 두면 출시 소식을 가장 먼저 알려 드려요.',
 ahDesc:'테이블 위에서 빛나는 눈으로 당신을 바라보는<br>높이 20cm의 작은 로봇',
 sp1:'높이',sp1v:'200mm · 약 220g',sp2:'눈',sp2v:'카메라 + 오렌지 LED 링',sp3:'가슴',sp3v:'왕관과 BEESKIT 빛 글자 · 코드캡슐 칸',sp4:'소리',sp4v:'스피커 · 마이크',sp5:'연결',sp5v:'와이파이로 계속 새로워지는 콘텐츠팩',sp6:'전원',sp6v:'USB-C 충전 · 뒤판 배터리 칸',
 mkH:'한 대씩 만들어요',mk1:'그리고',mk1s:'오직 33대만을 위한 설계',mk2:'만들고',mk2s:'금형 없이 한 대씩, 손으로 다듬어요',mk3:'채우고',mk3s:'콘텐츠팩을 하나씩 장착해요',mk4:'보내요',mk4s:'동작 시험을 통과한 비스킷만',
 cheerT:'비스킷 응원하기',cheerN:'지금까지 <em id="cheerN">0</em>번의 응원',cheerB:'응원',
 render:'BEESKIT S1 렌더 이미지는 컨셉 이미지입니다. 실제 제품은 색상·질감·세부 형태가 다소 다를 수 있습니다.',
 tHome:'홈',tMsg:'메시지',tTheme:'테마곡',tMall:'몰',tAbout:'비스킷',
 sideH:'휴대폰에서 만나 보세요',sideP:'비스킷과 대화하고, 테마곡을 듣고,<br>굿즈를 고르는 메신저몰입니다.<br>휴대폰에서 열면 앱처럼 설치해<br>매일 만날 수 있어요.',qrCap:'카메라로 비추면 바로 열려요',
 /* JS */
 cats:['전체','로봇','의류','라이프','컬렉션'],gridEmpty:'위의 BEESKIT S1을 눌러 주세요',
 priceTBA:'가격 미정',soon:'판매 예정',s1Note:'오직 33대만 한 대씩 만들어요',s1Notify:'소식 알림 받기',didiCard:'AI 음성 비서 · 말로 몰을 움직여요',didiGo:'디디 부르기',notify:'출시 알림 받기',notified:'알림 신청 완료',notifyToast:'출시 소식을 가장 먼저 알려 드릴게요',
 today:'오늘',justNow:'방금',playFail:'재생을 시작하지 못했어요. 다시 눌러 주세요',photoSoon:'사진 보내기는 곧 열려요',
 songCard:'테마곡 · 2분 57초',listen:'▶ 지금 듣기',s1Card:'오직 33대 · 탁상 로봇',detail:'자세히 보기',mallCard:'공식 굿즈 7종',mallGo:'몰 둘러보기',
 holdVoice:'지금은 음성 통화 연결을 준비 중이에요.<br>비스킷이 곧 전화를 받을 수 있게 될 거예요.',holdVideo:'지금은 영상 통화 연결을 준비 중이에요.<br>비스킷이 곧 전화를 받을 수 있게 될 거예요.',hangup:'끊기',close:'닫기'
},
en:{
 title:'BEESKIT Messenger Mall',appName:'BEESKIT Mall',
 h1:'BEESKIT <span>Messenger Mall</span>',heroSub:'ORANZIE’s first robot · Only 33 made',btnMsg:'Send a message',btnTheme:'Play theme song',
 pfSub:'@beeskit · A little companion for your desk',st1:'Only 33',st2:'Desk robot',st3:'Theme song',st4:'AI voice assistant',
 secStory:'BEESKIT Stories',tapView:'Tap to view',ftTag:'THEME SONG',song:'Orange Ring',ftMeta:'BEESKIT · 2:57 · Watch the visualizer',seeAll:'See all ›',
 letterT:'A letter from BEESKIT',letterS:'BEESKIT’s story arrives in your messenger',
 msgs:'Messages',bot:'BEESKIT',lounge:'Orange Ring Lounge',loungeS:'A room for BEESKIT S1 owners · Coming soon',listNote:'Chats stay on this device only.',active:'Active now',
 q1:'Play your theme song',q1l:'Theme song',q2:'How many of you are there?',q2l:'How many?',q3:'Show me the goods',q3l:'Goods',q4:'Who is DiDi?',q4l:'DiDi',ph:'Message BEESKIT',
 vizT:'Watch the visualizer',vizS:'Vertical video · 2:57',cSong:'Song',cGenre:'Genre',cLen:'Length',cVoc:'Vocals',cSongV:'Orange Ring',cGenreV:'Europop',cLenV:'2:57',
 goodsN:'Official goods · 7',hpSub:'ORANZIE’s first robot',hpBtn:'See details ›',shipT:'Launch alerts',shipS:'Set an alert on the goods you like and be the first to hear when they launch.',
 ahDesc:'A little 20cm robot<br>that watches you with glowing eyes',
 sp1:'Height',sp1v:'200mm · about 220g',sp2:'Eye',sp2v:'Camera + orange LED ring',sp3:'Chest',sp3v:'Glowing crown and BEESKIT letters · code capsule slot',sp4:'Sound',sp4v:'Speaker · microphone',sp5:'Online',sp5v:'Content packs that keep updating over Wi-Fi',sp6:'Power',sp6v:'USB-C charging · battery bay in the back',
 mkH:'Made one at a time',mk1:'Design',mk1s:'Drawn for only 33',mk2:'Build',mk2s:'No molds, finished one by one by hand',mk3:'Fill',mk3s:'Content packs, loaded one by one',mk4:'Ship',mk4s:'Only units that pass every test',
 cheerT:'Cheer for BEESKIT',cheerN:'<em id="cheerN">0</em> cheers so far',cheerB:'Cheer',
 render:'BEESKIT S1 renders are concept images. The actual product may differ slightly in color, texture and details.',
 tHome:'Home',tMsg:'Messages',tTheme:'Theme',tMall:'Mall',tAbout:'BEESKIT',
 sideH:'Best on your phone',sideP:'Chat with BEESKIT, play its theme song<br>and pick its goods — all in one messenger.<br>Open it on your phone and install it<br>like an app to meet BEESKIT every day.',qrCap:'Point your camera to open',
 cats:['All','Robot','Apparel','Life','Collection'],gridEmpty:'Tap BEESKIT S1 above',
 priceTBA:'Price TBA',soon:'Coming soon',s1Note:'Only 33 are made, one at a time',s1Notify:'Get updates',didiCard:'AI voice assistant · Move around the mall by voice',didiGo:'Call DiDi',notify:'Notify me',notified:'You’re on the list',notifyToast:'We’ll let you know first when it launches',
 today:'Today',justNow:'Just now',playFail:'Couldn’t start playback. Please tap again.',photoSoon:'Sending photos is coming soon',
 songCard:'Theme song · 2:57',listen:'▶ Listen now',s1Card:'Only 33 · Desk robot',detail:'See details',mallCard:'7 official goods',mallGo:'Browse the mall',
 holdVoice:'Voice calls are being prepared.<br>BEESKIT will be able to pick up soon.',holdVideo:'Video calls are being prepared.<br>BEESKIT will be able to pick up soon.',hangup:'Hang up',close:'Close'
},
ja:{
 title:'BEESKIT メッセンジャーモール',appName:'ビスキットモール',
 h1:'BEESKIT <span>メッセンジャーモール</span>',heroSub:'ORANZIE初のロボット · わずか33台',btnMsg:'メッセージを送る',btnTheme:'テーマ曲を聴く',
 pfSub:'@beeskit · テーブルの上の小さな相棒',st1:'限定33台',st2:'卓上ロボット',st3:'テーマ曲',st4:'AI音声アシスタント',
 secStory:'ビスキット物語',tapView:'タップして見る',ftTag:'テーマ曲',song:'オレンジリング',ftMeta:'BEESKIT · 2分57秒 · ビジュアライザー',seeAll:'すべて見る ›',
 letterT:'ビスキットからの手紙',letterS:'ビスキットが用意した物語がメッセンジャーに届きます',
 msgs:'メッセージ',bot:'ビスキット',lounge:'オレンジリング・ラウンジ',loungeS:'ビスキットS1オーナーのトークルーム · 準備中',listNote:'トークはこの端末にだけ残ります。',active:'オンライン',
 q1:'テーマ曲聴かせて',q1l:'テーマ曲',q2:'ビスキットは何台あるの?',q2l:'何台?',q3:'グッズ見せて',q3l:'グッズ',q4:'ディディって誰?',q4l:'ディディ',ph:'ビスキットにメッセージ',
 vizT:'ビジュアライザーを見る',vizS:'縦動画 · 2分57秒',cSong:'曲',cGenre:'ジャンル',cLen:'長さ',cVoc:'歌',cSongV:'オレンジリング (Orange Ring)',cGenreV:'ユーロポップ',cLenV:'2分57秒',
 goodsN:'公式グッズ · 7',hpSub:'ORANZIE初のロボット',hpBtn:'詳しく見る ›',shipT:'発売のお知らせ',shipS:'気になるグッズにお知らせを設定すると、発売情報をいち早くお届けします。',
 ahDesc:'テーブルの上で光る目であなたを見つめる<br>高さ20cmの小さなロボット',
 sp1:'高さ',sp1v:'200mm · 約220g',sp2:'目',sp2v:'カメラ + オレンジLEDリング',sp3:'胸',sp3v:'光る王冠とBEESKITの文字 · コードカプセル',sp4:'音',sp4v:'スピーカー · マイク',sp5:'接続',sp5v:'Wi-Fiで更新され続けるコンテンツパック',sp6:'電源',sp6v:'USB-C充電 · 背面バッテリー',
 mkH:'一台ずつ作っています',mk1:'描く',mk1s:'33台のためだけの設計',mk2:'作る',mk2s:'金型を使わず、一台ずつ手で仕上げます',mk3:'満たす',mk3s:'コンテンツパックを一つずつ搭載',mk4:'届ける',mk4s:'動作テストに合格したビスキットだけ',
 cheerT:'ビスキットを応援',cheerN:'これまでの応援 <em id="cheerN">0</em> 回',cheerB:'応援',
 render:'BEESKIT S1のレンダー画像はコンセプトイメージです。実際の製品は色・質感・細部が多少異なる場合があります。',
 tHome:'ホーム',tMsg:'メッセージ',tTheme:'テーマ曲',tMall:'モール',tAbout:'ビスキット',
 sideH:'スマホで会いましょう',sideP:'ビスキットとトークして、テーマ曲を聴いて、<br>グッズを選べるメッセンジャーモールです。<br>スマホで開けばアプリのように追加して<br>毎日会えます。',qrCap:'カメラをかざすとすぐ開きます',
 cats:['すべて','ロボット','アパレル','ライフ','コレクション'],gridEmpty:'上のBEESKIT S1をタップしてください',
 priceTBA:'価格未定',soon:'販売予定',s1Note:'わずか33台だけ、一台ずつ作っています',s1Notify:'お知らせを受け取る',didiCard:'AI音声アシスタント · 声でモールを操作',didiGo:'ディディを呼ぶ',notify:'発売のお知らせを受け取る',notified:'お知らせ登録済み',notifyToast:'発売情報をいち早くお知らせします',
 today:'今日',justNow:'たった今',playFail:'再生できませんでした。もう一度タップしてください',photoSoon:'写真の送信はもうすぐ使えます',
 songCard:'テーマ曲 · 2分57秒',listen:'▶ 今すぐ聴く',s1Card:'限定33台 · 卓上ロボット',detail:'詳しく見る',mallCard:'公式グッズ7種',mallGo:'モールを見る',
 holdVoice:'音声通話は準備中です。<br>ビスキットがもうすぐ電話に出られるようになります。',holdVideo:'ビデオ通話は準備中です。<br>ビスキットがもうすぐ電話に出られるようになります。',hangup:'切る',close:'閉じる'
}};
window.LANG=LANG;
window.L=function(k){var d=T[LANG];return d[k]!==undefined?d[k]:T.ko[k]};
document.title=window.L('title');
if(LANG!=='ko'){
  var mf=document.querySelector('link[rel=manifest]');if(mf)mf.href='/manifest-'+LANG+'.webmanifest?v=3';
  var am=document.querySelector('meta[name=apple-mobile-web-app-title]');if(am)am.content=window.L('appName');
  var an=document.querySelector('meta[name=application-name]');if(an)an.content=window.L('appName');
}
})();
