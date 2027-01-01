    (function () {
      const store = {
        get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
      };
      const rootEl = document.documentElement;
      const themeToggle = document.getElementById('themeToggle');
      const modalThemeBtn = document.getElementById('modalThemeBtn');
      const savedTheme = store.get('nadameaus-theme');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        rootEl.classList.add('dark');
      } else {
        rootEl.classList.remove('dark');
      }

      function toggleTheme() {
        const isDark = rootEl.classList.toggle('dark');
        store.set('nadameaus-theme', isDark ? 'dark' : 'light');
      }

      themeToggle.addEventListener('click', toggleTheme);
      modalThemeBtn.addEventListener('click', toggleTheme);

      const toastEl = document.getElementById('toast');
      let toastTimer = null;
      function showToast(message) {
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.remove('show');
        }, 2400);
      }

      const i18nData = {
        zh: {
          htmlLang: 'zh-CN',
          pageTitle: '那达慕斯 · 自我介绍 | 那达慕园与流星之誓 ‖ Owned and operated by 雾杆Throten / 灵慕弋Nada ',
          navAbout: '关于我',
          navProjects: '项目栏目',
          navNotes: '手札逸闻',
          navContact: '投递书信',
          navWrite: '写信给我',
          settingsBtn: '设置',
          heroBadge: '颂礼祝祭 · 猫耳礼帽 · 爱凑热闹的解惑者',
          heroHtml: `你好，我是 <span class="text-liturgy-burgundy dark:text-liturgy-goldlight underline decoration-liturgy-gold/60 decoration-2 underline-offset-8">那达慕斯</span>`,
          heroQuote: '“以颂礼之词轻启晨光，再趁着微风溜进热闹与故事里。”',
          heroDesc: '酒红披风、象牙白衬衣与鎏金纹章勾勒出祝祭司仪的温和仪态，粉发与猫耳礼帽下却藏着一颗俏皮灵动的心。既能庄重吟咏、稳妥解惑，也喜欢在人声鼎沸处听风看戏，把平淡日子谱成轻快的曲调。',
          tag1: '✦ 酒红鎏金 · 颂礼仪态',
          tag2: '✦ 雾雨轻护 · 灵动跳脱',
          tag3: '✦ 爱凑热闹 · 乐于解惑',
          ctaExplore: '探索项目栏目',
          copyMailBtn: '复制邮箱：dahminou@nadameaus.vip',
          ribbonTag: '❖ 颂礼祝祭',
          statusBadge: '前端Beta v1.2',
          cardName: '那达慕斯',
          cardSub: '永稳永妥的从容姿态，随时准备凑热闹！',
          blessingLabel: '✦ 今日祝祭签语',
          nextBlessingBtn: '换一句',
          blessings: [
            '“颂词不必总是庄严，有时一句轻巧的问候，就能点亮整座庭院。”',
            '“粉发微扬、尾尖轻晃，带着好心情出发，连风都会变得格外顺耳。”',
            '“遇到难解的结时别急着叹气，换个角度瞧瞧，答案就在光影交错处。”',
            '“愿你既有披风般的从容底气，也有听见趣事就微笑的鲜活。”'
          ],
          aboutTitle: '风:好奇的界限，谈吐的边度',
          aboutDesc: '需既有认真倾听的分寸，也要有看见新鲜事就忍不住凑近的鲜活跳脱',
          aboutC1Title: '风拂的分寸',
          aboutC1Desc: '做事讲究秩序、美感与清晰表达。无论是整理思路、还是应对繁琐社交，都会把小细节做好，微动作做好，这是构筑完美的第一步',
          aboutC2Title: '顺手解惑的灵巧',
          aboutC2Desc: '面对绕弯子的难题或卡住的节点，喜欢抽丝剥茧、换个角度切入，用轻快而不费力的思路帮人理清头绪。',
          aboutC3Title: '心中风的律动，眼中星的灵逝',
          aboutC3Desc: '不喜欢死气沉沉的角落，哪里有故事、灵感或笑声，总想靠过去听一耳朵、聊上几句，让气氛变得生动起来。',
          projectsTitle: '颂礼企划 · 项目栏目',
          projectsSub: '将灵感、庭院与星辉凝结为两座独立篇章。',
          p1Badge: '主庭院企划',
          p1Title: '那达慕园',
          p1Desc: '承载颂礼仪态与日常风露的专属庄园。这里收录了那达慕斯的世界观设定、手札随笔、视觉美学编排与交互实验，如同一座随时敞开大门的酒红鎏金庭院，迎候每一位来访者驻足小憩。',
          p1Tag1: '✦ 庄园设定与档案',
          p1Tag2: '✦ 美学与交互实验',
          p1Action: '阅览手札 →',
          p2Badge: '星辉新章',
          p2Title: '流星之誓',
          p2Desc: '以划破夜幕的流光为信标，凝结银辉与誓约的全新企划篇章。在「流星之誓（NADSILFUR）」中，轻盈的灵思与未知的远方交汇，记录那些转瞬即逝却值得铭记的约定与奇想。',
          p2Tag1: '✦ 流星意象与叙事',
          p2Tag2: '✦ 银辉誓约企划',
          p2Action: '共赴星约 →',
          notesTitle: '祝祭台旁的手札',
          tabGreeting: '初见祝词',
          tabCuriosity: '热闹趣闻',
          tabLetters: '直接联系我?!',
          notes: {
            greeting: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">很高兴在酒红丝带与微风拂过的时刻与你相遇。</p>
              <p>我是<strong>那达慕斯</strong>。无论你是来聊创作灵感、分享旅途中的小插曲，还是想找个人说说心里话，我都带着祝祭般的诚意与好奇心认真倾听。</p>
            `,
            curiosity: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">哪里有热闹与好故事，哪里就有我好奇的目光。</p>
              <p>一句俏皮的调侃、一段奇妙的设定，或是谁刚想出来的灵感火花，都能让我驻足半晌。若能顺手帮上忙、替人解开一点困惑，就更开心了。</p>
            `,
            letters: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">欢迎投递一封信，与我展开从容的对话。</p>
              <p>我的联系邮箱是 <strong class="font-mono text-liturgy-burgundy dark:text-liturgy-mint">dahminou@nadameaus.vip</strong>。无论是简短问候还是详细交流，我都会仔细阅读并尽快回复。</p>
            `
          },
          contactTitle: '寄一封信给那达慕斯',
          contactDesc: '无论是合作邀约、创意探讨还是随笔问候，都欢迎投递到我的信箱，或在这里拟好草稿后一键发出。',
          mailLabel: '专属联络信箱',
          copyShortBtn: '复制',
          mailTip1: '写明主题与你的想法，我会更快梳理并回应你的来信。',
          mailTip2: '日常交流、故事分享、设计/内容协作均欢迎。',
          labelName: '你的称呼',
          placeholderName: '例如：旅人 / 某位听众',
          labelEmail: '你的回信邮箱（选填）',
          labelMsg: '信件内容',
          placeholderMsg: '写下你想对我说的话、交流的主题或合作细节……',
          sendMailBtn: '打开邮件客户端发送',
          copyDraftBtn: '复制信件草稿',
          footerName: '那达慕斯',
          footerBless: '愿颂歌与微风伴你一路顺遂',
          modalHeading: '设置 · 关于',
          modalQuickPref: '快捷偏好设置',
          modalThemeBtn: '切换明暗主题',
          aboutSectionTitle: '关于与法律声明',
          legal1Title: '1. 非注册 IP 声明与法律信息',
          legal1Body: '明确声明：<strong>那达慕斯 / Nadâmeaus</strong> 不是一个注册 IP，不构成任何注册商标、已登记知识产权或官方商业品牌。本页面仅用于个人自我介绍、风格展示与交流联络；页面中涉及的游戏视觉风格、同人审美或创作灵感仅作表达参考，相关游戏作品及官方元素之知识产权归各自权利人所有。使用本页面信息或进行联络时，请遵守所在国家及地区的相关法律法规与网络规范；因不当使用或擅自曲解本页面内容所引发的法律责任与纠纷，均由行为人自行承担，本页面与创作者不承担超出法定范围的连带责任。',
          legal2Title: '2. 法语翻译声明',
          legal2Body: '本页面中的法语翻译完全由 <strong>Google</strong> 生成，未经人工精简、润色或母语审校，<strong>可能存在语义偏差、表达不够简练或错漏</strong>。若涉及正式沟通、严肃事务或精确表达，请以中文原文或联络邮箱 <span class="font-mono underline">dahminou@nadameaus.vip</span> 确认核对，切勿将机器生成的法语译文视为经过权威校定的正式文本。',
          legal3Title: '3. GitHub 前端文件与源码辅助声明及法律信息',
          legal3Body: '本页面为 <strong>GitHub 前端文件</strong>（由 <strong>雾杆Throten</strong> 维护与发布）。任何协助、教唆、提供工具或以任何方式辅助他人篡改、劫持、仿冒、恶意注入、抓取滥用或破坏本前端源码与托管服务的行为，<strong>必究</strong>！创作者及权利方保留依据《著作权法》《网络安全法》《反不正当竞争法》及 GitHub 相关服务条款与适用法律，采取下架投诉、证据保全、追究民事赔偿或向监管与司法机关举报等一切法律措施的权利。',
          closeBtn: '我已了解并关闭',
          copiedToast: (val) => `已复制：${val}`,
          draftCopiedToast: '已复制信件草稿',
          emptyMsgToast: '先写下几句想说的话吧',
          openingMailToast: '正在唤起邮件客户端……',
          draftRecipient: (mail) => `收件人：那达慕斯 <${mail}>`,
          draftSender: (name) => `发件人：${name}`,
          draftReply: (email) => `回信邮箱：${email}`,
          draftDefaultBody: '你好，那达慕斯！',
          mailSubject: (name) => `致那达慕斯的信 — 来自${name || '好奇的我'}`
        },
        fr: {
          htmlLang: 'fr',
          pageTitle: 'Nadâmeaus · Présentation | château de Nadâmeaus & NADSILFUR',
          navAbout: 'À propos',
          navProjects: 'Projets',
          navNotes: 'Carnets',
          navContact: 'Correspondance',
          navWrite: 'M’écrire',
          settingsBtn: 'Paramètres',
          heroBadge: 'Hymne & Ruban · Chapeau à Oreilles · Curieux & Serviable',
          heroHtml: `Bonjour, je suis <span class="text-liturgy-burgundy dark:text-liturgy-goldlight underline decoration-liturgy-gold/60 decoration-2 underline-offset-8">Nadâmeaus</span>`,
          heroQuote: '« J’ouvre l’aube d’un chant doux, puis je file au gré du vent vers les récits animés. »',
          heroDesc: 'Cape bordeaux, chemise ivoire et ornements dorés dessinent l’allure paisible d’un célébrant, tandis que les cheveux roses et le chapeau à oreilles cachent un esprit vif et espiègle. Sérieux quand il faut guider et éclaircir, curieux dès qu’une histoire s’anime.',
          tag1: '✦ Bordeaux & Or · Élégance',
          tag2: '✦ Brume & Élan · Agilité',
          tag3: '✦ Esprit Curieux · À l’écoute',
          ctaExplore: 'Découvrir les projets',
          copyMailBtn: 'Copier : dahminou@nadameaus.vip',
          ribbonTag: '❖ Hymne & Rituel',
          statusBadge: 'Front-end Beta v1.2',
          cardName: 'Nadâmeaus',
          cardSub: 'La courtoisie d’un assistant de rite, et la curiosité prête à s’animer',
          blessingLabel: '✦ Mot du Jour',
          nextBlessingBtn: 'Suivant',
          blessings: [
            '« Un chant n’a pas toujours besoin d’être solennel : un mot léger suffit parfois à éclairer la cour. »',
            '« Mèches roses au vent et pas alerte : quand l’humeur est claire, même la brise semble sourire. »',
            '« Devant un nœud serré, inutile de soupirer : changez d’angle, la clarté surgit souvent au détour de l’ombre. »',
            '« Puisse votre journée mêler l’assurance d’un manteau d’or à la joie d’une belle découverte. »'
          ],
          aboutTitle: 'Au-delà du chant, le vent et la curiosité',
          aboutDesc: 'Comme un jeune officiant paré de pourpre et d’or, j’aime allier écoute attentive et goût vif pour les trouvailles du quotidien.',
          aboutC1Title: 'Justesse & Cérémonial',
          aboutC1Desc: 'Attentif à l’ordre, à la forme et à la clarté. Qu’il s’agisse d’écrire, d’organiser ou de répondre, j’aime garder un ton serein.',
          aboutC2Title: 'Éclaircir avec adresse',
          aboutC2Desc: 'Face à une impasse ou une question détournée, j’aime démêler les fils en douceur pour faire émerger une piste simple.',
          aboutC3Title: 'Joie de partager l’instant',
          aboutC3Desc: 'J’aime les lieux vivants, les histoires qui circulent et les idées qui fusent — toujours partant pour écouter et donner un coup de main.',
          projectsTitle: 'Rubriques de Projets',
          projectsSub: 'Deux chapitres dédiés entre domaine pourpre et éclat stellaire.',
          p1Badge: 'Domaine Principal',
          p1Title: '那达慕园',
          p1Desc: 'Le domaine consacré aux rituels doux et aux notes quotidiennes. Il rassemble l’univers de Nadâmeaus, ses carnets, son esthétique pourpre et or ainsi que ses expérimentations visuelles, comme une cour toujours ouverte aux visiteurs.',
          p1Tag1: '✦ Archives & Univers',
          p1Tag2: '✦ Esthétique & Essais',
          p1Action: 'Lire les carnets →',
          p2Badge: 'Nouveau Chapitre',
          p2Title: '流星之誓',
          p2Desc: 'Guidé par l’éclat d’une étoile filante fendant la nuit, NADSILFUR unit lueur argentée et serment stellaire. Ce projet recueille les élans fugaces, les récits lointains et les promesses dignes d’être gardées en mémoire.',
          p2Tag1: '✦ Récit & Étoile Filante',
          p2Tag2: '✦ Serment d’Argent',
          p2Action: 'Rejoindre le serment →',
          notesTitle: 'Notes près de l’Autel',
          tabGreeting: 'Accueil',
          tabCuriosity: 'Échos Animés',
          tabLetters: 'Courrier',
          notes: {
            greeting: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">Ravi de croiser votre route entre ruban pourpre et brise légère.</p>
              <p>Je suis <strong>Nadâmeaus</strong>. Que vous veniez partager une idée, un souvenir de voyage ou simplement discuter, je vous écoute avec attention et curiosité.</p>
            `,
            curiosity: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">Là où s’animent les récits et les trouvailles, mon regard s’arrête volontiers.</p>
              <p>Une réplique malicieuse, une idée inattendue ou une petite énigme animent vite la journée — et aider à y voir plus clair rend l’instant encore plus doux.</p>
            `,
            letters: `
              <p class="font-serif text-lg font-semibold text-liturgy-deepred dark:text-liturgy-goldlight">N’hésitez pas à m’écrire pour un échange posé.</p>
              <p>Mon adresse est <strong class="font-mono text-liturgy-burgundy dark:text-liturgy-mint">dahminou@nadameaus.vip</strong>. Qu’il s’agisse d’un bonjour ou d’un projet, je lirai votre message avec soin.</p>
            `
          },
          contactTitle: 'Envoyer une Lettre à Nadâmeaus',
          contactDesc: 'Pour une collaboration, un échange d’idées ou un mot amical, écrivez directement à mon adresse ou préparez votre brouillon ci-dessous.',
          mailLabel: 'Adresse de Contact',
          copyShortBtn: 'Copier',
          mailTip1: 'Précisez l’objet et votre idée afin que je puisse vous répondre clairement.',
          mailTip2: 'Discussions, récits et collaborations créatives sont les bienvenus.',
          labelName: 'Votre nom ou pseudo',
          placeholderName: 'Ex. : Voyageur / Auditeur',
          labelEmail: 'Votre adresse de réponse (facultatif)',
          labelMsg: 'Votre message',
          placeholderMsg: 'Écrivez ce que vous souhaitez partager avec Nadâmeaus…',
          sendMailBtn: 'Ouvrir la messagerie',
          copyDraftBtn: 'Copier le brouillon',
          footerName: 'Nadâmeaus',
          footerBless: 'Que le chant et la brise vous accompagnent',
          modalHeading: 'Paramètres · À propos',
          modalQuickPref: 'Préférences rapides',
          modalThemeBtn: 'Clair / Sombre',
          aboutSectionTitle: 'À propos et mentions légales',
          legal1Title: '1. Mention de non-enregistrement de PI et informations légales',
          legal1Body: 'Il est expressément précisé que <strong>那达慕斯 / Nadâmeaus</strong> n’est pas une propriété intellectuelle enregistrée et ne constitue ni une marque déposée ni une marque commerciale officielle. Cette page sert uniquement à la présentation personnelle, à l’affichage d’un style et à la prise de contact ; les références esthétiques ou d’inspiration liées à un jeu ou à des créations de fans sont purement illustratives, les droits d’auteur et éléments officiels appartenant à leurs titulaires respectifs. L’utilisateur doit respecter les lois et règles applicables ; toute responsabilité juridique liée à un usage abusif ou à une interprétation détournée incombe à son auteur.',
          legal2Title: '2. Mention relative à la traduction française',
          legal2Body: 'La traduction française de cette page a été entièrement générée par <strong>Google</strong>, sans synthèse, révision éditoriale ni validation linguistique humaine ; des imprécisions, formulations maladroites, omissions ou erreurs peuvent donc subsister. Pour toute communication formelle ou question précise, veuillez vous référer au texte chinois original ou écrire à <span class="font-mono underline">dahminou@nadameaus.vip</span> ; cette traduction automatique ne saurait faire foi comme texte officiel.',
          legal3Title: '3. Fichiers front-end GitHub, assistance au code source et mentions légales',
          legal3Body: 'Cette page est un fichier front-end hébergé sur GitHub (maintenu et publié par <strong>雾杆Throten</strong>). Toute aide, incitation, fourniture de moyens ou assistance de quelque nature que ce soit visant à altérer, détourner, usurper, injecter du code malveillant, racler abusivement ou compromettre le code source front-end et l’hébergement fera l’objet de poursuites ! Les ayants droit se réservent tous recours juridiques, signalements, actions civiles ou saisines des autorités compétentes en vertu des lois applicables et des conditions d’utilisation de GitHub.',
          closeBtn: 'Compris et fermer',
          copiedToast: (val) => `Copié : ${val}`,
          draftCopiedToast: 'Brouillon copié',
          emptyMsgToast: 'Écrivez d’abord quelques mots',
          openingMailToast: 'Ouverture de la messagerie…',
          draftRecipient: (mail) => `Destinataire : Nadâmeaus <${mail}>`,
          draftSender: (name) => `Expéditeur : ${name}`,
          draftReply: (email) => `Réponse à : ${email}`,
          draftDefaultBody: 'Bonjour Nadâmeaus, j’aimerais échanger avec vous…',
          mailSubject: (name) => `Message pour Nadâmeaus — de ${name || 'Visiteur'}`
        }
      };

      let currentLang = store.get('nadameaus-lang') === 'fr' ? 'fr' : 'zh';
      let blessingIndex = 0;
      let activeTabKey = 'greeting';

      const blessingQuote = document.getElementById('blessingQuote');
      const nextBlessingBtn = document.getElementById('nextBlessingBtn');
      const noteTabs = document.querySelectorAll('.note-tab');
      const noteContent = document.getElementById('noteContent');
      const langToggle = document.getElementById('langToggle');
      const modalLangBtn = document.getElementById('modalLangBtn');

      async function copyToClipboard(text, successMsg) {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            showToast(successMsg);
            return;
          }
        } catch (_) {}
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          showToast(successMsg);
        } catch (_) {
          showToast(currentLang === 'fr' ? 'Échec de la copie : ' + text : '复制失败，请手动复制：' + text);
        }
      }

      function styleNoteTabs(selectedTab) {
        noteTabs.forEach((t) => {
          const active = t === selectedTab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          t.className = active
            ? 'note-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-liturgy-burgundy text-liturgy-ivory border border-liturgy-gold/60 transition-all cursor-pointer'
            : 'note-tab px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-liturgy-parchment dark:bg-liturgy-night text-liturgy-deepred dark:text-liturgy-ivory/80 hover:border-liturgy-burgundy border border-transparent transition-all cursor-pointer';
        });
      }

      function applyLanguage(lang, animateBlessing = false) {
        currentLang = lang;
        store.set('nadameaus-lang', lang);
        const dict = i18nData[lang];

        document.documentElement.lang = dict.htmlLang;
        document.title = dict.pageTitle;
        const switchLabel = lang === 'fr' ? '中 / FR' : 'FR / 中';
        langToggle.textContent = switchLabel;
        modalLangBtn.textContent = switchLabel;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const key = el.getAttribute('data-i18n');
          if (typeof dict[key] === 'string') {
            if (/^legal\dBody$/.test(key)) el.innerHTML = dict[key];
            else el.textContent = dict[key];
          }
        });

        const heroTitleEl = document.getElementById('heroTitle');
        if (heroTitleEl) {
          heroTitleEl.innerHTML = dict.heroHtml;
        }

        document.getElementById('senderName').placeholder = dict.placeholderName;
        document.getElementById('messageBody').placeholder = dict.placeholderMsg;

        const nextText = dict.blessings[blessingIndex % dict.blessings.length];
        if (animateBlessing) {
          blessingQuote.style.opacity = '0';
          setTimeout(() => {
            blessingQuote.textContent = nextText;
            blessingQuote.style.opacity = '1';
          }, 140);
        } else {
          blessingQuote.textContent = nextText;
        }

        noteContent.innerHTML = dict.notes[activeTabKey] || dict.notes.greeting;
      }

      function handleLangToggle() {
        applyLanguage(currentLang === 'zh' ? 'fr' : 'zh', false);
        showToast(currentLang === 'fr' ? 'Passé au français · Nadâmeaus' : '已切换至中文 · 那达慕斯');
      }

      langToggle.addEventListener('click', handleLangToggle);
      modalLangBtn.addEventListener('click', handleLangToggle);

      // 设置弹窗交互
      const settingsModal = document.getElementById('settingsModal');
      const settingsToggle = document.getElementById('settingsToggle');
      const closeSettingsBtn = document.getElementById('closeSettingsBtn');
      const closeSettingsFooterBtn = document.getElementById('closeSettingsFooterBtn');

      function openSettings() {
        settingsModal.classList.remove('hidden');
        settingsModal.classList.add('flex');
      }

      function closeSettings() {
        settingsModal.classList.add('hidden');
        settingsModal.classList.remove('flex');
      }

      settingsToggle.addEventListener('click', openSettings);
      closeSettingsBtn.addEventListener('click', closeSettings);
      closeSettingsFooterBtn.addEventListener('click', closeSettings);
      settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
          closeSettings();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !settingsModal.classList.contains('hidden')) {
          closeSettings();
        }
      });

      document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-copy');
          copyToClipboard(val, i18nData[currentLang].copiedToast(val));
        });
      });

      nextBlessingBtn.addEventListener('click', () => {
        const list = i18nData[currentLang].blessings;
        blessingIndex = (blessingIndex + 1) % list.length;
        applyLanguage(currentLang, true);
      });

      noteTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          activeTabKey = tab.getAttribute('data-tab') || 'greeting';
          styleNoteTabs(tab);
          noteContent.innerHTML = i18nData[currentLang].notes[activeTabKey] || i18nData[currentLang].notes.greeting;
        });
      });

      const contactForm = document.getElementById('contactForm');
      const copyDraftBtn = document.getElementById('copyDraftBtn');

      function buildDraftText() {
        const dict = i18nData[currentLang];
        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const body = document.getElementById('messageBody').value.trim();
        const lines = [
          dict.draftRecipient('dahminou@nadameaus.vip'),
          name ? dict.draftSender(name) : '',
          email ? dict.draftReply(email) : '',
          '',
          body || dict.draftDefaultBody
        ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));
        return lines.join('\n');
      }

      copyDraftBtn.addEventListener('click', () => {
        copyToClipboard(buildDraftText(), i18nData[currentLang].draftCopiedToast);
      });

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const dict = i18nData[currentLang];
        const name = document.getElementById('senderName').value.trim();
        const body = document.getElementById('messageBody').value.trim();
        if (!body) {
          showToast(dict.emptyMsgToast);
          document.getElementById('messageBody').focus();
          return;
        }
        const subject = encodeURIComponent(dict.mailSubject(name));
        const mailBody = encodeURIComponent(buildDraftText());
        window.location.href = `mailto:dahminou@nadameaus.vip?subject=${subject}&body=${mailBody}`;
        showToast(dict.openingMailToast);
      });

      // 立绘随鼠标做立体倾斜
      const stage = document.getElementById('heroStage');
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        stage.addEventListener('pointermove', (e) => {
          const r = stage.getBoundingClientRect();
          stage.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg');
          stage.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
        });
        const reset = () => {
          stage.style.setProperty('--rx', '0deg');
          stage.style.setProperty('--ry', '0deg');
        };
        stage.addEventListener('pointerleave', reset);
        stage.addEventListener('pointercancel', reset);
      }

      applyLanguage(currentLang, false);
    })();