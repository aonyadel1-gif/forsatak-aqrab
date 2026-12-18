/* ==========================================================================
   Landing page — plain-language entry point for the two audiences
   (factory owner / worker). Short, ordered, no jargon without explanation.
   ========================================================================== */
window.FA = window.FA || {};

/* Small shared helper: a numbered "how to register" list */
function faqItem(isEn, q, a) {
  return '<details class="faq-item"><summary>' + q + '</summary><p>' + a + '</p></details>';
}

window.FA.renderLandingView = function () {
  var state = window.FA.store.getState();
  var store = window.FA.store;
  var isEn = state.lang === "en";
  var icons = window.FA.icons;

  /* ---------------- 1. hero + role chooser ---------------- */
  var heroHtml =
    '<section class="hero-section hero-plain">' +
      '<div class="hero-grid-pattern"></div>' +
      '<div class="container hero-stack">' +
        '<div class="btn-row" style="justify-content:center;margin-bottom:22px;">' +
          '<button type="button" class="btn btn-outline-light" data-nav="jobs">' + (isEn ? "All open jobs" : "كل الوظائف المتاحة") + '</button>' +
          '<button type="button" class="btn btn-outline-light" data-nav="governorates">' + (isEn ? "Jobs by markaz" : "الوظائف حسب المركز") + '</button>' +
        '</div>' +
        '<span class="hero-pill"><span class="pulse-dot"></span>' +
          (isEn ? "Sohag first · factories and workers in the same governorate · free for workers" : "سوهاج الأول • مصانع وعمال في نفس المحافظة • مجاني للعمال") +
        '</span>' +
        '<h1 class="hero-title hero-title-plain">' +
          (isEn ? 'Your factory needs workers? Or you need a job near home?'
                : 'مصنعك محتاج عمال؟ ولا بتدوّر على شغل قريب من بيتك؟') +
        '</h1>' +
        '<p class="hero-lead hero-lead-plain">' +
          (isEn
            ? "Forsatak Aqrab connects a factory owner with the worker who lives nearest to him. The factory posts what it needs, the worker registers once, and we rank the closest and most suitable people by trade, experience and distance. No brokers, no fake ads."
            : 'فرصتك أقرب بيوصّل صاحب المصنع بالعامل اللي ساكن قريب منه. المصنع يكتب محتاج إيه، والعامل يسجّل ملفه مرة واحدة، وإحنا نرشّح الأنسب حسب الصنعة والخبرة والمسافة. من غير سماسرة ومن غير إعلانات وهمية.') +
        '</p>' +
        '<div class="start-here" id="start-here">' +
          '<div class="start-here-head">' +
            '<h2>' + (isEn ? "Start here — pick who you are" : "ابدأ من هنا — اختار أنت مين") + '</h2>' +
            '<span class="muted-sm">' + (isEn ? "Registering takes about 2 minutes" : "التسجيل بياخد دقيقتين تقريباً") + '</span>' +
          '</div>' +
          '<div class="role-grid">' +

            '<article class="role-card role-card-factory">' +
              '<div class="role-head">' +
                '<span class="role-icon">' + icons.factory + '</span>' +
                '<div>' +
                  '<h3>' + (isEn ? "I own a factory" : "أنا صاحب مصنع") + '</h3>' +
                  '<p>' + (isEn ? "Post a hiring request in two minutes and see the nearest suitable workers." : "انشر طلب العمالة في دقيقتين، وشوف أقرب العمال المناسبين ليك.") + '</p>' +
                '</div>' +
              '</div>' +
              '<ol class="mini-steps">' +
                '<li><span class="mini-num">1</span><span>' + (isEn ? "Register the factory: name, address, commercial registry and tax card." : "سجّل بيانات المصنع: الاسم، العنوان، السجل التجاري والبطاقة الضريبية.") + '</span></li>' +
                '<li><span class="mini-num">2</span><span>' + (isEn ? "Write the request: trade, how many workers, pay, shift and start date." : "اكتب طلب العمالة: الصنعة، عدد العمال، الأجر، الوردية، وميعاد البدء.") + '</span></li>' +
                '<li><span class="mini-num">3</span><span>' + (isEn ? "Review the shortlist, then call the worker and set the interview." : "شوف المرشحين مرتّبين بالمطابقة، وكلّم العامل وحدّد المقابلة.") + '</span></li>' +
              '</ol>' +
              '<button type="button" class="btn btn-primary btn-lg btn-block" data-action="start-factory">' +
                (isEn ? "Register my factory" : "سجّل مصنعك الآن") +
              '</button>' +
              '<div class="role-links">' +
                '<button type="button" class="link-btn" data-nav="factory">' + (isEn ? "See the factory portal first" : "شوف بوابة المصنع الأول") + '</button>' +
                '<span class="muted-sm">' + (isEn ? "Demo data inside" : "جواها بيانات تجريبية") + '</span>' +
              '</div>' +
            '</article>' +

            '<article class="role-card role-card-worker">' +
              '<div class="role-head">' +
                '<span class="role-icon">' + icons.userCheck + '</span>' +
                '<div>' +
                  '<h3>' + (isEn ? "I am looking for a job" : "أنا عامل بدوّر على شغل") + '</h3>' +
                  '<p>' + (isEn ? "Register free, and get jobs near your home sent to your phone." : "سجّل ملفك مجاناً، ووصلك شغل قريب من بيتك على الموبايل.") + '</p>' +
                '</div>' +
              '</div>' +
              '<ol class="mini-steps">' +
                '<li><span class="mini-num">1</span><span>' + (isEn ? "Your name, mobile number and a photo of your ID card." : "اسمك ورقم تليفونك وصورة بطاقة الرقم القومي.") + '</span></li>' +
                '<li><span class="mini-num">2</span><span>' + (isEn ? "Where you live in Sohag and the nearest industrial zone." : "مكان سكنك في سوهاج وأقرب منطقة صناعية ليك.") + '</span></li>' +
                '<li><span class="mini-num">3</span><span>' + (isEn ? "Your trade and experience, then apply to a job with one click." : "صنعتك وسنين خبرتك، وبعدها قدّم على أي وظيفة بضغطة واحدة.") + '</span></li>' +
              '</ol>' +
              '<button type="button" class="btn btn-amber btn-lg btn-block" data-nav="worker">' +
                (isEn ? "Register my profile — free" : "سجّل ملفك مجاناً") +
              '</button>' +
              '<div class="role-links">' +
                '<button type="button" class="link-btn" data-nav="jobs">' + (isEn ? "See open jobs first" : "شوف الوظائف المتاحة الأول") + '</button>' +
                '<span class="muted-sm">' + (isEn ? "0 EGP, no commission" : "٠ جنيه، بدون عمولة") + '</span>' +
              '</div>' +
            '</article>' +

          '</div>' +
          '<p class="start-here-foot">' +
            (isEn
              ? "Not sure where to start? Factory owner → press the green button. Looking for work → press the orange button. Neither one needs an account or a password to look around."
              : 'مش عارف تبدأ منين؟ صاحب مصنع → اضغط الزر الأخضر. بتدوّر على شغل → اضغط الزر البرتقالي. الاتنين مش محتاجين حساب ولا كلمة سر عشان تتفرّج.') +
          '</p>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 2. open jobs strip ---------------- */
  var jobs = (state.jobPosts || []).slice(0, 4);
  var jobsHtml =
    '<section class="section">' +
      '<div class="container">' +
        '<div class="section-header section-header-start">' +
          '<span class="section-eyebrow">' + (isEn ? "For workers" : "للعامل") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "Jobs open right now" : "شغل متاح دلوقتي") + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "Every post shows the pay, the shift, the area and the interview address before you apply."
            : 'كل إعلان مكتوب فيه الأجر والوردية والمنطقة وعنوان المقابلة قبل ما تقدّم.') + '</p>' +
        '</div>' +
        '<div class="jobs-grid">' +
          jobs.map(function (j) {
            return '<article class="job-card job-card-simple">' +
              '<div class="job-head">' +
                '<div><h3 class="job-title">' + store.getRoleLabel(j.roleId) + '</h3>' +
                '<div class="job-factory">' + (isEn ? j.factoryEn : j.factoryAr) + '</div></div>' +
                (j.verified ? '<span class="badge badge-emerald">' + (isEn ? "Verified" : "موثّق") + '</span>' : '') +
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

  /* ---------------- 3. what we check (trust, in plain words) ---------------- */
  var trustItems = isEn ? [
    { icon: "shield", title: "The worker's identity", text: "We look at the national ID card (front and back) and a personal photo, and make sure the ID number is registered only once." },
    { icon: "pin", title: "Where the worker lives", text: "His markaz inside Sohag, the nearest industrial zone and a map pin, so the factory knows the worker is really nearby." },
    { icon: "userCheck", title: "The worker's experience", text: "Years of experience, the last factory, and a certificate or a short video of him doing the work." },
    { icon: "factory", title: "The factory itself", text: "Commercial registry, tax card and the factory address, checked before the request is shown to workers." }
  ] : [
    { icon: "shield", title: "هوية العامل", text: "بنشوف بطاقة الرقم القومي (وش وضهر) وصورة شخصية، ونتأكد إن الرقم مسجّل مرة واحدة بس." },
    { icon: "pin", title: "العامل ساكن فين", text: "المركز بتاعه جوه سوهاج وأقرب منطقة صناعية وتثبيت على الخريطة، عشان المصنع يتأكد إن العامل قريب فعلاً." },
    { icon: "userCheck", title: "خبرة العامل", text: "سنين الخبرة وآخر مصنع اشتغل فيه، وشهادة خبرة أو فيديو قصير وهو بيشتغل." },
    { icon: "factory", title: "المصنع نفسه", text: "السجل التجاري والبطاقة الضريبية وعنوان المصنع، بتتراجع قبل ما الطلب يظهر للعمال." }
  ];

  var trustHtml =
    '<section class="section section-muted">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "Why you can trust a post" : "ليه تثق في الإعلان") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "What we check before anyone is shown" : "إحنا بنتأكد من إيه قبل أي ترشيح؟") + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "Both sides are checked. A green “Verified” badge means the checks are done; anything still under review says so."
            : 'الطرفين بيتفحصوا. شارة «موثّق» الخضراء معناها إن الفحص خلص، وأي حاجة لسه بتتراجع مكتوب عليها كده.') + '</p>' +
        '</div>' +
        '<div class="grid-4">' +
          trustItems.map(function (it) {
            return '<div class="card card-hover trust-card">' +
              '<div class="feature-icon-box teal">' + (window.FA.icons[it.icon] || window.FA.icons.shield) + '</div>' +
              '<h3>' + it.title + '</h3>' +
              '<p>' + it.text + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
        '<p class="trust-note">' + (isEn
          ? "In this demo the checks are simulated and every simulated step is labelled “simulated”. The real platform calls the SMS provider, the national ID service and a face-match service."
          : 'في النسخة التجريبية دي خطوات الفحص محاكاة، وكل خطوة محاكاة مكتوب عليها. المنصة الحقيقية بتستخدم مزود رسائل SMS وخدمة التحقق من الرقم القومي وخدمة مطابقة الوجه.') + '</p>' +
      '</div>' +
    '</section>';

  /* ---------------- 4. pricing in plain words ---------------- */
  var data = window.FA.data;
  var bulkCount = state.bulkWorkersCount;
  var unitRate = bulkCount >= 50 ? 150 : bulkCount >= 30 ? 170 : 190;
  var bulkTotal = (bulkCount * unitRate).toLocaleString("en-US");

  var pricingHtml =
    '<section id="pricing-section" class="section">' +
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
                        '<label for="bulk-slider" style="font-size:0.78rem;font-weight:700;display:flex;justify-content:space-between;">' +
                          '<span>' + (isEn ? "Select workers count:" : "حدد عدد العمال:") + '</span>' +
                          '<span>' + bulkCount + ' ' + (isEn ? "workers" : "عامل") + '</span>' +
                        '</label>' +
                        '<input id="bulk-slider" type="range" min="10" max="80" step="5" value="' + bulkCount + '" />' +
                      '</div>'
                    : '') +
                  '<ul class="pricing-list">' +
                    features.map(function (f) {
                      return '<li><span style="color:var(--emerald-600);margin-top:2px;">' + window.FA.icons.check + '</span><span>' + f + '</span></li>';
                    }).join("") +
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

  /* ---------------- 5. FAQ ---------------- */
  var faqHtml =
    '<section class="section section-muted">' +
      '<div class="container container-narrow">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "Questions people ask" : "أسئلة بتتكرر") + '</span>' +
          '<h2 class="section-title">' + (isEn ? "Answers in plain words" : "إجابات بالكلام البسيط") + '</h2>' +
        '</div>' +
        faqItem(isEn, isEn ? "Is registration really free?" : "التسجيل مجاني فعلاً؟",
          isEn ? "For the worker, yes: free registration, free applying, and no commission taken from the salary. For the factory there are paid packages, starting at 450 EGP for a single post."
               : "للعامل: أيوه، التسجيل مجاني والتقديم مجاني ومفيش أي عمولة على المرتب. للمصنع: فيه باقات مدفوعة، أقل واحدة ٤٥٠ جنيه للإعلان الواحد.") +
        faqItem(isEn, isEn ? "What papers do I need?" : "محتاج أوراق إيه؟",
          isEn ? "Worker: the national ID card (front and back) and one personal photo. An experience certificate or a short work video helps you get picked faster. Factory: commercial registry, tax card and the factory address."
               : "العامل: بطاقة الرقم القومي (وش وضهر) وصورة شخصية. ولو عندك شهادة خبرة أو فيديو قصير وانت بتشتغل، ده بيخلي المصنع يختارك أسرع. المصنع: السجل التجاري والبطاقة الضريبية وعنوان المصنع.") +
        faqItem(isEn, isEn ? "How do I know the other side is real?" : "إزاي أعرف إن الطرف التاني حقيقي؟",
          isEn ? "We check the factory's registry and address, and the worker's ID and phone number. Whoever finishes the checks gets a green “Verified” badge, and every post shows it."
               : "إحنا بنراجع سجل المصنع وعنوانه، وبنراجع هوية العامل ورقم تليفونه. اللي يخلّص الفحص بياخد شارة «موثّق» الخضراء، وبتظهر على كل إعلان.") +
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

  /* ---------------- 6. about band ---------------- */
  var aboutHtml =
    '<section class="section about-band">' +
      '<div class="container">' +
        '<div class="about-band-inner">' +
          '<div>' +
            '<span class="section-eyebrow" style="background:rgba(255,255,255,.12);color:#a7f3d0;">' + (isEn ? "For partners & judges" : "للمهتمين بالمشروع") + '</span>' +
            '<h2>' + (isEn ? "The full explanation, the numbers and the business model" : "الشرح الكامل والأرقام ونموذج العمل") + '</h2>' +
            '<p>' + (isEn
              ? "A longer page explains the problem, the five operating steps and the target segments. The business model canvas page shows the nine blocks with their details."
              : 'فيه صفحة فيها الشرح الطويل: المشكلة، والخمس خطوات التشغيل، والشرائح المستهدفة. وصفحة «نموذج العمل» فيها الخانات التسعة بتفاصيلها.') + '</p>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-outline-light" data-nav="about">' + (isEn ? "About the platform" : "عن المنصة بالتفصيل") + '</button>' +
            '<button type="button" class="btn btn-outline-light" data-nav="bmc">' + (isEn ? "Business model" : "نموذج العمل") + '</button>' +
            '<button type="button" class="btn btn-outline-light" data-nav="support">' + (isEn ? "Support" : "الدعم") + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';

  /* ---------------- 4. the promise after the hire ---------------- */
  var fuCards = isEn ? [
    {
      icon: "factory",
      tag: "The factory side",
      title: "The factory rates the worker, and tells us",
      text: "Four marks after every placement: commitment, care, skill, attendance. If the worker is not committed, the factory reports a reason on that exact placement, not in a loose message."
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
      title: "We act, and both of them follow the status",
      text: "Four defined moves: a formal warning, a replacement request, suspending the account, or closing the complaint. Both sides see the status and the reason, and both scores move with it."
    }
  ] : [
    {
      icon: "factory",
      tag: "ناحية المصنع",
      title: "المصنع بيقيّم العامل، وبيقولنا",
      text: "أربع علامات بعد كل تعيين: الالتزام، الاهتمام، المهارة، الحضور. ولو العامل مش ملتزم، المصنع بيبلّغ بسبب واضح على التعيين ده بالذات، مش في رسالة سايبة."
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

  var followUpHtml =
    '<section class="section" id="after-hire">' +
      '<div class="container">' +
        '<div class="section-header">' +
          '<span class="section-eyebrow">' + (isEn ? "After the hire" : "بعد التعيين") + '</span>' +
          '<h2 class="section-title">' + (isEn
            ? "Hiring is not the end. This is the part that fixes the crisis"
            : 'التعيين مش النهاية. الجزء ده هو اللي بيحل الأزمة') + '</h2>' +
          '<p class="section-subtitle">' + (isEn
            ? "The problem was never finding a name. It is whether the person who came actually cares about the work. So every placement stays open after the hire: the factory answers for it, the worker answers for it, and we act when either of them reports."
            : 'المشكلة عمرها ما كانت إننا نلاقي اسم. المشكلة هي هل اللي جه بيهتم بالشغل فعلاً. عشان كده كل تعيين بيفضل مفتوح بعد التعيين: المصنع مسؤول عنه، والعامل مسؤول عنه، وإحنا بنتحرك لما أي حد فيهم يبلّغ.') + '</p>' +
        '</div>' +
        '<div class="grid-3">' +
          fuCards.map(function (c) {
            return '<div class="card card-hover trust-card">' +
              '<div class="feature-icon-box teal">' + (window.FA.icons[c.icon] || window.FA.icons.shield) + '</div>' +
              '<span class="badge badge-teal" style="margin-bottom:8px;align-self:flex-start;">' + c.tag + '</span>' +
              '<h3>' + c.title + '</h3>' +
              '<p>' + c.text + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
        '<p class="trust-note">🔒 ' + (isEn
          ? "Each side sees that a report exists and what it is about. Neither reads the other's own words. Every report and every rating hangs off one placement, so nothing gets lost in a chat."
          : 'كل طرف بيعرف إن فيه بلاغ مفتوح وموضوعه إيه، ومحدش بيقرا كلام التاني. كل بلاغ وكل تقييم مربوط بتعيين واحد بالاسم، عشان مفيش حاجة تضيع في الشات.') + '</p>' +
        '<div class="btn-row" style="justify-content:center;margin-top:18px;">' +
          '<button type="button" class="btn btn-primary" data-action="go-factory-followup">' + (isEn ? "Try it in the factory portal" : "جرّبها في بوابة المصنع") + '</button>' +
          '<button type="button" class="btn btn-outline" data-action="go-my-work">' + (isEn ? "See it as a worker" : "شوفها كعامل") + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  return heroHtml + jobsHtml + trustHtml + followUpHtml + pricingHtml + faqHtml + aboutHtml;
};

/* ==========================================================================
   "About the platform" — the long-form explanation, kept out of the landing
   page so the first screen stays short.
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

  var verifyHtml =
    '<section class="section" id="verify-section">' +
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
          '<button type="button" class="btn btn-outline" data-nav="idverify">' + (isEn ? "ID card verification" : "توثيق الهوية بالبطاقة") + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';

  return intro + problemSolutionHtml + valuePropsHtml + segmentsHtml + howItWorksHtml + verifyHtml;
};
