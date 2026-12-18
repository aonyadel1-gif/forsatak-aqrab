/* ==========================================================================
   Trust & verification page — the long explanation that used to sit on the
   home page: what gets checked, the proof table, and what happens after the
   hire. Kept on its own page so the home screen stays short.
   ========================================================================== */
window.FA = window.FA || {};

window.FA.renderTrustView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var icons = window.FA.icons;
  var v = window.FA.vfy;

  /* ---------------- page head ---------------- */
  var headHtml =
    '<section class="page-hero trust-hero">' +
      '<div class="hero-grid-pattern"></div>' +
      '<div class="hero-glow glow-a"></div>' +
      '<div class="hero-glow glow-b"></div>' +
      '<div class="container page-hero-inner">' +
        '<span class="section-eyebrow eyebrow-onDark">' + (isEn ? "Trust & verification" : "الثقة والتحقق") + '</span>' +
        '<h1 class="page-hero-title">' + (isEn
          ? "How we know the other side is real"
          : 'إزاي بنتأكد إن الطرف التاني حقيقي') + '</h1>' +
        '<p class="page-hero-sub">' + (isEn
          ? "This page is the detail: what gets checked on the worker and on the factory, and what happens after the hire. No promises, just the steps as they are."
          : 'الصفحة دي فيها التفاصيل: إيه اللي بيتفحص في العامل وإيه اللي بيتفحص في المصنع، وإيه اللي بيحصل بعد التعيين. مفيش وعود، دي الخطوات زي ما هي.') + '</p>' +
        '<div class="jump-chips">' +
          '<button type="button" class="jump-chip" data-jump="what-we-check">' + (isEn ? "What we check" : "إيه اللي بنفحصه") + '</button>' +
          '<button type="button" class="jump-chip" data-jump="proof-table">' + (isEn ? "Who proves what" : "مين بيثبت إيه") + '</button>' +
          '<button type="button" class="jump-chip" data-jump="after-hire">' + (isEn ? "After the hire" : "بعد التعيين") + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 1. what we check ---------------- */
  var checks = isEn ? [
    { icon: "shield", title: "The worker's identity", text: "The national ID card, front and back. The number is read from the photo and registered once only — a second registration with the same number stops." },
    { icon: "pin", title: "Where the worker lives", text: "His markaz inside Sohag, the nearest industrial zone, and a map pin if he wants one. The factory sees the distance before it picks anyone." },
    { icon: "userCheck", title: "The worker's trade", text: "The trade and the years of experience, and the last factory he worked in. That is what feeds the ranking." },
    { icon: "factory", title: "The factory itself", text: "Commercial registry and tax card with their expiry dates, the factory address and photos, and the HR officer's code. The request is not shown to workers before that review." }
  ] : [
    { icon: "shield", title: "هوية العامل", text: "بطاقة الرقم القومي وش وضهر. الرقم بيتقرأ من الصورة وبيتسجل مرة واحدة بس — لو نفس الرقم اتسجل قبل كده، التسجيل بيقف." },
    { icon: "pin", title: "العامل ساكن فين", text: "المركز جوه سوهاج، وأقرب منطقة صناعية، وتثبيت على الخريطة لو حب. المصنع بيشوف المسافة قبل ما يرشّح حد." },
    { icon: "userCheck", title: "صنعة العامل", text: "الصنعة وسنين الخبرة وآخر مصنع اشتغل فيه. دي الحاجات اللي بيدخل بيها في ترتيب المرشحين." },
    { icon: "factory", title: "المصنع نفسه", text: "السجل التجاري والبطاقة الضريبية وتاريخ سريانهم، وعنوان المصنع وصوره، وكود مسؤول التوظيف. الطلب مش بيظهر للعمال غير بعد المراجعة دي." }
  ];

  var checksHtml =
    '<section class="section" id="what-we-check">' +
      '<div class="container">' +
        '<div class="split-head">' +
          '<div>' +
            '<span class="section-eyebrow">' + (isEn ? "Before any match" : "قبل أي ترشيح") + '</span>' +
            '<h2 class="section-title">' + (isEn ? "Four things we check" : "أربع حاجات بنتأكد منها") + '</h2>' +
            '<p class="section-subtitle">' + (isEn
              ? "Both sides go through it. Nothing is shown to the other side before its own check is done."
              : 'الطرفين بيعدّوا منها. مفيش حاجة بتتعرض على الطرف التاني قبل ما فحصها يخلص.') + '</p>' +
          '</div>' +
          '<p class="head-note">' + (isEn
            ? "A green “Verified” badge means the check finished. Anything still under review says so on its own line."
            : 'شارة «موثّق» الخضراء معناها إن الفحص خلص. وأي حاجة لسه بتتراجع مكتوب عليها كده.') + '</p>' +
        '</div>' +
        '<div class="chk-grid" data-stagger>' +
          checks.map(function (c, i) {
            return '<article class="chk-card" data-spot>' +
              '<span class="chk-num">' + ("0" + (i + 1)) + '</span>' +
              '<span class="chk-icon">' + (icons[c.icon] || icons.shield) + '</span>' +
              '<h3>' + c.title + '</h3>' +
              '<p>' + c.text + '</p>' +
            '</article>';
          }).join("") +
        '</div>' +
        '<p class="trust-note">' + (isEn
          ? "In this demo every automated check is simulated and labelled on screen. The real platform calls an SMS provider and a national-ID verification service."
          : 'في النسخة التجريبية دي كل فحص آلي محاكاة ومكتوب عليه في الشاشة. المنصة الحقيقية بتستخدم مزود رسائل SMS وخدمة تحقق من الرقم القومي.') + '</p>' +
      '</div>' +
    '</section>';

  /* ---------------- 2. the proof table ---------------- */
  var sidePoints = isEn ? [
    "The badge means the check finished. It is not a guarantee from us about the other side.",
    "Every rating and every report hangs off one named placement, not a loose chat message.",
    "Neither side reads the other's private words — each sees that a report exists and what it is about."
  ] : [
    "الشارة معناها إن الفحص خلص، مش ضمان مننا على الطرف التاني.",
    "كل تقييم وكل بلاغ مربوط بتعيين واحد بالاسم، مش رسالة سايبة في الشات.",
    "محدش بيقرا كلام التاني — كل طرف بيعرف إن فيه بلاغ مفتوح وموضوعه إيه."
  ];

  var verifyHtml =
    '<section class="section section-muted" id="proof-table">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "The proof model" : "نموذج الإثبات") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "Who proves what, before the match" : "مين بيثبت إيه قبل الترشيح؟") + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "The same questions go to both sides. This table is what decides who gets the green badge."
            : 'نفس الأسئلة بتتسأل للطرفين. الجدول ده هو اللي بيحدد مين بياخد الشارة الخضراء.') + '</p>' +
        '</div>' +
        '<div class="verify-split">' +
          '<div class="verify-table-col">' + v.comparisonTable(isEn) + '</div>' +
          '<aside class="verify-side" data-spot>' +
            '<h3>' + (isEn ? "What the badge actually means" : "الشارة معناها إيه بالظبط") + '</h3>' +
            '<ul class="tick-list">' +
              sidePoints.map(function (p) {
                return '<li><span class="tick">' + icons.check + '</span><span>' + p + '</span></li>';
              }).join("") +
            '</ul>' +
            '<div class="verify-side-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-nav="worker">' + (isEn ? "Worker verification" : "تحقق العامل") + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-nav="factory">' + (isEn ? "Factory verification" : "تحقق المصنع") + '</button>' +
              '<button type="button" class="link-btn" data-nav="idverify">' + (isEn ? "ID card step by step" : "توثيق البطاقة خطوة بخطوة") + '</button>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 3. after the hire ---------------- */
  var afterCards = isEn ? [
    {
      icon: "factory",
      tag: "The factory side",
      title: "The factory rates the worker, and tells us",
      text: "Four marks after every placement: commitment, care, skill, attendance. If the worker is not committed, the factory reports a reason on that exact placement."
    },
    {
      icon: "userCheck",
      tag: "The worker side",
      title: "The worker rates the place, and tells us",
      text: "Four marks too: pay on time, safety, treatment, and whether the place kept the deal. If something is wrong, he reports it on the same placement."
    },
    {
      icon: "shield",
      tag: "The platform",
      title: "We act, and both sides follow the status",
      text: "Four defined moves: a formal warning, a replacement request, suspending the account, or closing the complaint. Both sides see the status and the reason, and both scores move with it."
    }
  ] : [
    {
      icon: "factory",
      tag: "ناحية المصنع",
      title: "المصنع بيقيّم العامل، وبيقولنا",
      text: "أربع علامات بعد كل تعيين: الالتزام، الاهتمام، المهارة، الحضور. ولو العامل مش ملتزم، المصنع بيبلّغ بسبب واضح على التعيين ده بالذات."
    },
    {
      icon: "userCheck",
      tag: "ناحية العامل",
      title: "العامل بيقيّم المكان، وبيقولنا",
      text: "وأربع علامات كمان: المرتب في ميعاده، السلامة، المعاملة، والالتزام بالاتفاق. ولو فيه مشكلة، بيبلّغ عنها على نفس التعيين."
    },
    {
      icon: "shield",
      tag: "المنصة",
      title: "إحنا بنتحرك، والطرفين بيتابعوا الحالة",
      text: "أربع إجراءات محددة: تنبيه، طلب استبدال، إيقاف الحساب، أو إغلاق الشكوى. الطرفين بيشوفوا الحالة والسبب، والدرجات بتتغير معاها."
    }
  ];

  var afterHtml =
    '<section class="section" id="after-hire">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "After the hire" : "بعد التعيين") + '</span>' +
          '<h2 class="section-title">' + (isEn
            ? "Hiring is not the end of the story"
            : 'التعيين مش آخر الحكاية') + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "Finding a name was never the hard part. Whether the person who came actually cares about the work is. So every placement stays open after the hire: the factory answers for it, the worker answers for it, and we move when either of them reports."
            : 'لاقي الاسم عمره ما كان المشكلة. المشكلة هل اللي جه بيهتم بالشغل فعلاً. عشان كده كل تعيين بيفضل مفتوح بعد التعيين: المصنع مسؤول عنه، والعامل مسؤول عنه، وإحنا بنتحرك لما أي حد فيهم يبلّغ.') + '</p>' +
        '</div>' +
        '<ol class="timeline" data-stagger>' +
          afterCards.map(function (c, i) {
            return '<li class="tl-item">' +
              '<span class="tl-dot">' + (icons[c.icon] || icons.shield) + '</span>' +
              '<div class="tl-card" data-spot>' +
                '<span class="tl-step">' + (isEn ? "Step " : "خطوة ") + (i + 1) + ' · ' + c.tag + '</span>' +
                '<h3>' + c.title + '</h3>' +
                '<p>' + c.text + '</p>' +
              '</div>' +
            '</li>';
          }).join("") +
        '</ol>' +
        '<p class="trust-note">🔒 ' + (isEn
          ? "Each side sees that a report exists and what it is about. Neither reads the other's own words, and nothing gets lost in a chat."
          : 'كل طرف بيعرف إن فيه بلاغ مفتوح وموضوعه إيه، ومحدش بيقرا كلام التاني، ومفيش حاجة بتضيع في الشات.') + '</p>' +
        '<div class="btn-row btn-row-center">' +
          '<button type="button" class="btn btn-primary" data-action="go-factory-followup">' + (isEn ? "Try it in the factory portal" : "جرّبها في بوابة المصنع") + '</button>' +
          '<button type="button" class="btn btn-outline" data-action="go-my-work">' + (isEn ? "See it as a worker" : "شوفها كعامل") + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- closing band ---------------- */
  var closeHtml =
    '<section class="section-sm trust-close">' +
      '<div class="container">' +
        '<div class="trust-close-inner">' +
          '<div>' +
            '<strong>' + (isEn ? "Ready when you are" : "لو خلصت قراية، ابدأ") + '</strong>' +
            '<span>' + (isEn
              ? "The worker form is four steps and the phone number comes last."
              : 'فورم العامل أربع خطوات، ورقم التليفون آخر خطوة.') + '</span>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-amber" data-nav="worker">' + (isEn ? "Register as a worker" : "سجّل كعامل") + '</button>' +
            '<button type="button" class="btn btn-primary" data-nav="factory">' + (isEn ? "Register a factory" : "سجّل مصنعك") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';

  return headHtml + checksHtml + verifyHtml + afterHtml + window.FA.fieldStory(isEn) + closeHtml;
};
