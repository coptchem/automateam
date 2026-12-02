(function () {
  'use strict';

  /* ---------- Překlady ---------- */
  var tr = {
    cz: {
      kontakt: 'Kontakt',
      tagline: 'Využijte naplno potenciál automatizace.',
      claim1: 'Vytvoříme automatizaci', claim2: 'pro vaše podnikání',
      claimSub: 'Navrhujeme a stavíme systémy přesně pro váš byznys.',
      cta: 'Úvodní konzultace zdarma',
      saveTime: 'Šetříme čas', techTitle: 'S čím pracujeme',
      f1t: 'Automatizace procesů.', f1b: 'Nastavíme procesy, které běží bez vás. Vy řešíte byznys, ne rutinu.',
      f2t: 'Aplikace na míru.', f2b: 'Umíme spojit nesourodé aplikace nebo postavit nový systém přesně podle vašich potřeb.',
      f3t: 'Mobilní aplikace.', f3b: 'iOS a Android aplikace pro zákazníky nebo pro váš interní tým.',
      bio1: 'Více než 10 let spojuji byznys s technologií. V Automateam navrhuji automatizační strategie a starám se o to, aby inteligence skutečně pracovala a pomáhala.',
      bio2: 'V Automateam mám na starosti především kód. Zaměřuji se na vývoj a nezáleží, zda se jedná o web, mobilní aplikaci nebo CRM na míru.',
      privacy: 'Zásady ochrany osobních údajů', manage: 'Spravovat souhlas',
      cookieText: 'Abychom poskytli co nejlepší služby, používáme k ukládání a/nebo přístupu k informacím o zařízení, technologie jako jsou soubory cookies. Souhlas s těmito technologiemi nám umožní zpracovávat údaje, jako je chování při procházení nebo jedinečná ID na tomto webu. Nesouhlas nebo odvolání souhlasu může nepříznivě ovlivnit určité vlastnosti a funkce.',
      accept: 'Přijmout', decline: 'Odmítnout', prefs: 'Předvolby', savePrefs: 'Uložit',
      functional: 'Funkční', always: 'Vždy aktivní',
      funcDesc: 'Technické uložení nebo přístup je nezbytně nutný pro legitimní účel umožnění použití konkrétní služby, kterou si odběratel nebo uživatel výslovně vyžádal, nebo pouze za účelem provedení přenosu sdělení prostřednictvím sítě elektronických komunikací.'
    },
    en: {
      kontakt: 'Contact',
      tagline: 'Unlock the full potential of automation.',
      claim1: 'Automation', claim2: 'that works for your business',
      claimSub: 'We design and build systems tailored to your business.',
      cta: 'Free initial consultation',
      saveTime: 'We save your time', techTitle: 'Tools we work with',
      f1t: 'Process automation.', f1b: 'We set up processes that run without you. You focus on business, not routine.',
      f2t: 'Custom applications.', f2b: 'We can connect disparate applications or build a new system exactly to your needs.',
      f3t: 'Mobile apps.', f3b: 'iOS and Android apps for your customers or your internal team.',
      bio1: 'For more than 10 years I have been connecting business with technology. At Automateam I design automation strategies and make sure intelligence truly works and helps.',
      bio2: 'At Automateam I am mainly responsible for code. I focus on development, whether it is a web, a mobile app or a custom CRM.',
      privacy: 'Privacy Policy', manage: 'Manage consent',
      cookieText: 'To provide the best experiences, we use technologies like cookies to store and/or access device information. Consenting to these technologies will allow us to process data such as browsing behaviour or unique IDs on this site. Not consenting or withdrawing consent may adversely affect certain features and functions.',
      accept: 'Accept', decline: 'Decline', prefs: 'Preferences', savePrefs: 'Save',
      functional: 'Functional', always: 'Always active',
      funcDesc: 'The technical storage or access is strictly necessary for the legitimate purpose of enabling the use of a specific service explicitly requested by the subscriber or user, or for the sole purpose of carrying out the transmission of a communication over an electronic communications network.'
    }
  };

  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------- Jazyk ---------- */
  var lang = read('at_lang') || 'cz';
  var btnEn = document.getElementById('lang-en');
  var btnCz = document.getElementById('lang-cz');

  function applyLang() {
    var t = tr[lang] || tr.cz;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (t[key] != null) nodes[i].textContent = t[key];
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'cs';
    btnEn.classList.toggle('active', lang === 'en');
    btnCz.classList.toggle('active', lang === 'cz');
  }

  btnEn.addEventListener('click', function () { lang = 'en'; store('at_lang', lang); applyLang(); });
  btnCz.addEventListener('click', function () { lang = 'cz'; store('at_lang', lang); applyLang(); });
  applyLang();

  /* ---------- Header při scrollu ---------- */
  var header = document.getElementById('header');
  function onScroll() {
    header.classList.toggle('visible', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Footer: logo scrolluje nahoru ---------- */
  document.getElementById('footer-logo').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Google Analytics — načítá se až po souhlasu ---------- */
  var GA_ID = ''; // sem doplnit measurement ID (např. 'G-XXXXXXXXXX'); prázdné = GA se nenačítá
  var gaLoaded = false;
  function loadAnalytics() {
    if (!GA_ID || gaLoaded) return;
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  /* ---------- Cookie banner ---------- */
  var banner = document.getElementById('cookie-banner');
  var prefsBox = document.getElementById('cookie-prefs');
  var funcDesc = document.getElementById('cookie-func-desc');
  var arrow = document.getElementById('cookie-arrow');
  var btnSave = document.getElementById('cookie-save');
  var btnOpenPrefs = document.getElementById('cookie-open-prefs');

  function setPrefsMode(on) {
    prefsBox.hidden = !on;
    btnSave.hidden = !on;
    btnOpenPrefs.hidden = on;
    if (!on) { funcDesc.hidden = true; arrow.textContent = '˅'; }
  }
  function openBanner() {
    setPrefsMode(false);
    banner.hidden = false;
  }
  function closeBanner() {
    banner.hidden = true;
    setPrefsMode(false);
  }
  function setConsent(val) {
    store('at_cookie_consent', val);
    closeBanner();
    if (val === 'accepted') loadAnalytics();
  }

  document.getElementById('cookie-close').addEventListener('click', closeBanner);
  document.getElementById('cookie-accept').addEventListener('click', function () { setConsent('accepted'); });
  document.getElementById('cookie-decline').addEventListener('click', function () { setConsent('declined'); });
  btnSave.addEventListener('click', function () { setConsent('necessary'); });
  btnOpenPrefs.addEventListener('click', function () { setPrefsMode(true); });
  document.getElementById('cookie-func-toggle').addEventListener('click', function () {
    funcDesc.hidden = !funcDesc.hidden;
    arrow.textContent = funcDesc.hidden ? '˅' : '˄';
  });
  document.getElementById('manage-consent').addEventListener('click', function (e) {
    e.preventDefault();
    openBanner();
  });

  var consent = read('at_cookie_consent');
  if (!consent) {
    openBanner();
  } else if (consent === 'accepted') {
    loadAnalytics();
  }

  /* ---------- Canvas animace v hero ---------- */
  var canvas = document.getElementById('hero-canvas');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, dpr = 1, gap = 72, cols = 0, rows = 0;
  var shapes = [];
  var COLORS = ['rgba(180,120,255,ALPHA)', 'rgba(110,160,255,ALPHA)', 'rgba(230,110,215,ALPHA)'];

  function newPulse() {
    var horiz = Math.random() < 0.5;
    return {
      horiz: horiz,
      line: Math.floor(Math.random() * (horiz ? rows : cols)),
      pos: Math.random() * (horiz ? W : H),
      dir: Math.random() < 0.5 ? 1 : -1,
      v: 0.5 + Math.random() * 0.9,
      trail: 60 + Math.random() * 100,
      c: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function initShapes() {
    var parent = canvas.parentElement;
    if (!parent) return;
    var r = parent.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    W = r.width; H = r.height;
    cols = Math.ceil(W / gap) + 1;
    rows = Math.ceil(H / gap) + 1;
    var n = Math.max(6, Math.round(W / 160));
    shapes = [];
    for (var i = 0; i < n; i++) shapes.push(newPulse());
  }

  function draw(animate) {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var x, y;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (x = 0; x <= W; x += gap) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (y = 0; y <= H; y += gap) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    for (x = 0; x <= W; x += gap) for (y = 0; y <= H; y += gap) {
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
    if (!animate) return;
    for (var i = 0; i < shapes.length; i++) {
      var p = shapes[i];
      p.pos += p.v * p.dir;
      var limit = p.horiz ? W : H;
      if (p.pos < -p.trail - 20 || p.pos > limit + p.trail + 20) { shapes[i] = p = newPulse(); }
      var fixed = p.line * gap;
      var x0 = p.horiz ? p.pos : fixed;
      var y0 = p.horiz ? fixed : p.pos;
      var tx = p.horiz ? p.pos - p.dir * p.trail : fixed;
      var ty = p.horiz ? fixed : p.pos - p.dir * p.trail;
      var grad = ctx.createLinearGradient(x0, y0, tx, ty);
      grad.addColorStop(0, p.c.replace('ALPHA', '0.8'));
      grad.addColorStop(1, p.c.replace('ALPHA', '0'));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.fillStyle = p.c.replace('ALPHA', '0.95');
      ctx.shadowColor = p.c.replace('ALPHA', '0.9');
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.arc(x0, y0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  window.addEventListener('resize', function () {
    initShapes();
    if (reducedMotion) draw(false);
  });
  initShapes();

  if (reducedMotion) {
    draw(false);
  } else {
    (function tick() {
      if (!W) initShapes();
      draw(true);
      requestAnimationFrame(tick);
    })();
  }
})();
