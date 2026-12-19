/* ==========================================================================
   Landing page — plain-language entry point for the two audiences
   (factory owner / worker). Short, ordered, no jargon without explanation.
   The long explanation lives on its own pages: "trust" (what gets checked and
   what happens after the hire) and "about" (the full story, pricing, FAQ).
   ========================================================================== */
window.FA = window.FA || {};

/* Small shared helper: a numbered "how to register" list */
function faqItem(isEn, q, a) {
  return '<details class="faq-item"><summary>' + q + '</summary><p>' + a + '</p></details>';
}

/* Count the real numbers the build already holds, for the hero counters */
function faHomeNumbers(state) {
  /* one source of truth: the same function the numbers page reads */
  var n = window.FA.numbers ? window.FA.numbers(state) : null;
  if (n) return { jobs: n.jobs, workers: n.workers, zones: n.zones };
  return { jobs: (state.jobPosts || []).length, workers: (state.workers || []).length, zones: 0 };
}

window.FA.renderLandingView = function () {
  var state = window.FA.store.getState();
  var store = window.FA.store;
  var isEn = state.lang === "en";
  var icons = window.FA.icons;
  var nums = faHomeNumbers(state);

  /* ---------------- 1. hero + role chooser ---------------- */
  var heroHtml =
    '<section class="hero-section hero-plain">' +
      '<div class="hero-grid-pattern"></div>' +
      '<div class="hero-glow glow-a"></div>' +
      '<div class="hero-glow glow-b"></div>' +
      '<div class="container hero-stack">' +
        '<div class="btn-row hero-quick-jobs">' +
          '<button type="button" class="btn btn-outline-light" data-nav="jobs">' + icons.briefcase + (isEn ? "All open jobs" : "كل الوظائف المتاحة") + '</button>' +
          '<button type="button" class="btn btn-outline-light" data-nav="governorates">' + icons.pin + (isEn ? "Jobs by markaz" : "الوظائف حسب المركز") + '</button>' +
        '</div>' +
        '<span class="hero-pill"><span class="pulse-dot"></span>' +
          (isEn ? "Sohag first · free for workers" : "سوهاج الأول • مجاني للعمال") +
        '</span>' +
        '<h1 class="hero-title hero-title-plain">' +
          (isEn ? 'Your factory needs workers? Or a job <span class="hl">near home</span>?'
                : 'مصنعك محتاج عمال؟ ولا بتدوّر على شغل <span class="hl">قريب من بيتك</span>؟') +
        '</h1>' +
        '<p class="hero-lead hero-lead-plain">' +
          (isEn
            ? "The factory writes what it needs. The worker registers once. We rank the nearest and the most suitable."
            : 'المصنع يكتب طلبه، والعامل يسجّل مرة واحدة، وإحنا نرشّح الأقرب والأنسب.') +
        '</p>' +
        '<div class="hero-stats hero-stats-plain">' +
          '<div class="hero-stat"><strong data-count="' + nums.jobs + '">' + nums.jobs + '</strong><span>' + (isEn ? "open jobs" : "وظيفة متاحة") + '</span></div>' +
          '<div class="hero-stat"><strong data-count="' + nums.workers + '">' + nums.workers + '</strong><span>' + (isEn ? "registered workers" : "عامل مسجّل") + '</span></div>' +
          '<div class="hero-stat"><strong data-count="' + nums.zones + '">' + nums.zones + '</strong><span>' + (isEn ? "industrial areas" : "منطقة صناعية") + '</span></div>' +
        '</div>' +
        '<span class="stats-demo-tag">' + (isEn ? "demo figures — sample data, not a live count" : "أرقام تجريبية — بيانات أمثلة، مش إحصاء حقيقي") + '</span>' +
        '<div class="start-here" id="start-here">' +
          '<div class="start-here-head">' +
            '<h2>' + (isEn ? "Start here — pick who you are" : "ابدأ من هنا — اختار أنت مين") + '</h2>' +
            '<span class="muted-sm">' + (isEn ? "Registering takes about 2 minutes" : "التسجيل بياخد دقيقتين تقريباً") + '</span>' +
          '</div>' +
          '<div class="role-grid" data-stagger>' +

            '<article class="role-card role-card-factory" data-spot>' +
              '<div class="role-head">' +
                '<span class="role-icon">' + icons.factory + '</span>' +
                '<div>' +
                  '<h3>' + (isEn ? "I own a factory" : "أنا صاحب مصنع") + '</h3>' +
                  '<p>' + (isEn ? "Post a request, see the nearest suitable workers." : "انشر طلبك، وشوف أقرب العمال المناسبين.") + '</p>' +
                '</div>' +
              '</div>' +
              '<ul class="step-chips">' +
                '<li><b>1</b>' + (isEn ? "Factory data" : "بيانات المصنع") + '</li>' +
                '<li><b>2</b>' + (isEn ? "The request" : "طلب العمالة") + '</li>' +
                '<li><b>3</b>' + (isEn ? "Shortlist" : "المرشحين") + '</li>' +
              '</ul>' +
              '<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-factory">' +
                (isEn ? "Register my factory" : "سجّل مصنعك الآن") +
              '</button>' +
              '<div class="role-links">' +
                '<button type="button" class="link-btn" data-nav="factory">' + (isEn ? "See the portal first" : "شوف بوابة المصنع الأول") + '</button>' +
                '<span class="muted-sm">' + (isEn ? "Demo data inside" : "جواها بيانات تجريبية") + '</span>' +
              '</div>' +
            '</article>' +

            '<article class="role-card role-card-worker" data-spot>' +
              '<div class="role-head">' +
                '<span class="role-icon">' + icons.userCheck + '</span>' +
                '<div>' +
                  '<h3>' + (isEn ? "I want work" : "عايز شغل") + '</h3>' +
                  '<p>' + (isEn ? "Factory, shop, restaurant, clinic or daily work — register free." : "مصنع، محل، مطعم، عيادة، أو يومية — سجّل مجاناً.") + '</p>' +
                '</div>' +
              '</div>' +
              '<ul class="step-chips step-chips-4">' +
                '<li><b>1</b>' + (isEn ? "Your ID" : "بطاقتك") + '</li>' +
                '<li><b>2</b>' + (isEn ? "Where you live" : "ساكن فين") + '</li>' +
                '<li><b>3</b>' + (isEn ? "Your trade" : "صنعتك") + '</li>' +
                '<li><b>4</b>' + (isEn ? "Phone + code" : "رقمك والكود") + '</li>' +
              '</ul>' +
              '<button type="button" class="btn btn-amber btn-lg btn-block" data-nav="worker">' +
                (isEn ? "Register my profile — free" : "سجّل ملفك مجاناً") +
              '</button>' +
              '<div class="role-links">' +
                '<button type="button" class="link-btn" data-nav="jobs">' + (isEn ? "See open jobs first" : "شوف الوظائف المتاحة الأول") + '</button>' +
                '<span class="muted-sm">' + (isEn ? "0 EGP, no commission" : "٠ جنيه، بدون عمولة") + '</span>' +
              '</div>' +
            '</article>' +

          '</div>' +
          '<div class="trial-row">' +
            '<button type="button" class="btn btn-outline-light btn-sm" data-action="start-worker-trial">' +
              (isEn ? "Try as a worker — no sign-up" : "جرّب كعامل من غير تسجيل") + '</button>' +
            '<span class="muted-sm">' + (isEn ? "Sample data, nothing saved" : "بيانات أمثلة، ومفيش حاجة بتتحفظ") + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 2. open jobs strip ---------------- */
  var jobs = (state.jobPosts || []).slice(0, 4);
  var jobsHtml =
    '<section class="section" id="jobs-strip">' +
      '<div class="container">' +
        '<div class="split-head">' +
          '<div>' +
            '<span class="section-eyebrow">' + (isEn ? "For workers" : "للعامل") + '</span>' +
            '<h2 class="section-title">' + (isEn ? "Jobs open right now" : "شغل متاح دلوقتي") + '</h2>' +
            '<p class="section-subtitle">' + (isEn
              ? "Pay, shift and area are written on every post."
              : 'الأجر والوردية والمنطقة مكتوبين على كل إعلان.') + '</p>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" data-nav="jobs">' + (isEn ? "All jobs" : "كل الوظائف") + '</button>' +
        '</div>' +
        window.FA.demoNote(isEn, isEn
          ? "Demo listings: the jobs and the “verified” badges below are examples built into the demo, not live vacancies."
          : 'إعلانات تجريبية: الوظائف وشارات «موثّق» اللي تحت أمثلة جوه النسخة، مش وظائف حقيقية متاحة.') +
        '<div class="jobs-grid" data-stagger>' +
          jobs.map(function (j) {
            return '<article class="job-card job-card-simple" data-spot>' +
              '<div class="job-head">' +
                '<div><h3 class="job-title">' + store.getRoleLabel(j.roleId) + '</h3>' +
                '<div class="job-factory">' + (isEn ? j.factoryEn : j.factoryAr) + '</div></div>' +
                (j.verified ? '<span class="badge badge-emerald">' + (isEn ? "Verified · sample" : "موثّق · مثال") + '</span>' : '') +
              '</div>' +
              '<div class="job-facts">' +
                '<div><span>' + (isEn ? "Pay" : "الأجر") + '</span><strong>' + Number(j.salary).toLocaleString("en-US") +
                  (j.salaryType === "daily" ? (isEn ? " EGP / day" : " ج.م / يوم") : (isEn ? " EGP / month" : " ج.م / شهر")) + '</strong></div>' +
                '<div><span>' + (isEn ? "Shift" : "الوردية") + '</span><strong>' + store.getShiftLabel(j.shiftId) + '</strong></div>' +
                '<div><span>' + (isEn ? "Area" : "المنطقة") + '</span><strong>' + store.getZoneLabel(j.zoneId) + '</strong></div>' +
                '<div><span>' + (isEn ? "Openings" : "عدد المطلوب") + '</span><strong>' + j.count + '</strong></div>' +
              '</div>' +
              '<button type="button" class="btn btn-primary btn-block" data-nav="jobs">' + (isEn ? "See this job" : "شوف الوظيفة") + '</button>' +
            '</article>';
          }).join("") +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 3. two quiet doors to the detail pages ---------------- */
  var doorsHtml =
    '<section class="section-sm doors-section">' +
      '<div class="container">' +
        '<div class="doors-grid">' +
          '<button type="button" class="door" data-nav="trust" data-spot>' +
            '<span class="door-icon">' + icons.shield + '</span>' +
            '<span class="door-text">' +
              '<strong>' + (isEn ? "Trust & verification" : "الثقة والتحقق") + '</strong>' +
              '<span>' + (isEn
                ? "What gets checked before any match, and what happens after the hire."
                : 'إيه اللي بيتفحص قبل أي ترشيح، وإيه اللي بيحصل بعد التعيين.') + '</span>' +
            '</span>' +
            '<span class="door-arrow">' + icons.chevron + '</span>' +
          '</button>' +
          '<button type="button" class="door" data-nav="about" data-spot>' +
            '<span class="door-icon amber">' + icons.cash + '</span>' +
            '<span class="door-text">' +
              '<strong>' + (isEn ? "Prices & plans" : "الأسعار والباقات") + '</strong>' +
              '<span>' + (isEn
                ? "Free for the worker, always. The factory pays for what it needs."
                : 'العامل مجاناً دايماً، والمصنع بيدفع على قد احتياجه.') + '</span>' +
            '</span>' +
            '<span class="door-arrow">' + icons.chevron + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  return heroHtml + jobsHtml + doorsHtml;
};

