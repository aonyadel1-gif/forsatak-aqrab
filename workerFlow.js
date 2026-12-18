/* ==========================================================================
   Worker registration — ONE page, top to bottom.
   The mobile number and its confirmation code are the last thing on the page:
   once the code is confirmed the profile is saved and nothing more is asked.
   ========================================================================== */
window.FA = window.FA || {};

window.FA.renderWorkerFlow = function () {
  var state = window.FA.store.getState();
  var data = window.FA.data;
  var spec = window.FA.spec;
  var store = window.FA.store;
  var v = window.FA.vfy;
  var isEn = state.lang === "en";
  var wo = state.workerOnboarding;
  var d = wo.draft;
  var errs = wo.errors || [];

  var ocr = d.idOcr || { status: "idle" };

  function cardPanel() {
    if (!d.idFront) {
      return '<p class="form-hint">' + (isEn ? "Take a photo of the side with your picture, then press Read the card." : "صوّر وش البطاقة اللي فيه صورتك، وبعدها اضغط \u00abاقرا البطاقة\u00bb.") + '</p>';
    }
    if (ocr.status === "reading") {
      return '<div class="ocr-box reading"><span class="ocr-spin"></span><span>' + (isEn ? "Reading the card… " : "بنقرا البطاقة… ") +
        '<strong id="ocr-progress">' + (ocr.progress || 0) + '%</strong></span></div>';
    }
    if (ocr.status === "done") {
      var read = [];
      if (d.nationalId) read.push(isEn ? "ID number" : "الرقم القومي");
      if (d.nameAr) read.push(isEn ? "name" : "الاسم");
      if (d.cardAddress) read.push(isEn ? "address" : "العنوان");
      var missing = [];
      if (!d.nationalId) missing.push(isEn ? "the ID number" : "الرقم القومي");
      if (!d.nameAr) missing.push(isEn ? "the name" : "الاسم");
      return '<div class="ocr-box ok"><strong>' + (read.length ? (isEn ? "Read from the card: " : "اتقرأ من البطاقة: ") + read.join(" • ") : (isEn ? "Nothing clear in this photo" : "مفيش حاجة واضحة في الصورة")) + '</strong>' +
        (missing.length ? '<span class="ocr-note">' + (isEn ? "Not clear in the photo: " : "مش واضح في الصورة: ") + missing.join(" • ") + (isEn ? " — write it below." : " — اكتبه تحت.") + '</span>' : "") +
        '<span class="ocr-note">' + (isEn ? "A reading can be wrong — check the boxes below and fix anything that looks off." : "القراءة تقريبية وممكن تغلط — راجع الخانات اللي تحت وعدّل أي حاجة مش مظبوطة.") +
        (ocr.confidence !== null && ocr.confidence !== undefined ? ' — ' + (isEn ? "OCR confidence " : "ثقة القراءة ") + ocr.confidence + '%' : "") + '</span>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="read-id-card">' + (isEn ? "Read it again" : "اقراها تاني") + '</button></div>';
    }
    if (ocr.status === "empty") {
      return '<div class="ocr-box warn"><strong>' + (isEn ? "We could not read anything clear from this photo." : "مقدرناش نقرا حاجة واضحة من الصورة دي.") + '</strong>' +
        '<span class="ocr-note">' + (isEn ? "That happens with a dark or blurry photo. Write your data by hand below — it works exactly the same." : "ده بيحصل لو الصورة غامقة أو مش واضحة. اكتب بياناتك بإيدك تحت — شغالة زيها زي غيرها.") + '</span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="read-id-card">' + (isEn ? "Try another photo" : "جرّب صورة تانية") + '</button></div>';
    }
    if (ocr.status === "error") {
      return '<div class="ocr-box warn"><strong>' + (isEn ? "The card reader could not start (the internet may be down)." : "قارئ البطاقة مشتغلش (يمكن النت قطع).") + '</strong>' +
        '<span class="ocr-note">' + (isEn ? "Write your data by hand below — nothing is lost." : "اكتب بياناتك بإيدك تحت — مفيش حاجة ضايعة.") + '</span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="read-id-card">' + (isEn ? "Try again" : "جرّب تاني") + '</button></div>';
    }
    return '<div class="ocr-box"><button type="button" class="btn btn-primary btn-sm" data-action="read-id-card">' +
      (isEn ? "Read the card" : "اقرا البطاقة") + '</button> <span class="form-hint">' +
      (isEn ? "The reading happens on your phone — the photo is not uploaded anywhere." : "القراءة بتحصل على موبايلك — الصورة مش بتترفع لأي سيرفر.") + '</span></div>';
  }

  function idNumberBlock() {
    if (d.nationalId && ocr.status === "done" && !ocr.editId) {
      return '<div class="form-group"><label class="form-label">' + (isEn ? "National ID number" : "الرقم القومي") + '</label>' +
        '<div class="form-control form-control-static ltr-input" style="direction:ltr;text-align:left;">' + esc(d.nationalId) + '</div>' +
        '<span class="form-hint">' + (isEn ? "Read from the card — not typed." : "اتقرأ من البطاقة — مش مكتوب بإيدك.") +
        ' <button type="button" class="link-btn" data-action="edit-national-id">' + (isEn ? "Not right? Write it" : "مش صح؟ اكتبه") + '</button></span></div>';
    }
    return fg(isEn ? "National ID number" : "الرقم القومي", true,
      '<input id="w-nid" type="text" inputmode="numeric" maxlength="14" class="form-control ltr-input" data-worker-field="nationalId" value="' + esc(d.nationalId || "") + '" placeholder="14 رقم" />',
      "nationalId", isEn ? "14 digits. Birth date and gender come out of it." : "14 رقم. تاريخ الميلاد والنوع بيتحسبوا منه.");
  }

  function esc(x) {
    return String(x === undefined || x === null ? "" : x)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var roles = data.roles.concat(spec.extraRoles);
  var submitted = wo.submittedWorkerId
    ? state.workers.find(function (w) { return w.id === wo.submittedWorkerId; })
    : null;

  function fg(label, required, inner, field, hint, optText) {
    var mark = optText ? '<span class="opt-mark">' + optText + '</span>' : v.reqMark(required, isEn);
    return '<div class="form-group ' + (v.hasError(errs, field) ? "has-error" : "") + '">' +
      '<label class="form-label">' + label + " " + mark + '</label>' +
      inner +
      (hint ? '<span class="form-hint">' + hint + '</span>' : "") +
      v.fieldError(errs, field, isEn) +
    '</div>';
  }

  function errSummary() {
    if (!errs.length) return "";
    return '<div class="alert alert-error"><strong>' + (isEn ? "Fix these and the profile is saved:" : "صلّح الحاجات دي وملفك بيتسجل:") + '</strong><ul>' +
      errs.map(function (e) { return '<li>' + e.msg + '</li>'; }).join("") + '</ul></div>';
  }

  function sec(num, title, lead, inner) {
    return '<section class="wf-sec">' +
      '<div class="wf-sec-head"><span class="wf-sec-num">' + num + '</span>' +
      '<h2 class="wf-sec-title">' + title + '</h2></div>' +
      (lead ? '<p class="wf-sec-lead">' + lead + '</p>' : "") +
      inner +
    '</section>';
  }

  /* The photo on the card is checked against a fresh photo of the worker.
     Real platforms call a liveness service; here it is a labelled simulation. */
  function faceCheck() {
    if (d.liveness) {
      return '<div class="ocr-box ok" style="margin-top:12px;"><strong>' + (isEn ? "Your photo is checked against the card" : "صورتك اتطابقت مع البطاقة") + '</strong> ' +
        v.simBadge(isEn, isEn ? "Simulated face match" : "محاكاة مطابقة الوجه") +
        '<span class="ocr-note">' + (isEn
          ? "The real platform calls a liveness service at this step. In this demo the match is simulated, and the factory still sees your photo."
          : "المنصة الحقيقية بتستدعي خدمة فحص حياة (Liveness) في الخطوة دي. في العرض ده المطابقة محاكاة، والمصنع بيشوف صورتك برضه.") + '</span></div>';
    }
    return '<div class="ocr-box" style="margin-top:12px;">' +
      '<button type="button" class="btn btn-primary btn-sm" data-action="run-id-check">' +
        (isEn ? "That is me — check the photo" : "دي صورتي — اتأكد من الصورة") + '</button> ' +
      v.simBadge(isEn, isEn ? "Simulated face match" : "محاكاة مطابقة الوجه") +
      (v.hasError(errs, "liveness")
        ? '<span class="ocr-note" style="color:#b91c1c;">' + (isEn ? "Upload the two card sides and your photo first." : "ارفع وش وظهر البطاقة وصورتك الأول.") + '</span>'
        : '<span class="ocr-note">' + (isEn ? "The photo stays on your phone in this step." : "الصورة بتفضل على موبايلك في الخطوة دي.") + '</span>') +
    '</div>';
  }

  /* Military status is asked only when the card itself says male, 18 or over. */
  function militaryBlock() {
    var fromCard = store.decodeNid(d.nationalId);
    var birth = fromCard ? fromCard.birthDate : d.birthDate;
    var age = store.ageFrom(birth);
    var gender = fromCard ? fromCard.gender : d.gender;
    if (gender === "female" || age === null || age < 18) return "";
    return '<div style="margin-top:12px;">' +
      fg(isEn ? "Military service" : "الموقف من التجنيد", true,
        '<select id="w-military" class="form-control" data-worker-field="military">' +
          '<option value="">' + (isEn ? "Pick one" : "اختار") + '</option>' +
          spec.militaryStatuses.filter(function (m) { return m.id !== "not_applicable"; }).map(function (m) {
            return '<option value="' + m.id + '" ' + (d.military === m.id ? "selected" : "") + '>' + (isEn ? m.en : m.ar) + '</option>';
          }).join("") +
        '</select>', "military",
        isEn ? "It shows because the card says male and 18 or over." : "ظهر لأن البطاقة بتقول ذكر و١٨ سنة أو أكتر.") +
    '</div>';
  }

  /* A short task list for his trade that he confirms himself. It is an
     honest self-declaration, not a test, and it is labelled as one. */
  function skillCheck() {
    var tasks = (spec.skillTasks && spec.skillTasks[d.roleId]) || null;
    var list = tasks ? (isEn ? tasks.en : tasks.ar) : [];
    if (!list.length) list = [isEn ? "The main tasks of this trade" : "المهام الأساسية للصنعة دي"];
    return '<div class="skill-check ' + (v.hasError(errs, "skillTestPassed") ? "has-error" : "") + '" style="margin-top:14px;">' +
      '<div class="skill-head">' + (isEn ? "The tasks of your trade" : "مهام صنعتك") + ' ' +
        v.simBadge(isEn, isEn ? "Your own declaration" : "إقرار منك") + '</div>' +
      '<div class="skill-tasks">' + list.map(function (t) { return '<span class="skill-task">' + t + '</span>'; }).join("") + '</div>' +
      '<label class="check-card" style="margin-top:10px;">' +
        '<input type="checkbox" data-worker-field="skillTestPassed" ' + (d.skillTestPassed ? "checked" : "") + ' />' +
        '<span><strong>' + (isEn ? "I can do these tasks on my own" : "أعرف أعمل المهام دي لوحدي") + '</strong>' +
        '<span class="form-hint">' + (isEn ? "Your own declaration — the factory tests it in the interview." : "ده إقرار منك — المصنع بيختبرها في المقابلة.") + '</span></span>' +
      '</label>' +
      v.fieldError(errs, "skillTestPassed", isEn) +
    '</div>';
  }

  /* ======================= RESULT (after the code is confirmed) ======================= */
  if (submitted) {
    var matched = state.requests.map(function (req) {
      return { req: req, match: store.calculateMatch(submitted, req) };
    }).sort(function (a, b) { return b.match.score - a.match.score; }).slice(0, 3);

    var rows = [
      {
        label: isEn ? "Mobile number confirmed" : "رقم الموبايل اتأكد بالكود",
        done: !!d.phoneVerified,
        sim: true,
        note: ""
      },
      {
        label: isEn ? "Photo of your ID card" : "صورة بطاقتك",
        done: !!d.idFront,
        sim: false,
        note: d.idFront
          ? (isEn ? "With us — the platform reviews it by hand." : "وصلتنا — المنصة بتراجعها بإيدها.")
          : (isEn ? "Not uploaded yet — you can send it later." : "لسه مرفوعة — ينفع تبعتها بعدين.")
      },
      {
        label: isEn ? "Your address inside Sohag" : "عنوانك جوه سوهاج",
        done: !!d.city,
        sim: false,
        note: store.getZoneLabel(d.zoneId)
      },
      {
        label: isEn ? "Legal age & ID number" : "السن القانوني والرقم القومي",
        done: !!(d.nationalId && d.birthDate),
        sim: false,
        note: d.birthDate
          ? (isEn ? "Born " + d.birthDate + " — the age comes out of the ID number." : "الميلاد " + d.birthDate + " — السن بيتحسب من الرقم القومي.")
          : ""
      },
      {
        label: isEn ? "Your photo matched to the card" : "مطابقة صورتك بالبطاقة",
        done: !!d.liveness,
        sim: true,
        note: isEn ? "Face match is simulated here." : "مطابقة الوجه محاكاة هنا."
      },
      {
        label: isEn ? "Trade tasks confirmed" : "إقرار مهام الصنعة",
        done: !!d.skillTestPassed,
        sim: false,
        note: isEn ? "Your own declaration." : "إقرار منك إنت."
      },
      {
        label: isEn ? "Availability" : "التوافر",
        done: true,
        sim: false,
        note: store.getAvailabilityLabel(d.availability) + (isEn
          ? " — we ask you to confirm every 14 days; if you do not answer it stops showing as available."
          : " — بنفكرك تأكد كل ١٤ يوم، ولو مردتش بيتوقف يظهر إنك متاح.")
      }
    ];

    return '<section class="section-sm"><div class="container">' +
      '<div class="success-head">' +
        '<span class="icon-circle good" style="width:38px;height:38px;">' + window.FA.icons.check + '</span>' +
        '<div><h2 class="step-title" style="margin:0;">' + (isEn ? "Your profile is registered" : "ملفك اتسجل") + '</h2>' +
        '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">' +
          (isEn ? "That is everything. We match you with the factories nearest to you." : "خلصنا. هنرشحك لأقرب المصانع اللي محتاجة صنعتك.") + '</p></div>' +
      '</div>' +
      '<div class="verify-summary">' +
        rows.map(function (r) {
          return v.stepRow({ isEn: isEn, label: r.label, done: r.done, sim: r.sim, note: r.note });
        }).join("") +
      '</div>' +
      window.FA.fu.promiseStrip(isEn) +
      (!store.availabilityFresh(submitted)
        ? '<div class="alert alert-warn"><div><strong>' + (isEn ? "Is your availability still right?" : "توافرك لسه زي ما هو؟") + '</strong><br />' +
          (isEn
            ? "It has been " + store.availabilityAge(submitted) + " days since you confirmed. Factories only see «available now» for 14 days, so confirm it again."
            : "بقالك " + store.availabilityAge(submitted) + " يوم ما أكدتش. المصانع بتشوف «متاح فوراً» ١٤ يوم بس، فأكد تاني.") + '</div>' +
          '<button type="button" class="btn btn-sm btn-primary" data-action="confirm-availability" data-worker-id="' + submitted.id + '">' +
          (isEn ? "I am still available" : "أنا لسه متاح") + '</button></div>'
        : "") +
      '<h3 class="step-title" style="font-size:1.05rem;margin-top:20px;">' + (isEn ? "Nearest factory requests that match you" : "أقرب طلبات مصانع مطابقة لملفك") + '</h3>' +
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
      '</div>' +
    '</div></section>';
  }

  /* ======================= THE FORM — one page, one scroll ======================= */

  /* 1 — the card first: it fills the name, the number, the address */
  var sec1 = sec("١", isEn ? "Your ID card" : "بطاقتك",
    isEn ? "Photograph the two sides of the card and one photo of yourself, and we read your name, your ID number and your address from it. You do not type them."
         : "صوّر وش البطاقة وظهرها وصورة لنفسك، وإحنا بنقرا منها اسمك ورقمك القومي وعنوانك. مش محتاج تكتبهم.",
    v.upload({
      isEn: isEn, id: "w-id-front", name: "idFront", value: d.idFront,
      label: isEn ? "Your ID card — the front" : "بطاقة الرقم القومي — الوش",
      hint: isEn ? "The side with your picture. The reading happens on your phone." : "الوش اللي فيه صورتك. القراءة بتحصل على موبايلك.",
      accept: "image/*", errors: errs
    }) +
    cardPanel() +
    '<div class="grid-2" style="gap:14px;margin-top:14px;">' +
      v.upload({
        isEn: isEn, id: "w-id-back", name: "idBack", value: d.idBack,
        label: isEn ? "The back of the card" : "ظهر البطاقة",
        hint: isEn ? "The side that carries the address." : "الوش اللي فيه العنوان.",
        accept: "image/*", errors: errs
      }) +
      v.upload({
        isEn: isEn, id: "w-selfie", name: "selfie", value: d.selfie,
        label: isEn ? "A recent photo of you" : "صورة حديثة ليك",
        hint: isEn ? "Good light, no filters." : "إضاءة كويسة ومن غير فلاتر.",
        accept: "image/*", errors: errs
      }) +
    '</div>' +
    faceCheck() +
    '<div style="margin-top:16px;">' +
      fg(isEn ? "Your four-part name" : "اسمك الرباعي", true,
        '<input id="w-name" type="text" class="form-control" data-worker-field="nameAr" value="' + esc(d.nameAr || "") + '" placeholder="' + (isEn ? "e.g. Sayed Abdelrahman Mohamed Ali" : "مثال: سيد عبد الرحمن محمد علي") + '" />',
        "nameAr", isEn ? "Four parts, as written on the card. Fix it if the reading got it wrong." : "أربع أجزاء، زي ما هو مكتوب في البطاقة. عدّله لو القراءة غلطت.") +
    '</div>' +
    '<div style="margin-top:12px;">' + idNumberBlock() + '</div>' +
    '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
      fg(isEn ? "Male or female" : "ذكر ولا أنثى", true,
        '<select id="w-gender" class="form-control" data-worker-field="gender">' +
          '<option value="male" ' + (d.gender !== "female" ? "selected" : "") + '>' + (isEn ? "Male" : "ذكر") + '</option>' +
          '<option value="female" ' + (d.gender === "female" ? "selected" : "") + '>' + (isEn ? "Female" : "أنثى") + '</option>' +
        '</select>', "gender") +
      fg(isEn ? "Date of birth" : "تاريخ الميلاد", true,
        '<input id="w-birth" type="date" class="form-control" data-worker-field="birthDate" value="' + esc(d.birthDate || "") + '" />',
        "birthDate", isEn ? "Comes out of the ID number." : "بيتحسب من الرقم القومي.") +
    '</div>' +
    militaryBlock() +
    '<div style="margin-top:12px;">' +
      fg(isEn ? "Education" : "الحالة التعليمية", false,
        '<select id="w-education" class="form-control" data-worker-field="education">' +
          '<option value="read_write" ' + (d.education === "read_write" ? "selected" : "") + '>' + (isEn ? "Reads and writes" : "يقرأ ويكتب") + '</option>' +
          '<option value="primary" ' + (d.education === "primary" ? "selected" : "") + '>' + (isEn ? "Primary" : "ابتدائي") + '</option>' +
          '<option value="prep" ' + (d.education === "prep" ? "selected" : "") + '>' + (isEn ? "Preparatory" : "إعدادي") + '</option>' +
          '<option value="secondary" ' + (d.education === "secondary" ? "selected" : "") + '>' + (isEn ? "Secondary / diploma" : "ثانوي / دبلوم") + '</option>' +
          '<option value="university" ' + (d.education === "university" ? "selected" : "") + '>' + (isEn ? "University" : "جامعي") + '</option>' +
          '<option value="student" ' + (d.education === "student" ? "selected" : "") + '>' + (isEn ? "Still a student" : "طالب") + '</option>' +
        '</select>', "education", isEn ? "One tap. It is not written on the card." : "ضغطة واحدة. الحالة التعليمية مش مكتوبة على البطاقة.") +
    '</div>'
  );

  /* 2 — where he lives */
  var sec2 = sec("٢", isEn ? "Where you live" : "ساكن فين",
    isEn ? "Pick your markaz and write where you live. The nearest factories come up first for you." : "اختار مركزك واكتب ساكن فين. المصانع الأقرب ليك بتظهر لك الأول.",
    '<div class="form-group">' +
      '<label class="form-label">' + (isEn ? "Governorate" : "المحافظة") + '</label>' +
      '<div class="form-control form-control-static">' + (isEn ? "Sohag — the platform works in Sohag governorate only, for now" : "سوهاج — المنصة شغالة في محافظة سوهاج بس دلوقتي") + '</div>' +
    '</div>' +
    (d.cardAddress
      ? '<div style="margin-top:12px;">' +
          fg(isEn ? "Do you live at the address on the card?" : "ساكن في نفس عنوان البطاقة؟", true,
            '<select id="w-same-addr" class="form-control" data-worker-field="sameAsCard">' +
              '<option value="yes" ' + (d.sameAsCard !== "no" ? "selected" : "") + '>' + (isEn ? "Yes, same address" : "أيوة، نفس العنوان") + '</option>' +
              '<option value="no" ' + (d.sameAsCard === "no" ? "selected" : "") + '>' + (isEn ? "No, I live somewhere else" : "لأ، ساكن في حتة تانية") + '</option>' +
            '</select>', "sameAsCard", (isEn ? "Address on the card: " : "عنوان البطاقة: ") + esc(d.cardAddress)) +
        '</div>'
      : "") +
    '<div style="margin-top:12px;">' +
      fg(isEn ? "Your markaz" : "مركزك", true,
        '<select id="w-zone" class="form-control" data-worker-field="zoneId">' +
          data.markaz.map(function (z) { return '<option value="' + z.id + '" ' + (d.zoneId === z.id ? "selected" : "") + '>' + (isEn ? z.en : z.ar) + '</option>'; }).join("") +
        '</select>', "zoneId") +
    '</div>' +
    '<div style="margin-top:12px;">' +
      fg(isEn ? "Your street, village or nearest landmark" : "الحي أو القرية أو أقرب علامة", true,
        '<input id="w-city" type="text" class="form-control" data-worker-field="city" value="' + (d.city || "") + '" placeholder="' + (isEn ? "e.g. Akhmim — next to the general hospital" : "مثال: أخميم — جنب المستشفى العام") + '" />',
        "city", isEn ? "Where you actually live now — not the card address if it differs." : "ساكن فين دلوقت فعلاً — مش عنوان البطاقة لو مختلف.") +
    '</div>' +
    '<div class="form-group" style="margin-top:12px;">' +
      '<label class="form-label">' + (isEn ? "Your location on the map " : "مكانك على الخريطة ") + v.reqMark(false, isEn) + '</label>' +
      v.gpsBox({ isEn: isEn, draft: d, scope: "worker" }) +
      '<span class="form-hint">' + (isEn ? "Optional. We only use it to bring the factories near you closer to the top." : "اختياري. بنستخدمه بس نقربلك المصانع اللي جنبك.") + '</span>' +
    '</div>'
  );

  /* 3 — his trade */
  var expOptions = [
    { v: 0, ar: "دي أول مرة أشتغل", en: "This is my first job" },
    { v: 1, ar: "أقل من سنة", en: "Less than a year" },
    { v: 3, ar: "من سنة لـ 3 سنين", en: "1 to 3 years" },
    { v: 5, ar: "من 3 لـ 5 سنين", en: "3 to 5 years" },
    { v: 8, ar: "أكتر من 5 سنين", en: "More than 5 years" }
  ];

  var sec3 = sec("٣", isEn ? "Your trade" : "صنعتك",
    isEn ? "What you work in, and how long you have done it." : "بتشتغل إيه، وشغلت قد إيه.",
    '<div class="grid-2" style="gap:14px;">' +
      fg(isEn ? "What do you work in?" : "بتشتغل إيه؟", true,
        '<select id="w-role" class="form-control" data-worker-field="roleId">' +
          roles.map(function (r) { return '<option value="' + r.id + '" ' + (d.roleId === r.id ? "selected" : "") + '>' + (isEn ? r.en : r.ar) + '</option>'; }).join("") +
        '</select>', "roleId", isEn ? "Pick the closest one to your work." : "اختار أقرب حاجة لشغلك.") +
      fg(isEn ? "How long have you worked in factories?" : "شغلت في المصانع قبل كده قد إيه؟", true,
        '<select id="w-exp" class="form-control" data-worker-field="experienceYears">' +
          expOptions.map(function (o) {
            return '<option value="' + o.v + '" ' + (Number(d.experienceYears) === o.v ? "selected" : "") + '>' + (isEn ? o.en : o.ar) + '</option>';
          }).join("") +
        '</select>', "experienceYears") +
    '</div>' +
    (Number(d.experienceYears) > 0
      ? '<div class="form-group" style="margin-top:14px;"><label class="form-label">' +
          (isEn ? "Why did you leave the last job?" : "ليه سبت آخر شغل؟") + ' ' + v.reqMark(true, isEn) + '</label>' +
          '<div class="choice-row">' + spec.leaveReasons.map(function (r) {
            return '<button type="button" class="choice-pill ' + (d.leaveReason === r.id ? "active" : "") + '" data-action="set-leave-reason" data-value="' + r.id + '">' + (isEn ? r.en : r.ar) + '</button>';
          }).join("") + '</div>' +
          v.fieldError(errs, "leaveReason", isEn) + '</div>'
      : "") +
    skillCheck()
  );

  /* 4 — previous work (optional, kept light) */
  var prevList = (d.prevFields && d.prevFields.length)
    ? d.prevFields
    : [{ roleId: "", years: "", unit: "years" }];

  var durationOptions = [
    { v: "lt1", ar: "أقل من سنة", en: "Less than a year" },
    { v: "1to3", ar: "من سنة لـ 3 سنين", en: "1 to 3 years" },
    { v: "3to5", ar: "من 3 لـ 5 سنين", en: "3 to 5 years" },
    { v: "gt5", ar: "أكتر من 5 سنين", en: "More than 5 years" }
  ];

  function prevRow(row, i) {
    return '<div class="pw-row">' +
      '<select class="form-control" data-prev-index="' + i + '" data-prev-key="roleId" aria-label="' + (isEn ? "Field you worked in" : "المجال اللي اشتغلت فيه") + '">' +
        '<option value="">' + (isEn ? "Which field?" : "اشتغلت في إيه؟") + '</option>' +
        roles.map(function (r) {
          return '<option value="' + r.id + '" ' + (row.roleId === r.id ? "selected" : "") + '>' + (isEn ? r.en : r.ar) + '</option>';
        }).join("") +
      '</select>' +
      '<select class="form-control" data-prev-index="' + i + '" data-prev-key="duration" aria-label="' + (isEn ? "How long" : "قد إيه اشتغلت فيه") + '">' +
        '<option value="">' + (isEn ? "How long?" : "قد إيه؟") + '</option>' +
        durationOptions.map(function (o) {
          return '<option value="' + o.v + '" ' + (row.duration === o.v ? "selected" : "") + '>' + (isEn ? o.en : o.ar) + '</option>';
        }).join("") +
      '</select>' +
      (prevList.length > 1
        ? '<button type="button" class="btn btn-ghost btn-sm pw-del" data-action="remove-prev-field" data-index="' + i + '">' + (isEn ? "Remove" : "امسح") + '</button>'
        : '') +
    '</div>';
  }

  var sec4 = sec("٤", isEn ? "Where you worked before" : "اشتغلت فين قبل كدا",
    isEn ? "Optional — fill it if you like. It makes the factory trust you faster, and we never ask for names of people or phone numbers."
         : "اختياري — املاه لو حابب. بيخلي المصنع يثق فيك أسرع، ومش هنسأل عن أسماء ناس ولا أرقام تليفونات.",
    fg(isEn ? "Where did you work before?" : "اشتغلت فين قبل كدا؟", false,
      '<input id="w-prev-places" type="text" class="form-control" data-worker-field="prevWorkPlaces" value="' + esc(d.prevWorkPlaces || "") + '" placeholder="' + (isEn ? "e.g. a packing factory in Akhmim" : "مثال: مصنع تعبئة في أخميم") + '" />',
      "prevWorkPlaces", isEn ? "Names of factories or places only — no person names, no phone numbers." : "أسماء مصانع أو أماكن بس — من غير أسماء أشخاص ولا أرقام تليفونات.", isEn ? "(optional)" : "(اختياري)") +
    '<div class="form-group" style="margin-top:14px;">' +
      '<label class="form-label">' + (isEn ? "Fields you worked in, and for how long " : "المجالات اللي اشتغلت فيها، وقد إيه في كل واحد ") + '<span class="opt-mark">' + (isEn ? "(optional)" : "(اختياري)") + '</span></label>' +
      '<div class="pw-rows">' + prevList.map(prevRow).join("") + '</div>' +
      '<button type="button" class="btn btn-outline btn-sm pw-add" data-action="add-prev-field">+ ' + (isEn ? "Add another field" : "أضف مجال تاني") + '</button>' +
      '<span class="form-hint">' + (isEn ? "Pick the field and how long you did it — two taps, no typing." : "اختار المجال وقد إيه اشتغلت فيه — ضغطتين، من غير كتابة.") + '</span>' +
    '</div>'
  );

  /* 4 — pay, shift, availability, declaration */
  var sec5 = sec("٥", isEn ? "Pay and work" : "الفلوس والشغل",
    isEn ? "The pay you want decides which requests reach you." : "الراتب اللي بتكتبه هو اللي بيحدد الطلبات اللي توصلك.",
    fg(isEn ? "How much do you want to earn a month?" : "عايز تكسب كام في الشهر؟", true,
      '<select id="w-salary" class="form-control" data-worker-field="expectedSalary">' +
        '<option value="">' + (isEn ? "Pick a range" : "اختار رينج") + '</option>' +
        [4000, 6000, 8000, 10000, 13000].map(function (v) {
          var label = v === 13000
            ? (isEn ? "More than 12,000 EGP" : "أكتر من 12 ألف جنيه")
            : (isEn ? v.toLocaleString("en-US") + " to " + (v + 1999).toLocaleString("en-US") + " EGP"
                    : v.toLocaleString("en-US") + " لـ " + (v + 1999).toLocaleString("en-US") + " جنيه");
          return '<option value="' + v + '" ' + (String(d.expectedSalary) === String(v) ? "selected" : "") + '>' + label + '</option>';
        }).join("") +
      '</select>', "expectedSalary", isEn ? "One tap. You can change it later." : "ضغطة واحدة — وينفع تغيّره بعدين.") +
    '<div class="grid-2" style="gap:14px;margin-top:12px;">' +
      fg(isEn ? "When do you prefer to work?" : "بتحب تشتغل امتى؟", true,
        '<select id="w-shift" class="form-control" data-worker-field="shiftId">' +
          data.shifts.map(function (s) { return '<option value="' + s.id + '" ' + (d.shiftId === s.id ? "selected" : "") + '>' + (isEn ? s.en : s.ar) + '</option>'; }).join("") +
        '</select>', "shiftId") +
      fg(isEn ? "When can you start?" : "تقدر تبدأ امتى؟", true,
        '<div class="choice-row">' +
          spec.availabilityStatuses.map(function (a) {
            return '<button type="button" class="choice-pill ' + (d.availability === a.id ? "active" : "") + '" data-action="set-availability" data-value="' + a.id + '">' + (isEn ? a.en : a.ar) + '</button>';
          }).join("") +
        '</div>', "availability") +
    '</div>' +
    '<div style="margin-top:12px;">' +
      fg(isEn ? "Anything about your health we should know?" : "في حاجة صحية تحب تقولها؟", false,
        '<textarea class="form-control" rows="2" data-worker-field="healthNotes" placeholder="' + (isEn ? "Optional — e.g. back pain, needs a seated station" : "اختياري — مثال: ألم في الضهر، محتاج أقعد") + '">' + esc(d.healthNotes || "") + '</textarea>',
        "healthNotes", isEn ? "Optional. It helps the factory put you on a suitable station." : "اختياري. بيساعد المصنع يحطك في محطة مناسبة.", isEn ? "(optional)" : "(اختياري)") +
    '</div>' +
    '<label class="check-card ' + (v.hasError(errs, "declared") ? "has-error" : "") + '" style="margin-top:14px;">' +
      '<input type="checkbox" data-worker-field="declared" ' + (d.declared ? "checked" : "") + ' />' +
      '<span><strong>' + (isEn ? "Everything I wrote above is true" : "كل اللي كتبته فوق صح") + '</strong>' +
        '<span class="form-hint">' + (isEn ? "Wrong data stops the account." : "لو فيه حاجة غلط، الحساب بيتوقف.") + '</span></span>' +
    '</label>' +
    v.fieldError(errs, "declared", isEn)
  );

  /* 6 — the mobile number and its code, last */
  var sec6 = sec("٦", isEn ? "Your mobile number — the last step" : "رقم تليفونك — آخر خطوة",
    isEn ? "Write the number, confirm the code, and you are done. Nothing is asked of you after the number." : "اكتب رقمك، أكد الكود، وخلاص. مفيش أي حاجة تانية هنسألك عنها بعد الرقم.",
    (errs.length ? '<div class="alert alert-error">' + (isEn ? "There are " + errs.length + " fields still missing above." : "في " + errs.length + " خانة ناقصة فوق.") + '</div>' : "") +
    '<div class="wf-phone-block">' +
      fg(isEn ? "Mobile number" : "رقم الموبايل", true,
        '<input id="w-phone" type="tel" class="form-control ltr-input" data-worker-field="phone" value="' + (d.phone || "") + '" placeholder="01xxxxxxxxx" />',
        "phone", isEn ? "11 digits, starting 010 / 011 / 012 / 015." : "11 رقم، بيبدأ بـ 010 أو 011 أو 012 أو 015.") +
      '<div class="inline-verify" style="margin-top:12px;">' +
        v.otpBox({ isEn: isEn, draft: d, scope: "worker", sentKey: "phoneOtpSent", verifiedKey: "phoneVerified", field: "phoneOtp", code: wo.otpCode || "123456" }) +
      '</div>' +
      (d.phoneVerified
        ? '<div class="step-actions" style="justify-content:flex-start;">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="submit-worker">' + (isEn ? "Save my profile" : "سجّل ملفي") + '</button>' +
          '</div>'
        : '<p class="form-hint" style="margin:8px 0 0;">' + (isEn ? "The moment the code is confirmed the profile is saved — no button after that." : "أول ما تأكد الكود، ملفك بيتسجل على طول — مفيش زرار بعد كده.") + '</p>') +
    '</div>'
  );

  /* ---- side card: how the factory sees him ---- */
  var done = [
    !!(d.nameAr && d.city),
    !!(d.roleId && d.experienceYears !== "" && d.expectedSalary)
  ];

  var preview =
    '<div class="card profile-preview">' +
      '<div class="preview-top">' +
        '<span class="badge badge-teal">' + (isEn ? "How factories see you" : "معاينة ملفك كما يراه المصنع") + '</span>' +
        (d.idFront
          ? '<span class="badge badge-amber">' + (isEn ? "ID with us" : "البطاقة وصلتنا") + '</span>'
          : '<span class="badge badge-amber">' + (isEn ? "No ID photo yet" : "مفيش صورة بطاقة") + '</span>') +
      '</div>' +
      '<h3 class="preview-name">' + (d.nameAr || (isEn ? "Your name" : "اسمك يظهر هنا")) + '</h3>' +
      '<div class="preview-role">' + store.getRoleLabel(d.roleId) + '</div>' +
      '<div class="preview-rows">' +
        '<div>📍 ' + store.getGovLabel(d.govId) + ' — ' + store.getZoneLabel(d.zoneId) + '</div>' +
        '<div>🛠 ' + (d.experienceYears === "" ? "-" : d.experienceYears) + ' ' + (isEn ? "years of experience" : "سنوات خبرة") + '</div>' +
        (d.prevWorkPlaces
          ? '<div>🏭 ' + (isEn ? "Worked before: " : "اشتغل قبل كدا: ") + esc(d.prevWorkPlaces) + '</div>'
          : '') +
        '<div>💵 ' + (d.expectedSalary ? Number(d.expectedSalary).toLocaleString("en-US") + (isEn ? " EGP expected" : " ج.م متوقع") : (isEn ? "Pay not set" : "الراتب غير محدد")) + '</div>' +
        '<div>🕒 ' + store.getShiftLabel(d.shiftId) + ' — ' + store.getAvailabilityLabel(d.availability) + '</div>' +
        (d.idFront && d.idBack && d.selfie
          ? '<div>✅ ' + (isEn ? "Card (both sides) + your photo" : "البطاقة (وشين) + صورتك") + '</div>'
          : '') +
        '<div>📱 ' + (d.phone || "010x xxx xxxx") + '</div>' +
      '</div>' +
      '<div class="progress-block">' +
        '<div class="progress-head"><span>' + (isEn ? "Profile completeness" : "اكتمال الملف") + '</span><strong>' + done.filter(Boolean).length + '/2</strong></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + (done.filter(Boolean).length * 50) + '%"></div></div>' +
      '</div>' +
      '<p class="muted-sm" style="margin-top:12px;">' + (isEn
        ? "Free forever for workers. No commission, no broker."
        : "مجاني 100% للعمال دائماً — بدون عمولات أو وسطاء.") + '</p>' +
    '</div>';

  return '<section class="section-sm"><div class="container">' +
    '<div class="worker-intro">' +
      '<div>' +
        '<span class="badge badge-emerald">' + (isEn ? "Free for the worker — 0 EGP" : "مجاني للعامل — صفر جنيه") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "Register in one page" : "سجّل ملفك في صفحة واحدة") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "Fill the boxes below in order. No papers, no jumping between screens, and the mobile number is the last thing."
          : "املا الخانات اللي تحت بالترتيب. مش محتاج ورق، ومش هتنقل بين شاشات، ورقم تليفونك آخر حاجة.") + '</p>' +
        '<p class="worker-intro-note">' + (isEn
          ? "About 3 minutes. What you write reaches the factories near you in Sohag, and it costs you nothing."
          : "حوالي 3 دقايق. اللي بتكتبه بيوصل للمصانع القريبة منك في سوهاج، ومجاني عليك.") + '</p>' +
      '</div>' +
      '<div class="worker-intro-side">' +
        '<span class="badge badge-teal">' + (isEn ? "One page" : "صفحة واحدة") + '</span>' +
        '<strong>' + (isEn ? "The number is the last step" : "الرقم آخر خطوة") + '</strong>' +
      '</div>' +
    '</div>' +
    '<div class="worker-layout"><div class="card wf-page">' +
      errSummary() + sec1 + sec2 + sec3 + sec4 + sec5 + sec6 +
    '</div>' + preview + '</div>' +
  '</div></section>';
};
