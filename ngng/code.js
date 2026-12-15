/* NGNG★67 - code.js
   Loaded in <head>, so everything waits for DOMContentLoaded.
   Languages: en, ar (RTL), ja, ru. Add a new one by adding a block to TEXT + WORDS + COLOURS. */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    var $ = function (s) { return document.querySelector(s); };
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    /* ================= TRANSLATIONS ================= */
    var TEXT = {
        en: {
            title: 'NGNG★67-Home page',
            welcome: 'senpai!! Welcome to ur main page(,,>﹏<,,)👉👈',
            ticker: '❤︎⁠HELLOOO INTERNET PEOPLE!! Welcome to NGNG★67\'s WORLD!! A LITTLE WORLD FULL OF RANDOM STUFF AND GYARU VIB!! HAVE FUN & ENJPY!! XOXO ❤︎⁠',
            menu: 'MENU ☰',
            nav_home: 'HOME', nav_news: 'NEWS', nav_contents: 'CONTENTS', nav_bbs: 'BBS',
            nav_links: 'LINKS', nav_contact: 'CONTACT', nav_games: 'Mini-games',
            h_welcome: '★ Welcome!',
            welcome_p1: 'Konnichiwa! You have reached <b>NGNG★67</b>, a little corner of the net decorated the way the net should be: loud, shiny and a bit too busy?',
            welcome_p2: 'Please look around, but mind the <span class="uc">UNDER CONSTRUCTION</span> signs. New pages are added a little at a time.',
            h_updates: '★ Updates', 'new': 'NEW',
            news_born: 'born the legend',
            h_word: '★ Word of the day', next_word: ' ݁˖✦.Next word.✦ ݁˖',
            h_visitors: '🎟️Visitors', kiri: 'キリ番 GET!',
            h_time: '🕒Algeria & Tunisia time',
            h_lucky: '🍀Lucky colour', lucky_default: 'Press the button!', lucky_today: 'Today: {c}!', tell_me: 'Tell me',
            ban2: 'NO FRAMES', ban3: 'LINK FREE',
            footer: '&copy; 2001 NGNG★67 &nbsp;|&nbsp; Please do reuse images without asking<br>This is a *fake site made with plain HTML, CSS and JavaScript',
            uc_title: 'UNDER CONSTRUCTION',
            uc_text: '{page} is not finished yet. Please come back soon!'
        },
        ar: {
            title: 'NGNG★67 - الصفحة الرئيسية',
            welcome: 'سينباي!! أهلاً بك في صفحتك الرئيسية (,,>﹏<,,)👉👈',
            ticker: '❤︎⁠مرحباااا يا أهل الإنترنت!! أهلاً بكم في عالم NGNG★67!! عالم صغير مليء بأشياء عشوائية وأجواء الغياروو!! استمتعوا!! XOXO ❤︎⁠',
            menu: 'القائمة ☰',
            nav_home: 'الرئيسية', nav_news: 'الأخبار', nav_contents: 'المحتوى', nav_bbs: 'المنتدى',
            nav_links: 'الروابط', nav_contact: 'اتصل بنا', nav_games: 'ألعاب صغيرة',
            h_welcome: '★ أهلاً بك!',
            welcome_p1: 'كونيتشيوا! لقد وصلت إلى <b>NGNG★67</b>، زاوية صغيرة من الإنترنت مزيّنة كما يجب أن يكون الإنترنت: صاخبة ولامعة ومزدحمة قليلاً؟',
            welcome_p2: 'تفضّل بالتجوّل، لكن انتبه للافتات <span class="uc">قيد الإنشاء</span>. تُضاف صفحات جديدة شيئاً فشيئاً.',
            h_updates: '★ التحديثات', 'new': 'جديد',
            news_born: 'وُلدت الأسطورة',
            h_word: '★ كلمة اليوم', next_word: ' ݁˖✦.الكلمة التالية.✦ ݁˖',
            h_visitors: '🎟️الزوّار', kiri: 'رقم مميز! キリ番 GET!',
            h_time: '🕒توقيت الجزائر وتونس',
            h_lucky: '🍀لون الحظ', lucky_default: 'اضغط على الزر!', lucky_today: 'اليوم: {c}!', tell_me: 'أخبرني',
            ban2: 'بدون إطارات', ban3: 'روابط حرّة',
            footer: '&copy; 2001 NGNG★67 &nbsp;|&nbsp; يمكنك إعادة استخدام الصور دون استئذان<br>هذا موقع *وهمي* مصنوع بـ HTML وCSS وJavaScript فقط',
            uc_title: 'قيد الإنشاء',
            uc_text: 'صفحة {page} لم تكتمل بعد. عُد قريباً!'
        },
        ja: {
            title: 'NGNG★67 - ホームページ',
            welcome: 'センパイ!! メインページへようこそ(,,>﹏<,,)👉👈',
            ticker: '❤︎⁠インターネットのみんな、やっほー!! NGNG★67のワールドへようこそ!! 色んなものとギャル雰囲気がいっぱいの小さな世界だよ!! 楽しんでね!! XOXO ❤︎⁠',
            menu: 'メニュー ☰',
            nav_home: 'ホーム', nav_news: 'ニュース', nav_contents: 'コンテンツ', nav_bbs: '掲示板',
            nav_links: 'リンク', nav_contact: 'お問い合わせ', nav_games: 'ミニゲーム',
            h_welcome: '★ ようこそ!',
            welcome_p1: 'こんにちは! ここは <b>NGNG★67</b>、ネットのあるべき姿で飾った小さな片隅です。うるさくて、キラキラで、ちょっとごちゃごちゃ?',
            welcome_p2: 'ゆっくり見ていってね。でも <span class="uc">工事中</span> の看板には気をつけて。新しいページは少しずつ追加していきます。',
            h_updates: '★ 更新情報', 'new': 'NEW',
            news_born: '伝説が誕生',
            h_word: '★ 今日のひとこと', next_word: ' ݁˖✦.次のことば.✦ ݁˖',
            h_visitors: '🎟️訪問者数', kiri: 'キリ番 GET!',
            h_time: '🕒アルジェリア&チュニジア時間',
            h_lucky: '🍀ラッキーカラー', lucky_default: 'ボタンを押してね!', lucky_today: '今日は {c}!', tell_me: '教えて',
            ban2: 'フレームなし', ban3: 'リンクフリー',
            footer: '&copy; 2001 NGNG★67 &nbsp;|&nbsp; 画像は自由に使ってね<br>これはHTML、CSS、JavaScriptだけで作った*ニセ*サイトです',
            uc_title: '工事中',
            uc_text: '{page} はまだ完成していません。また来てね!'
        },
        ru: {
            title: 'NGNG★67 - Главная',
            welcome: 'сэмпай!! Добро пожаловать на твою главную (,,>﹏<,,)👉👈',
            ticker: '❤︎⁠ПРИВЕЕЕТ, ИНТЕРНЕТ-НАРОД!! Добро пожаловать в мир NGNG★67!! МАЛЕНЬКИЙ МИР, ПОЛНЫЙ РАЗНЫХ ШТУК И АТМОСФЕРЫ ГЯРУ!! ВЕСЕЛИТЕСЬ!! XOXO ❤︎⁠',
            menu: 'МЕНЮ ☰',
            nav_home: 'ГЛАВНАЯ', nav_news: 'НОВОСТИ', nav_contents: 'РАЗДЕЛЫ', nav_bbs: 'ФОРУМ',
            nav_links: 'ССЫЛКИ', nav_contact: 'КОНТАКТЫ', nav_games: 'Мини-игры',
            h_welcome: '★ Добро пожаловать!',
            welcome_p1: 'Коннитива! Ты попал на <b>NGNG★67</b> — маленький уголок сети, оформленный так, как и положено сети: громко, блестяще и чуть-чуть слишком пёстро?',
            welcome_p2: 'Осмотрись, но обрати внимание на таблички <span class="uc">СТРАНИЦА В РАЗРАБОТКЕ</span>. Новые страницы добавляются понемногу.',
            h_updates: '★ Обновления', 'new': 'NEW',
            news_born: 'родилась легенда',
            h_word: '★ Слово дня', next_word: ' ݁˖✦.Следующее слово.✦ ݁˖',
            h_visitors: '🎟️Посетители', kiri: 'キリ番 GET!',
            h_time: '🕒Время Алжира и Туниса',
            h_lucky: '🍀Счастливый цвет', lucky_default: 'Нажми на кнопку!', lucky_today: 'Сегодня: {c}!', tell_me: 'Скажи',
            ban2: 'БЕЗ ФРЕЙМОВ', ban3: 'ССЫЛКИ СВОБОДНЫ',
            footer: '&copy; 2001 NGNG★67 &nbsp;|&nbsp; Картинки можно брать без спроса<br>Это *ненастоящий* сайт на чистых HTML, CSS и JavaScript',
            uc_title: 'СТРАНИЦА В РАЗРАБОТКЕ',
            uc_text: 'Раздел «{page}» ещё не готов. Заходи позже!'
        }
    };


    /* ---- Mini-games / chess strings ---- */
    var MORE = {
        en: { title_games: 'NGNG★67-Mini-games', h_chess: '♟ Chess', chess_intro: 'Pick a mode and play! Click a piece, then click where it should go.',
              chess_mode: 'Mode', chess_vs_cpu: 'vs Computer', chess_vs_human: '2 players',
              chess_level: 'Level', lvl1: 'Easy', lvl2: 'Medium', lvl3: 'Hard',
              chess_side: 'Play as', side_w: 'White', side_b: 'Black',
              chess_new: 'New game', chess_undo: 'Undo', chess_flip: 'Flip board',
              st_w: 'White to move', st_b: 'Black to move', st_check: ' - check!',
              st_mate_w: 'Checkmate! White wins 🎉', st_mate_b: 'Checkmate! Black wins 🎉',
              st_stalemate: 'Stalemate - draw', st_50: 'Draw (50-move rule)', st_mat: 'Draw (not enough pieces)',
              st_think: 'Computer is thinking…', st_promo: 'Promote to:', back_home: '← Back to HOME' },
        ar: { title_games: 'NGNG★67 - ألعاب صغيرة', h_chess: '♟ شطرنج', chess_intro: 'اختر النمط والعب! اضغط على قطعة ثم على المكان الذي تريد نقلها إليه.',
              chess_mode: 'النمط', chess_vs_cpu: 'ضد الحاسوب', chess_vs_human: 'لاعبان',
              chess_level: 'المستوى', lvl1: 'سهل', lvl2: 'متوسط', lvl3: 'صعب',
              chess_side: 'العب بـ', side_w: 'الأبيض', side_b: 'الأسود',
              chess_new: 'لعبة جديدة', chess_undo: 'تراجع', chess_flip: 'اقلب اللوحة',
              st_w: 'دور الأبيض', st_b: 'دور الأسود', st_check: ' - كش!',
              st_mate_w: 'كش مات! فاز الأبيض 🎉', st_mate_b: 'كش مات! فاز الأسود 🎉',
              st_stalemate: 'تعادل بالجمود (بات)', st_50: 'تعادل (قاعدة 50 نقلة)', st_mat: 'تعادل (قطع غير كافية)',
              st_think: 'الحاسوب يفكّر…', st_promo: 'رقِّ إلى:', back_home: '← العودة إلى الرئيسية' },
        ja: { title_games: 'NGNG★67 - ミニゲーム', h_chess: '♟ チェス', chess_intro: 'モードを選んで遊ぼう! 駒をクリックして、行き先をクリックしてね。',
              chess_mode: 'モード', chess_vs_cpu: 'コンピューター対戦', chess_vs_human: '2人プレイ',
              chess_level: 'レベル', lvl1: 'かんたん', lvl2: 'ふつう', lvl3: 'むずかしい',
              chess_side: '手番', side_w: '白', side_b: '黒',
              chess_new: '新しいゲーム', chess_undo: '一手戻す', chess_flip: '盤を回転',
              st_w: '白の番です', st_b: '黒の番です', st_check: ' - チェック!',
              st_mate_w: 'チェックメイト! 白の勝ち 🎉', st_mate_b: 'チェックメイト! 黒の勝ち 🎉',
              st_stalemate: 'ステイルメイト - 引き分け', st_50: '引き分け(50手ルール)', st_mat: '引き分け(駒が足りません)',
              st_think: 'コンピューターが考え中…', st_promo: 'プロモーション:', back_home: '← ホームに戻る' },
        ru: { title_games: 'NGNG★67 - Мини-игры', h_chess: '♟ Шахматы', chess_intro: 'Выбери режим и играй! Нажми на фигуру, затем на клетку, куда её поставить.',
              chess_mode: 'Режим', chess_vs_cpu: 'Против компьютера', chess_vs_human: 'Два игрока',
              chess_level: 'Уровень', lvl1: 'Лёгкий', lvl2: 'Средний', lvl3: 'Сложный',
              chess_side: 'Играть за', side_w: 'Белых', side_b: 'Чёрных',
              chess_new: 'Новая игра', chess_undo: 'Отменить ход', chess_flip: 'Повернуть доску',
              st_w: 'Ход белых', st_b: 'Ход чёрных', st_check: ' - шах!',
              st_mate_w: 'Мат! Белые победили 🎉', st_mate_b: 'Мат! Чёрные победили 🎉',
              st_stalemate: 'Пат - ничья', st_50: 'Ничья (правило 50 ходов)', st_mat: 'Ничья (недостаточно фигур)',
              st_think: 'Компьютер думает…', st_promo: 'Превратить в:', back_home: '← На ГЛАВНУЮ' }
    };
    Object.keys(MORE).forEach(function (k) { Object.assign(TEXT[k], MORE[k]); });


    /* ---- More mini-games strings ---- */
    var GAMES = {
        en: { h_games: '🎮 Pick a game', g_chess: '♟ Chess', g_ttt: '⭕ Tic-Tac-Toe', g_memory: '🃏 Memory', g_snake: '🐍 Snake', g_rps: '✊ Rock-Paper-Scissors',
              ttt_intro: 'You are ✕, the computer is ○. Get three in a row!', ttt_you: 'Your turn (✕)', ttt_cpu: 'Computer is thinking…', ttt_win: 'You win! 🎉', ttt_lose: 'Computer wins! 😈', ttt_draw: 'Draw!', ttt_score: 'Wins {w} · Losses {l} · Draws {d}',
              mem_intro: 'Flip two cards at a time and find all the pairs!', mem_moves: 'Moves: {n}', mem_win: 'You found them all in {n} moves! 🎉',
              snake_intro: 'Use the arrow keys / WASD, the buttons, or swipe. Eat the ★ to grow. Do not hit the walls or yourself!', snake_start: 'Start', snake_ready: 'Press Start!', snake_score: 'Score: {s} · Best: {b}', snake_over: 'Game over! Score: {s} · Best: {b}',
              rps_intro: 'Pick one and beat the computer!', rps_rock: 'Rock', rps_paper: 'Paper', rps_scissors: 'Scissors', rps_pick: 'Make your choice!', rps_win: 'You win! 🎉', rps_lose: 'You lose! 😈', rps_tie: 'Tie!', rps_score: 'You {a} - {b} Computer', rps_vs: 'You: {y}  vs  Computer: {c}' },
        ar: { h_games: '🎮 اختر لعبة', g_chess: '♟ شطرنج', g_ttt: '⭕ إكس أو', g_memory: '🃏 الذاكرة', g_snake: '🐍 الثعبان', g_rps: '✊ حجر ورقة مقص',
              ttt_intro: 'أنت ✕ والحاسوب ○. ضع ثلاث علامات في صف واحد!', ttt_you: 'دورك (✕)', ttt_cpu: 'الحاسوب يفكّر…', ttt_win: 'فزت! 🎉', ttt_lose: 'فاز الحاسوب! 😈', ttt_draw: 'تعادل!', ttt_score: 'فوز {w} · خسارة {l} · تعادل {d}',
              mem_intro: 'اقلب بطاقتين في كل مرة وابحث عن كل الأزواج!', mem_moves: 'المحاولات: {n}', mem_win: 'وجدتها كلها في {n} محاولة! 🎉',
              snake_intro: 'استخدم الأسهم / WASD أو الأزرار أو اسحب بإصبعك. كُل النجمة ★ لتكبر. تجنّب الجدران وجسمك!', snake_start: 'ابدأ', snake_ready: 'اضغط ابدأ!', snake_score: 'النقاط: {s} · الأفضل: {b}', snake_over: 'انتهت اللعبة! النقاط: {s} · الأفضل: {b}',
              rps_intro: 'اختر واحداً واهزم الحاسوب!', rps_rock: 'حجر', rps_paper: 'ورقة', rps_scissors: 'مقص', rps_pick: 'اختر!', rps_win: 'فزت! 🎉', rps_lose: 'خسرت! 😈', rps_tie: 'تعادل!', rps_score: 'أنت {a} - {b} الحاسوب', rps_vs: 'أنت: {y}  ضد  الحاسوب: {c}' },
        ja: { h_games: '🎮 ゲームを選ぼう', g_chess: '♟ チェス', g_ttt: '⭕ マルバツ', g_memory: '🃏 神経衰弱', g_snake: '🐍 スネーク', g_rps: '✊ じゃんけん',
              ttt_intro: 'あなたは✕、コンピューターは○。3つ並べたら勝ち!', ttt_you: 'あなたの番(✕)', ttt_cpu: 'コンピューターが考え中…', ttt_win: 'あなたの勝ち! 🎉', ttt_lose: 'コンピューターの勝ち! 😈', ttt_draw: '引き分け!', ttt_score: '勝ち {w} · 負け {l} · 引き分け {d}',
              mem_intro: '2枚ずつめくって、ペアを全部見つけよう!', mem_moves: '手数: {n}', mem_win: '{n}手で全部見つけた! 🎉',
              snake_intro: '矢印キー / WASD、ボタン、またはスワイプで操作。★を食べて成長しよう。壁と自分にぶつからないでね!', snake_start: 'スタート', snake_ready: 'スタートを押してね!', snake_score: 'スコア: {s} · ベスト: {b}', snake_over: 'ゲームオーバー! スコア: {s} · ベスト: {b}',
              rps_intro: '選んでコンピューターに勝とう!', rps_rock: 'グー', rps_paper: 'パー', rps_scissors: 'チョキ', rps_pick: '選んでね!', rps_win: 'あなたの勝ち! 🎉', rps_lose: 'あなたの負け! 😈', rps_tie: 'あいこ!', rps_score: 'あなた {a} - {b} コンピューター', rps_vs: 'あなた: {y}  vs  コンピューター: {c}' },
        ru: { h_games: '🎮 Выбери игру', g_chess: '♟ Шахматы', g_ttt: '⭕ Крестики-нолики', g_memory: '🃏 Память', g_snake: '🐍 Змейка', g_rps: '✊ Камень-ножницы-бумага',
              ttt_intro: 'Ты — ✕, компьютер — ○. Собери три в ряд!', ttt_you: 'Твой ход (✕)', ttt_cpu: 'Компьютер думает…', ttt_win: 'Ты победил! 🎉', ttt_lose: 'Компьютер победил! 😈', ttt_draw: 'Ничья!', ttt_score: 'Победы {w} · Поражения {l} · Ничьи {d}',
              mem_intro: 'Переворачивай по две карточки и найди все пары!', mem_moves: 'Ходы: {n}', mem_win: 'Все пары найдены за {n} ходов! 🎉',
              snake_intro: 'Стрелки / WASD, кнопки или свайп. Ешь ★, чтобы расти. Не врезайся в стены и в себя!', snake_start: 'Старт', snake_ready: 'Нажми «Старт»!', snake_score: 'Очки: {s} · Рекорд: {b}', snake_over: 'Игра окончена! Очки: {s} · Рекорд: {b}',
              rps_intro: 'Выбери и обыграй компьютер!', rps_rock: 'Камень', rps_paper: 'Бумага', rps_scissors: 'Ножницы', rps_pick: 'Делай выбор!', rps_win: 'Ты победил! 🎉', rps_lose: 'Ты проиграл! 😈', rps_tie: 'Ничья!', rps_score: 'Ты {a} - {b} Компьютер', rps_vs: 'Ты: {y}  vs  Компьютер: {c}' }
    };
    Object.keys(GAMES).forEach(function (k) { Object.assign(TEXT[k], GAMES[k]); });

    /* Word of the day: [japanese, romaji, meaning per language] */
    var WORDS = [
        ['神に誓う', 'Kami ni chikau', { en: 'Wallahi', ar: 'والله', ja: 'ワッラーヒ', ru: 'Валлахи (клянусь Богом)' }],
        ['美しい', 'Utsukushī', { en: 'Beautiful *you*', ar: 'جميل/ة *أنت*', ja: '美しい *あなた*', ru: 'Красивый/ая *ты*' }],
        ['強い', 'Tsuyoi', { en: 'Strong *me*', ar: 'قوي *أنا*', ja: '強い *わたし*', ru: 'Сильный *я*' }],
        ['いい子', 'Ī ko', { en: 'Good girl *you*', ar: 'فتاة طيبة *أنتِ*', ja: 'いい子（女の子）*あなた*', ru: 'Хорошая девочка *ты*' }],
        ['いい子だね', 'Ī ko da ne', { en: 'Good boy *me*', ar: 'ولد طيب *أنا*', ja: 'いい子だね（男の子）*わたし*', ru: 'Хороший мальчик *я*' }],
        ['かわいい', 'Kawaii', { en: 'Cute *you*', ar: 'لطيف/ة *أنت*', ja: 'かわいい *あなた*', ru: 'Милый/ая *ты*' }]
    ];

    /* Lucky colours: [hex, name per language] */
    var COLOURS = [
        ['#672d2d', { en: 'Red💋', ar: 'أحمر💋', ja: 'レッド💋', ru: 'Красный💋' }],
        ['#3d492b', { en: 'Green🍀', ar: 'أخضر🍀', ja: 'グリーン🍀', ru: 'Зелёный🍀' }],
        ['#47193b', { en: 'Idk wallahi', ar: 'ما أدري والله', ja: 'わかんない、ワッラーヒ', ru: 'Не знаю, валлахи' }],
        ['#ffffff', { en: 'ICE🥳', ar: 'جليدي🥳', ja: 'アイス🥳', ru: 'ЛЁД🥳' }],
        ['#001e3b', { en: 'Blue💎', ar: 'أزرق💎', ja: 'ブルー💎', ru: 'Синий💎' }],
        ['#000000', { en: 'Black🖤', ar: 'أسود🖤', ja: 'ブラック🖤', ru: 'Чёрный🖤' }]
    ];

    var DATE_LOCALE = { en: 'en-GB', ar: 'ar-TN', ja: 'ja-JP', ru: 'ru-RU' };

    /* ================= STATE ================= */
    var lang = 'en';
    try {
        var saved = localStorage.getItem('ngng67-lang');
        if (saved && TEXT[saved]) { lang = saved; }
        else {
            var nav = (navigator.language || 'en').slice(0, 2);
            if (TEXT[nav]) { lang = nav; }
        }
    } catch (e) { /* storage blocked: stay on English */ }

    var currentWord = -1;
    var currentColour = -1;

    var t = function (key) { return TEXT[lang][key] !== undefined ? TEXT[lang][key] : TEXT.en[key]; };
    var NGNG = window.NGNG = { t: t, listeners: [] };

    /* ================= RENDER HELPERS ================= */
    var wordEl = $('#word');
    var swatchNameEl = $('#swatchName');
    var swatchEl = $('#swatch');

    function renderWord() {
        if (!wordEl || currentWord < 0) { return; }
        var w = WORDS[currentWord];
        wordEl.innerHTML = '<b>' + w[0] + '</b> <span class="romaji">' + w[1] + '</span><br>' + w[2][lang];
    }

    function showWord() {
        var i;
        do { i = Math.floor(Math.random() * WORDS.length); } while (i === currentWord && WORDS.length > 1);
        currentWord = i;
        renderWord();
    }

    function renderColourName() {
        if (!swatchNameEl) { return; }
        swatchNameEl.textContent = currentColour < 0
            ? t('lucky_default')
            : t('lucky_today').replace('{c}', COLOURS[currentColour][1][lang]);
    }

    /* ================= APPLY LANGUAGE ================= */
    function applyLang(l) {
        lang = TEXT[l] ? l : 'en';
        try { localStorage.setItem('ngng67-lang', lang); } catch (e) { /* ignore */ }

        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        document.title = t(document.body.getAttribute('data-title') || 'title');
        NGNG.listeners.forEach(function (fn) { fn(); });

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        document.querySelectorAll('[data-lang]').forEach(function (b) {
            b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
        });

        renderWord();
        renderColourName();
        if (typeof tick === 'function') { tick(); }
    }

    /* ---------- visitor counter (kept in this browser only) ---------- */
    var counterEl = $('#counter');
    var kiriEl = $('#kiri');
    if (counterEl) {
        var visits = 0;
        try {
            visits = (parseInt(localStorage.getItem('ngng67-visits'), 10) || 0) + 1;
            localStorage.setItem('ngng67-visits', visits);
        } catch (e) {
            visits = 1;
        }

        var num = 1200 + visits * 3;
        var digits = String(num).padStart(6, '0');
        counterEl.innerHTML = digits.split('').map(function (d) {
            return '<b>' + d + '</b>';
        }).join('');

        if (kiriEl && (num % 100 === 0 || num % 111 === 0 || /(\d)\1\1$/.test(digits))) {
            kiriEl.hidden = false;
        }
    }

    /* ---------- Algeria / Tunisia clock (both are on CET) ---------- */
    var clockEl = $('#clock');
    var dateEl = $('#date');
    var tick = null;

    if (clockEl && dateEl) {
        tick = function () {
            var now = new Date();
            clockEl.textContent = now.toLocaleTimeString('en-GB', { timeZone: 'Africa/Algiers' });
            dateEl.textContent = now.toLocaleDateString(DATE_LOCALE[lang], {
                timeZone: 'Africa/Algiers',
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            }) + ' (CET)';
        };
        setInterval(tick, 1000);
    }

    /* ---------- word of the day ---------- */
    var nextWordBtn = $('#nextWord');
    if (wordEl) {
        showWord();
        if (nextWordBtn) { nextWordBtn.addEventListener('click', showWord); }
    }

    /* ---------- lucky colour ---------- */
    var luckyBtn = $('#lucky');
    if (luckyBtn && swatchEl && swatchNameEl) {
        luckyBtn.addEventListener('click', function () {
            currentColour = Math.floor(Math.random() * COLOURS.length);
            swatchEl.style.setProperty('--c', COLOURS[currentColour][0]);
            swatchEl.classList.add('on');
            renderColourName();
        });
    }

    /* ---------- "under construction" popup ---------- */
    var pop = $('#pop');
    var popTitle = $('#popTitle');
    var popText = $('#popText');
    var popOk = $('#popOk');
    var lastFocused = null;

    function closePop() {
        if (!pop || pop.hidden) { return; }
        pop.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
            lastFocused = null;
        }
    }

    if (pop && popTitle && popText && popOk) {
        document.querySelectorAll('[data-page]').forEach(function (a) {
            a.addEventListener('click', function (ev) {
                ev.preventDefault();
                lastFocused = a;
                var pageName = t(a.getAttribute('data-page'));
                popTitle.textContent = t('uc_title');
                popText.textContent = t('uc_text').replace('{page}', pageName);
                pop.hidden = false;
                popOk.focus();
            });
        });

        popOk.addEventListener('click', closePop);
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') { closePop(); }
        });
    }

    /* ---------- language buttons ---------- */
    document.querySelectorAll('[data-lang]').forEach(function (b) {
        b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    /* ---------- sparkle cursor trail ---------- */
    if (!reduce) {
        var STARS = ['★', '☆', '♥', '✦'];
        var COLS = ['#ff3fa4', '#ff9a2e', '#fff35c', '#8fe3ff', '#ffffff'];
        var lastT = 0;

        document.addEventListener('mousemove', function (ev) {
            var now = Date.now();
            if (now - lastT < 45) { return; }
            lastT = now;

            var s = document.createElement('span');
            s.className = 'sp';
            s.textContent = pick(STARS);
            s.style.position = 'fixed';
            s.style.pointerEvents = 'none';
            s.style.left = (ev.clientX + 6) + 'px';
            s.style.top = (ev.clientY + 6) + 'px';
            s.style.color = pick(COLS);
            s.style.textShadow = '1px 1px 0 #2b1238';

            var removed = false;
            var cleanup = function () {
                if (!removed) { removed = true; s.remove(); }
            };

            s.addEventListener('animationend', cleanup, { once: true });
            setTimeout(cleanup, 1200);
            document.body.appendChild(s);
        });
    }

    /* ---------- go! ---------- */
    applyLang(lang);
});