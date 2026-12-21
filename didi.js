/* BEESKIT 메신저몰 · 디디(DiDi) AI 음성 비서 · Vol3 (구체: 왕관 · 골드 구체의 움직임 · 말할 때 눌렸다 펴짐)
 * 브랜드톡 2.0 디디(bt2-1.9.3)의 최신 규칙을 그대로 옮겼습니다.
 *  - 말이 없어도 2분 동안 계속 듣기(인식 실패·오류·화면 이동과 상관없이 지킴이가 다시 듣기를 붙임)
 *  - 소리는 "읽어줘·말해줘·들려줘"처럼 직접 부탁할 때만 냄. 그 밖에는 글로만 보여 줌
 *  - 앞뒤에 다른 말이 섞여도 핵심어로 알아듣기(띄어쓰기·말끝·군말을 떼고 한 번 더 맞춰 봄)
 *  - "화면 위로 올려줘"는 스크롤, 다 올라가면 "다 올라갔어요", 이미 맨 위면 "이미 맨 위예요"
 *  - "디디 화면 위로 올려줘·크게"는 작은 디디 → 큰 음성 화면
 *  - 기기에 들어 있는 목소리 중 사람에 가장 가까운 것을 골라 문장마다 쉬어 가며 읽기(추가 비용 없음)
 *  - 몰 전용: 서버·AI를 부르지 않고 이 파일 안의 사전으로만 답함(비용 0원)
 *  - 테마곡·비주얼라이저가 소리를 내는 동안에는 노랫소리를 명령으로 잘못 듣지 않도록 듣기를 쉬고,
 *    끝나면 다시 2분 동안 듣습니다(그 사이에도 마이크 버튼을 누르면 바로 들음)
 */
