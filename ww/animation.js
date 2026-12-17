/* =========================================
   ANIMATION.JS: one file for all pages
   1. Scroll reveal animation
   2. Background lines parallax
   3. Wavy background lines
   4. EN / JP language switch
========================================= */


/* ---------- 1. Scroll reveal ---------- */
(function () {
    var style = document.createElement('style');
    style.textContent = `
        .reveal { opacity: 0; transition: opacity .9s ease, translate .9s ease, scale .9s ease; }
        .reveal.from-left  { translate: -80px 0; }
        .reveal.from-right { translate: 80px 0; }
        .reveal.from-up    { translate: 0 40px; }
        .reveal.zoom       { scale: 0.88; }
        .reveal.show       { opacity: 1; translate: 0 0; scale: 1; }
        @media (prefers-reduced-motion: reduce) {
            .reveal { opacity: 1; translate: none; scale: none; transition: none; }
        }
    `;
    document.head.appendChild(style);

    var file = location.pathname.split('/').pop().replace('.html', '') || 'game';

    var rules = {
        game: [
            ['.main', 'from-left'],
            ['.text', 'from-up'],
            ['.feature:not(.reverse) .small-img', 'from-left'],
            ['.feature:not(.reverse) .feature-text', 'zoom'],
            ['.reverse .feature-text', 'zoom'],
            ['.reverse .small-img', 'from-right'],
            ['.last-content', 'from-up']
        ],
        work: [
            ['.work-intro', 'from-up'],
            ['.work-card:nth-child(odd)', 'from-left'],
            ['.work-card:nth-child(even)', 'from-right'],
            ['.benefit-card', 'from-up'],
            ['.interview-card', 'from-up']
        ],
        company: [
            ['.about-lead', 'from-up'],
            ['.about-body', 'from-up'],
            ['.biz-row:nth-child(odd) .biz-photo', 'from-left'],
            ['.biz-row:nth-child(even) .biz-photo', 'from-right'],
            ['.biz-text', 'from-up'],
            ['.stat-box', 'zoom'],
            ['.info-row', 'from-left']
        ],
        client: [
            ['.section-title', 'from-up'],
            ['.recruit-row', 'from-left'],
            ['.flow-card', 'from-right'],
            ['.entry-button', 'zoom']
        ],
        entry: [
            ['.entry-title', 'from-up'],
            ['.entry-field', 'from-right'],
            ['.entry-submit', 'zoom']
        ],
        zz: [
            ['.recruit-hero > img', 'from-right'],
            ['.recruit-hero-copy', 'from-up'],
            ['.recruit-lead p', 'from-up'],
            ['.recruit-message-content', 'from-up'],
            ['.recruit-job-card:nth-child(odd)', 'from-left'],
            ['.recruit-job-card:nth-child(even)', 'from-right']
        ]
    };

    var list = rules[file];
    if (!list) return;

    var items = [];
    list.forEach(function (rule) {
        document.querySelectorAll(rule[0]).forEach(function (el) {
            if (el.classList.contains('reveal')) return;
            el.classList.add('reveal', rule[1]);
            items.push(el);
        });
    });

    if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('show'); });
        return;
    }

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { io.observe(el); });
})();