/* ==========================================================================
   "About the platform" — the long-form explanation, pricing and questions,
   kept out of the landing page so the first screen stays short.
   ========================================================================== */
window.FA.renderAboutView = function () {
  var state = window.FA.store.getState();
  var t = window.FA.t;
  var data = window.FA.data;
  var isEn = state.lang === "en";

  var activeStepObj = data.howItWorks.find(function (s) {
    return s.step === state.activeHowStep;
  }) || data.howItWorks[0];

  var intro =
    '<section class="section-sm">' +
      '<div class="container container-narrow">' +
        '<div class="page-head">' +
          '<h1 class="page-title">' + (isEn ? "About Forsatak Aqrab — the full explanation" : "عن فرصتك أقرب — الشرح الكامل") + '</h1>' +
          '<p class="page-sub">' + (isEn
            ? "This page is the long version for partners and reviewers. The short version is on the home page: the factory posts a request, the worker registers once, and we match them by trade and distance."
            : 'الصفحة دي هي الشرح الطويل للشركاء ولجنة التقييم. الشرح القصير موجود في الصفحة الرئيسية: المصنع ينشر طلبه، العامل يسجّل ملفه مرة واحدة، وإحنا بنرشّح بالمهارة والمسافة.') + '</p>' +
        '</div>' +
        '<div class="glossary">' +
          '<strong>' + (isEn ? "Words used on this page, in plain Arabic:" : "كلمات مستخدمة في الصفحة دي، ومعناها بالبسيط:") + '</strong>' +
          '<ul>' +
            '<li><span>B2B</span>' + (isEn ? "Business sells to business — here: factories pay, not workers." : "شركة بتتعامل مع شركات — هنا يعني المصانع هي اللي بتدفع، مش العمال.") + '</li>' +
            '<li><span>' + (isEn ? "SME" : "SMEs (منشآت صغيرة ومتوسطة)") + '</span>' + (isEn ? "Small and medium factories." : "مصانع صغيرة أو متوسطة الحجم.") + '</li>' +
            '<li><span>' + (isEn ? "Matching" : "المطابقة") + '</span>' + (isEn ? "Ranking the workers who fit a request best, by skill, distance and shift." : "ترتيب العمال اللي يناسبوا الطلب، بالمهارة والمسافة والوردية.") + '</li>' +
            '<li><span>' + (isEn ? "Pipeline" : "مسار التوظيف") + '</span>' + (isEn ? "The steps from first contact to signing: contacted, interviewed, hired." : "مراحل من أول تواصل لحد التعيين: تواصلنا، قابلناه، اتعبّن.") + '</li>' +
            '<li><span>' + (isEn ? "BMC" : "نموذج العمل (BMC)") + '</span>' + (isEn ? "A one-page map of how the business makes money and what it costs." : "خريطة في صفحة واحدة بتوضح المشروع بيكسب منين ومصروفاته إيه.") + '</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</section>';

  var problemSolutionHtml =
    '<section class="section">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + t("probEyebrow") + '</span>' +
          '<h2 class="section-title">' + t("probTitle") + '</h2>' +
          '<p class="section-subtitle">' + t("probSub") + '</p>' +
        '</div>' +
        '<div class="comparison-grid">' +
          '<div class="comparison-card problem">' +
            '<span class="badge badge-rose">' + (isEn ? "Before Forsatak Aqrab" : "التحدي الحالي") + '</span>' +
            '<h3 style="margin:12px 0 4px;font-size:1.3rem;">' + t("probBadTitle") + '</h3>' +
            '<ul class="comparison-list">' +
              data.comparison.problems.map(function (item) {
                return '<li><span class="icon-circle bad">✕</span><div><strong>' + (isEn ? item.enTitle : item.arTitle) +
                  '</strong><p style="margin:2px 0 0;color:var(--text-secondary);font-size:0.9rem;">' + (isEn ? item.enDesc : item.arDesc) + '</p></div></li>';
              }).join("") +
            '</ul>' +
          '</div>' +
          '<div class="comparison-card solution">' +
            '<span class="badge badge-emerald">' + (isEn ? "With Forsatak Aqrab" : "الحل الذكي") + '</span>' +
            '<h3 style="margin:12px 0 4px;font-size:1.3rem;">' + t("probGoodTitle") + '</h3>' +
            '<ul class="comparison-list">' +
              data.comparison.solutions.map(function (item) {
                return '<li><span class="icon-circle good">' + window.FA.icons.check + '</span><div><strong>' + (isEn ? item.enTitle : item.arTitle) +
                  '</strong><p style="margin:2px 0 0;color:var(--text-secondary);font-size:0.9rem;">' + (isEn ? item.enDesc : item.arDesc) + '</p></div></li>';
              }).join("") +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';

  var valuePropsHtml =
    '<section class="section section-muted">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + t("vpEyebrow") + '</span>' +
          '<h2 class="section-title">' + t("vpTitle") + '</h2>' +
          '<p class="section-subtitle">' + t("vpSub") + '</p>' +
        '</div>' +
        '<div class="grid-4">' +
          data.valueProps.map(function (vp) {
            return '<div class="card card-hover">' +
              '<div class="feature-icon-box ' + vp.color + '">' + window.FA.icons[vp.icon] + '</div>' +
              '<h3 style="font-size:1.12rem;margin-bottom:8px;">' + (isEn ? vp.enTitle : vp.arTitle) + '</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">' + (isEn ? vp.enDesc : vp.arDesc) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>' +
    '</section>';

  var segmentsHtml =
    '<section class="section">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + t("segEyebrow") + '</span>' +
          '<h2 class="section-title">' + t("segTitle") + '</h2>' +
          '<p class="section-subtitle">' + t("segSub") + '</p>' +
        '</div>' +
        '<div class="grid-4">' +
          data.segments.map(function (seg) {
            return '<div class="card card-hover">' +
              '<span class="badge badge-teal" style="margin-bottom:12px;">' + (isEn ? seg.tagEn : seg.tagAr) + '</span>' +
              '<h3 style="font-size:1.08rem;margin-bottom:8px;">' + (isEn ? seg.enTitle : seg.arTitle) + '</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">' + (isEn ? seg.enDesc : seg.arDesc) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>' +
    '</section>';

  var howItWorksHtml =
    '<section id="how-it-works" class="section section-muted">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + t("howEyebrow") + '</span>' +
          '<h2 class="section-title">' + t("howTitle") + '</h2>' +
          '<p class="section-subtitle">' + t("howSub") + '</p>' +
        '</div>' +
        '<div class="process-grid">' +
          data.howItWorks.map(function (item) {
            var isActive = item.step === state.activeHowStep;
            return '<button type="button" class="process-step ' + (isActive ? "active" : "") + '" data-how-step="' + item.step + '" style="text-align:start;">' +
              '<div class="step-number">' + item.step + '</div>' +
              '<h3 style="font-size:1rem;margin:0;color:var(--navy-900);">' + (isEn ? item.enTitle : item.arTitle) + '</h3>' +
              '<p style="font-size:0.86rem;color:var(--text-secondary);margin:0;">' + (isEn ? item.enDesc : item.arDesc) + '</p>' +
            '</button>';
          }).join("") +
        '</div>' +
        '<div class="process-detail-banner">' +
          '<div>' +
            '<span class="badge badge-teal" style="margin-bottom:6px;">' + (isEn ? "Activity #" : "النشاط الرئيسي رقم ") + activeStepObj.step + '</span>' +
            '<div style="font-weight:800;font-size:1.05rem;color:var(--navy-900);">' + (isEn ? activeStepObj.enOutput : activeStepObj.arOutput) + '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-nav="factory">' +
            (isEn ? "Experience this workflow" : "جرّب هذا المسار في بوابة المصانع") +
          '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- pricing (moved here from the home page) ---------------- */
  var pricingHtml = window.FA.pricingSection(isEn);
  var verifyHtml =
    '<section class="section section-muted" id="verify-section">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "Trust model" : "نموذج الثقة") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "What each side has to prove" : "ماذا يثبت كل طرف قبل الترشيح؟") + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "Identity, location and practical credibility are checked on both sides before any match is shown."
            : "الهوية والموقع والمصداقية العملية تُفحص للطرفين قبل عرض أي ترشيح.") + '</p>' +
        '</div>' +
        window.FA.vfy.comparisonTable(isEn) +
        '<div class="btn-row" style="margin-top:18px;justify-content:center;">' +
          '<button type="button" class="btn btn-primary" data-nav="worker">' + (isEn ? "Worker verification flow" : "مسار تحقق العامل") + '</button>' +
          '<button type="button" class="btn btn-outline" data-nav="factory">' + (isEn ? "Factory verification flow" : "مسار تحقق المصنع") + '</button>' +
          '<button type="button" class="btn btn-outline" data-nav="trust">' + (isEn ? "How verification works" : "الثقة والتحقق") + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- FAQ (moved here from the home page) ---------------- */
  var faqHtml =
    '<section class="section" id="faq">' +
      '<div class="container container-narrow">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "Questions people ask" : "أسئلة بتتكرر") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "Answers in plain words" : "إجابات بالكلام البسيط") + '</h2>' +
        '</div>' +
        faqItem(isEn, isEn ? "Is registration really free?" : "التسجيل مجاني فعلاً؟",
          isEn ? "For the worker, yes: free registration, free applying, and no commission taken from the salary. For the factory there are paid packages, starting at 450 EGP for a single post."
               : "للعامل: أيوه، التسجيل مجاني والتقديم مجاني ومفيش أي عمولة على المرتب. للمصنع: فيه باقات مدفوعة، أقل واحدة ٤٥٠ جنيه للإعلان الواحد.") +
        faqItem(isEn, isEn ? "What papers do I need?" : "محتاج أوراق إيه؟",
          isEn ? "Worker: the national ID card (front and back). An experience certificate or a short work video helps you get picked faster. Factory: commercial registry, tax card and the factory address."
               : "العامل: بطاقة الرقم القومي (وش وضهر). وشهادة خبرة أو فيديو قصير للشغل بيساعد إنه يتختار أسرع. المصنع: السجل التجاري والبطاقة الضريبية وتاريخ سريانهم وعنوان المصنع.") +
        faqItem(isEn, isEn ? "How do I know the other side is real?" : "إزاي أعرف إن الطرف التاني حقيقي؟",
          isEn ? "We check the factory's registry and address, and the worker's ID and phone number. Whoever finishes the checks gets a green “Verified” badge, and every post shows it. The detail is on the trust page."
               : "إحنا بنراجع سجل المصنع وعنوانه، وبنراجع هوية العامل ورقم تليفونه. اللي يخلّص الفحص بياخد شارة «موثّق» الخضراء، وبتظهر على كل إعلان. والتفاصيل في صفحة الثقة والتحقق.") +
        faqItem(isEn, isEn ? "I own a small workshop or a new project. Can I use it?" : "عندي ورشة صغيرة أو مشروع جديد، ينفع؟",
          isEn ? "Yes. There is a pay-per-post package for occasional hiring, and a separate section for new projects that are still getting their papers."
               : "أيوه. فيه باقة «دفع للإعلان» لو احتياجك مش دايم، وفيه قسم مخصص للمشاريع الناشئة اللي لسه بتجهّز أوراقها.") +
        faqItem(isEn, isEn ? "I am not good with phones. Is it hard?" : "أنا مش بعرف أستخدم الموبايل كويس. صعب؟",
          isEn ? "Every step is a button and a short answer; there is very little typing. If you get stuck, the support page takes your problem and the team answers you."
               : "كل خطوة فيها أزرار وإجابات قصيرة، والكتابة قليلة جداً. ولو وقفت في حاجة، صفحة «الدعم» بتاخد مشكلتك وفريق المنصة بيرد عليك.") +
        faqItem(isEn, isEn ? "Where does my data go?" : "بياناتي بتروح فين؟",
          isEn ? "In this demo everything stays in your own browser and the “reset sample data” button clears it. On the real platform the data sits on the platform's server and is shown only to the factory you are matched with."
               : "في النسخة التجريبية دي كل حاجة بتتحفظ في المتصفح بتاعك، وزر «إعادة ضبط البيانات التجريبية» بيمسحها. في المنصة الحقيقية البيانات بتتحفظ على سيرفر المنصة وبتظهر بس للمصنع اللي انت مرشح له.") +
      '</div>' +
    '</section>';

  return intro + problemSolutionHtml + valuePropsHtml + segmentsHtml + howItWorksHtml +
    pricingHtml + verifyHtml + faqHtml;
};

/* ==========================================================================
   Prices & plans — one section, used on its own page and inside "about".
   ========================================================================== */
window.FA.pricingSection = function (isEn) {
  var state = window.FA.store.getState();
  var data = window.FA.data;
  var bulkCount = Math.max(1, Math.min(500, Number(state.bulkWorkersCount) || 1));
  var unitRate = bulkCount >= 50 ? 150 : bulkCount >= 30 ? 170 : 190;
  var bulkTotal = (bulkCount * unitRate).toLocaleString("en-US");

  return '<section id="pricing-section" class="section">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "Cost" : "التكلفة") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "Simple and clear: the worker pays nothing" : "بسيطة وواضحة: العامل مش بيدفع حاجة") + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "Registering, applying and getting hired are free for the worker. Only the factory pays, and only for what it needs."
            : 'التسجيل والتقديم والتعيين مجانيين للعامل. المصنع بس هو اللي بيدفع، وعلى قد احتياجه.') + '</p>' +
        '</div>' +
        '<div class="free-workers-callout">' +
          '<div>' +
            '<strong style="font-size:1.05rem;color:var(--emerald-700);display:block;">' +
              (isEn ? "Worker: 0 EGP — always" : "للعامل: صفر جنيه — دايماً") + '</strong>' +
            '<span style="font-size:0.9rem;color:var(--navy-800);">' +
              (isEn ? "No registration fee, no commission on your salary, no broker in the middle." : "مفيش رسوم تسجيل، ولا عمولة على المرتب، ولا سمسار في النص.") + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-navy btn-sm" data-nav="worker">' + (isEn ? "Register as a worker" : "سجّل كعامل") + '</button>' +
        '</div>' +
        '<h3 class="sub-head">' + (isEn ? "For the factory: pick the package that fits you" : "للمصنع: اختار الباقة اللي على قدّك") + '</h3>' +
        '<div class="grid-4">' +
          data.pricingPlans.map(function (plan) {
            var features = isEn ? plan.featuresEn : plan.featuresAr;
            var priceText = plan.isBulk ? bulkTotal : plan.priceEgp;
            var periodText = plan.isBulk
              ? (isEn ? "EGP / " + bulkCount + " workers" : "ج.م / باقة " + bulkCount + " عاملاً")
              : (isEn ? plan.periodEn : plan.periodAr);
            return (
              '<div class="pricing-card ' + (plan.featured ? "featured" : "") + '">' +
                '<div>' +
                  '<span class="badge ' + (plan.featured ? "badge-teal" : "badge-navy") + '">' + (isEn ? plan.badgeEn : plan.badgeAr) + '</span>' +
                  '<h3 style="margin:12px 0 6px;font-size:1.12rem;">' + (isEn ? plan.enTitle : plan.arTitle) + '</h3>' +
                  '<p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">' + (isEn ? plan.enDesc : plan.arDesc) + '</p>' +
                  '<div class="pricing-price">' + priceText + ' <span>' + periodText + '</span></div>' +
                  (plan.isBulk
                    ? '<div class="bulk-calculator">' +
                        '<label for="bulk-count" style="font-size:0.8rem;font-weight:700;display:block;margin-bottom:6px;">' +
                          (isEn ? "How many workers?" : "عايز كام عامل؟") + '</label>' +
                        '<div class="bulk-count-row">' +
                          '<input id="bulk-count" type="number" class="form-control" inputmode="numeric" min="1" max="500" step="1" value="' + bulkCount + '" />' +
                          '<span class="bulk-count-unit">' + (isEn ? "workers" : "عامل") + '</span>' +
                        '</div>' +
                        '<span class="form-hint">' + unitRate + (isEn ? " EGP per worker at this count." : " ج.م للعامل في العدد ده.") + '</span>' +
                      '</div>'
                    : '') +
                  '<ul class="pricing-list">' +
                    features.map(function (f) {
                      return '<li><span style="color:var(--emerald-600);margin-top:2px;">' + window.FA.icons.check + '</span><span>' + f + '</span></li>';
                    }).join('') +
                  '</ul>' +
                '</div>' +
                '<button type="button" class="btn ' + (plan.featured ? "btn-primary" : "btn-outline") + '" data-action="select-plan" data-plan-id="' + plan.id + '">' +
                  (isEn ? "Start with this plan" : "ابدأ بالباقة دي") +
                '</button>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</div>' +
    '</section>';
};

window.FA.renderPricingView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  return '<section class="section-sm">' +
    '<div class="container container-narrow">' +
      '<div class="page-head">' +
        '<span class="section-eyebrow">' + (isEn ? "Prices" : "الأسعار") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "Prices & plans" : "الأسعار والباقات") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "The worker pays nothing. The factory pays for what it needs, and picks the count itself."
          : 'العامل مش بيدفع حاجة. المصنع بيدفع على قد احتياجه، وهو اللي بيحدد العدد.') + '</p>' +
      '</div>' +
    '</div>' +
  '</section>' + window.FA.pricingSection(isEn);
};
