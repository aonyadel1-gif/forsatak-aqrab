/* ==========================================================================
   Worker Onboarding & Verification Flow — 5 steps, all spec fields
   ========================================================================== */
window.FA = window.FA || {};

window.FA.renderWorkerFlow = function () {
  var state = window.FA.store.getState();
  var t = window.FA.t;
  var data = window.FA.data;
  var spec = window.FA.spec;
  var store = window.FA.store;
  var v = window.FA.vfy;
  var isEn = state.lang === "en";
  var wo = state.workerOnboarding;
  var d = wo.draft;
  var errs = wo.errors || [];

  var roles = data.roles.concat(spec.extraRoles);

  var stepsMeta = [
    { num: 1, ar: "بياناتك", en: "Your details" },
    { num: 2, ar: "مكانك", en: "Your area" },
    { num: 3, ar: "صنعتك وخبرتك", en: "Your trade" },
    { num: 4, ar: "الراتب والإقرار", en: "Pay & confirm" },
    { num: 5, ar: "تم التسجيل", en: "Done" }
  ];

  function fg(label, required, inner, field, hint) {
    return '<div class="form-group ' + (v.hasError(errs, field) ? "has-error" : "") + '">' +
      '<label class="form-label">' + label + " " + v.reqMark(required, isEn) + '</label>' +
      inner +
      (hint ? '<span class="form-hint">' + hint + '</span>' : "") +
      v.fieldError(errs, field, isEn) +
    '</div>';
  }

  function errSummary() {
    if (!errs.length) return "";
    return '<div class="alert alert-error"><strong>' + (isEn ? "Fix these before continuing:" : "يرجى استكمال ما يلي قبل المتابعة:") + '</strong><ul>' +
      errs.map(function (e) { return '<li>' + e.msg + '</li>'; }).join("") + '</ul></div>';
  }

  var body = "";

  /* ---------------- STEP 1 — identity ---------------- */
  if (wo.step === 1) {
    var age = store.ageFrom(d.birthDate);
    body =
      '<h2 class="step-title">' + (isEn ? "Step 1: your basic details" : "الخطوة 1: بياناتك الأساسية") + '</h2>' +
      '<p class="step-lead">' + (isEn
        ? "Write your name as it is on your ID card, add your mobile number, and photograph the card front and back plus one personal photo. The checks here are simulated in this demo and labelled."
        : "اكتب اسمك زي ما هو في البطاقة، وحُط رقم تليفونك، وصوّر البطاقة (وش وضهر) وصورة شخصية. خطوات الفحص هنا محاكاة في النسخة التجريبية ومكتوب عليها.") + '</p>' +
      errSummary() +
      '<div class="grid-2" style="gap:14px;">' +
        fg(isEn ? "Full four-part name (as on ID)" : "الاسم الرباعي الكامل (كما في البطاقة)", true,
          '<input id="w-name" type="text" class="form-control" data-worker-field="nameAr" value="' + (d.nameAr || "") + '" placeholder="' + (isEn ? "e.g. Sayed Abdelrahman Ali Hassan" : "مثال: سيد عبد الرحمن علي حسن") + '" />',
          "nameAr", isEn ? "Must match the ID card exactly." : "يجب أن يطابق بطاقة الرقم القومي حرفياً.") +
        fg(isEn ? "Primary mobile (WhatsApp preferred)" : "رقم الهاتف الأساسي (يُفضل واتساب)", true,
          '<input id="w-phone" type="tel" class="form-control" data-worker-field="phone" value="' + (d.phone || "") + '" placeholder="01xxxxxxxxx" />',
          "phone") +
      '</div>' +
      '<div class="inline-verify">' + v.otpBox({ isEn: isEn, draft: d, scope: "worker", sentKey: "phoneOtpSent", verifiedKey: "phoneVerified", field: "phoneOtp", code: wo.otpCode || "123456" }) + '</div>' +
      fg(isEn ? "National ID number (14 digits)" : "الرقم القومي (14 رقماً)", true,
        '<input id="w-nid" type="text" inputmode="numeric" maxlength="14" class="form-control ltr-input" data-worker-field="nationalId" value="' + (d.nationalId || "") + '" placeholder="2 9 0 1 1 2 3 4 5 6 7 8 9 0" />',
        "nationalId", isEn ? "Duplicates are blocked by the platform." : "النظام يمنع تسجيل نفس الرقم أكثر من مرة.") +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        v.upload({ isEn: isEn, id: "w-id-front", name: "idFront", value: d.idFront, label: isEn ? "ID card — front" : "بطاقة الرقم القومي — الوجه", hint: isEn ? "Clear photo, all corners visible" : "صورة واضحة تظهر كل الأركان", accept: "image/*", errors: errs }) +
        v.upload({ isEn: isEn, id: "w-id-back", name: "idBack", value: d.idBack, label: isEn ? "ID card — back" : "بطاقة الرقم القومي — الظهر", hint: isEn ? "Clear photo, all corners visible" : "صورة واضحة تظهر كل الأركان", accept: "image/*", errors: errs }) +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        v.upload({ isEn: isEn, id: "w-selfie", name: "selfie", value: d.selfie, label: isEn ? "Recent personal photo (selfie)" : "صورة شخصية حديثة (سيلفي)", hint: isEn ? "Face clearly visible, no filters" : "الوجه واضح بدون فلاتر", accept: "image/*", errors: errs }) +
        fg(isEn ? "Date of birth" : "تاريخ الميلاد", true,
          '<input id="w-dob" type="date" class="form-control" data-worker-field="birthDate" value="' + (d.birthDate || "") + '" min="1960-01-01" max="2012-12-31" />',
          "birthDate", age !== null ? (isEn ? "Age: " + age + " years (legal range 15–65)." : "السن: " + age + " سنة (النطاق القانوني 15–65).") : (isEn ? "Used for legal working age." : "يُستخدم للتحقق من السن القانوني للعمل.")) +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        fg(isEn ? "Gender" : "النوع", true,
          '<select id="w-gender" class="form-control" data-worker-field="gender">' +
            spec.genders.map(function (g) { return '<option value="' + g.id + '" ' + (d.gender === g.id ? "selected" : "") + '>' + (isEn ? g.en : g.ar) + '</option>'; }).join("") +
          '</select>', "gender") +
        fg(isEn ? "Military service status" : "الموقف من التجنيد", d.gender === "male",
          '<select id="w-military" class="form-control" data-worker-field="military">' +
            spec.militaryStatuses.map(function (m) { return '<option value="' + m.id + '" ' + (d.military === m.id ? "selected" : "") + '>' + (isEn ? m.en : m.ar) + '</option>'; }).join("") +
          '</select>', "military", isEn ? "Required for male applicants." : "مطلوب للمتقدمين الذكور.") +
      '</div>' +
      '<div class="sim-strip">' + v.simBadge(isEn) + '<span>' + (isEn
        ? "The confirmation code, the national-ID check and the face match are all simulated here. The real platform calls an SMS provider, the national ID service and a face-match service."
        : 'رمز التأكيد، والتحقق من الرقم القومي، ومطابقة الوجه كلها محاكاة هنا. المنصة الحقيقية بتستخدم شركة رسائل (SMS) وخدمة التحقق من الرقم القومي وخدمة مطابقة الوجه.') + '</span></div>' +
      '<div class="step-actions">' +
        '<button type="button" class="btn btn-primary" data-worker-next="2">' + (isEn ? "Next: location & availability" : "التالي: الموقع والتوافر") + '</button>' +
      '</div>';
  }

  /* ---------------- STEP 2 — location & availability ---------------- */
  else if (wo.step === 2) {
    body =
      '<h2 class="step-title">' + (isEn ? "Step 2: where you live and when you can start" : "الخطوة 2: ساكن فين وإمتى تقدر تبدأ") + '</h2>' +
      '<p class="step-lead">' + (isEn
        ? "You are in Sohag: pick your markaz and pin your location on the map, and the nearest factories appear first for you."
        : "إنت في سوهاج: اختار مركزك وثبّت موقعك على الخريطة، وأقرب المصانع هتظهر لك الأول.") + '</p>' +
      errSummary() +
      '<div class="grid-2" style="gap:14px;">' +
        '<div class="form-group"><label class="form-label">' + (isEn ? "Governorate" : "المحافظة") + '</label>' +
          '<div class="form-control form-control-static">' + (isEn ? "Sohag — the platform works in Sohag governorate only, for now" : "سوهاج — المنصة شغالة في محافظة سوهاج بس دلوقتي") + '</div>' +
        '</div>' +
        fg(isEn ? "Your markaz" : "المركز اللي ساكن فيه", true,
          '<select id="w-zone" class="form-control" data-worker-field="zoneId">' +
            data.markaz.map(function (z) { return '<option value="' + z.id + '" ' + (d.zoneId === z.id ? "selected" : "") + '>' + (isEn ? z.en : z.ar) + '</option>'; }).join("") +
          '</select>', "zoneId") +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        fg(isEn ? "City / district" : "المدينة / الحي", true,
          '<input id="w-city" type="text" class="form-control" data-worker-field="city" value="' + (d.city || "") + '" placeholder="' + (isEn ? "e.g. Akhmim — next to the general hospital" : "مثال: أخميم — بجوار المستشفى العام") + '" />',
          "city") +
        fg(isEn ? "Nearest landmark / detailed address" : "أقرب معلم أو عنوان تفصيلي", true,
          '<input id="w-landmark" type="text" class="form-control" data-worker-field="landmark" value="' + (d.landmark || "") + '" placeholder="' + (isEn ? "e.g. Next to Al-Rahma mosque" : "مثال: بجوار مسجد الرحمة") + '" />',
          "landmark") +
      '</div>' +
      '<div class="form-group ' + (v.hasError(errs, "gps") ? "has-error" : "") + '" style="margin-top:12px;">' +
        '<label class="form-label">' + (isEn ? "Your location on the map" : "موقعك على الخريطة") + ' ' + v.reqMark(true, isEn) + '</label>' +
        v.gpsBox({ isEn: isEn, draft: d, scope: "worker" }) +
        v.fieldError(errs, "gps", isEn) +
      '</div>' +
      '<div class="form-group" style="margin-top:12px;">' +
        '<label class="form-label" for="w-dist">' + (isEn ? "Distance from your home to the industrial zone (km): " : "المسافة بين سكنك والمنطقة الصناعية (كم): ") + '<strong>' + d.distanceKm + '</strong></label>' +
        '<input id="w-dist" type="range" min="1" max="30" step="0.5" data-worker-field="distanceKm" value="' + d.distanceKm + '" class="range-input" />' +
      '</div>' +
      fg(isEn ? "Availability status" : "حالة التوافر للعمل", true,
        '<div class="choice-row">' +
          spec.availabilityStatuses.map(function (a) {
            return '<button type="button" class="choice-pill ' + (d.availability === a.id ? "active" : "") + '" data-action="set-availability" data-value="' + a.id + '">' + (isEn ? a.en : a.ar) + '</button>';
          }).join("") +
        '</div>', "availability",
        isEn ? "If you stop answering contact requests, the platform sets you to unavailable automatically." : "إذا لم تستجب لطلبات التواصل، يحوّل النظام حالتك إلى غير متاح تلقائياً.") +
      '<div class="step-actions">' +
        '<button type="button" class="btn btn-outline" data-worker-next="1">' + (isEn ? "Back" : "السابق") + '</button>' +
        '<button type="button" class="btn btn-primary" data-worker-next="3">' + (isEn ? "Next: trade & experience" : "التالي: المهارة والخبرة") + '</button>' +
      '</div>';
  }

  /* ---------------- STEP 3 — trade ---------------- */
  else if (wo.step === 3) {
    var tasks = (window.FA.data.skillTasks && window.FA.data.skillTasks[d.roleId]) || {
      ar: ["تشغيل الماكينة بأمان", "قراءة تعليمات التشغيل", "تنظيف وضبط ما قبل الوردية"],
      en: ["Operate the machine safely", "Read operating instructions", "Pre-shift cleaning & setup"]
    };
    var taskList = isEn ? tasks.en : tasks.ar;
    body =
      '<h2 class="step-title">' + (isEn ? "Step 3: your trade and experience" : "الخطوة 3: صنعتك وخبرتك") + '</h2>' +
      '<p class="step-lead">' + (isEn
        ? "Your trade, your years and the last factory you worked in decide your match score. A certificate or a short video of you working raises your chances."
        : "صنعتك وسنين خبرتك وآخر مصنع اشتغلت فيه هما اللي بيحددوا نسبة التطابق. شهادة الخبرة أو فيديو قصير وانت بتشتغل بيزوّد فرصك.") + '</p>' +
      errSummary() +
      '<div class="grid-2" style="gap:14px;">' +
        fg(isEn ? "Main trade / skill" : "التخصص والمهارة الرئيسية", true,
          '<select id="w-role" class="form-control" data-worker-field="roleId">' +
            roles.map(function (r) { return '<option value="' + r.id + '" ' + (d.roleId === r.id ? "selected" : "") + '>' + (isEn ? r.en : r.ar) + '</option>'; }).join("") +
          '</select>', "roleId") +
        fg(isEn ? "Years of practical experience" : "سنوات الخبرة العملية", true,
          '<input id="w-exp" type="number" min="0" max="40" class="form-control" data-worker-field="experienceYears" value="' + d.experienceYears + '" />',
          "experienceYears") +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        fg(isEn ? "Last factory you worked in" : "آخر مصنع عملت به", Number(d.experienceYears) > 0,
          '<input id="w-last" type="text" class="form-control" data-worker-field="lastFactory" value="' + (d.lastFactory || "") + '" placeholder="' + (isEn ? "Factory name" : "اسم المصنع") + '" />',
          "lastFactory") +
        fg(isEn ? "Reason for leaving" : "سبب ترك العمل", Number(d.experienceYears) > 0,
          '<select id="w-leave" class="form-control" data-worker-field="leaveReason">' +
            spec.leaveReasons.map(function (r) { return '<option value="' + r.id + '" ' + (d.leaveReason === r.id ? "selected" : "") + '>' + (isEn ? r.en : r.ar) + '</option>'; }).join("") +
          '</select>', "leaveReason") +
      '</div>' +
      fg(isEn ? "Key skills & certificates (comma separated)" : "المهارات الفنية والشهادات (افصل بفاصلة)", true,
        '<input id="w-skills" type="text" class="form-control" data-worker-field="skillsInput" value="' + (d.skillsInput || "") + '" placeholder="' + (isEn ? "e.g. packaging lines, PLC, forklift licence" : "مثال: تشغيل خطوط تعبئة، PLC، رخصة كلارك") + '" />',
        "skillsInput") +
      '<div class="skill-test">' +
        '<div class="skill-test-head"><strong>' + (isEn ? "Quick skill check for this trade" : "اختبار مهارة سريع لهذا التخصص") + '</strong>' +
          v.simBadge(isEn, isEn ? "Simulated check" : "محاكاة اختبار") + '</div>' +
        '<p class="form-hint">' + (isEn ? "Confirm the tasks you can do alone on your first shift." : "أقر بالمهام التي تستطيع تنفيذها بمفردك في أول وردية.") + '</p>' +
        taskList.map(function (t, i) {
          return '<label class="check-row"><input type="checkbox" data-skill-task="' + i + '" ' + (d.skillTestPassed ? "checked" : "") + ' /><span>' + t + '</span></label>';
        }).join("") +
        (d.skillTestPassed
          ? '<div class="otp-box ok"><span class="vstep-state">✓</span><span>' + (isEn ? "Skill checklist acknowledged." : "تم الإقرار بقائمة المهام.") + '</span></div>'
          : '<button type="button" class="btn btn-outline btn-sm" data-action="pass-skill-test">' + (isEn ? "Acknowledge tasks" : "إقرار إجادة المهام") + '</button>') +
        v.fieldError(errs, "skillTestPassed", isEn) +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:16px;">' +
        fg(isEn ? "Previous supervisor name" : "اسم المشرف أو صاحب العمل السابق", false,
          '<input id="w-ref-name" type="text" class="form-control" data-worker-field="referenceName" value="' + (d.referenceName || "") + '" placeholder="' + (isEn ? "Reference full name" : "اسم المرجع بالكامل") + '" />', "referenceName") +
        fg(isEn ? "Reference mobile" : "رقم هاتف المرجع", false,
          '<input id="w-ref-phone" type="tel" class="form-control" data-worker-field="referencePhone" value="' + (d.referencePhone || "") + '" placeholder="01xxxxxxxxx" />',
          "referencePhone", isEn ? "A short confirmation call may be made." : "قد يتم اتصال تأكيد قصير به.") +
      '</div>' +
      '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
        v.upload({ isEn: isEn, id: "w-cert", name: "certificate", value: d.certificate, label: isEn ? "Experience certificate" : "شهادة الخبرة", hint: isEn ? "Image or PDF — reviewed for the verified badge" : "صورة أو PDF — تُراجع لمنح شارة التوثيق", accept: "image/*,application/pdf", errors: errs }) +
        v.upload({ isEn: isEn, id: "w-video", name: "skillVideo", value: d.skillVideo, label: isEn ? "Skill video (15–30 sec)" : "فيديو مهارة (15–30 ثانية)", hint: isEn ? "You working on the machine" : "أنت أثناء العمل على الماكينة", accept: "video/*", errors: errs }) +
      '</div>' +
      '<div class="step-actions">' +
        '<button type="button" class="btn btn-outline" data-worker-next="2">' + (isEn ? "Back" : "السابق") + '</button>' +
        '<button type="button" class="btn btn-primary" data-worker-next="4">' + (isEn ? "Next: expectations" : "التالي: التوقعات والإقرار") + '</button>' +
      '</div>';
  }

  /* ---------------- STEP 4 — expectations + declaration ---------------- */
  else if (wo.step === 4) {
    body =
      '<h2 class="step-title">' + (isEn ? "Step 4: the pay you want, and your confirmation" : "الخطوة 4: الراتب اللي بتتمناه والإقرار") + '</h2>' +
      '<p class="step-lead">' + (isEn
        ? "The pay you write here decides which requests reach you. Then tick the declaration and submit."
        : "الراتب اللي بتكتبه هنا هو اللي بيحدد الطلبات اللي توصلك. بعدها علّم على الإقرار واضغط إرسال.") + '</p>' +
      errSummary() +
      '<div class="grid-2" style="gap:14px;">' +
        fg(isEn ? "Expected monthly pay (EGP)" : "الراتب المتوقع شهرياً (ج.م)", true,
          '<input id="w-salary" type="number" min="3000" max="40000" step="100" class="form-control" data-worker-field="expectedSalary" value="' + (d.expectedSalary || "") + '" placeholder="7500" />',
          "expectedSalary") +
        fg(isEn ? "Preferred shift" : "الوردية المفضلة", true,
          '<select id="w-shift" class="form-control" data-worker-field="shiftId">' +
            data.shifts.map(function (s) { return '<option value="' + s.id + '" ' + (d.shiftId === s.id ? "selected" : "") + '>' + (isEn ? s.en : s.ar) + '</option>'; }).join("") +
          '</select>', "shiftId") +
      '</div>' +
      '<label class="check-card ' + (v.hasError(errs, "acceptShifts") ? "has-error" : "") + '">' +
        '<input type="checkbox" data-worker-field="acceptShifts" ' + (d.acceptShifts ? "checked" : "") + ' />' +
        '<span><strong>' + (isEn ? "I accept shift work" : "أوافق على العمل بالورديات") + '</strong>' +
          '<span class="form-hint">' + (isEn ? "Including rotating and evening shifts when the plant requires it." : "بما يشمل الورديات المتغيرة والمسائية عند حاجة المصنع.") + '</span></span>' +
      '</label>' +
      v.fieldError(errs, "acceptShifts", isEn) +
      fg(isEn ? "Health notes for heavy work (optional)" : "ملاحظات صحية للعمل الشاق (اختياري)", false,
        '<textarea id="w-health" rows="3" class="form-control" data-worker-field="healthNotes" placeholder="' + (isEn ? "e.g. back pain — prefer seated stations" : "مثال: آلام في الظهر — أفضل محطات الجلوس") + '">' + (d.healthNotes || "") + '</textarea>',
        "healthNotes") +
      '<div class="declaration ' + (v.hasError(errs, "declared") ? "has-error" : "") + '">' +
        '<label class="check-row"><input type="checkbox" data-worker-field="declared" ' + (d.declared ? "checked" : "") + ' />' +
        '<span><strong>' + (isEn ? "Declaration of data accuracy" : "إقرار بصحة البيانات") + '</strong><br />' +
        (isEn
          ? "I confirm every piece of data above is true. Any false data stops my account immediately and removes me from nomination."
          : "أقر بأن جميع البيانات المذكورة صحيحة، وأن أي بيانات غير صحيحة تؤدي لإيقاف حسابي فوراً وحرماني من الترشيح.") + '</span></label>' +
      '</div>' +
      v.fieldError(errs, "declared", isEn) +
      '<div class="step-actions">' +
        '<button type="button" class="btn btn-outline" data-worker-next="3">' + (isEn ? "Back" : "السابق") + '</button>' +
        '<button type="button" class="btn btn-primary" data-action="submit-worker">' + (isEn ? "Submit profile & run matching" : "إرسال الملف وتشغيل المطابقة") + '</button>' +
      '</div>';
  }

  /* ---------------- STEP 5 — result ---------------- */
  else {
    var submitted = state.workers.find(function (w) { return w.id === wo.submittedWorkerId; }) || state.workers[0];
    var matched = state.requests.map(function (req) {
      return { req: req, match: store.calculateMatch(submitted, req) };
    }).sort(function (a, b) { return b.match.score - a.match.score; }).slice(0, 3);

    body =
      '<div class="success-head">' +
        '<span class="icon-circle good" style="width:38px;height:38px;">' + window.FA.icons.check + '</span>' +
        '<div><h2 class="step-title" style="margin:0;">' + (isEn ? "Profile active in the matching engine" : "تم تفعيل ملفك في محرك المطابقة") + '</h2>' +
        '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">' +
          (submitted.verified
            ? (isEn ? "Identity checks complete — verified badge granted." : "اكتملت خطوات التحقق — حصلت على شارة «موثّق الهوية».")
            : (isEn ? "Profile saved — finish the pending checks to get the badge." : "تم حفظ الملف — أكمل خطوات التحقق المتبقية للحصول على الشارة.")) + '</p></div>' +
      '</div>' +
      '<div class="verify-summary">' +
        window.FA.spec.verification.worker.map(function (s) {
          var done =
            s.id === "w_otp" ? d.phoneVerified :
            s.id === "w_nid" ? d.idChecked :
            s.id === "w_liveness" ? d.liveness :
            s.id === "w_gps" ? d.gpsCaptured :
            s.id === "w_age" ? !!store.ageFrom(d.birthDate) :
            s.id === "w_skill" ? d.skillTestPassed :
            s.id === "w_ref" ? !!d.referencePhone :
            s.id === "w_cert" ? !!(d.certificate || d.skillVideo) :
            !!d.nameAr;
          return v.stepRow({
            isEn: isEn,
            label: isEn ? s.en : s.ar,
            done: done,
            sim: s.method !== "manual",
            note: done ? "" : (isEn ? "Pending" : "متبقٍ")
          });
        }).join("") +
      '</div>' +
      window.FA.fu.promiseStrip(isEn) +
      '<h3 class="step-title" style="font-size:1.05rem;margin-top:20px;">' + (isEn ? "Nearest matching factory requests" : "أقرب طلبات المصانع المطابقة لملفك") + '</h3>' +
      '<div class="match-list">' +
        matched.map(function (it) {
          return '<div class="match-row">' +
            '<div><strong>' + (isEn ? it.req.titleEn : it.req.titleAr) + '</strong>' +
            '<span class="muted-sm">' + store.getZoneLabel(it.req.zoneId) + ' • ' + store.getShiftLabel(it.req.shiftId) + '</span></div>' +
            '<span class="badge badge-emerald">' + it.match.score + '% ' + (isEn ? "match" : "تطابق") + '</span>' +
          '</div>';
        }).join("") +
      '</div>' +
      '<div class="step-actions">' +
        '<button type="button" class="btn btn-primary" data-nav="jobs">' + (isEn ? "Browse open jobs" : "تصفح الوظائف المتاحة") + '</button>' +
        '<button type="button" class="btn btn-outline" data-action="go-my-work">' + (isEn ? "My job & follow-up" : "شغلي ومتابعتي") + '</button>' +
        '<button type="button" class="btn btn-outline" data-nav="factory">' + (isEn ? "See yourself in the factory portal" : "شاهد ملفك في بوابة المصانع") + '</button>' +
        '<button type="button" class="btn btn-ghost" data-action="reset-worker-flow">' + (isEn ? "Register another worker" : "تسجيل عامل آخر") + '</button>' +
      '</div>';
  }

  var done = [
    d.nameAr && d.nationalId && d.idFront && d.idBack && d.selfie,
    d.city && d.landmark && d.gpsCaptured,
    d.skillsInput && d.skillTestPassed,
    d.expectedSalary && d.declared
  ];

  var preview =
    '<div class="card profile-preview">' +
      '<div class="preview-top">' +
        '<span class="badge badge-teal">' + (isEn ? "How factories see you" : "معاينة ملفك كما يراه المصنع") + '</span>' +
        (d.nationalId && d.idChecked && d.liveness
          ? '<span class="badge badge-emerald">' + (isEn ? "ID verified" : "موثّق الهوية") + '</span>'
          : '<span class="badge badge-amber">' + (isEn ? "Pending checks" : "بانتظار التحقق") + '</span>') +
      '</div>' +
      '<h3 class="preview-name">' + (d.nameAr || (isEn ? "Your name" : "اسم العامل يظهر هنا")) + '</h3>' +
      '<div class="preview-role">' + store.getRoleLabel(d.roleId) + '</div>' +
      '<div class="preview-rows">' +
        '<div>📍 ' + store.getGovLabel(d.govId) + ' — ' + store.getZoneLabel(d.zoneId) + '</div>' +
        '<div>🛠 ' + d.experienceYears + ' ' + (isEn ? "years of experience" : "سنوات خبرة") + '</div>' +
        '<div>💵 ' + (d.expectedSalary ? Number(d.expectedSalary).toLocaleString("en-US") + (isEn ? " EGP expected" : " ج.م متوقع") : (isEn ? "Pay not set" : "الراتب غير محدد")) + '</div>' +
        '<div>🕒 ' + store.getShiftLabel(d.shiftId) + ' — ' + store.getAvailabilityLabel(d.availability) + '</div>' +
        '<div>📱 ' + (d.phone || "010x xxx xxxx") + '</div>' +
      '</div>' +
      '<div class="progress-block">' +
        '<div class="progress-head"><span>' + (isEn ? "Profile completeness" : "اكتمال الملف") + '</span><strong>' + done.filter(Boolean).length + '/4</strong></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + (done.filter(Boolean).length * 25) + '%"></div></div>' +
      '</div>' +
      '<p class="muted-sm" style="margin-top:12px;">' + (isEn
        ? "Free forever for workers. No commission, no broker."
        : "مجاني 100% للعمال دائماً — بدون عمولات أو وسطاء.") + '</p>' +
    '</div>';

  var stepNow = stepsMeta.filter(function (st) { return st.num === wo.step; })[0] || stepsMeta[0];

  return '<section class="section-sm"><div class="container">' +
    '<div class="worker-intro">' +
      '<div>' +
        '<span class="badge badge-emerald">' + (isEn ? "Free for the worker — 0 EGP" : "مجاني للعامل — صفر جنيه") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "Register your profile in 5 short steps" : "سجّل ملفك في 5 خطوات قصيرة") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "About 5 minutes. We only ask four things: your name and mobile, where you live, your trade and experience, and the pay you expect."
          : 'حوالي 5 دقايق. بنسألك عن 4 حاجات بس: اسمك ورقم تليفونك، مكان سكنك، صنعتك وخبرتك، والراتب اللي بتتمناه.') + '</p>' +
        '<p class="worker-intro-note">' + (isEn
          ? "You do not need to dig out any papers: a photo of your ID card from your phone is enough, and you can stop and come back later."
          : 'مش محتاج تطلّع ورق من البيت: صورة بطاقتك بالموبايل كفاية، وينفع توقف وتكمّل بعدين.') + '</p>' +
      '</div>' +
      '<div class="worker-intro-side">' +
        '<span class="badge badge-teal">' + (isEn ? "Step " + wo.step + " of 5" : "خطوة " + wo.step + " من 5") + '</span>' +
        '<strong>' + (isEn ? stepNow.en : stepNow.ar) + '</strong>' +
      '</div>' +
    '</div>' +
    '<div class="stepper-bar">' + stepsMeta.map(function (st) {
      var cls = wo.step === st.num ? "active" : wo.step > st.num ? "done" : "";
      return '<div class="stepper-pill ' + cls + '"><span class="stepper-num">' + st.num + '</span><span class="stepper-label">' + (isEn ? st.en : st.ar) + '</span></div>';
    }).join("") + '</div>' +
    '<div class="worker-layout"><div class="card">' + body + '</div>' + preview + '</div>' +
  '</div></section>';
};