/* ---------- 2. Background lines parallax ---------- */
(function () {
    var lines = document.querySelectorAll('.bg-lines .line');
    if (!lines.length) return;

    // Keep lines inside their container so they can't stretch the page
    document.querySelectorAll('.bg-lines').forEach(function (b) {
        b.style.overflow = 'hidden';
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ticking = false;

    function update() {
        lines.forEach(function (el, i) {
            var box = el.parentElement.getBoundingClientRect();
            var speed = 0.9 + i * 0.03;
            el.style.translate = '0 ' + (-box.top * speed) + 'px';
        });
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    update();
})();


/* ---------- 3. Wavy background lines (same as zz.html) ---------- */
/* ---------- 3. Wavy background lines (same as zz.html) ---------- */
(function () {
    if (document.querySelector('.recruit-bg-lines')) return;
        if (location.pathname.indexOf('game') !== -1) return;

    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 500 1800');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', 'page-bg-wave');

    [
        'M 510 100 C 390 250, 430 480, 455 680 C 480 900, 540 1120, 480 1380 C 450 1550, 390 1680, 300 1760',
        'M -20 650 C 70 800, 65 950, 20 1100 C -20 1220, -60 1300, -40 1400'
    ].forEach(function (d) {
        var p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('vector-effect', 'non-scaling-stroke');
        svg.appendChild(p);
    });

    var st = document.createElement('style');
    st.textContent =
        'body{position:relative}' +
        '.page-bg-wave{position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none;overflow:hidden}' +
        '.page-bg-wave path{fill:none;stroke:#8edadd;stroke-width:7;stroke-linecap:round}';
    document.head.appendChild(st);

    document.body.insertBefore(svg, document.body.firstChild);
})();


/* ---------- 4. EN / JP language switch (all pages) ---------- */
(function () {
    var DICT = {
        /* Header (all pages) */
        '会社概要': 'Company Profile',
        '募集要項': 'Recruitment',

        /* Footer (all pages) */
        '新卒採用': 'New Graduate Recruitment',
        'お問い合わせ': 'Contact',
        '⌂ 東京都渋谷区〇〇1-2-3': '⌂ 1-2-3 〇〇, Shibuya-ku, Tokyo',
        '「大手より早い段階で裁量を持ちたい」「いろいろなタイトルに関わりたい」というタイプの方お待ちしております。':
            'If you want to take on responsibility early and work on many different titles, we are waiting for you.',
        '詳しく知る ➜': 'Learn More ➜',

        /* Game page */
        '一人ひとりの個性と成長が、新たなゲーム体験を生み出す。': "Each person's individuality and growth create new game experiences.",
        '私たちは、受託開発で培った技術力と、自社タイトルの企画・開発で磨いた創造力を強みに、ゲームの可能性を追求するクリエイティブカンパニーです。':
            'We are a creative company that pursues the potential of games, combining technical skills from contract development with creativity honed through planning and developing our own titles.',
        '少人数のチーム制で、一人ひとりのアイデアや挑戦が形になりやすく、個々の成長がチーム全体の力へとつながります。さらに、XRや映像コンテンツなど、':
            "In our small team structure, everyone's ideas and challenges easily take shape, and individual growth becomes the strength of the whole team. We are also expanding into areas such as XR and video content.",
        '新たな表現領域にも挑戦し、エンターテインメントの可能性を広げています。それぞれの強みを掛け合わせ、技術と発想で新しい価値を創造する。':
            "We are also challenging new creative areas and expanding the possibilities of entertainment. By combining each person's strengths, we create new value through technology and ideas.",
        '私たちは、一人ひとりの成長とともに、心を動かす体験を生み出し続けます。': "Together with each person's growth, we will keep creating experiences that move people.",
        '渋谷のオフィスで、私服・フレックス勤務。年齢が近い社員が多く、相談しやすい雰囲気':
            'Casual clothes and flexible hours at our Shibuya office. Many colleagues are close in age, making it easy to consult each other.',
        '社内でのゲーム大会や歓迎会。一方で、集中して黙々と作業する時間も長い職場':
            'Game tournaments and welcome parties inside the company. At the same time, a workplace where focused, quiet work time is also valued.',
        'どのような働き方ができるのか、社風や職場の雰囲気について紹介します。':
            'Learn about how you can work here, and about our company culture and office atmosphere.',

        /* Company page */
        '私たちについて': 'About Us',
        '技術と創造力で、ゲームの可能性を広げる。': 'Expanding the possibilities of games with technology and creativity.',
        '私たちは、受託開発で培った技術力と、自社タイトルの企画・開発を通して磨いてきた創造力を強みに、幅広いエンターテインメントコンテンツを生み出すクリエイティブカンパニーです。':
            'We are a creative company that creates a wide range of entertainment content, drawing on our contract development expertise and the creativity we have honed through our own titles.',
        'ゲーム開発を中心に、企画から開発まで幅広い工程に携わり、ユーザーの期待を超える新しい体験の創造を目指しています。また、従来のゲーム開発にとどまらず、XRや映像コンテンツなど、新たな技術や表現方法にも積極的に挑戦しています。':
            'Focusing on game development, we take part in a wide range of processes from planning to development, aiming to create new experiences that exceed user expectations. We also actively take on new technologies and forms of expression, such as XR and video content, beyond traditional game development.',
        '一人ひとりのアイデアや個性を大切にし、それぞれの強みを掛け合わせることで、これまでにない価値を生み出し続けます。':
            "We value each person's ideas and individuality, and keep creating unprecedented value by combining their strengths.",
        '事業内容': 'Business',
        '家庭用ゲーム開発': 'Console Game Development',
        'スマートフォン向けゲーム開発': 'Smartphone Game Development',
        '受託開発・自社タイトル開発': 'Contract and Original Title Development',
        'XR・映像コンテンツ': 'XR and Video Content',
        '家庭用ゲーム機向けのゲームを企画・開発。幅広いユーザーに楽しんでもらえる作品づくりを目指しています。':
            'We plan and develop games for home consoles, aiming to create works that a wide range of players can enjoy.',
        'スマートフォンの特性を活かしたゲームの企画・開発を行い、日常の中で楽しめるエンターテインメントを提供しています。':
            'We plan and develop games that make the most of smartphones, providing entertainment you can enjoy in everyday life.',
        '企業から依頼を受けて開発する受託開発と、自社で企画から開発まで手がけるオリジナルタイトルの両方に取り組んでいます。':
            'We work on both contract development for clients and original titles that we plan and develop in-house.',
        'XRや映像コンテンツなど、新たな技術領域に挑戦。これまでのゲーム開発で培った技術や経験を活かし、新しい体験の創造を目指しています。':
            'We are challenging new technical fields such as XR and video content, using the skills and experience from our game development to create new experiences.',
        '社員数': 'Employees',
        '平均年齢': 'Average Age',
        '月平均残業時間': 'Avg. Monthly Overtime',
        '名': 'people',
        '歳': 'years',
        '時間': 'hours',
        '会社名': 'Company Name',
        '所在地': 'Location',
        '設立': 'Founded',
        '資本金': 'Capital',
        '募集職種': 'Positions',
        '株式会社アステルゲームス（Astel Games Inc.）': 'Astel Games Inc.',
        '東京都渋谷区': 'Shibuya-ku, Tokyo',
        '2008年': '2008',
        '5,000万円': 'JPY 50 million',
        '家庭用・スマートフォン向けゲームの企画・開発、XR・映像コンテンツ':
            'Planning and development of console and smartphone games, XR and video content',
        'エンジニア、デザイナー、プランナー、サウンドほか': 'Engineers, designers, planners, sound creators, and more',

        /* Work page */
        '働き方について': 'Working at Astel',
        '自分らしく働き、仲間とともに創り上げる。': 'Work in your own way and build things together with your team.',
        '私たちは、一人ひとりが自分らしく働ける環境を大切にしています。': 'We value an environment where everyone can work in their own way.',
        '渋谷のオフィスでは私服での勤務が可能で、': 'At our Shibuya office, you can work in casual clothes,',
        'フレックスタイム制を導入。自分に合った働き方を取り入れながら、': 'with flextime, so you can choose a working style that suits you,',
        '日々の仕事に取り組んでいます。': 'and tackle your daily work.',
        'また、年齢の近い社員が多く、気軽に相談や意見交換ができる': 'Many colleagues are close in age, so it is easy to ask questions and exchange ideas,',
        '雰囲気も特徴です。社内ではゲーム大会や歓迎会などのイベントも': 'which is one of our features. We also hold events such as game tournaments and welcome parties,',
        '開催され、社員同士の交流を楽しむ機会があります。': 'giving everyone a chance to enjoy time together.',
        '一方で、開発に集中して黙々と作業する時間も大切にしています。': 'At the same time, we also value time to focus quietly on development.',
        '仲間とのコミュニケーションと、ものづくりに向き合う時間。': 'Time for communication with teammates and for focusing on creating things.',
        'そのメリハリを大切にしています。': 'We value this balance.',
        '私服勤務': 'Casual Clothes',
        'フレックスタイム制': 'Flextime',
        '相談しやすい環境': 'Easy to Consult',
        'メリハリのある働き方': 'A Balanced Way of Working',
        '自分らしい服装で、リラックスして働ける環境。': 'A place where you can work comfortably in your own style.',
        '柔軟な働き方を取り入れ、自分のペースで仕事に取り組む。': 'Flexible hours that let you work at your own pace.',
        '年齢の近い社員が多く、気軽に意見交換ができる雰囲気。': 'A friendly atmosphere with many colleagues close in age, making it easy to share ideas.',
        'ゲーム大会などの交流と制作に集中する時間を大切に。': 'We value both social events like game tournaments and focused time for creating.',
        '福利厚生': 'Benefits',
        '開発・制作環境フルサポート': 'Full Support for Development Environment',
        '快適な開発環境を整え、必要な機材やソフトウェアを支給します。': 'We provide a comfortable development environment with the equipment and software you need.',
        'フリードリンク・軽食完備': 'Free Drinks and Snacks',
        'オフィスにはコーヒーや軽食を用意。気軽にリフレッシュできます。': 'Coffee and snacks are available in the office for a quick refresh.',
        'アニバーサリー休暇': 'Anniversary Leave',
        '家族の記念日などに、本人や家族が休暇を取得できます。': 'Take leave for family anniversaries and similar occasions, for yourself or your family.',
        '資格・スキル向上支援制度': 'Certification and Skill Development Support',
        '業務に役立つ知識や資格取得をサポートします。': 'We support you in gaining knowledge and certifications useful for your work.',
        '健康・メンタルケア': 'Health and Mental Care',
        '健康相談やサポートを通じて、安心して働ける環境を整えています。': 'Through health consultations and support, we create an environment where you can work with peace of mind.',
        '近距離・リモート環境手当': 'Commute and Remote Work Allowance',
        '働きやすい環境づくりをサポートします。': 'We support creating a comfortable working environment.',
        '社員インタビュー': 'Employee Interviews',
        'エンジニア職': 'Engineer',
        'デザイナー職': 'Designer',
        'Q. 入社したきっかけは？': 'Q. What made you join?',
        'Q. 仕事のやりがいは？': 'Q. What is rewarding about your work?',
        'Q. 開発のこだわりは？': 'Q. What do you care about in development?',
        'Q. デザインする際のこだわりは？': 'Q. What do you care about in design?',
        'ものづくりが好きで、ゲーム開発に携わりたいと思ったからです。': 'Because I love making things and wanted to work on game development.',
        '自分のアイデアが形になり、チームで完成させることです。': 'Seeing my ideas take shape and completing them as a team.',
        '使う人のことを考えながら、細かい部分まで丁寧に制作しています。': 'I think about the people who use it and carefully create even the smallest details.',
        'デザインを通じて新しい体験を作りたいと思ったからです。': 'Because I wanted to create new experiences through design.',
        '自分のデザインが実際の作品になることです。': 'Seeing my designs become real products.',
        '見やすさと使いやすさを大切にしています。': 'I value readability and ease of use.',

        /* Client (recruitment requirements) page */
        '募集対象': 'Eligibility',
        '雇用形態': 'Employment Type',
        '初任給': 'Starting Salary',
        '昇給・賞与': 'Raises and Bonuses',
        '諸手当': 'Allowances',
        '勤務地': 'Location',
        '勤務時間': 'Working Hours',
        '休日・休暇': 'Holidays and Leave',
        '2028年3月までに専門学校・高専・短大・大学・大学院を卒業・修了見込みの方':
            'Those expected to graduate from a vocational school, technical college, junior college, university or graduate school by March 2028',
        '※学歴・学部・学科は問いません。': 'Any educational background or major is welcome.',
        '※社会人経験がある方も歓迎いたします。': 'Candidates with work experience are also welcome.',
        '1. デザイナー（UI/UX・2D・3D）【積極採用中】': '1. Designer (UI/UX, 2D, 3D) [Actively Hiring]',
        '2. エンジニア（クライアント・サーバー・Web）【積極採用中】': '2. Engineer (Client, Server, Web) [Actively Hiring]',
        '3. プランナー（ゲーム・エンタメ企画）': '3. Planner (Game and Entertainment Planning)',
        '4. サウンドクリエイター（BGM・SE制作）': '4. Sound Creator (BGM and SE)',
        '正社員（試用期間：3ヶ月 ※試用期間中の条件変更なし）': 'Full-time (3-month probation, no change in conditions during probation)',
        '大学院了：月給 275,000円～': 'Graduate school: monthly salary from ¥275,000',
        '大学卒：月給 260,000円～': 'University graduate: monthly salary from ¥260,000',
        '専門・高専・短大卒：月給 245,000円～': 'Vocational, technical or junior college graduate: monthly salary from ¥245,000',
        '※固定残業代を含む。超過分は別途全額支給。': '※ Includes fixed overtime pay. Any overtime beyond this is paid separately in full.',
        '昇給：年1回（4月）': 'Raises: once a year (April)',
        '賞与：年2回（6月・12月）': 'Bonuses: twice a year (June and December)',
        '交通費全額支給': 'Full transportation costs covered',
        '資格・サブスク自由選択補助': 'Support for qualifications and subscriptions of your choice',
        '東京本社（東京都内／最寄り駅より徒歩5分）': 'Tokyo headquarters (within Tokyo, 5-minute walk from the nearest station)',
        '※リモートワーク併用・転勤なし': '※ Remote work available, no relocation',
        'フレックスタイム制（コアタイムなし／標準労働時間 1日8時間）': 'Flextime (no core hours, standard working time 8 hours per day)',
        '※服装・髪型自由': '※ Free dress code and hairstyle',
        '完全週休2日制（土日）、祝日': 'Full two-day weekends (Saturday and Sunday), public holidays',
        '年末年始休暇、年次有給休暇、慶弔休暇': 'New Year holidays, paid annual leave, bereavement and celebration leave',
        '年間休日125日以上': '125+ days off per year',
        '各種社会保険完備': 'Full social insurance',
        '選考フロー': 'Selection Process',
        'STEP 01｜エントリー': 'STEP 01 | Entry',
        '記載のメールアドレス、または就職ナビサイトよりご応募ください。': 'Please apply via the email address listed or through job search sites.',
        'STEP 02｜書類・作品選考': 'STEP 02 | Document and Portfolio Review',
        'ご提出いただいた書類やポートフォリオ・作品を拝見します。': 'We will review the documents, portfolio and work you submit.',
        'STEP 03｜面接（計2回）': 'STEP 03 | Interviews (2 rounds)',
        '人事担当者および現場スタッフとの面接を実施します。': 'Interviews with HR staff and team members.',
        'STEP 05｜内定': 'STEP 05 | Job Offer',
        'おめでとうございます！一緒に働ける日を楽しみにしています。': 'Congratulations! We look forward to working with you.',
        '※ご応募は当サイトのエントリーフォーム、または就職ナビサイト経由から受け付けております。':
            '※ Applications are accepted through the entry form on this site or through job search sites.',

        /* Entry page */
        '1. 希望職種（必須）': '1. Desired Position (required)',
        '2. お名前（必須）': '2. Full Name (required)',
        '3. フリガナ（必須）': '3. Name in Katakana (required)',
        '4. 学校名・学部・学科・専攻（必須）': '4. School, Faculty, Department, Major (required)',
        '5. メールアドレス（必須）': '5. Email Address (required)',
        '6. 作品・ポートフォリオURL（任意）': '6. Portfolio or Work URL (optional)',
        '7. 自己PR・応募の理由・質問など（任意）': '7. Self-PR, Reason for Applying, Questions (optional)',
        '※作品やポートフォリオがある場合はURLをご記入ください。': '※ If you have a portfolio or work, please enter the URL.',
        '選択してください': 'Please select',
        'デザイナー（UI/UX・2D・3D）': 'Designer (UI/UX, 2D, 3D)',
        'エンジニア（Web）': 'Engineer (Web)',
        'プランナー': 'Planner',
        'サウンドクリエイター': 'Sound Creator',
        '山田 太郎': 'Taro Yamada',
        'ヤマダ タロウ': 'YAMADA TARO',
        '〇〇デザイン専門学校 ゲームグラフィック科': '〇〇 Design College, Game Graphics',
        '作品の工夫した点や自己PRなどをご記入ください。': 'Tell us about your work highlights or self-PR.',
        'この内容でエントリーする': 'Submit Application',

        /* zz (new graduate recruitment) page */
        'ゲーム作りを通じて自分らしく成長し価値を生み出す。': 'Grow in your own way through game making, and create value.',
        '今のスキルより、「創りたい」という熱量を。': 'Not your current skills, but your passion to create.',
        '入ってからどこまでも伸びる場所で、圧倒的な成長を。': 'A place where you can keep growing, for outstanding growth.',
        '採用担当からのメッセージ': 'Message from Our Recruiters',
        '私たちが新卒採用で一番大切にしているのは、今できることの多さではなく「自分の手で面白いものを創り出したい」という純粋な意欲です。技術やノウハウは、入社後の実践と先輩たちのサポートでいくらでも伸ばすことができます。大切なのは、失敗を恐れずに手を動かし続ける姿勢です。':
            'What we value most in new graduate hiring is not how much you can do now, but your genuine drive to create something fun with your own hands. Skills and know-how can be developed through practice after you join and with support from senior colleagues. What matters most is the attitude of keeping your hands moving without fear of failure.',
        'また、当社には「クライアントと創り上げる受託開発」と「自分たちのアイデアを形にする自社オリジナルタイトル」の両方に関われる環境があります。ジャンルの異なる多様なプロジェクトを経験することで、特定の枠にとらわれない幅広いクリエイティブ力と技術力が身につきます。':
            'We also offer an environment where you can work on both "contract development created together with clients" and "original titles where we turn our own ideas into reality." Experiencing diverse projects across different genres helps you build creative and technical skills that are not limited to one area.',
        '学歴は一切問いません。実際に多くの専門学校卒のメンバーが、入社1年目から企画や制作の最前線で中心となって活躍しています。':
            'We do not consider educational background at all. Many members from vocational schools are already playing central roles in planning and production from their first year.',
        '「年次に関係なく早くから打席に立ちたい」「若いうちから圧倒的な経験を積みたい」そんな熱い想いを持つ皆さんとお会いできることを楽しみにしています。':
            'We look forward to meeting people who want to step up to the plate early, regardless of seniority, and gain outstanding experience while young.',
        'ユーザーの本質的な課題をデザインの力で解決し、心地よい体験と直感的な操作性を形にする仕事です。企画の初期段階からエンジニアやディレクターと並走し、サービス全体の価値を高めるクリエイティブを創り上げます。':
            "Designers solve users' core problems through design, shaping comfortable experiences and intuitive usability. From the early stages of planning, you work alongside engineers and directors to create visuals that raise the value of the whole service.",
        '事業とプロダクトの成長を牽引し、ユーザーに新しい価値を届ける仕事です。デザイナーや企画職とフラットに議論しながら、設計・開発・運用まで一貫して携わり変化に強いシステムを創り上げます。':
            'Engineers drive the growth of the business and products and deliver new value to users. You discuss openly with designers and planners, take part from design through development and operation, and build systems that are resilient to change.',
        '「どうすればユーザーがもっと夢中になるか？」を突き詰め、コンテンツの面白さの核を設計する仕事です。世界観やルールの立案から仕様書の作成、各セクションとの調整まで、プロジェクトの舵取り役として体験全体を創り上げます。':
            'Planners pursue the question "how can we make users even more absorbed?" and design the core of what makes content fun. From creating worlds and rules to writing specifications and coordinating with each team, you steer the project and shape the entire experience.',
        'BGM・効果音（SE）・ボイスの制作から実装まで、作品における「音」の体験すべてをデザインする仕事です。企画の初期段階から世界観を共有し、ユーザーの感情やプレイの爽快感を最大限に引き出すサウンドを創り上げます。':
            "Sound creators design every sound experience in a work, from producing BGM, sound effects (SE) and voice to implementing them. Sharing the world from the early planning stages, you create sound that maximizes users' emotions and the thrill of play.",
        'デザイナー': 'Designer',
        'エンジニア': 'Engineer',
        'プランナー': 'Planner',
        'サウンドクリエイター': 'Sound Creator'
    };

    var norm = function (s) { return s.replace(/\s+/g, ''); };
    var dict = {};
    Object.keys(DICT).forEach(function (k) { dict[norm(k)] = DICT[k]; });

    var saved = new Map();
    var attrSaved = new Map();

    function save(node, value) {
        if (!saved.has(node)) {
            saved.set(node, node.nodeType === 3 ? node.data : node.innerHTML);
        }
        if (node.nodeType === 3) node.data = value;
        else node.innerHTML = value;
    }

    function translate() {
        Array.prototype.forEach.call(document.body.querySelectorAll('*'), function (el) {
            if (el.closest('.lang-switch') || saved.has(el)) return;
            for (var i = 0; i < el.children.length; i++) {
                if (el.children[i].tagName !== 'BR') return;
            }
            var key = norm(el.textContent);
            if (dict[key]) save(el, dict[key]);
        });

        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (n) {
            if (!n.parentElement || n.parentElement.closest('.lang-switch')) return;
            var key = norm(n.data);
            if (key && dict[key]) save(n, dict[key]);
        });

        document.querySelectorAll('[placeholder]').forEach(function (el) {
            var key = norm(el.getAttribute('placeholder'));
            if (dict[key]) {
                if (!attrSaved.has(el)) attrSaved.set(el, el.getAttribute('placeholder'));
                el.setAttribute('placeholder', dict[key]);
            }
        });
    }

    function restore() {
        saved.forEach(function (orig, node) {
            if (node.nodeType === 3) node.data = orig;
            else node.innerHTML = orig;
        });
        saved.clear();

        attrSaved.forEach(function (orig, el) {
            el.setAttribute('placeholder', orig);
        });
        attrSaved.clear();
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switch';
    btn.style.cssText =
        'position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2000;' +
        'background:#222;color:white;border:none;padding:18px 10px;' +
        'writing-mode:vertical-rl;font-weight:bold;font-size:14px;letter-spacing:2px;' +
        'cursor:pointer;border-radius:8px 0 0 8px;box-shadow:0 2px 8px rgba(0,0,0,.25);';
    document.body.appendChild(btn);

    var current = 'jp';

    function setLang(lang) {
        if (lang === 'en') translate();
        else restore();
        current = lang;
        btn.textContent = lang === 'en' ? '日本語' : 'English';
        try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    btn.addEventListener('click', function () {
        setLang(current === 'en' ? 'jp' : 'en');
    });

    var start = 'jp';
    try { start = localStorage.getItem('lang') === 'en' ? 'en' : 'jp'; } catch (e) {}
    setLang(start);
})();