(function () {
  'use strict';
  var APP = window.BKAPP; if (!APP) return;
  var LANG = window.LANG || 'ko';
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- 화면 문구 ---------- */
  var UI = {
    ko: {
      name: '디디', sub: 'AI 음성 비서',
      stListening: '듣고 있어요', stThinking: '찾아보는 중이에요', stSpeaking: '말하는 중이에요',
      stIdle: '가운데 버튼을 누르고 말씀해 주세요', stIdleMini: '눌러서 말하기', stMusic: '노래 듣는 중 · 눌러서 말하기',
      noSR: '이 브라우저에서는 음성 입력이 지원되지 않아요. 휴대폰의 크롬이나 사파리에서 열어 주세요.',
      micDenied: '마이크 사용을 허용해 주세요. 브라우저 주소창의 설정에서 바꿀 수 있어요.',
      noSpeech: '말소리가 들리지 않았어요.',
      cmdDone: '알겠어요', cmdNone: '더 돌아갈 화면이 없어요', cmdCancel: '알겠어요, 그대로 둘게요', cmdEdge: '더 넘길 곳이 없어요',
      askClose: '화면을 닫을까요?', askBack: '이전 화면으로 갈까요?',
      cmdAtTop: '이미 맨 위예요', cmdAtBottom: '이미 맨 아래예요', cmdReachedTop: '다 올라갔어요', cmdReachedBottom: '다 내려갔어요',
      itemEnd: '마지막 항목이에요', itemStart: '첫 번째 항목이에요',
      play: '오렌지링을 틀었어요', pause: '노래를 멈췄어요', noMusic: '지금 나오는 노래가 없어요',
      cheer: '비스킷을 응원했어요', mute: '소리 끄기', unmute: '소리 켜기',
      open: '디디 AI 음성 비서 열기', big: '디디 크게 보기', end: '디디 끝내기', again: '다시 듣기', talk: '말하기', close: '음성 대화 끝내기'
    },
    en: {
      name: 'DiDi', sub: 'AI voice assistant',
      stListening: 'Listening', stThinking: 'Looking it up', stSpeaking: 'Speaking',
      stIdle: 'Tap the center button and speak', stIdleMini: 'Tap to talk', stMusic: 'Song playing · Tap to talk',
      noSR: 'Voice input isn’t supported in this browser. Please open it in Chrome or Safari on your phone.',
      micDenied: 'Please allow the microphone. You can change it in your browser’s address bar settings.',
      noSpeech: 'I didn’t hear anything.',
      cmdDone: 'Got it', cmdNone: 'There’s no screen to go back to', cmdCancel: 'Okay, I’ll leave it', cmdEdge: 'Nothing more that way',
      askClose: 'Close this screen?', askBack: 'Go back to the previous screen?',
      cmdAtTop: 'Already at the top', cmdAtBottom: 'Already at the bottom', cmdReachedTop: 'All the way up', cmdReachedBottom: 'All the way down',
      itemEnd: 'That’s the last one', itemStart: 'That’s the first one',
      play: 'Playing Orange Ring', pause: 'Paused the song', noMusic: 'No song is playing',
      cheer: 'Cheered for BEESKIT', mute: 'Sound off', unmute: 'Sound on',
      open: 'Open DiDi, the AI voice assistant', big: 'Show DiDi full screen', end: 'End DiDi', again: 'Listen again', talk: 'Talk', close: 'End voice chat'
    },
    ja: {
      name: 'ディディ', sub: 'AI音声アシスタント',
      stListening: '聞いています', stThinking: '確認しています', stSpeaking: 'お話ししています',
      stIdle: '中央のボタンを押して話しかけてください', stIdleMini: 'タップして話す', stMusic: '曲を再生中 · タップして話す',
      noSR: 'このブラウザでは音声入力に対応していません。スマートフォンのChromeかSafariで開いてください。',
      micDenied: 'マイクの使用を許可してください。ブラウザのアドレスバーの設定から変更できます。',
      noSpeech: '声が聞き取れませんでした。',
      cmdDone: 'わかりました', cmdNone: 'これ以上戻れる画面がありません', cmdCancel: 'わかりました、そのままにします', cmdEdge: 'これ以上ありません',
      askClose: '画面を閉じますか？', askBack: '前の画面に戻りますか？',
      cmdAtTop: 'すでに一番上です', cmdAtBottom: 'すでに一番下です', cmdReachedTop: '一番上まで戻りました', cmdReachedBottom: '一番下まで来ました',
      itemEnd: '最後の項目です', itemStart: '最初の項目です',
      play: 'オレンジリングを再生しました', pause: '曲を止めました', noMusic: '再生中の曲はありません',
      cheer: 'ビスキットを応援しました', mute: '音を消す', unmute: '音を出す',
      open: 'ディディ AI音声アシスタントを開く', big: 'ディディを大きく表示', end: 'ディディを終了', again: 'もう一度聞く', talk: '話す', close: '音声会話を終了'
    }
  };
  var U = UI[LANG] || UI.ko;
  function t(k) { return U[k] != null ? U[k] : (UI.ko[k] || k); }

  /* ---------- 디디 사전: 몰에서 알아듣는 말 (언어별) ----------
   * nav = 화면 열기, ctl = 화면 조작, weak = 애매해서 한 번 되묻는 말, yes/no = 되물음 대답,
   * ask = 질문이라 조작으로 보지 않는 말, endings/fillers = 떼어 내는 말끝·군말,
   * item = 이야기·상품 창 안에서 다음·이전·N번째, music = 테마곡 조작, qa = 글로 답하는 질문 */
  var LEX = {
    ko: {
      navVerb: '(열어|보여|띄워|켜\\s?줘|가\\s?줘|가기|이동|들어가|보고\\s?싶|살펴|봐야|보러)',
      stop: '(그만\\s?할게|그만해|대화\\s?끝|음성\\s?끝|디디\\s?끝|종료해|끝낼게)',
      ctl: {
        repeat: '(다시말|다시한번|다시읽|다시들려|한번더|뭐라고|못들었|안들렸|못알아들|^다시$)',
        unmute: '(소리켜|소리다시켜|소리살려|음성켜|볼륨켜|음소거해제|음소거풀|소리들려|소리크게|소리올려|소리키워|볼륨올려|볼륨크게|볼륨키워)',
        mute: '(소리꺼|소리끄|소리없이|소리줄|음소거|조용히|말하지마|말그만|읽지마)',
        expand: '(디디|띠띠|디지|티디|didi|dd|음성비서|ai비서|비서|음성창|음성화면|대화창|큰화면).*(위로|위에|올려|올리|올라|크게|키워|펼쳐|펴|열어|띄워|보여|불러|켜|돌아|다시|전체)|(크게보여|크게해|크게키워|크게열|크게띄워|화면키워|창키워|펼쳐줘|펼쳐|전체화면으로)',
        top: '(맨위|맨윗|제일위|꼭대기|처음으로올|맨처음으로|위끝)',
        bottom: '(맨아래|맨밑|제일아래|제일밑|끝까지|마지막까지|맨끝|아래끝)',
        prevTab: '(이전탭|왼쪽탭|앞탭|전탭|왼쪽으로|앞으로넘|이전거|이전꺼)',
        nextTab: '(다음탭|오른쪽탭|옆탭|다음거|다음꺼|오른쪽으로|넘겨|다음장|^다음$|^다음으로$)',
        up: '(위로|올려|올리|올라가|스크롤업|위쪽|위에)',
        down: '(아래로|내려|내리|밑으로|아래쪽|스크롤|더보여|더보기|더봐)',
        home: '(홈으로|홈화면|홈가|홈에|홈버튼|^홈$|메인|매인|처음화면|첫화면|처음으로|시작화면)',
        back: '(뒤로|디로|뒤루|이전화면|이전으로|이전페이지|이전단계|돌아가|돌아와|되돌|전화면|전단계|아까화면|백해|^뒤$|^이전$)',
        close: '(닫|다끼|다치|닺|치워|없애|나가기|나가줘|창꺼|화면꺼|창내려|그만볼|안볼래|접어)'
      },
      weak: { close: '(^꺼$|^끄기$|^끝$)', back: '(^아까$|^전$|^전거$)' },
      yes: '(^네|^예$|^예스|^응|^어$|^엉$|그래|좋아|맞아|해줘|그렇게|오케이|^ok)',
      no: '(아니|됐어|괜찮아|하지마|싫어|취소)',
      ask: '(어떻게|방법|언제|왜|뭐야|뭐예요|뭔가요|뭐있|뭐가있|무엇|몇|얼마|있나요|있어요\\?|가능해\\?|되나요|누구|어디서|알려)',
      endings: '(주시겠어요|주실래요|주세요|주실수있|줄수있어|줄래요|줄래|줘봐|줘요|줘|해봐|해라|하자|할게|할래|해요|해|좀|요|부탁해요|부탁해|부탁드려요|부탁드립니다|부탁|디디야|디디|야)$',
      fillers: '(좀|조금|제발|한번만|이거|그거|저거|여기|지금|빨리)',
      item: {
        next: '(다음|그다음|넥스트|next)',
        prev: '(이전거|이전꺼|이전이야기|이전상품|앞에거|앞에꺼|앞거|앞꺼|앞의|전거|전꺼|바로앞|하나앞|이전)',
        last: '(마지막|맨끝|맨마지막)',
        open: '(세부|자세히|자세한|내용|펼쳐|열어|읽어|보여|들려|이야기|에피소드|상품|항목|거|꺼|것)',
        ord: ['(첫번째|첫째|첫이야기|첫거|처음거|1번)', '(두번째|둘째|2번)', '(세번째|셋째|3번)', '(네번째|넷째|4번)', '(다섯번째|다섯째|5번)', '(여섯번째|여섯째|6번)', '(일곱번째|일곱째|7번)', '(여덟번째|여덟째|8번)', '(아홉번째|아홉째|9번)', '(열번째|10번)'],
        read: '(읽어|읽어줘|읽어봐|읽어달|들려|낭독|소리내|소리로|음성으로|말로|말해)'
      },
      music: {
        song: '(노래|테마곡|테마송|오렌지링|음악|곡|bgm)',
        play: '(틀어|재생|들려|켜|플레이|불러줘|듣고싶|들을래|다시틀)',
        pause: '(멈춰|멈추|정지|일시정지|스톱|stop|꺼|끄|그만|중지|잠깐)',
        fwd: '(10초|십초)?(앞으로감|앞으로넘|빨리감|건너뛰)',
        rew: '(10초|십초)(뒤로|전으로)|되감|뒤로감',
        viz: '(비주얼라이저|비쥬얼라이저|뮤직비디오|뮤비|영상)'
      },
      nav: [
        ['product:s1', ['비스킷s1', 's1본체', '로봇본체']], ['product:hat', ['모자', '트러커', '캡모자']], ['product:lamp', ['무드등', '램프', '조명']],
        ['product:hood', ['후드티', '후드']], ['product:mug', ['머그']], ['product:tumbler', ['텀블러']], ['product:bank', ['보조배터리']],
        ['room', ['비스킷이랑대화', '비스킷과대화', '비스킷한테', '비스킷에게', '대화방', '채팅방', '메시지보내', '메세지보내', '말걸']],
        ['viz', ['비주얼라이저', '비쥬얼라이저', '뮤직비디오', '뮤비']],
        ['stories', ['이야기', '스토리', '에피소드']], ['cheer', ['응원']],
        ['tab:msg', ['메시지', '메세지', '메신저', '대화목록', '채팅목록']],
        ['tab:theme', ['테마곡', '테마송', '오렌지링', '노래화면', '음악화면']],
        ['tab:mall', ['비스킷몰', '굿즈', '상품', '쇼핑', '스토어', '몰']],
        ['tab:about', ['비스킷소개', '비스킷프로필', '비스킷화면', '비스킷탭', '프로필', '사양', '스펙']],
        ['tab:home', ['홈', '메인', '처음화면', '첫화면']]
      ],
      qa: [
        ['who', '(디디|띠띠|didi).*(누구|뭐|뭔|소개|정체)|(누구야|누구세요|넌누구|너는누구|당신은누구)'],
        ['help', '(뭐할수|뭘할수|무엇을할수|할수있는|도와줄|사용법|쓰는법|명령|어떻게써|어떻게말)'],
        ['mallwhat', '(비스킷몰|메신저몰|이몰|여기).*(뭐|뭔|어떤|소개|무슨)'],
        ['count', '(몇대|몇개|33|한정|대수|얼마나만들)'],
        ['spec', '(크기|높이|무게|사양|스펙|배터리|충전|카메라|눈은|마이크|스피커|와이파이|콘텐츠팩)'],
        ['price', '(가격|얼마|살수|사려면|구입|구매|주문|결제|언제팔|판매)'],
        ['goods', '(굿즈|상품).*(뭐|뭔|어떤|종류|있)'],
        ['song', '(노래|테마곡|오렌지링|곡).*(뭐|뭔|어떤|장르|길이|몇분|누가|제목)'],
        ['beeskit', '(비스킷|beeskit|로봇).*(뭐|뭔|누구|소개|어떤|정체)'],
        ['lounge', '(라운지|오렌지링라운지|주인들대화)'],
        ['chat', '(대화|메시지|기록).*(저장|남아|지워|어디)'],
        ['install', '(설치|앱으로|홈화면에추가|바탕화면|앱처럼)'],
        ['hi', '(^안녕|^하이|반가워|반갑)'],
        ['thx', '(고마워|고마워요|감사|땡큐|최고|귀여)']
      ]
    },
    en: {
      navVerb: '\\b(open|show|go to|take me|bring up|pull up|display|navigate|view|i want to (see|check|look))\\b',
      stop: '\\b(that\'s all|that is all|goodbye|bye|end (the )?(chat|voice|conversation)|stop listening)\\b',
      ctl: {
        repeat: '\\b(repeat|say (that|it) again|pardon|what did you say|come again|one more time|didn\'t catch)\\b|^again$',
        unmute: '\\b(unmute|sound on|turn (the )?sound (back )?on|voice on|volume up|louder)\\b',
        mute: '\\b(mute|be quiet|sound off|turn (the )?sound off|silence|stop talking|voice off)\\b',
        expand: '\\b(didi|assistant|voice (screen|panel|window))\\b.*\\b(up|bigger|expand|open|full|back|large)\\b|\\b(expand|full ?screen|make it bigger|bigger screen|enlarge)\\b',
        top: '\\b(to the top|scroll to (the )?top|top of (the )?page|all the way up)\\b|^top$',
        bottom: '\\b(to the bottom|scroll to (the )?bottom|bottom of (the )?page|all the way down)\\b|^bottom$',
        prevTab: '\\b(previous (tab|one)|last tab)\\b|^previous$',
        nextTab: '\\b(next (tab|one))\\b|^next$',
        up: '\\b(scroll up|go up|move up|page up)\\b|^up$',
        down: '\\b(scroll( down)?|go down|move down|page down|show (me )?more|more please)\\b|^down$',
        home: '\\b(go home|go to (the )?home|home ?(screen|page)|main (screen|page|menu)|start screen|back to (the )?(start|home|main))\\b|^(the )?home$',
        back: '^(please )?(go |move )?back( please)?$|\\b(go back|back up|take me back|previous (screen|page))\\b',
        close: '^(please )?(close|dismiss|exit|hide)( (it|this|that|the (page|sheet|window|screen|panel)))?( please| now)?$|\\b(close|dismiss) (this|it|that|the (page|sheet|window|screen|panel))\\b'
      },
      weak: { close: '^(off|done)$', back: '^(before|earlier)$' },
      yes: '^(yes|yeah|yep|sure|ok|okay|please|do it|go ahead)\\b',
      no: '^(no|nope|cancel|never ?mind|don\'t)\\b',
      ask: '^(how|what|when|why|where|who)\\b',
      endings: '', fillers: '',
      item: {
        next: '\\b(next)\\b', prev: '\\b(previous|prev|the one before)\\b', last: '\\b(last|final)\\b',
        open: '\\b(open|show|story|episode|item|one|details?|read)\\b',
        ord: ['\\b(first|1st|number one)\\b', '\\b(second|2nd|number two)\\b', '\\b(third|3rd|number three)\\b', '\\b(fourth|4th|number four)\\b', '\\b(fifth|5th|number five)\\b', '\\b(sixth|6th|number six)\\b', '\\b(seventh|7th|number seven)\\b', '\\b(eighth|8th|number eight)\\b', '\\b(ninth|9th|number nine)\\b', '\\b(tenth|10th|number ten)\\b'],
        read: '\\b(read|say it|out loud|aloud|speak it)\\b|\\btell me out loud\\b'
      },
      music: {
        song: '\\b(song|music|theme|orange ring|track|tune)\\b',
        play: '\\b(play|start|put on|turn on|listen)\\b',
        pause: '\\b(pause|stop|turn off|halt)\\b',
        fwd: '\\b(skip|fast forward|forward)\\b',
        rew: '\\b(rewind|go back 10|back 10)\\b',
        viz: '\\b(visuali[sz]er|music video|video)\\b'
      },
      nav: [
        ['product:s1', ['beeskit s1', 'the robot']], ['product:hat', ['cap', 'hat']], ['product:lamp', ['mood light', 'lamp']],
        ['product:hood', ['hoodie']], ['product:mug', ['mug']], ['product:tumbler', ['tumbler']], ['product:bank', ['power bank']],
        ['room', ['chat with beeskit', 'talk to beeskit', 'message beeskit', 'chat room', 'send a message']],
        ['viz', ['visualizer', 'visualiser', 'music video']],
        ['stories', ['stories', 'story', 'episodes']], ['cheer', ['cheer']],
        ['tab:msg', ['messages', 'messenger', 'inbox']],
        ['tab:theme', ['theme song', 'orange ring', 'music']],
        ['tab:mall', ['mall', 'goods', 'shop', 'store', 'merch']],
        ['tab:about', ['profile', 'about beeskit', 'specs', 'spec']],
        ['tab:home', ['home', 'main']]
      ],
      qa: [
        ['who', '\\b(who are you|what are you|who is didi|what is didi|about didi|didi)\\b'],
        ['help', '\\b(what can you do|how do i use|help|commands|what can i say)\\b'],
        ['mallwhat', '\\b(this mall|messenger mall|beeskit mall)\\b'],
        ['count', '\\b(how many|limited|33)\\b'],
        ['spec', '\\b(size|height|tall|weight|heavy|battery|charge|camera|eyes|microphone|speaker|wi-?fi|content pack)\\b'],
        ['price', '\\b(price|cost|how much|buy|order|purchase|on sale)\\b'],
        ['goods', '\\b(goods|merch|products)\\b'],
        ['song', '\\b(song|theme|orange ring)\\b'],
        ['beeskit', '\\b(beeskit|the robot)\\b'],
        ['lounge', '\\b(lounge)\\b'],
        ['chat', '\\b(chat|messages?) (saved|stored|history)\\b'],
        ['install', '\\b(install|home screen|as an app)\\b'],
        ['hi', '^(hi|hello|hey)\\b'],
        ['thx', '\\b(thanks|thank you|love you|cute|awesome)\\b']
      ]
    },
    ja: {
      navVerb: '(開いて|開け|ひらいて|見せて|みせて|表示|移動|行きたい|見たい|確認したい|出して)',
      stop: '(終わり|終了|おわり|もういい|やめて)',
      ctl: {
        repeat: '(もう一度|もう一回|もういっかい|繰り返|聞こえな|なんて言|もう一遍)',
        unmute: '(音を出|音声オン|ミュート解除|音をつけ|音を戻|音を大きく|音量を上げ|ボリュームを上げ)',
        mute: '(音を消|ミュート|音声オフ|静かに|しゃべらないで|読まないで)',
        expand: '(ディディ|DiDi|音声アシスタント|アシスタント|音声画面|会話画面).*(上|大きく|開いて|開け|出して|表示|戻して|広げ)|(大きくして|大きく表示|全画面|画面を広げ)',
        top: '(一番上|いちばん上|先頭|最初まで)',
        bottom: '(一番下|いちばん下|最後まで|最後へ|末尾)',
        prevTab: '(前のタブ|左のタブ|前へ)',
        nextTab: '(次のタブ|右のタブ|次へ|つぎへ|^次$|^つぎ$)',
        up: '(上へ|上に|上げ|上の方|スクロールアップ)',
        down: '(下へ|下に|下げ|下の方|スクロール|もっと見)',
        home: '(ホーム|メイン|最初の画面|はじめの画面|トップに戻|トップページ|トップ画面)',
        back: '(戻|もど|前の画面|ひとつ前|一つ前|バック)',
        close: '(閉じ|とじ|閉め|しめて|消して|しまって|画面を消)'
      },
      weak: { close: '(^終わり$|^消$)', back: '(^前$)' },
      yes: '(^はい|^うん|^ええ|お願い|そう|オーケー|^ok)',
      no: '(いいえ|いや|大丈夫|やめ|キャンセル)',
      ask: '(どうやって|方法|ですか|ますか|何台|何時|なぜ|いつ|いくら|誰|何)',
      endings: '(してください|ください|してくれる|してくれ|して|お願いします|お願い|ちょうだい|ね|よ)$',
      fillers: '(ちょっと|これ|それ|今すぐ|早く)',
      item: {
        next: '(次|つぎ|ネクスト)', prev: '(前の|ひとつ前|一つ前|前に戻)', last: '(最後)',
        open: '(詳しく|詳細|開いて|開け|読んで|内容|見せて|お話|エピソード|商品|項目)',
        ord: ['(1番|一番目|1つ目|一つ目|最初)', '(2番|二番目|2つ目|二つ目)', '(3番|三番目|3つ目|三つ目)', '(4番|四番目|4つ目|四つ目)', '(5番|五番目|5つ目|五つ目)', '(6番|六番目|6つ目|六つ目)', '(7番|七番目|7つ目|七つ目)', '(8番|八番目|8つ目|八つ目)', '(9番|九番目|9つ目|九つ目)', '(10番|十番目)'],
        read: '(読んで|読み上げ|読んでくだ|声で|言って|聞かせて)'
      },
      music: {
        song: '(歌|曲|テーマ曲|オレンジリング|音楽)',
        play: '(流して|かけて|再生|聴かせて|聞かせて|つけて|プレイ)',
        pause: '(止めて|とめて|停止|一時停止|ストップ|消して|やめて)',
        fwd: '(早送り|スキップ|10秒進)',
        rew: '(巻き戻|10秒戻)',
        viz: '(ビジュアライザー|ミュージックビデオ|映像|動画)'
      },
      nav: [
        ['product:s1', ['ビスキットs1', 'beeskits1', 'ロボット本体']], ['product:hat', ['キャップ', '帽子']], ['product:lamp', ['ムードライト', 'ライト', 'ランプ']],
        ['product:hood', ['パーカー']], ['product:mug', ['マグ']], ['product:tumbler', ['タンブラー']], ['product:bank', ['モバイルバッテリー']],
        ['room', ['ビスキットと話', 'ビスキットとトーク', 'トークルーム', 'メッセージを送']],
        ['viz', ['ビジュアライザー', 'ミュージックビデオ']],
        ['stories', ['お話', 'ストーリー', 'エピソード']], ['cheer', ['応援']],
        ['tab:msg', ['メッセージ', 'メッセンジャー', 'トーク一覧']],
        ['tab:theme', ['テーマ曲', 'オレンジリング', '音楽']],
        ['tab:mall', ['モール', 'グッズ', '商品', 'ショップ']],
        ['tab:about', ['プロフィール', 'ビスキット紹介', 'スペック', '仕様']],
        ['tab:home', ['ホーム', 'メイン']]
      ],
      qa: [
        ['who', '(ディディ|didi).*(誰|何|なに|紹介)|(あなたは誰|君は誰|だれ)'],
        ['help', '(何ができる|なにができる|使い方|どう話|コマンド)'],
        ['mallwhat', '(このモール|メッセンジャーモール|ビスキットモール).*(何|なに|どんな)'],
        ['count', '(何台|33|限定)'],
        ['spec', '(大きさ|高さ|重さ|仕様|スペック|バッテリー|充電|カメラ|マイク|スピーカー|wifi|コンテンツパック)'],
        ['price', '(値段|価格|いくら|買|購入|注文|販売)'],
        ['goods', '(グッズ|商品).*(何|なに|どんな|ある)'],
        ['song', '(歌|曲|テーマ曲|オレンジリング).*(何|なに|どんな|ジャンル|長さ|誰)'],
        ['beeskit', '(ビスキット|beeskit|ロボット).*(何|なに|誰|紹介|どんな)'],
        ['lounge', '(ラウンジ)'],
        ['chat', '(トーク|メッセージ|履歴).*(保存|残|消|どこ)'],
        ['install', '(インストール|ホーム画面に追加|アプリとして)'],
        ['hi', '(^こんにちは|^こんばんは|^おはよう|はじめまして)'],
        ['thx', '(ありがと|好き|かわいい|最高)']
      ]
    }
  };
  var LX = LEX[LANG] || LEX.ko;

  /* 글로 답하는 말 (몰 화면에 실제로 있는 내용만) */
  var ANS = {
    ko: {
      who: '저는 비스킷몰의 AI 음성 비서 디디예요. 말로 화면을 열고, 테마곡을 틀고, 굿즈와 비스킷 이야기를 보여 드려요.',
      help: '이렇게 말해 보세요. "테마곡 틀어줘", "굿즈 보여줘", "모자 보여줘", "비스킷 이야기 열어줘", "다음", "비스킷이랑 대화하고 싶어", "아래로", "뒤로", "홈으로". 내용을 소리로 들으시려면 "읽어줘"라고 해 주세요.',
      mallwhat: '비스킷몰은 비스킷과 메시지를 나누고, 테마곡 오렌지링을 듣고, 비스킷 S1과 굿즈를 만나는 메신저몰이에요.',
      count: '비스킷 S1은 오직 33대만, 한 대씩 만들어요.',
      spec: '비스킷 S1은 높이 200mm · 약 220g의 탁상 로봇이에요. 눈에는 카메라와 오렌지 LED 링, 가슴에는 왕관과 BEESKIT 빛 글자가 있고, 스피커와 마이크, 와이파이로 새로워지는 콘텐츠팩, USB-C 충전과 뒤판 배터리 칸을 갖췄어요.',
      price: '가격과 판매 일정은 정해지면 몰에서 안내해 드릴게요. 마음에 드는 상품에 알림을 걸어 두시면 가장 먼저 알려 드려요.',
      goods: '공식 굿즈는 모자, 무드등, 후드티, 머그컵, 보조배터리, 텀블러예요. 곧 판매를 시작하고, 상품마다 출시 알림을 걸어 둘 수 있어요.',
      song: '비스킷의 테마곡은 오렌지링(Orange Ring)이에요. 유로팝이고 길이는 2분 57초, 노래는 BEESKIT이 불러요. "테마곡 틀어줘"라고 하시면 바로 틀어 드려요.',
      beeskit: '비스킷(BEESKIT S1)은 오렌지의 첫 번째 로봇이에요. 테이블 위에서 빛나는 눈으로 바라보는 높이 20cm의 작은 로봇이고, 오직 33대만 만들어요.',
      lounge: '오렌지링 라운지는 비스킷 S1 주인들의 대화방으로, 지금 준비 중이에요.',
      chat: '비스킷과 나눈 대화는 이 기기에만 남아요.',
      install: '휴대폰 브라우저 메뉴에서 "홈 화면에 추가"를 누르면 비스킷몰을 앱처럼 쓸 수 있어요.',
      hi: '안녕하세요! 디디예요. 무엇을 도와드릴까요?',
      thx: '저도 고마워요! 또 필요한 게 있으면 말씀해 주세요.',
      def: '아직 배우는 중이라 잘 모르겠어요. "테마곡 틀어줘", "굿즈 보여줘", "비스킷은 몇 대야?"처럼 말해 보세요.'
    },
    en: {
      who: 'I’m DiDi, the AI voice assistant of the BEESKIT mall. I open screens, play the theme song, and show you the goods and BEESKIT’s stories — just by voice.',
      help: 'Try saying: “Play the theme song”, “Show the goods”, “Show the cap”, “Open the stories”, “Next”, “Chat with BEESKIT”, “Scroll down”, “Go back”, “Go home”. Say “read it” if you want me to read something out loud.',
      mallwhat: 'The BEESKIT messenger mall is where you chat with BEESKIT, listen to the theme song Orange Ring, and meet BEESKIT S1 and its goods.',
      count: 'Only 33 BEESKIT S1 units are made, one at a time.',
      spec: 'BEESKIT S1 is a 200mm, about 220g desk robot. Its eyes have a camera and an orange LED ring, its chest a crown and glowing BEESKIT letters, plus a speaker and microphone, Wi-Fi content packs, USB-C charging and a rear battery bay.',
      price: 'Prices and sale dates will be announced in the mall. Set an alert on the items you like and you’ll hear first.',
      goods: 'The official goods are a cap, mood light, hoodie, mug, power bank and tumbler. They go on sale soon, and you can set a launch alert for each.',
      song: 'BEESKIT’s theme song is Orange Ring — Europop, 2 minutes 57 seconds, sung by BEESKIT. Say “play the theme song” and I’ll put it on.',
      beeskit: 'BEESKIT S1 is ORANZIE’s first robot — a 20cm desk robot that watches you with glowing eyes. Only 33 are made.',
      lounge: 'The Orange Ring Lounge is a chat room for BEESKIT S1 owners. It’s coming soon.',
      chat: 'Your chats with BEESKIT stay only on this device.',
      install: 'Tap “Add to Home Screen” in your phone browser’s menu to use the BEESKIT mall like an app.',
      hi: 'Hi! I’m DiDi. How can I help?',
      thx: 'Thank you too! Just ask if you need anything.',
      def: 'I’m still learning, so I didn’t get that. Try “Play the theme song”, “Show the goods” or “How many BEESKITs are there?”.'
    },
    ja: {
      who: 'わたしはビスキットモールのAI音声アシスタント、ディディです。声で画面を開いたり、テーマ曲を流したり、グッズやビスキットのお話を見せたりします。',
      help: 'こう話しかけてみてください。「テーマ曲を流して」「グッズを見せて」「キャップを見せて」「お話を開いて」「次」「ビスキットと話したい」「下へ」「戻って」「ホームへ」。声で聞きたいときは「読んで」と言ってください。',
      mallwhat: 'ビスキットモールは、ビスキットとメッセージを交わし、テーマ曲オレンジリングを聴き、ビスキットS1とグッズに出会えるメッセンジャーモールです。',
      count: 'ビスキットS1はわずか33台だけ、一台ずつ作っています。',
      spec: 'ビスキットS1は高さ200mm・約220gの卓上ロボットです。目にはカメラとオレンジのLEDリング、胸には王冠とBEESKITの光る文字があり、スピーカーとマイク、Wi-Fiで新しくなるコンテンツパック、USB-C充電と背面のバッテリー室を備えています。',
      price: '価格と販売時期は決まりしだいモールでお知らせします。気になる商品にお知らせを登録しておくと、いちばんにお伝えします。',
      goods: '公式グッズはキャップ、ムードライト、パーカー、マグ、モバイルバッテリー、タンブラーです。まもなく販売を始め、商品ごとに発売のお知らせを登録できます。',
      song: 'ビスキットのテーマ曲はオレンジリング(Orange Ring)です。ユーロポップで長さは2分57秒、歌うのはBEESKITです。「テーマ曲を流して」と言えばすぐに流します。',
      beeskit: 'ビスキット(BEESKIT S1)はORANZIE初のロボットです。テーブルの上で光る目で見つめる高さ20cmの小さなロボットで、わずか33台だけ作っています。',
      lounge: 'オレンジリング ラウンジはビスキットS1オーナーのトークルームで、いま準備中です。',
      chat: 'ビスキットとのトークはこの端末にだけ残ります。',
      install: 'スマートフォンのブラウザのメニューで「ホーム画面に追加」を押すと、ビスキットモールをアプリのように使えます。',
      hi: 'こんにちは!ディディです。何をお手伝いしましょうか?',
      thx: 'こちらこそありがとうございます!また何でも話しかけてください。',
      def: 'まだ勉強中なので、よくわかりませんでした。「テーマ曲を流して」「グッズを見せて」「ビスキットは何台?」のように話しかけてみてください。'
    }
  };
  var A = ANS[LANG] || ANS.ko;

  function RE(s) { try { return new RegExp(s || '$^', 'i'); } catch (e) { return /$^/; } }
  var NAV_VERB = RE(LX.navVerb), STOP_RE = RE(LX.stop), YES_RE = RE(LX.yes), NO_RE = RE(LX.no), ASK_RE = RE(LX.ask);
  var END_RE = LX.endings ? RE(LX.endings) : null, FILL_RE = null;
  try { if (LX.fillers) FILL_RE = new RegExp(LX.fillers, 'gi'); } catch (e) { /* 무시 */ }
  var CTL = {}, WEAK = {}, CTL_ORDER = ['repeat', 'unmute', 'mute', 'expand', 'top', 'bottom', 'prevTab', 'nextTab', 'up', 'down', 'home', 'back', 'close'];
  Object.keys(LX.ctl).forEach(function (k) { CTL[k] = RE(LX.ctl[k]); });
  Object.keys(LX.weak).forEach(function (k) { WEAK[k] = RE(LX.weak[k]); });
  var MU = {}; Object.keys(LX.music).forEach(function (k) { MU[k] = RE(LX.music[k]); });
  var QA = LX.qa.map(function (x) { return [x[0], RE(x[1])]; });
  var ITM = LX.item, IT_NEXT = RE(ITM.next), IT_PREV = RE(ITM.prev), IT_LAST = RE(ITM.last), IT_OPEN = RE(ITM.open), IT_READ = RE(ITM.read);
  var IT_ORD = ITM.ord.map(RE), IT_OPEN_G = null;
  try { IT_OPEN_G = new RegExp(ITM.open, 'gi'); } catch (e) { /* 무시 */ }

  /* 원래 말, 띄어쓰기를 뗀 말, 말끝까지 뗀 말 — 셋 중 하나라도 맞으면 알아듣습니다 */
  function squashQ(q) { return String(q).replace(/[\s.,!?。、，！？~…]/g, '').toLowerCase(); }
  function coreQ(q) {
    var s = squashQ(q);
    if (FILL_RE) s = s.replace(FILL_RE, '');
    if (END_RE) for (var i = 0; i < 4; i++) { var n = s.replace(END_RE, ''); if (n === s || !n) break; s = n; }
    return s;
  }
  function hit(re, q) { if (!re) return false; var raw = String(q).toLowerCase().trim(); return re.test(raw) || re.test(squashQ(q)) || re.test(coreQ(q)); }
  /* 길이는 말끝·군말을 뗀 알맹이로 잽니다 — 앞뒤에 다른 말이 섞여도 핵심어가 있으면 수행합니다 */
  function isShort(q, max) { return LANG === 'en' ? String(q).trim().split(/\s+/).length <= (max || 9) : coreQ(q).length <= (max ? max * 2.5 : 24); }
  function navKey(q) {
    var s = LANG === 'en' ? ' ' + String(q).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ' : squashQ(q);
    for (var k = 0; k < LX.nav.length; k++) for (var j = 0; j < LX.nav[k][1].length; j++) {
      var w = String(LX.nav[k][1][j]).toLowerCase();
      if (LANG === 'en' ? s.indexOf(' ' + w + ' ') >= 0 : s.indexOf(w) >= 0) return LX.nav[k][0];
    }
    return '';
  }

  /* ---------- 화면 만들기 ---------- */
  var ICON_MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="3" width="7" height="12" rx="3.5"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  var ICON_SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>';
  var wrap = document.createElement('div');
  wrap.innerHTML =
    '<button type="button" class="dd-fab" id="ddFab" aria-label="' + t('open') + '">' + ICON_SPARK + '<span class="dd-fab-t"><b>' + t('name') + '</b><small>' + t('sub') + '</small></span></button>' +
    '<div class="dd-mini" id="ddMini" hidden>' +
      '<button type="button" class="dm-body" id="dmExpand" aria-label="' + t('big') + '"><span class="dm-orb" id="dmOrb"><i></i><i></i></span><span class="dm-txt"><b>' + t('name') + '</b><span id="dmState"></span></span><canvas class="dm-wave" id="dmWave" width="160" height="56"></canvas></button>' +
      '<button type="button" class="dm-btn" id="dmMic" aria-label="' + t('again') + '">' + ICON_MIC + '</button>' +
      '<button type="button" class="dm-btn" id="dmEnd" aria-label="' + t('end') + '">' + ICON_X + '</button>' +
    '</div>' +
    '<div class="dd-voice" id="ddVoice" hidden aria-live="polite">' +
      '<button type="button" class="dv-btn dv-mute" id="dvMute" aria-label="' + t('mute') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="dv-sound" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<div class="dv-stage"><div class="dv-orb" id="dvOrb"><i></i><i></i><i></i><svg class="dv-crown" id="dvCrown" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17V8l4.5 4L12 6l3.5 6L20 8v9z"/></svg></div><canvas class="dv-wave" id="dvWave" width="680" height="200"></canvas></div>' +
      '<p class="dv-name">' + t('name') + (LANG === 'en' ? '' : ' DiDi') + ' <span>· ' + t('sub') + '</span></p>' +
      '<p class="dv-state" id="dvState"></p><p class="dv-text" id="dvText"></p>' +
      '<div class="dv-ctl"><span class="dv-gap"></span><button type="button" class="dv-main" id="dvMain" aria-label="' + t('talk') + '">' + ICON_MIC + '</button><button type="button" class="dv-btn" id="dvClose" aria-label="' + t('close') + '">' + ICON_X + '</button></div>' +
    '</div>';
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

  var vo = $('ddVoice'), voState = $('dvState'), voText = $('dvText'), voOrb = $('dvOrb'), cv = $('dvWave'), crown = $('dvCrown');
  var vMini = $('ddMini'), vmState = $('dmState'), vmOrb = $('dmOrb'), vmWave = $('dmWave');

  /* ---------- 음성 (브라우저 음성 인식 + 기기 목소리 · 추가 비용 없음) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var TTS = window.speechSynthesis;
  var SPEECH = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP' }[LANG] || 'ko-KR';
  var mini = false, rec = null, voOn = false, voMode = 'idle', muted = false, level = 0.15, target = 0.15, raf = null, ttsVoice = null;
  var GOOD_VOICE = /(natural|neural|premium|enhanced|향상|고급|プレミアム|拡張|高品質|siri|wavenet|studio)/i;
  var NICE_VOICE = /(google|samsung|microsoft .*online|yuna|유나|sunhi|선희|sora|kyoko|nanami|o-ren|samantha|ava|aria|jenny|allison|zoe|serena)/i;
  var BAD_VOICE = /(compact|espeak|novelty|bad news|bahh|bells|boing|bubbles|cellos|wobble|good news|jester|organ|superstar|trinoids|whisper|zarvox|albert|fred|junior|ralph|rocko|grandma|grandpa|eddy|flo|reed|sandy|shelley)/i;
  var FEMALE_VOICE = /(female|여성|yuna|유나|sunhi|선희|sora|kyoko|nanami|o-ren|samantha|ava|aria|jenny|allison|zoe|serena|heami|혜미)/i;
  function voiceScore(v) {
    var n = String(v.name || '') + ' ' + String(v.voiceURI || ''), sc = 0;
    if (v.lang && String(v.lang).replace('_', '-').toLowerCase() === SPEECH.toLowerCase()) sc += 3;
    if (GOOD_VOICE.test(n)) sc += 10;
    if (NICE_VOICE.test(n)) sc += 4;
    if (FEMALE_VOICE.test(n)) sc += 1;
    if (BAD_VOICE.test(n)) sc -= 20;
    if (/desktop/i.test(n)) sc -= 2;
    return sc;
  }
  function pickVoice() {
    if (!TTS) return;
    var vs = TTS.getVoices() || [], pre = new RegExp('^' + SPEECH.split('-')[0], 'i');
    ttsVoice = vs.filter(function (v) { return pre.test(String(v.lang).replace('_', '-')); })
      .sort(function (a, b) { return voiceScore(b) - voiceScore(a); })[0] || null;
  }
  if (TTS) { pickVoice(); try { TTS.addEventListener('voiceschanged', pickVoice); } catch (e) { TTS.onvoiceschanged = pickVoice; } }

  var vmHoldText = '', vmHoldUntil = 0, modeSince = Date.now();
  function holdMini(text) { vmHoldText = String(text || ''); vmHoldUntil = vmHoldText ? Date.now() + Math.min(12000, 4000 + vmHoldText.length * 60) : 0; }
  function showAnswer(text) { if (!text) return; voText.textContent = text; if (mini) { holdMini(text); vmState.textContent = text; } }
  function stateLabel(m) {
    if (m === 'idle' && APP.media() && !manualOn()) return t('stMusic');
    return { listening: t('stListening'), thinking: t('stThinking'), speaking: t('stSpeaking'), idle: mini ? t('stIdleMini') : t('stIdle') }[m] || '';
  }
  function setMode(m, text) {
    if (m !== voMode) modeSince = Date.now();
    voMode = m;
    vo.className = 'dd-voice ' + m;
    voState.textContent = stateLabel(m);
    if (text != null) voText.textContent = text;
    target = { listening: 0.5, thinking: 0.3, speaking: 0.75, idle: 0.2 }[m] || 0.2;
    vMini.className = 'dd-mini ' + m;
    vmState.textContent = (m === 'speaking' && voText.textContent) ? voText.textContent : (mini && Date.now() < vmHoldUntil && vmHoldText) ? vmHoldText : stateLabel(m);
  }
  /* 파형: 오렌지 물결 3겹 — 말소리가 잡히거나 말할 때 크게 움직입니다 */
  var COLS = [['rgba(255,179,102,.95)', 1, 0], ['rgba(255,138,42,.6)', 0.7, 1.7], ['rgba(255,210,161,.8)', 0.5, 3.1]];
  function drawWave(canvas, tm, amp, thick) {
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    for (var c = 0; c < COLS.length; c++) {
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(255,138,42,0)'); g.addColorStop(0.5, COLS[c][0]); g.addColorStop(1, 'rgba(255,138,42,0)');
      ctx.strokeStyle = g; ctx.lineWidth = c === 0 ? thick : thick * 0.66; ctx.beginPath();
      for (var x = 0; x <= W; x += 4) {
        var n = x / W, env = Math.sin(Math.PI * n);
        var y = H / 2 + Math.sin(n * 9 + tm / 260 + COLS[c][2]) * Math.sin(n * 3.3 - tm / 610) * env * H * amp * level * COLS[c][1];
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
  /* 구체가 꾹 눌렸다 펴지는 반응: 파형을 출렁이게 하는 신호(말이 글자로 잡힘 · 읽는 단어가 넘어감)를 함께 받습니다.
     마이크를 따로 쓰지 않으므로 음성 인식에 영향이 없습니다. */
  var CROWN = 0.5; // 왕관 빛의 세기(권장 0.4~0.6)
  var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
  var sq = 0, sqV = 0, sqAt = 0, lastTm = 0;
  function press(power) {
    var now = Date.now();
    if (CALM || now - sqAt < 220) return; // 글자가 연달아 잡혀도 떨리지 않게
    sqAt = now; sqV += power;
  }
  function spring(tm) {
    var dt = Math.min(0.034, lastTm ? (tm - lastTm) / 1000 : 0.016); lastTm = tm;
    for (var i = 0; i < 2; i++) { sqV += (-170 * sq - 11 * sqV) * dt / 2; sq += sqV * dt / 2; }
    sq = Math.max(-0.14, Math.min(0.16, sq));
  }
  function orbShape(s) { return 'scale(' + (s * (1 + sq * 0.75)).toFixed(3) + ',' + (s * (1 - sq)).toFixed(3) + ')'; }
  function wave(tm) {
    if (!voOn) { raf = null; return; }
    level += (target - level) * 0.08; spring(tm);
    if (voMode === 'speaking' || voMode === 'listening') target = Math.max(target * 0.985, voMode === 'speaking' ? 0.55 : 0.4);
    if (mini) { drawWave(vmWave, tm, 0.46, 3); vmOrb.style.transform = orbShape(0.9 + level * 0.25); }
    else {
      drawWave(cv, tm, 0.42, 6); voOrb.style.transform = orbShape(0.94 + level * 0.22);
      // 왕관은 돌지 않고 바로 선 채로, 구체를 따라 살짝 떠다니며 상태에 따라 진하기가 바뀝니다
      var fx = CALM ? 0 : Math.sin(tm / 1900) * 4, fy = CALM ? 0 : Math.cos(tm / 2300) * 5, tilt = CALM ? 0 : Math.sin(tm / 2700) * 3;
      crown.style.opacity = (CROWN * (0.75 + level * 0.75)).toFixed(3);
      crown.style.transform = 'translate(calc(-50% + ' + fx.toFixed(1) + 'px),calc(-50% + ' + fy.toFixed(1) + 'px)) rotate(' + tilt.toFixed(1) + 'deg) scale(' + (0.96 + level * 0.1).toFixed(3) + ')';
    }
    raf = requestAnimationFrame(wave);
  }

  /* 읽기: 문장마다 끊어 사람처럼 쉬어 갑니다(긴 답이 중간에 끊기는 브라우저 문제도 막습니다) */
  var localRun = null;
  function stopSpeak() { localRun = null; try { if (TTS) TTS.cancel(); } catch (e) { /* 무시 */ } }
  function speak(text) {
    return new Promise(function (res) {
      if (muted || !TTS) { res(); return; }
      var parts = String(text).replace(/\s*\n+\s*/g, '\n').replace(/([.!?。！？…])\s+/g, '$1\n').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!parts.length) { res(); return; }
      var i = 0, over = false, guard = null, my = {};
      localRun = my;
      function finish() { if (over) return; over = true; clearTimeout(guard); res(); }
      function next() {
        if (over) return;
        if (localRun !== my || i >= parts.length || muted) { finish(); return; }
        try {
          var u = new SpeechSynthesisUtterance(parts[i++]);
          u.lang = SPEECH; if (ttsVoice) u.voice = ttsVoice;
          u.rate = 0.96; u.pitch = 1.0;
          u.onboundary = function () { target = 0.95; press(1.5); };
          u.onend = function () { if (localRun !== my) { finish(); return; } setTimeout(next, 140); };
          u.onerror = function () { finish(); };
          setMode('speaking');
          TTS.speak(u);
        } catch (e) { finish(); }
      }
      try { TTS.cancel(); } catch (e) { /* 무시 */ }
      guard = setTimeout(finish, 15000 + String(text).length * 180);
      next();
    });
  }

  /* 말이 없어도 2분 동안은 계속 듣습니다. 휴대폰 음성 인식은 몇 초 조용하면 스스로 끝나므로,
     그 시간 안에서는 지킴이가 조용히 다시 듣기를 붙입니다. 말을 하면 처음부터 다시 셉니다.
     멈추는 경우는 ① 2분이 다 됨 ② 마이크 권한 거부 ③ 직접 마이크를 눌러 멈춤 ④ 닫기·"그만할게"뿐입니다.
     테마곡·비주얼라이저가 소리를 내는 동안에는 듣기를 쉬고(마이크를 누르면 바로 들음), 끝나면 다시 2분 동안 듣습니다. */
  var IDLE_MS = 120000, idleUntil = 0, quickEnds = 0, nextTry = 0, userPaused = false, manualAt = 0, busy = false;
  var lastSay = '', pendingCmd = null;
  function manualOn() { return Date.now() - manualAt < 9000; }
  function touchIdle() { idleUntil = Date.now() + IDLE_MS; }
  function holding() { return voOn && !userPaused && Date.now() < idleUntil && (!APP.media() || manualOn()); }
  function listen(opts) {
    var quiet = !!(opts && opts.quiet);
    if (!SR) { setMode('idle', t('noSR')); return; }
    if (busy) return;
    if (!quiet) { touchIdle(); userPaused = false; manualAt = Date.now(); stopSpeak(); }
    try { if (rec) rec.abort(); } catch (e) { /* 무시 */ }
    var me = new SR(); rec = me;
    me.lang = SPEECH; me.interimResults = true; me.continuous = false; me.maxAlternatives = 1;
    var finalText = '', got = false, started = Date.now(), errKind = '';
    me.onstart = function () { if (quiet && voMode === 'listening') return; setMode('listening', quiet ? null : ''); };
    me.onresult = function (ev) {
      touchIdle();
      var inter = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript; else inter += ev.results[i][0].transcript;
      }
      if (finalText + inter !== voText.textContent) press(2.4);
      voText.textContent = finalText + inter; target = 0.9; got = true;
      if (mini) vmState.textContent = finalText + inter;
    };
    me.onerror = function (ev) {
      errKind = ev.error || '';
      if (!quiet && (errKind === 'not-allowed' || errKind === 'service-not-allowed' || errKind === 'audio-capture')) { idleUntil = 0; setMode('idle', t('micDenied')); }
    };
    me.onend = function () {
      if (rec !== me) return;
      rec = null;
      var q = finalText.trim() || (got ? voText.textContent.trim() : '');
      if (!voOn) return;
      if (!q) {
        var quick = Date.now() - started < 1200 || (errKind && errKind !== 'no-speech');
        quickEnds = quick ? quickEnds + 1 : 0;
        if (holding()) {
          if (voMode !== 'listening' && voMode !== 'idle') return;
          if (voMode !== 'listening') setMode('listening', null);
          nextTry = Date.now() + (quickEnds ? Math.min(2500, 300 * quickEnds) : 200);
          return; // 다시 듣기는 아래 지킴이가 붙입니다
        }
        quickEnds = 0;
        if (voMode === 'listening' || voMode === 'idle') setMode('idle', (userPaused || APP.media()) ? null : t('noSpeech'));
        return;
      }
      touchIdle(); quickEnds = 0; manualAt = 0;
      // 노래가 나오는 중이면 "멈춰·그만" 같은 말은 노래를 멈춥니다
      if (APP.media() && musicCmd(q)) return;
      if (STOP_RE.test(q) || hit(STOP_RE, q)) { closeVoice(); return; }
      if (voiceCmd(q)) return;
      var r = ask(q);
      if (r.open) { voText.textContent = ''; goMini(r.open); return; }
      voText.textContent = r.answer; lastSay = r.answer;
      // 소리는 "읽어줘·말해줘·들려줘"처럼 직접 부탁할 때만 냅니다. 그 밖에는 화면에 글로만 보여 줍니다
      (hit(IT_READ, q) ? speak(r.answer) : Promise.resolve(showAnswer(r.answer))).then(function () {
        if (!voOn) return;
        setMode('idle'); listen({ quiet: true });
      });
    };
    try { me.start(); } catch (e) {
      rec = null; quickEnds++;
      if (holding()) { if (voMode !== 'listening') setMode('listening', null); nextTry = Date.now() + Math.min(2500, 300 * quickEnds); }
      else setMode('idle');
    }
  }
  /* 지킴이: 대기 시간 안인데 듣고 있지 않으면 다시 듣기를 붙입니다(화면 이동·창 열고 닫기·인식 실패·오류 뒤에도) */
  setInterval(function () {
    document.body.classList.toggle('dd-cover', overlays() > 0); // 대화방·상품 창·이야기 위에서는 디디 버튼을 숨김
    if (!voOn) return;
    var now = Date.now();
    if (APP.media() && !manualOn()) {
      if (!userPaused) idleUntil = Math.max(idleUntil, now + IDLE_MS); // 노래가 끝나면 다시 2분 동안 들음
      if (rec) { try { rec.abort(); } catch (e) { /* 무시 */ } rec = null; }
      if (voMode === 'listening') setMode('idle');
      else if (voMode === 'idle' && !(mini && now < vmHoldUntil)) setMode('idle');
      return;
    }
    if (!holding() || rec || busy || document.hidden) return;
    if (voMode === 'speaking') { if (TTS && !TTS.speaking && !TTS.pending && now - modeSince > 1500) setMode('idle'); else return; }
    if (voMode === 'thinking') { if (now - modeSince > 15000) setMode('idle'); else return; }
    if (now < nextTry) return;
    listen({ quiet: true });
  }, 400);

  /* 아이폰: 디디를 누른 순간에 소리 재생을 한 번 허락받아 두어야, 나중에 "테마곡 틀어줘"로 바로 재생됩니다 */
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), unlocked = false;
  function unlockAudio() {
    if (!IOS || unlocked) return;
    var au = APP.audio; if (!au || !au.paused || au.currentTime > 0) return;
    unlocked = true;
    try {
      au.muted = true;
      var p = au.play();
      var undo = function () { au.pause(); au.currentTime = 0; au.muted = false; };
      if (p && p.then) p.then(undo).catch(function () { au.muted = false; }); else undo();
    } catch (e) { au.muted = false; }
  }

  function openVoice() {
    mini = false; showMini(false);
    voOn = true; vo.hidden = false; setMode('idle', '');
    document.body.classList.add('dd-on');
    if (!APP.isTop('didi')) APP.openLayer('didi', onBigClosed);
    try { if (TTS) { var u = new SpeechSynthesisUtterance(''); u.volume = 0; TTS.speak(u); } } catch (e) { /* iOS 소리 잠금 해제 */ }
    unlockAudio();
    if (!raf) raf = requestAnimationFrame(wave);
    listen();
  }
  var toMini = false;
  function onBigClosed() { // 뒤로 가기·닫기로 큰 음성 화면이 닫힐 때
    vo.hidden = true;
    if (toMini) { toMini = false; return; }
    endVoice();
  }
  function endVoice() {
    voOn = false; vo.hidden = true;
    idleUntil = 0; nextTry = 0; quickEnds = 0; pendingCmd = null;
    mini = false; showMini(false);
    document.body.classList.remove('dd-on');
    try { if (rec) rec.abort(); } catch (e) { /* 무시 */ }
    rec = null; stopSpeak();
  }
  function closeVoice() {
    if (!mini && APP.isTop('didi')) { APP.requestClose('didi'); return; } // 기록 한 칸을 함께 정리
    endVoice();
  }
  function showMini(on) { vMini.hidden = !on; document.body.classList.toggle('dd-mini-on', !!on); }

  /* 큰 음성 화면 → 작은 디디로 바꾼 뒤 실행 */
  function enterMini(cb) {
    mini = true; showMini(true); setMode('idle');
    if (!raf) raf = requestAnimationFrame(wave);
    if (!vo.hidden && APP.isTop('didi')) { toMini = true; APP.requestClose('didi'); setTimeout(function () { if (cb) cb(); }, 320); }
    else { vo.hidden = true; if (cb) cb(); }
  }
  function withScreen(fn) { if (mini) fn(); else enterMini(fn); }
  function expandMini() {
    if (!voOn) { openVoice(); return; }
    mini = false; showMini(false); vo.hidden = false;
    if (!APP.isTop('didi')) APP.openLayer('didi', onBigClosed);
    setMode('idle', '');
  }
  function flash(msg) { if (mini) vmState.textContent = msg; else voState.textContent = msg; }
  function listenSoon(ms) { setTimeout(function () { if (voOn && !rec && !busy && voMode !== 'speaking' && (!APP.media() || manualOn())) listen({ quiet: true }); }, ms || 450); }
  function done(msg) { if (msg) holdMini(msg); flash(msg || t('cmdDone')); listenSoon(700); }
  function goMini(target) { withScreen(function () { openTarget(target); done(); }); }

  /* ---------- 디디로 여는 곳 ---------- */
  function openTarget(target) {
    var p = String(target).split(':'), k = p[0], v = p[1];
    if (k === 'product') { if (APP.curProduct()) APP.showProduct(v); else { APP.dropAll(); APP.showProduct(v); } return; }
    APP.dropAll();
    if (k === 'tab') { APP.go(v); return; }
    if (k === 'room') { APP.openRoom(); return; }
    if (k === 'stories') { APP.go('home'); APP.openStory(0); return; }
    if (k === 'story') { APP.go('home'); APP.openStory(+v || 0); return; }
    if (k === 'viz') { APP.go('theme'); APP.openViz(); return; }
    if (k === 'play') { APP.go('theme'); APP.play(); return; }
    if (k === 'cheer') {
      APP.go('about');
      setTimeout(function () { var c = document.querySelector('.cheer'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(APP.cheer, 450); }, 80);
    }
  }

  /* ---------- 테마곡 조작 ---------- */
  function musicCmd(q) {
    var playing = APP.media();
    if (hit(MU.viz, q) && (hit(NAV_VERB, q) || hit(MU.play, q) || isShort(q, 6))) { goMini('viz'); return true; }
    if (hit(MU.pause, q) && (playing || hit(MU.song, q))) {
      withScreen(function () {
        if (!APP.playing() && !playing) { done(t('noMusic')); return; }
        APP.pause(); try { var v = document.getElementById('vid'); if (v && !v.paused) v.pause(); } catch (e) { /* 무시 */ }
        done(t('pause'));
      });
      return true;
    }
    if (hit(MU.rew, q) && (playing || APP.cur() === 'theme')) { withScreen(function () { APP.skip(-10); done(); }); return true; }
    if (hit(MU.fwd, q) && (playing || APP.cur() === 'theme')) { withScreen(function () { APP.skip(10); done(); }); return true; }
    if (hit(MU.play, q) && (hit(MU.song, q) || (APP.cur() === 'theme' && isShort(q, 4)))) {
      withScreen(function () { openTarget('play'); done(t('play')); });
      return true;
    }
    return false;
  }

  /* ---------- 스크롤 · 탭 ---------- */
  function scrollEl() {
    var top = APP.layerNames().filter(function (n) { return n !== 'didi'; }).pop();
    if (top === 'sheet') return document.getElementById('sheetCard');
    if (top === 'story') return document.getElementById('storyCard');
    if (top === 'room') return document.getElementById('chat');
    return null;
  }
  function doScroll(k) {
    var el = scrollEl(), h = el ? el.clientHeight : window.innerHeight, max = el ? el.scrollHeight : document.documentElement.scrollHeight;
    var cur = el ? el.scrollTop : window.scrollY, view = el ? el.clientHeight : window.innerHeight;
    var y = k === 'top' ? 0 : k === 'bottom' ? max : cur + (k === 'up' ? -1 : 1) * h * 0.7;
    var moved = (k === 'up' || k === 'top') ? cur > 2 : cur + view < max - 2; // 이미 끝이면 움직이지 않았다고 알려 줍니다
    if (el) el.scrollTo({ top: y, behavior: 'smooth' }); else window.scrollTo({ top: y, behavior: 'smooth' });
    if (moved && (k === 'top' || (k === 'up' && y <= 2))) return 2;         // 이번에 맨 위까지 다 올라감
    if (moved && (k === 'bottom' || (k === 'down' && y + view >= max - 2))) return 3; // 이번에 맨 아래까지 다 내려감
    return moved ? 1 : 0;
  }
  var TABS = ['home', 'msg', 'theme', 'mall', 'about'];
  function overlays() { return APP.layerNames().filter(function (n) { return n !== 'didi'; }).length; }
  function moveTab(dir) {
    if (overlays()) return false;
    var c = TABS.indexOf(APP.cur()), to = TABS[Math.max(0, Math.min(TABS.length - 1, c + dir))];
    if (to === APP.cur()) return false;
    APP.go(to); return true;
  }
  function setMuted(m) {
    muted = m;
    var b = $('dvMute'); b.classList.toggle('off', muted); b.setAttribute('aria-label', muted ? t('unmute') : t('mute'));
    if (muted) stopSpeak();
  }
  function runCtl(k) {
    switch (k) {
      case 'expand':
        if (mini) { expandMini(); flash(t('cmdDone')); listenSoon(700); } else done();
        return true;
      case 'repeat':
        if (!lastSay) return false;
        speak(lastSay).then(function () { if (!voOn) return; setMode('idle'); listen({ quiet: true }); }); return true;
      case 'mute': case 'unmute':
        setMuted(k === 'mute'); done(); return true;
      case 'top': case 'bottom': case 'up': case 'down':
        withScreen(function () {
          var r = doScroll(k);
          done(r === 2 ? t('cmdReachedTop') : r === 3 ? t('cmdReachedBottom') : r ? '' : t(k === 'up' || k === 'top' ? 'cmdAtTop' : 'cmdAtBottom'));
        });
        return true;
      case 'prevTab': case 'nextTab':
        withScreen(function () { if (moveTab(k === 'nextTab' ? 1 : -1)) done(); else done(t('cmdEdge')); }); return true;
      case 'home':
        withScreen(function () { APP.dropAll(); APP.go('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); done(); });
        return true;
      case 'back':
        if (!mini) { enterMini(function () { done(); }); return true; } // 큰 음성 화면을 닫는 것이 바로 전 단계
        if (overlays() || APP.cur() !== 'home') { history.back(); done(); } else done(t('cmdNone'));
        return true;
      case 'close':
        if (!mini) { enterMini(function () { done(); }); return true; }
        if (overlays()) { history.back(); done(); } else done(t('cmdNone'));
        return true;
    }
    return false;
  }
  function askConfirm(k) { // 애매한 말은 한 번 되묻습니다(글로만)
    pendingCmd = k;
    var qtext = t(k === 'back' ? 'askBack' : 'askClose');
    lastSay = qtext; holdMini(qtext); setMode('idle'); flash(qtext); touchIdle(); listenSoon(300);
  }

  /* ---------- 창 안의 항목(이야기 · 상품): 다음 · 이전 · N번째 · 마지막 · 이름으로 열기 ----------
   * 펼치기만 하고, "읽어줘"라고 할 때만 소리 내어 읽습니다. */
  function items() {
    var s = APP.story();
    if (s >= 0) return { kind: 'story', labels: APP.stories(), cur: s };
    var p = APP.curProduct();
    if (p) { var ps = APP.products(); return { kind: 'product', labels: ps.map(function (x) { return x.name; }), ids: ps.map(function (x) { return x.id; }), cur: ps.map(function (x) { return x.id; }).indexOf(p) }; }
    return null;
  }
  function grams(s) { var o = {}; for (var i = 0; i < s.length - 1; i++) o[s.substr(i, 2)] = 1; return o; }
  function wordsOf(s) { var o = {}; String(s).toLowerCase().split(/[^a-z0-9]+/).forEach(function (w) { if (w.length >= 3 && !/^(the|beeskit|open|read|show|tell|please|story|episode|item|one|next)$/.test(w)) o[w] = 1; }); return o; }
  function itemByWords(L, q) {
    var en = LANG === 'en', s = en ? String(q).toLowerCase() : coreQ(q);
    if (IT_OPEN_G) s = s.replace(IT_OPEN_G, ' ');
    var labs = L.labels.map(function (x) { return en ? wordsOf(x) : grams(squashQ(x).replace(/비스킷|ビスキット/g, '')); });
    var qg = en ? wordsOf(s) : grams(s.replace(/\s/g, '').replace(/비스킷|ビスキット/g, '')), best = -1, bs = 0, second = 0;
    labs.forEach(function (g, i) {
      var sc = 0; for (var b in qg) if (g[b]) sc += 2;
      if (sc > bs) { second = bs; bs = sc; best = i; } else if (sc > second) second = sc;
    });
    return { i: bs > second ? best : -1, s: bs };
  }
  function showItem(L, i, read) {
    if (L.kind === 'story') APP.openStory(i); else APP.showProduct(L.ids[i]);
    var label = L.labels[i];
    if (!read) { done(label); return; }
    setTimeout(function () {
      var txt;
      if (L.kind === 'story') { var c = document.getElementById('storyCard'); txt = label + '\n' + ((c && c.querySelector('.sc-body')) ? c.querySelector('.sc-body').innerText : ''); }
      else { var b = document.getElementById('sheetBody'); txt = label + '\n' + ((b && b.querySelector('.sd-desc')) ? b.querySelector('.sd-desc').textContent : ''); }
      lastSay = txt; flash(label);
      speak(txt).then(function () { if (!voOn) return; setMode('idle'); touchIdle(); listen({ quiet: true }); });
    }, 120);
  }
  function itemCmd(q) {
    var L = items(); if (!L || !L.labels.length) return false;
    if (CTL.home && hit(CTL.home, q)) return false;
    if (/화면|단계|画面|screen/i.test(q) && CTL.back && hit(CTL.back, q)) return false; // "이전 화면" = 뒤로
    var c = L.cur, n = L.labels.length, i = -1;
    for (var k = IT_ORD.length - 1; k >= 0; k--) if (k < n && hit(IT_ORD[k], q)) { i = k; break; }
    if (i < 0 && hit(IT_LAST, q)) i = n - 1;
    if (i < 0 && hit(IT_NEXT, q)) { if (c >= n - 1) { withScreen(function () { done(t('itemEnd')); }); return true; } i = c + 1; }
    if (i < 0 && hit(IT_PREV, q)) { if (c <= 0) { withScreen(function () { done(t('itemStart')); }); return true; } i = c - 1; }
    if (i < 0) {
      var w = itemByWords(L, q), opening = hit(IT_OPEN, q) || hit(NAV_VERB, q);
      if (L.kind === 'product') { var nk = navKey(q); if (nk.indexOf('product:') === 0) { i = L.ids.indexOf(nk.split(':')[1]); } }
      if (i < 0 && w.i >= 0 && opening && w.s >= 2) i = w.i;
      if (i < 0 && hit(IT_READ, q) && isShort(q, 6) && !NAV_VERB.test(String(q).replace(IT_OPEN_G || /$^/, ''))) i = c < 0 ? 0 : c; // "읽어줘" = 지금 항목
    }
    if (i < 0) return false;
    var rd = hit(IT_READ, q);
    withScreen(function () { showItem(L, i, rd); });
    return true;
  }

  function voiceCmd(q) {
    if (pendingCmd) { // 되물은 것에 대한 대답
      var pc = pendingCmd; pendingCmd = null;
      if (hit(YES_RE, q)) { runCtl(pc); return true; }
      if (hit(NO_RE, q)) { done(t('cmdCancel')); return true; }
    }
    if (musicCmd(q)) return true;
    if (!(CTL.expand && hit(CTL.expand, q)) && !(CTL.mute && hit(CTL.mute, q)) && !(CTL.unmute && hit(CTL.unmute, q)) && itemCmd(q)) return true;
    var asking = hit(ASK_RE, q); // "몇 대야?" 같은 질문은 조작으로 보지 않습니다
    if (isShort(q) && !asking) {
      for (var i = 0; i < CTL_ORDER.length; i++) {
        var k = CTL_ORDER[i];
        if (CTL[k] && hit(CTL[k], q) && runCtl(k)) return true;
      }
      for (var w in WEAK) if (hit(WEAK[w], q)) { askConfirm(w); return true; }
    }
    // 화면 이름만 말해도 엽니다(예: "몰", "테마곡", "모자")
    if (isShort(q, 4) && !asking && !hit(NAV_VERB, q)) {
      var nav = navKey(q);
      if (nav) { goMini(nav); return true; }
    }
    return false;
  }

  /* 사전으로 답하기 (서버 · AI를 부르지 않음) */
  function ask(q) {
    if (hit(NAV_VERB, q)) { var nav = navKey(q); if (nav) return { open: nav }; }
    for (var i = 0; i < QA.length; i++) if (hit(QA[i][1], q)) return { answer: A[QA[i][0]] };
    var nav2 = !hit(ASK_RE, q) && isShort(q, 6) ? navKey(q) : '';
    if (nav2) return { open: nav2 };
    return { answer: A.def };
  }

  /* ---------- 버튼 ---------- */
  function micPress() {
    if (voMode === 'listening' && !APP.media()) { userPaused = true; try { if (rec) rec.stop(); } catch (e) { /* 무시 */ } if (!rec) setMode('idle'); }
    else if (voMode === 'speaking') { stopSpeak(); setMode('idle'); }
    else listen();
  }
  $('ddFab').addEventListener('click', openVoice);
  $('dvMain').addEventListener('click', micPress);
  $('dmMic').addEventListener('click', micPress);
  $('dvClose').addEventListener('click', closeVoice);
  $('dmEnd').addEventListener('click', endVoice);
  $('dmExpand').addEventListener('click', expandMini);
  $('dvMute').addEventListener('click', function () { setMuted(!muted); });
  document.addEventListener('click', function (e) { var d = e.target.closest && e.target.closest('[data-didi]'); if (d) openVoice(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.hasAttribute && e.target.hasAttribute('data-didi')) { e.preventDefault(); openVoice(); } });

  window.BKDIDI = { open: function () { if (voOn && mini) expandMini(); else if (!voOn) openVoice(); } };
})();
