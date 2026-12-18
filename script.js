document.addEventListener('DOMContentLoaded', () => {
    const truthOrDarePrompts = [
        ['dare', '找一位陌生人，問他今天心情幾分（1～10分）。'],
        ['truth', '在場的人裡，你最有好感的是誰？'],
        ['dare', '發一則限時動態，寫「今天做了一件很瘋狂的事」。'],
        ['dare', '在公共場所唱一首歌的副歌。'],
        ['truth', '你曾經暗戀過誰最久？'],
        ['dare', '找一位陌生人，真誠地稱讚他的穿搭。'],
        ['truth', '你最討厭哪一位老師的上課方式？'],
        ['dare', '拍一段15秒的搞笑短影片。'],
        ['truth', '在場的人裡，你最想跟誰單獨出去玩？'],
        ['dare', '做30下深蹲。'],
        ['dare', '找一位陌生人問：「請問你最推薦附近哪一家飲料店？」'],
        ['truth', '你曾經喜歡過朋友喜歡的人嗎？'],
        ['dare', '錄一段30秒的語音，內容是深情告白。'],
        ['truth', '你覺得在場誰最有魅力？'],
        ['dare', '請一位陌生人幫你選一個幸運數字。'],
        ['dare', '用娃娃音講話三分鐘。'],
        ['truth', '你曾經為了吸引某個人的注意做過什麼？'],
        ['dare', '拍一段假裝自己是網紅的影片。'],
        ['truth', '你最不想讓爸媽知道的一件事是什麼？'],
        ['dare', '找一位陌生人，問他最喜歡什麼食物。'],
        ['dare', '用手機錄下自己唱歌的聲音，播放給大家聽。'],
        ['truth', '你覺得在場誰最容易讓人心動？'],
        ['dare', '做20下伏地挺身（可改跪姿）。'],
        ['truth', '你曾經偷偷吃醋過嗎？因為誰？'],
        ['dare', '發一則限時動態，放上自己最搞笑的自拍照。'],
        ['dare', '找一位陌生人玩剪刀石頭布。'],
        ['truth', '你曾經對朋友說過最大的謊是什麼？'],
        ['dare', '用英文向一位陌生人介紹自己。'],
        ['truth', '你覺得在場誰最有可能偷偷談戀愛？'],
        ['dare', '在公共場所跳15秒舞蹈。'],
        ['dare', '請陌生人推薦一首他最近常聽的歌。'],
        ['truth', '你最羨慕在場哪個人的哪個優點？'],
        ['dare', '用新聞主播的語氣介紹現在所在的地方。'],
        ['truth', '你有沒有假裝沒看到某人的訊息？'],
        ['dare', '錄一段語音，用超級生氣的語氣說「我真的受夠了」。'],
        ['dare', '找一位陌生人，問他今天最開心的事情是什麼。'],
        ['truth', '你覺得在場誰最適合當另一半？'],
        ['dare', '做平板支撐40秒。'],
        ['truth', '你曾經最尷尬的一次經驗是什麼？'],
        ['dare', '拍一段15秒的假裝街頭採訪影片。'],
        ['truth', '你最不喜歡別人對你做什麼？'],
        ['dare', '找一位陌生人，禮貌地說「不好意思，你今天看起來很有精神！」'],
        ['dare', '用唱歌的方式說出自己的名字。'],
        ['truth', '你曾經喜歡過在場的人嗎？'],
        ['dare', '發一則限時動態，讓朋友幫你選一首歌。'],
        ['truth', '你覺得在場誰最會聊天？'],
        ['dare', '模仿一位老師講話，讓大家猜。'],
        ['dare', '找一位陌生人問：「如果今天放假，你最想去哪裡？」'],
        ['truth', '你曾經因為嫉妒而討厭過一個人嗎？'],
        ['dare', '原地做30下開合跳。'],
        ['truth', '你覺得自己最大的缺點是什麼？'],
        ['dare', '錄一段語音，假裝自己是電台主持人。'],
        ['dare', '請陌生人幫你從兩個表情中選一個，然後擺出來。'],
        ['truth', '在場的人裡，你最想跟誰交換一天生活？'],
        ['dare', '用超級浮誇的方式自我介紹。'],
        ['truth', '你曾經偷看過誰的社群帳號很多次？'],
        ['dare', '拍一段假裝自己在拍電影的短影片。'],
        ['dare', '找一位陌生人問：「你覺得今天適合吃什麼？」'],
        ['truth', '你最想和哪位同學變熟？'],
        ['dare', '靠牆蹲45秒。'],
        ['truth', '你曾經對誰說過「我沒事」，但其實很難過？'],
        ['dare', '用英文稱讚一位陌生人。'],
        ['dare', '錄下自己唱一段歌，不能重錄。'],
        ['truth', '你覺得在場誰最有異性緣？'],
        ['dare', '發一則限時動態，寫「有人推薦好聽的歌嗎？」'],
        ['truth', '你曾經想過和某個朋友絕交嗎？'],
        ['dare', '找一位陌生人，請他幫你選左邊或右邊。'],
        ['dare', '模仿一隻動物30秒。'],
        ['truth', '你最想知道在場哪個人的秘密？'],
        ['dare', '在公共場所用氣音唱完一首歌。'],
        ['truth', '你曾經為了面子而說謊嗎？'],
        ['dare', '找一位陌生人，問他最喜歡哪個季節。'],
        ['dare', '拍一段自己走路的模特兒影片。'],
        ['truth', '你覺得在場誰最有反差萌？'],
        ['dare', '做20下弓箭步。'],
        ['truth', '你最想改變自己哪一個外表特徵？'],
        ['dare', '錄一段語音，模仿遊戲角色講話。'],
        ['dare', '找一位陌生人，真誠地說一句鼓勵他的話。'],
        ['truth', '你有沒有曾經喜歡上不該喜歡的人？'],
        ['dare', '用手機拍一段15秒的舞蹈影片。'],
        ['truth', '你覺得在場誰最值得信任？'],
        ['dare', '找一位陌生人，問他推薦哪一種飲料。'],
        ['dare', '用最深情的語氣朗讀一段課文。'],
        ['truth', '你最想和誰一起去旅行？'],
        ['dare', '發一則限時動態，放上一張天空或風景照，配上奇怪的文字。'],
        ['truth', '你曾經對誰感到很失望？'],
        ['dare', '做30秒自由舞蹈。'],
        ['dare', '找一位陌生人，問他最喜歡哪一種運動。'],
        ['truth', '你覺得在場誰最容易被追到？'],
        ['dare', '用機器人的聲音講話兩分鐘。'],
        ['truth', '你最想對以前的自己說什麼？'],
        ['dare', '錄一段語音，用偶像劇主角的語氣說「我等你很久了」。'],
        ['dare', '找一位陌生人，請他推薦一個附近值得去的地方。'],
        ['truth', '你有沒有偷偷哭過卻不讓別人知道？'],
        ['dare', '拍一段假裝自己在開直播的影片。'],
        ['truth', '你覺得在場誰最有可能成為網紅？'],
        ['dare', '原地做20下高抬腿。'],
        ['dare', '找一位陌生人，問他最喜歡的電影。'],
        ['truth', '你有沒有曾經故意不回某個人的訊息？為什麼？'],
        ['dare', '用英文唱一段歌。'],
        ['truth', '你最想和在場誰一起看電影？'],
        ['dare', '發一則限時動態，寫「我現在需要一點勇氣」。'],
        ['dare', '找一位陌生人，問他今天有沒有遇到什麼有趣的事。'],
        ['truth', '你覺得自己在班上算受歡迎嗎？'],
        ['dare', '用左手寫一句「我今天最棒」。'],
        ['truth', '你曾經對朋友隱瞞過什麼事情？'],
        ['dare', '找一位陌生人，稱讚他的鞋子。'],
        ['dare', '在公共場所表演一段10秒的假裝演唱會。'],
        ['truth', '你覺得在場誰最有可能先結婚？'],
        ['dare', '做20下仰臥起坐。'],
        ['truth', '你最受不了朋友的哪種行為？'],
        ['dare', '錄一段語音，假裝自己在播報重大新聞。'],
        ['dare', '找一位陌生人問：「你比較喜歡貓還是狗？」'],
        ['truth', '你有沒有曾經喜歡過自己的好朋友？'],
        ['dare', '拍一張最搞笑的自拍照，給大家看。'],
        ['truth', '你覺得在場誰最有可能成為學霸？'],
        ['dare', '用三種不同情緒說「早安」。'],
        ['dare', '找一位陌生人，問他最喜歡的顏色。'],
        ['truth', '你曾經為了某個人改變自己的習慣嗎？'],
        ['dare', '在公共場所做20下開合跳。'],
        ['truth', '你最想知道哪個人對你的真實看法？'],
        ['dare', '發一則限時動態，放上一張自己的童年照片（可選擇不公開）。'],
        ['dare', '找一位陌生人，問他今天最推薦做什麼事情。'],
        ['truth', '你覺得在場誰最容易心軟？'],
        ['dare', '用超慢動作走一圈。'],
        ['truth', '你曾經把別人的訊息截圖傳給朋友嗎？'],
        ['dare', '錄一段語音，唱一首生日快樂歌。'],
        ['dare', '找一位陌生人，請他幫你選一個幸運顏色。'],
        ['truth', '你覺得自己最值得驕傲的一件事是什麼？'],
        ['dare', '模仿一位歌手唱歌的方式。'],
        ['truth', '你最想和在場哪個人一起完成一件瘋狂的事？'],
        ['dare', '拍一段15秒的假裝美食開箱影片。'],
        ['dare', '找一位陌生人，禮貌地問他能不能和你玩一次猜拳。'],
        ['truth', '你曾經因為一個眼神而心動嗎？'],
        ['dare', '做15下波比跳（可改成普通蹲起）。'],
        ['truth', '你覺得在場誰最會保守秘密？'],
        ['dare', '錄一段語音，用超級誇張的方式說「我成功了！」'],
        ['dare', '找一位陌生人，問他最喜歡喝什麼飲料。'],
        ['truth', '你最想和誰一起去遊樂園？'],
        ['dare', '用三種不同聲音唱同一首歌。'],
        ['truth', '你曾經對誰有過第一印象錯誤？'],
        ['dare', '發一則限時動態，放上自己正在玩的遊戲或正在做的事。'],
        ['dare', '找一位陌生人，問他覺得自己今天看起來有沒有精神。'],
        ['truth', '你最想改掉自己哪一個壞習慣？'],
        ['dare', '用播報球賽的語氣介紹一位朋友。'],
        ['truth', '你曾經很在意別人對你的評價嗎？'],
        ['dare', '拍一段假裝自己是電影主角的短影片。'],
        ['dare', '找一位陌生人，真誠地說「祝你今天順利！」'],
        ['truth', '你覺得在場誰最有可能突然爆紅？'],
        ['dare', '做30秒原地跑步。'],
        ['truth', '你曾經對朋友有過不敢說出口的不滿嗎？'],
        ['dare', '錄一段語音，用恐怖片的語氣說一段話。'],
        ['dare', '找一位陌生人，問他最喜歡去哪裡放鬆。'],
        ['truth', '你最想和哪個人一起坐？'],
        ['dare', '用不慣用手畫一隻貓。'],
        ['truth', '你覺得在場誰最容易被看穿心事？'],
        ['dare', '發一則限時動態，讓朋友猜猜你現在在哪裡（不要公開精確位置）。'],
        ['dare', '找一位陌生人，問他推薦哪一部電影。'],
        ['truth', '你有沒有曾經假裝喜歡一件其實不喜歡的事？'],
        ['dare', '對著空氣演出一段分手戲。'],
        ['truth', '你覺得自己最有吸引力的地方是什麼？'],
        ['dare', '拍一段15秒的假裝運動教學影片。'],
        ['dare', '找一位陌生人，問他最喜歡哪一種甜點。'],
        ['truth', '你曾經為了朋友而隱瞞一件事嗎？'],
        ['dare', '用超級浮誇的方式走一段伸展台。'],
        ['truth', '你最想和在場哪個人變成知心好友？'],
        ['dare', '錄一段語音，假裝自己在向大家宣布得獎。'],
        ['dare', '找一位陌生人，稱讚他的笑容。'],
        ['truth', '你曾經因為誰的一句話開心一整天？'],
        ['dare', '做30秒靠牆深蹲。'],
        ['truth', '你覺得在場誰最有可能成為大老闆？'],
        ['dare', '拍一段假裝自己在拍廣告的影片。'],
        ['dare', '找一位陌生人，問他最喜歡的旅行地點。'],
        ['truth', '你最想讓大家知道自己哪一個優點？'],
        ['dare', '用五秒鐘想出一段押韻的饒舌。'],
        ['truth', '你有沒有曾經很想和某個人道歉？'],
        ['dare', '發一則限時動態，放上一段自己唱歌的錄音。'],
        ['dare', '找一位陌生人，問他今天最想完成的一件事。'],
        ['truth', '你覺得在場誰最值得深交？'],
        ['dare', '用超級浮誇的方式向大家道謝。'],
        ['truth', '你有沒有曾經很想和某個人告白？'],
        ['dare', '拍一段15秒的假裝街頭舞蹈挑戰。'],
        ['dare', '找一位陌生人，請他推薦一個好聽的歌手。'],
        ['truth', '你最想和哪個人一起完成秘密計畫？'],
        ['dare', '用五種不同語氣說「我愛你」。'],
        ['truth', '你覺得在場誰最有可能成為你的好朋友？'],
        ['dare', '錄一段語音，模仿客服人員接電話。'],
        ['dare', '找一位陌生人，問他如果有一天不用上班或上課，會想做什麼。'],
        ['truth', '你最想對在場哪個人說一句真心話？'],
        ['dare', '用手機拍一段15秒的搞笑自我介紹。'],
        ['truth', '你曾經因為誰而改變對一件事的看法？'],
        ['dare', '找一位陌生人，請他給你一句鼓勵的話。'],
        ['dare', '在公共場所表演30秒才藝。'],
        ['truth', '你覺得在場誰最容易讓大家開心？'],
        ['dare', '錄一段語音，用最深情的語氣說「晚安」。'],
        ['dare', '找一位陌生人，問他今天最想吃什麼。'],
        ['truth', '如果可以和一個人交換人生一天，你會選誰？'],
        ['dare', '拍一段15秒的假裝新聞採訪影片。'],
        ['truth', '你覺得自己最讓人意外的一面是什麼？'],
        ['dare', '找一位陌生人，真誠地稱讚他一件你注意到的優點。'],
        ['dare', '拍一張自拍發限動，10分鐘才能刪。']
    ];

    const firebaseConfig = {
        apiKey: 'AIzaSyDug8slvE1sJIpAOtOe188bvGOMgBm09kY',
        authDomain: 'project-5900549989236517000.firebaseapp.com',
        databaseURL: 'https://project-5900549989236517000-default-rtdb.firebaseio.com',
        projectId: 'project-5900549989236517000',
        storageBucket: 'project-5900549989236517000.firebasestorage.app',
        messagingSenderId: '402957485429',
        appId: '1:402957485429:web:28764864203d57cfb6ff3c',
        measurementId: 'G-GKPQEFXY1T'
    };

    let firebaseDatabase = null;
    if (window.firebase) {
        const firebaseApp = window.firebase.initializeApp(firebaseConfig);
        firebaseDatabase = window.firebase.database(firebaseApp);
    }

    const translations = {
        zh: {
            navLabel: '網站導覽',
            profileNav: '個人介紹',
            skillsNav: '技能／專長',
            partyGamesNav: '酷酷東西',
            gamesNav: '遊戲紀錄',
            partyGamesKicker: '一起來玩',
            partyGamesTitle: '選擇一款遊戲',
            truthDareTitle: '真心話大冒險',
            truthDareDescription: '抽一題，看看是真心話還是大冒險！',
            pongTitle: '雙人 Pong',
            pongDescription: '用鍵盤或手機滑桿，來一場雙人對戰！',
            pongInstructions: '左方：W / S　右方：↑ / ↓。手機可拖曳下方滑桿控制球拍。',
            pongCanvasLabel: '雙人 Pong 遊戲畫面',
            pongSettingsLabel: '遊戲設定',
            pongLeftPaddle: '左方球拍',
            pongRightPaddle: '右方球拍',
            pongBallSpeed: '球速',
            pongWinningScore: '獲勝分數',
            pongSoundOn: '音效：開',
            pongSoundOff: '音效：關',
            pongControlsLabel: '手機球拍控制',
            pongLeftPlayer: '左方玩家',
            pongRightPlayer: '右方玩家',
            pongUpDown: '上　／　下',
            pongRotate: '請將手機轉為橫向，顯示觸控球拍滑桿。',
            pongStart: '開始／重新開始',
            pongPause: '暫停',
            pongResume: '繼續',
            pongReady: '按下開始，先得到 5 分就獲勝！',
            pongPaused: '遊戲已暫停。',
            truthDareKicker: 'TRUTH OR DARE',
            backToGames: '返回遊戲列表',
            drawOptionsLabel: '選擇題目類型',
            drawRandom: '隨機抽題',
            drawTruth: '真心話',
            drawDare: '大冒險',
            promptPlaceholder: '準備好了嗎？',
            promptInstructions: '選擇題目類型，然後按下抽題開始遊戲！',
            drawButton: '抽一題',
            drawLoading: '抽籤中…',
            gameNote: '不想回答或不方便挑戰時，可以跳過或換一題，玩得開心最重要！',
            onlineStatus: 'ONLINE / EXPLORING',
            aboutKicker: '關於我',
            skillsKicker: '技能與專長',
            gamesKicker: '歷史最高',
            profileTitle: '嗨，我是周以秉',
            profileDescription: '目前就讀池上國中，平常喜歡打電動和吃生魚片。個性是正常人，正在慢慢探索自己喜歡的事物。',
            schoolLabel: 'SCHOOL',
            talentLabel: 'TALENT',
            interestsLabel: 'INTERESTS',
            birthdayLabel: 'BIRTHDAY',
            likeButton: '❤️ 給我一個讚',
            skillsTitle: '我會做的事',
            editingSkill: '剪輯',
            editingDescription: '隨便玩玩但我覺得我剪得不錯',
            violinSkill: '小提琴',
            violinDescription: '拉得很爛但還是拉',
            sportsSkill: '運動',
            sportsDescription: '800公尺2分30\n400公尺1分06\n100公尺不好說',
            debateSkill: '辯論',
            debateDescription: '喜歡跟你唱反調，像她不愛我我卻愛著她',
            gamesTitle: '遊戲紀錄',
            valorantRank: '白金二',
            valorantProgressLabel: '特戰英豪段位進度',
            valorantName: '名稱：愛停在那場雨 我困在那個你#000',
            brawlRank: '鑽石三',
            brawlId: 'ID：Imissherbecause',
            footerText: 'Designed by 周以秉 • HTML, CSS & JS'
        },
        en: {
            navLabel: 'Site navigation',
            profileNav: 'About Me',
            skillsNav: 'Skills',
            partyGamesNav: 'Games',
            gamesNav: 'Game Records',
            partyGamesKicker: "LET'S PLAY",
            partyGamesTitle: 'Choose a game',
            truthDareTitle: 'Truth or Dare',
            truthDareDescription: 'Draw a prompt and see what comes up!',
            pongTitle: 'Two-player Pong',
            pongDescription: 'Play a head-to-head match with keyboard or touch sliders!',
            pongInstructions: 'Left: W / S　Right: ↑ / ↓. On mobile, drag the sliders to move the paddles.',
            pongCanvasLabel: 'Two-player Pong game screen',
            pongSettingsLabel: 'Game settings',
            pongLeftPaddle: 'Left paddle',
            pongRightPaddle: 'Right paddle',
            pongBallSpeed: 'Ball speed',
            pongWinningScore: 'Points to win',
            pongSoundOn: 'Sound: On',
            pongSoundOff: 'Sound: Off',
            pongControlsLabel: 'Touch paddle controls',
            pongLeftPlayer: 'Left player',
            pongRightPlayer: 'Right player',
            pongUpDown: 'Up　/　Down',
            pongRotate: 'Rotate your phone to landscape to show the touch controls.',
            pongStart: 'Start / Restart',
            pongPause: 'Pause',
            pongResume: 'Resume',
            pongReady: 'Press Start. First to 5 points wins!',
            pongPaused: 'Game paused.',
            truthDareKicker: 'TRUTH OR DARE',
            backToGames: 'Back to games',
            drawOptionsLabel: 'Choose a prompt type',
            drawRandom: 'Random',
            drawTruth: 'Truth',
            drawDare: 'Dare',
            promptPlaceholder: 'Ready?',
            promptInstructions: 'Choose a prompt type, then draw a prompt to start!',
            drawButton: 'Draw a prompt',
            drawLoading: 'Drawing…',
            gameNote: 'You can always skip or draw another prompt. Having fun matters most!',
            onlineStatus: 'ONLINE / EXPLORING',
            aboutKicker: 'ABOUT ME',
            skillsKicker: 'SKILLS & TALENTS',
            gamesKicker: 'PERSONAL BEST',
            profileTitle: 'Hi, I am Zhou Yibing',
            profileDescription: 'I study at Chishang Junior High School. I enjoy gaming and eating sashimi, and I am exploring the things I love.',
            schoolLabel: 'SCHOOL',
            talentLabel: 'TALENT',
            interestsLabel: 'INTERESTS',
            birthdayLabel: 'BIRTHDAY',
            likeButton: '❤️ Like this page',
            skillsTitle: 'Things I Do',
            editingSkill: 'Video Editing',
            editingDescription: "Just messing around, but I think my edits are pretty good",
            violinSkill: 'Violin',
            violinDescription: "I'm not great, but I still play",
            sportsSkill: 'Sports',
            sportsDescription: '800 m: 2:30\n400 m: 1:06\n100 m: hard to say',
            debateSkill: 'Debate',
            debateDescription: "I like arguing the opposite, like she doesn't love me, but I love her",
            gamesTitle: 'Game Records',
            valorantRank: 'Platinum II',
            valorantProgressLabel: 'Valorant rank progress',
            valorantName: 'Name: 愛停在那場雨 我困在那個你#000',
            brawlRank: 'Diamond III',
            brawlId: 'ID: Imissherbecause',
            footerText: 'Designed by Zhou Yibing • HTML, CSS & JS'
        }
    };

    const languageToggle = document.getElementById('language-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    let currentLanguage = localStorage.getItem('site_language') || 'zh';

    function updateLanguage(language) {
        currentLanguage = language;
        const dictionary = translations[language];

        document.documentElement.lang = language === 'zh' ? 'zh-TW' : 'en';
        document.title = language === 'zh' ? '周以秉 | 個人主頁' : 'Zhou Yibing | Personal Page';
        document.querySelectorAll('[data-i18n]').forEach((element) => {
            element.textContent = dictionary[element.dataset.i18n];
        });
        document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
            element.setAttribute('aria-label', dictionary[element.dataset.i18nAriaLabel]);
        });

        if (languageToggle) {
            languageToggle.querySelector('span').textContent = language === 'zh' ? 'EN' : '中';
            languageToggle.setAttribute('aria-label', language === 'zh' ? '切換英文' : 'Switch to Chinese');
            languageToggle.setAttribute('aria-pressed', String(language === 'en'));
        }
        if (themeToggle) {
            updateTheme(document.body.classList.contains('light-theme'));
        }
        localStorage.setItem('site_language', language);
        window.dispatchEvent(new Event('site:languagechange'));
    }

    function updateTheme(isLight) {
        document.body.classList.toggle('light-theme', isLight);
        if (themeToggle) {
            themeToggle.querySelector('i').className = `fa-solid fa-${isLight ? 'moon' : 'sun'}`;
            themeToggle.querySelector('span').textContent = isLight ? (currentLanguage === 'zh' ? '深色' : 'Dark') : (currentLanguage === 'zh' ? '淺色' : 'Light');
            themeToggle.setAttribute('aria-label', isLight ? (currentLanguage === 'zh' ? '切換深色主題' : 'Switch to dark theme') : (currentLanguage === 'zh' ? '切換淺色主題' : 'Switch to light theme'));
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }
        localStorage.setItem('site_theme', isLight ? 'light' : 'dark');
    }

    updateLanguage(currentLanguage);
    updateTheme(localStorage.getItem('site_theme') === 'light');

    languageToggle?.addEventListener('click', () => updateLanguage(currentLanguage === 'zh' ? 'en' : 'zh'));
    themeToggle?.addEventListener('click', () => updateTheme(!document.body.classList.contains('light-theme')));

    // ----------------------------------------------------
    // 0. Sidebar 導覽
    // ----------------------------------------------------
    const sidebar = document.getElementById('site-sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const pagePanels = document.querySelectorAll('.page-panel');

    function toggleSidebar(forceOpen) {
        const isOpen = forceOpen ?? !sidebar.classList.contains('is-open');
        sidebar.classList.toggle('is-open', isOpen);
        sidebarOverlay.classList.toggle('is-visible', isOpen);
        sidebarToggle.setAttribute('aria-expanded', String(isOpen));
        sidebarToggle.setAttribute('aria-label', isOpen ? '關閉網站選單' : '開啟網站選單');
        sidebarToggle.innerHTML = `<i class="fa-solid fa-${isOpen ? 'xmark' : 'bars'}"></i>`;
    }

    if (sidebar && sidebarToggle && sidebarOverlay) {
        sidebarToggle.addEventListener('click', () => toggleSidebar());
        sidebarOverlay.addEventListener('click', () => toggleSidebar(false));

        sidebarLinks.forEach((link) => {
            link.addEventListener('click', () => {
                const pageName = link.dataset.page;
                window.dispatchEvent(new Event('pong:close'));

                sidebarLinks.forEach((item) => {
                    const isActive = item === link;
                    item.classList.toggle('active', isActive);
                    item.setAttribute('aria-selected', String(isActive));
                });

                pagePanels.forEach((panel) => {
                    panel.hidden = panel.id !== `page-${pageName}`;
                });

                if (window.innerWidth <= 900) toggleSidebar(false);
            });
        });
    }

    // ----------------------------------------------------
    // 1. 真心話大冒險抽題
    // ----------------------------------------------------
    const partyGameList = document.getElementById('party-game-list');
    const truthDareGame = document.getElementById('truth-dare-game');
    const truthDareLaunch = document.getElementById('truth-dare-launch');
    const backToGames = document.getElementById('back-to-games');
    const drawPromptButton = document.getElementById('draw-prompt');
    const drawButtonLabel = document.getElementById('draw-button-label');
    const promptCard = document.getElementById('prompt-card');
    const promptNumber = document.getElementById('prompt-number');
    const promptText = document.getElementById('prompt-text');
    const drawOptions = document.querySelectorAll('.draw-option');
    const promptDecks = { random: [], truth: [], dare: [] };
    const lastDrawnPrompts = { random: null, truth: null, dare: null };
    let selectedPromptType = 'random';

    if (partyGameList && truthDareGame && truthDareLaunch && backToGames && drawPromptButton && drawButtonLabel && promptCard && promptNumber && promptText) {
        truthDareLaunch.addEventListener('click', () => {
            partyGameList.hidden = true;
            truthDareGame.hidden = false;
        });

        backToGames.addEventListener('click', () => {
            truthDareGame.hidden = true;
            partyGameList.hidden = false;
        });

        drawOptions.forEach((option) => {
            option.addEventListener('click', () => {
                selectedPromptType = option.dataset.promptType;
                drawOptions.forEach((item) => {
                    const isSelected = item === option;
                    item.classList.toggle('is-selected', isSelected);
                    item.setAttribute('aria-pressed', String(isSelected));
                });
            });
        });

        function renderPrompt(promptIndex) {
            const [type, text] = truthOrDarePrompts[promptIndex];
            promptNumber.textContent = `${currentLanguage === 'zh' ? '第' : '#'}${promptIndex + 1}${currentLanguage === 'zh' ? '題 · ' : ' · '}${type === 'truth' ? (currentLanguage === 'zh' ? '真心話' : 'Truth') : (currentLanguage === 'zh' ? '大冒險' : 'Dare')}`;
            promptText.textContent = text;
        }

        drawPromptButton.addEventListener('click', () => {
            const matchingPrompts = truthOrDarePrompts
                .map((prompt, index) => ({ type: prompt[0], text: prompt[1], index }))
                .filter((prompt) => selectedPromptType === 'random' || prompt.type === selectedPromptType);
            const deck = promptDecks[selectedPromptType];

            if (deck.length === 0) {
                deck.push(...matchingPrompts.map((prompt) => prompt.index));
                for (let index = deck.length - 1; index > 0; index--) {
                    const swapIndex = Math.floor(Math.random() * (index + 1));
                    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
                }

                const lastPrompt = lastDrawnPrompts[selectedPromptType];
                if (deck.length > 1 && deck[deck.length - 1] === lastPrompt) {
                    [deck[deck.length - 1], deck[deck.length - 2]] = [deck[deck.length - 2], deck[deck.length - 1]];
                }
            }

            const promptIndex = deck.pop();
            lastDrawnPrompts[selectedPromptType] = promptIndex;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                renderPrompt(promptIndex);
                return;
            }

            drawPromptButton.disabled = true;
            drawButtonLabel.textContent = translations[currentLanguage].drawLoading;
            promptCard.setAttribute('aria-busy', 'true');
            promptCard.classList.remove('is-revealing');
            promptCard.classList.add('is-shuffling');

            const spinInterval = window.setInterval(() => {
                const previewPrompt = matchingPrompts[Math.floor(Math.random() * matchingPrompts.length)];
                renderPrompt(previewPrompt.index);
            }, 75);

            window.setTimeout(() => {
                window.clearInterval(spinInterval);
                promptCard.classList.remove('is-shuffling');
                promptCard.classList.remove('is-revealing');
                renderPrompt(promptIndex);
                promptCard.setAttribute('aria-busy', 'false');
                promptCard.classList.add('is-revealing');
                drawButtonLabel.textContent = translations[currentLanguage].drawButton;
                drawPromptButton.disabled = false;
            }, 900);
        });
    }

    const pongLaunch = document.getElementById('pong-launch');
    const pongBack = document.getElementById('pong-back');
    const pongGame = document.getElementById('pong-game');

    if (partyGameList && pongGame && pongLaunch && pongBack) {
        pongLaunch.addEventListener('click', () => {
            partyGameList.hidden = true;
            pongGame.hidden = false;
            document.body.classList.add('pong-active');
            window.dispatchEvent(new Event('pong:open'));
        });

        pongBack.addEventListener('click', () => {
            pongGame.hidden = true;
            partyGameList.hidden = false;
            window.dispatchEvent(new Event('pong:close'));
        });
    }

    // ----------------------------------------------------
    // 2. 打字機效果 (Typing Effect)
    // ----------------------------------------------------
    const tagline = document.querySelector('.tagline');
    const text = "< Gamer / Violinist / Developer >";
    if (tagline) {
        tagline.textContent = "";
        let index = 0;

        function typeWriter() {
            if (index < text.length) {
                tagline.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        typeWriter();
    }

    // ----------------------------------------------------
    // 3. 按讚功能（Firebase 雲端同步，無法連線時使用本機儲存）
    // ----------------------------------------------------
    const likeBtn = document.getElementById('like-btn');
    const likeCount = document.getElementById('like-count');

    let count = parseInt(localStorage.getItem('user_like_count'), 10) || 0;
    const likesRef = firebaseDatabase ? firebaseDatabase.ref('site/likes') : null;

    function showFloatingHeart(x, y) {
        if (!likeBtn) return;

        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = '❤️';
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        likeBtn.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }

    if (likeCount) {
        likeCount.textContent = count;
    }

    if (likesRef) {
        let previousCount = null;
        likesRef.on('value', (snapshot) => {
            const remoteCount = Number(snapshot.val());
            const nextCount = Number.isFinite(remoteCount) && remoteCount >= 0
                ? Math.floor(remoteCount)
                : 0;

            if (likeBtn && previousCount !== null && nextCount > previousCount) {
                const buttonRect = likeBtn.getBoundingClientRect();
                showFloatingHeart(buttonRect.width / 2, buttonRect.height / 2);
            }

            previousCount = nextCount;
            count = nextCount;
            if (likeCount) {
                likeCount.textContent = count;
            }
            localStorage.setItem('user_like_count', count);
        }, (error) => {
            console.error('Failed to listen for like count updates:', error);
        });
    }

    if (likeBtn) {
        likeBtn.addEventListener('click', (e) => {
            if (likesRef) {
                likesRef.transaction((currentCount) => {
                    const parsedCount = Number(currentCount);
                    const safeCount = Number.isFinite(parsedCount) && parsedCount >= 0
                        ? Math.floor(parsedCount)
                        : 0;
                    return safeCount + 1;
                }).catch((error) => {
                    console.error('Failed to save like:', error);
                });
            } else {
                count++;
                if (likeCount) {
                    likeCount.textContent = count;
                }
                localStorage.setItem('user_like_count', count);
                const buttonRect = likeBtn.getBoundingClientRect();
                showFloatingHeart(e.clientX - buttonRect.left, e.clientY - buttonRect.top);
            }
        });
    }

    // 點擊卡片即可複製 Discord、特戰或荒野名稱
    const copyCards = document.querySelectorAll('.copy-card');

    async function copyCardValue(card) {
        const value = card.dataset.copyValue;
        const hint = card.querySelector('.copy-hint');

        try {
            await navigator.clipboard.writeText(value);
        } catch {
            const fallbackInput = document.createElement('textarea');
            fallbackInput.value = value;
            fallbackInput.setAttribute('readonly', '');
            fallbackInput.style.position = 'fixed';
            fallbackInput.style.opacity = '0';
            document.body.appendChild(fallbackInput);
            fallbackInput.select();
            document.execCommand('copy');
            fallbackInput.remove();
        }

        card.classList.add('is-copied');
        if (hint) hint.textContent = '已複製！';
        setTimeout(() => {
            card.classList.remove('is-copied');
            if (hint) hint.textContent = '點擊複製';
        }, 1400);
    }

    copyCards.forEach((card) => {
        card.addEventListener('click', () => copyCardValue(card));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                copyCardValue(card);
            }
        });
    });

});