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
      return '<p class="form-hint">' + (isEn
        ? "Photograph the side with your picture, then press Read the card. Or type the number below — that works too."
        : "صوّر وش البطاقة اللي فيه صورتك، وبعدها اضغط \u00abاقرا البطاقة\u00bb. أو اكتب الرقم تحت بإيدك — شغال زيها.") + '</p>';
    }
    if (ocr.status === "reading") {
      var stageTxt = ocr.stage === "load"
        ? (isEn ? "Loading the reader…" : "بنحمّل قارئ البطاقة…")
        : (isEn ? "Reading the card… " : "بنقرا البطاقة… ");
      return '<div class="ocr-box reading"><span class="ocr-spin"></span><span>' + stageTxt +
        '<strong id="ocr-progress">' + (ocr.stage === "load" ? "" : (ocr.progress || 0) + "%") + '</strong></span></div>' +
        '<p class="form-hint">' + (isEn
          ? "The first read downloads the reader once; the next one is quick."
          : "أول قراية بتنزّل القارئ مرة واحدة، واللي بعدها بتاخد وقت أقل.") + '</p>';
    }
    if (ocr.status === "done") {
      var read = [];
      if (d.nationalId) read.push(isEn ? "ID number" : "الرقم القومي");
      if (d.nameAr) read.push(isEn ? "name" : "الاسم");
      if (d.cardAddress) read.push(isEn ? "address" : "العنوان");
      return '<div class="ocr-box ok"><strong>' + (read.length ? (isEn ? "Read from the card: " : "اتقرأ من البطاقة: ") + read.join(" • ") : (isEn ? "Nothing clear in this photo" : "مفيش حاجة واضحة في الصورة")) + '</strong>' +
        '<span class="ocr-note">' + (isEn ? "A reading can be wrong — check the number and the name below and fix anything that looks off." : "القراءة ممكن تغلط — راجع الرقم والاسم اللي تحت وعدّل أي حاجة مش مظبوطة.") + '</span>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="read-id-card">' + (isEn ? "Read it again" : "اقراها تاني") + '</button></div>';
    }
    if (ocr.status === "empty") {
      return '<div class="ocr-box warn"><strong>' + (isEn ? "The number was not clear enough to read." : "الرقم مش واضح كفاية عشان يتقرا.") + '</strong>' +
        '<span class="ocr-note">' + (isEn
          ? "Type the 14 digits in the field below — that is the same as a successful read, and nothing is lost."
          : "اكتب الـ14 رقم في الخانة اللي تحت — زي القراءة بالظبط، ومفيش حاجة ضايعة.") + '</span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="read-id-card">' + (isEn ? "Try another photo" : "جرّب صورة تانية") + '</button></div>';
    }
    if (ocr.status === "timeout") {
      return '<div class="ocr-box warn"><strong>' + (isEn ? "The read took too long and stopped." : "القراية خدت وقت طويل ووقفت.") + '</strong>' +
        '<span class="ocr-note">' + (isEn
          ? "Type the 14 digits below — the form does not wait on the reader."
          : "اكتب الـ14 رقم اللي تحت — الفورم مش مستني القارئ.") + '</span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="read-id-card">' + (isEn ? "Try again" : "جرّب تاني") + '</button></div>';
    }
    if (ocr.status === "error") {
      return '<div class="ocr-box warn"><strong>' + (isEn ? "The card reader could not start." : "قارئ البطاقة مشتغلش.") + '</strong>' +
        '<span class="ocr-note">' + (isEn
          ? "That happens when the connection drops. Type the 14 digits below — nothing is lost."
          : "ده بيحصل لو النت قطع. اكتب الـ14 رقم اللي تحت — مفيش حاجة ضايعة.") + '</span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="read-id-card">' + (isEn ? "Try again" : "جرّب تاني") + '</button></div>';
    }
    return '<div class="ocr-box"><button type="button" class="btn btn-primary btn-sm" data-action="read-id-card">' +
      (isEn ? "Read the card" : "اقرا البطاقة") + '</button> <span class="form-hint">' +
      (isEn ? "The reading happens on your phone — the photo is not uploaded anywhere." : "القراءة بتحصل على موبايلك — الصورة مش بتترفع لأي سيرفر.") + '</span></div>';
  }

  function idNumberBlock() {
    var fromCard = !!(d.nationalId && ocr.status === "done");
    return fg(isEn ? "National ID number" : "الرقم القومي", true,
      '<input id="w-nid" type="text" inputmode="numeric" maxlength="14" class="form-control ltr-input" data-worker-field="nationalId" value="' + esc(d.nationalId || "") + '" placeholder="14 رقم" />',
      "nationalId",
      (fromCard
        ? (isEn ? "Read from the card — check it, and type over it if a digit is wrong." : "اتقرأ من البطاقة — راجعه، واكتب فوقه لو فيه رقم غلط.")
        : (isEn ? "14 digits. If the reader could not read it, type it here yourself — that works the same."
                : "14 رقم. ولو القارئ مقدرش يقراه، اكتبه هنا بإيدك — شغال زي القراءة بالظبط.")));
  }

  function esc(x) {
    return String(x === undefined || x === null ? "" : x)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Birth date, gender and age come out of the ID number itself. */
  function derivedLine() {
    var info = store.decodeNid(d.nationalId);
    if (!info) return "";
    var age = store.ageFrom(info.birthDate);
    return '<div class="ocr-box ok" style="margin-top:12px;"><strong>' +
      (isEn ? "From the ID number: " : "بيتحسب من الرقم القومي: ") +
      (isEn ? "born " : "مولود ") + info.birthDate + ' • ' +
      (info.gender === "female" ? (isEn ? "female" : "أنثى") : (isEn ? "male" : "ذكر")) +
      (age !== null ? ' • ' + age + (isEn ? " years" : " سنة") : "") +
      '</strong><span class="ocr-note">' + (isEn ? "Not typed — read from the number you see above." : "مش مكتوب بإيدك — بيتقرا من الرقم اللي فوق.") + '</span></div>';
  }

  var roles = data.roles.concat(spec.extraRoles);
  var submitted = wo.submittedWorkerId
    ? state.workers.find(function (w) { return w.id === wo.submittedWorkerId; })
    : (wo.trialPreview || null);
  var isTrial = !!(wo.draft && wo.draft.trial) || (submitted && submitted.id === "TRIAL");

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
        done: !!(d.zoneId),
        sim: false,
        note: store.getZoneLabel(d.zoneId)
      },
      {
        label: isEn ? "Legal age & ID number" : "السن القانوني والرقم القومي",
        done: !!(d.nationalId && (d.birthDate || store.decodeNid(d.nationalId))),
        sim: false,
        note: (d.birthDate || (store.decodeNid(d.nationalId) || {}).birthDate)
          ? (isEn ? "Born " + (d.birthDate || store.decodeNid(d.nationalId).birthDate) + " — the age comes out of the ID number." : "الميلاد " + (d.birthDate || store.decodeNid(d.nationalId).birthDate) + " — السن بيتحسب من الرقم القومي.")
          : ""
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
        '<div><h2 class="step-title" style="margin:0;">' + (isTrial ? (isEn ? "These are your matches — trial only" : "دي المنشآت المناسبة ليك — تجربة بس") : (isEn ? "Your profile is registered" : "ملفك اتسجل")) + '</h2>' +
        '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">' +
          (isEn ? "That is everything. We match you with the work nearest to you." : "خلصنا. هنرشحلك أقرب شغل ليك.") + '</p></div>' +
      '</div>' +
      '<div class="verify-summary">' +
        rows.map(function (r) {
          return v.stepRow({ isEn: isEn, label: r.label, done: r.done, sim: r.sim, note: r.note });
        }).join("") +
      '</div>' +
      window.FA.fu.promiseStrip(isEn) +
      (!isTrial && submitted && submitted.id && submitted.id !== "TRIAL"
        ? '<div style="margin-top:16px;">' + window.FA.standingBlock(isEn, submitted.id) + '</div>'
        : "") +
      (!store.availabilityFresh(submitted)
        ? '<div class="alert alert-warn"><div><strong>' + (isEn ? "Is your availability still right?" : "توافرك لسه زي ما هو؟") + '</strong><br />' +
          (isEn
            ? "It has been " + store.availabilityAge(submitted) + " days since you confirmed. Factories only see «available now» for 14 days, so confirm it again."
            : "بقالك " + store.availabilityAge(submitted) + " يوم ما أكدتش. المنشآت بتشوف «متاح فوراً» ١٤ يوم بس، فأكد تاني.") + '</div>' +
          '<button type="button" class="btn btn-sm btn-primary" data-action="confirm-availability" data-worker-id="' + submitted.id + '">' +
          (isEn ? "I am still available" : "أنا لسه متاح") + '</button></div>'
        : "") +
      '<h3 class="step-title" style="font-size:1.05rem;margin-top:20px;">' + (isEn ? "Nearest work that matches your profile" : "أقرب شغل مطابق لملفك") + '</h3>' +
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
        '<button type="button" class="btn btn-outline" data-nav="factory">' + (isEn ? "See yourself in the factory portal" : "شاهد ملفك في بوابة المنشآت") + '</button>' +
        (isTrial
          ? '<button type="button" class="btn btn-outline" data-nav="trial-facility">' + (isEn ? "Try it as a facility too" : "جرّبها كمنشأة كمان") + '</button>' +
            '<button type="button" class="btn btn-ghost" data-action="exit-worker-trial">' + (isEn ? "End the trial" : "اخلص التجربة") + '</button>'
          : '<button type="button" class="btn btn-ghost" data-action="reset-worker-flow">' + (isEn ? "Register another worker" : "تسجيل موظف آخر") + '</button>') +
      '</div>' +
    '</div></section>';
  }

  /* ======================= THE FORM — one page, one scroll ======================= */

  /* 1 — the card first: it fills the name, the number, the address */
  var sec1 = sec("١", isEn ? "Your ID card" : "بطاقتك",
    isEn ? "Two photos of the card, front and back. We read your name, your ID number and your address from it, so you do not type them."
         : "صورتين للبطاقة، الوش والظهر. إحنا بنقرا منها اسمك ورقمك القومي وعنوانك، فمش محتاج تكتبهم.",
    window.FA.demoNote(isEn, isEn
      ? "Demo: nothing is uploaded to a server. The card photo stays on this phone, and every check step is simulated."
      : 'نسخة تجريبية: مفيش حاجة بتترفع على سيرفر. صورة البطاقة بتفضل على الموبايل ده، وكل خطوة تحقق محاكاة.') +
    '<div class="grid-2" style="gap:14px;">' +
      v.upload({
        isEn: isEn, id: "w-id-front", name: "idFront", value: d.idFront,
        label: isEn ? "The front of the card" : "وش البطاقة",
        hint: isEn ? "The side with your picture. The reading happens on your phone." : "الوش اللي فيه صورتك. القراءة بتحصل على موبايلك.",
        accept: "image/*", errors: errs
      }) +
      v.upload({
        isEn: isEn, id: "w-id-back", name: "idBack", value: d.idBack,
        label: isEn ? "The back of the card" : "ظهر البطاقة",
        hint: isEn ? "The side that carries the address." : "الظهر اللي فيه العنوان.",
        accept: "image/*", errors: errs
      }) +
    '</div>' +
    cardPanel() +
    '<div style="margin-top:16px;">' +
      fg(isEn ? "Your four-part name" : "اسمك الرباعي", true,
        '<input id="w-name" type="text" class="form-control" data-worker-field="nameAr" value="' + esc(d.nameAr || "") + '" placeholder="' + (isEn ? "e.g. Sayed Abdelrahman Mohamed Ali" : "مثال: سيد عبد الرحمن محمد علي") + '" />',
        "nameAr", isEn ? "Four parts, as written on the card. Fix it if the reading got it wrong." : "أربع أجزاء، زي ما هو مكتوب في البطاقة. عدّله لو القراءة غلطت.") +
    '</div>' +
    '<div style="margin-top:12px;">' + idNumberBlock() + '</div>' +
    derivedLine()
  );

  /* 2 — where he lives: the markaz, and whether it is the card address */
  var sec2 = sec("٢", isEn ? "Where you live" : "ساكن فين",
    isEn ? "Pick your markaz. If you live at the address on the card, that is all we need."
         : "اختار مركزك. ولو ساكن في نفس عنوان البطاقة، خلاص كفاية.",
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
      fg(isEn ? "Your village or nearest landmark" : "القرية أو أقرب علامة", false,
        '<input id="w-city" type="text" class="form-control" data-worker-field="city" value="' + esc(d.city || "") + '" placeholder="' + (isEn ? "Only if you live somewhere else" : "بس لو ساكن في حتة تانية") + '" />',
        "city", isEn ? "Optional. Leave it empty and we use the card address." : "اختياري. سيبها فاضية وإحنا بنستخدم عنوان البطاقة.", isEn ? "(optional)" : "(اختياري)") +
    '</div>' +
    '<div class="form-group" style="margin-top:12px;">' +
      '<label class="form-label">' + (isEn ? "Your location on the map " : "مكانك على الخريطة ") + v.reqMark(false, isEn) + '</label>' +
      v.gpsBox({ isEn: isEn, draft: d, scope: "worker" }) +
      '<span class="form-hint">' + (isEn ? "Optional, one tap. We only use it to bring the factories near you closer to the top." : "اختياري، ضغطة واحدة. بنستخدمه بس نقربلك المنشآت اللي جنبك.") + '</span>' +
    '</div>'
  );

  /* 3 — his trade: two taps */
  var expOptions = [
    { v: 0, ar: "دي أول مرة أشتغل", en: "This is my first job" },
    { v: 1, ar: "أقل من سنة", en: "Less than a year" },
    { v: 3, ar: "من سنة لـ 3 سنين", en: "1 to 3 years" },
    { v: 5, ar: "من 3 لـ 5 سنين", en: "3 to 5 years" },
    { v: 8, ar: "أكتر من 5 سنين", en: "More than 5 years" }
  ];

  /* the extra line each type needs — nothing more, nothing that blocks */
  var extraBlock = "";
  if (d.workType === "student") {
    extraBlock = '<div style="margin-top:12px;">' +
      fg(isEn ? "Do you study in the morning or the evening?" : "بتدرس صباحي ولا مسائي؟", true,
        '<select id="w-study" class="form-control" data-worker-field="studyTime">' +
          '<option value="morning" ' + (d.studyTime !== "evening" ? "selected" : "") + '>' + (isEn ? "Morning" : "صباحي") + '</option>' +
          '<option value="evening" ' + (d.studyTime === "evening" ? "selected" : "") + '>' + (isEn ? "Evening" : "مسائي") + '</option>' +
        '</select>', "studyTime",
        isEn ? "So the shift we suggest does not clash with your classes." : "عشان الوردية اللي نقترحها متتعارضش مع محاضراتك.") +
    '</div>';
  } else if (d.workType === "daily") {
    extraBlock = '<div style="margin-top:12px;">' +
      fg(isEn ? "How many days a week do you want to work?" : "عايز تشتغل كام يوم في الأسبوع؟", true,
        '<select id="w-days" class="form-control" data-worker-field="daysPerWeek">' +
          [1, 2, 3, 4, 5, 6, 7].map(function (n) {
            return '<option value="' + n + '" ' + (Number(d.daysPerWeek) === n ? "selected" : "") + '>' + n +
              (n === 1 ? (isEn ? " day" : " يوم") : (isEn ? " days" : " أيام")) + '</option>';
          }).join("") +
        '</select>', "daysPerWeek",
        isEn ? "No fixed shift is asked of you." : "مش هنسألك عن وردية ثابتة.") +
    '</div>';
  } else if (d.workType === "disability") {
    extraBlock = '<div style="margin-top:12px;">' +
      fg(isEn ? "What kind of work is comfortable for you?" : "إيه نوع الشغل اللي يريحك؟", false,
        '<textarea id="w-comfort" class="form-control" rows="2" data-worker-field="comfortNote" placeholder="' +
          (isEn ? "In your own words — sitting work, light carrying, quiet place…" : "بكلامك انت — شغل قعدة، شيل خفيف، مكان هادي…") + '">' +
          esc(d.comfortNote || "") + '</textarea>', "comfortNote",
        isEn ? "Optional, and it never blocks your registration. No medical details are asked for."
             : 'اختياري، وعمره ما هيمنع تسجيلك. ومفيش أي بيانات طبية مطلوبة.',
        isEn ? "(optional)" : "(اختياري)") +
    '</div>';
  }

  var sec3 = sec("٣", isEn ? "Your trade" : "صنعتك",
    isEn ? "Two taps: what you work in, and how long you have done it." : "ضغطتين: بتشتغل إيه، وشغلت قد إيه.",
    '<div class="grid-2" style="gap:14px;">' +
      fg(isEn ? "What do you work in?" : "بتشتغل إيه؟", true,
        '<select id="w-role" class="form-control" data-worker-field="roleId">' +
          roles.map(function (r) { return '<option value="' + r.id + '" ' + (d.roleId === r.id ? "selected" : "") + '>' + (isEn ? r.en : r.ar) + '</option>'; }).join("") +
        '</select>', "roleId", isEn ? "Factory, shop, restaurant, clinic — pick the closest to your work." : "منشأة، محل، مطعم، عيادة — اختار أقرب حاجة لشغلك.") +
      fg(isEn ? "How long have you worked?" : "شغلت قبل كده قد إيه؟", true,
        '<select id="w-exp" class="form-control" data-worker-field="experienceYears">' +
          expOptions.map(function (o) {
            return '<option value="' + o.v + '" ' + (Number(d.experienceYears) === o.v ? "selected" : "") + '>' + (isEn ? o.en : o.ar) + '</option>';
          }).join("") +
        '</select>', "experienceYears") +
    '</div>' +
    extraBlock
  );

  /* 4 — the mobile number and its code, last */
  var sec4 = sec("٤", isEn ? "Your mobile number — the last step" : "رقم تليفونك — آخر خطوة",
    isEn ? "Write the number, confirm the code, and you are done. Nothing is asked of you after the number." : "اكتب رقمك، أكد الكود، وخلاص. مفيش أي حاجة تانية هنسألك عنها بعد الرقم.",
    (errs.length ? '<div class="alert alert-error">' + (isEn ? "There are " + errs.length + " fields still missing above." : "في " + errs.length + " خانة ناقصة فوق.") + '</div>' : "") +
    '<label class="check-card ' + (v.hasError(errs, "declared") ? "has-error" : "") + '">' +
      '<input type="checkbox" data-worker-field="declared" ' + (d.declared ? "checked" : "") + ' />' +
      '<span><strong>' + (isEn ? "Everything I wrote above is true" : "كل اللي كتبته فوق صح") + '</strong>' +
        '<span class="form-hint">' + (isEn ? "Wrong data stops the account." : "لو فيه حاجة غلط، الحساب بيتوقف.") + '</span></span>' +
    '</label>' +
    v.fieldError(errs, "declared", isEn) +
    '<div class="wf-phone-block" style="margin-top:14px;">' +
      fg(isEn ? "Mobile number" : "رقم الموبايل", true,
        '<input id="w-phone" type="tel" class="form-control ltr-input" data-worker-field="phone" value="' + (d.phone || "") + '" placeholder="01xxxxxxxxx" />',
        "phone", isEn ? "11 digits, starting 010 / 011 / 012 / 015." : "11 رقم، بيبدأ بـ 010 أو 011 أو 012 أو 015.") +
      '<div class="inline-verify" style="margin-top:12px;">' +
        v.otpBox({ isEn: isEn, draft: d, scope: "worker", sentKey: "phoneOtpSent", verifiedKey: "phoneVerified", field: "phoneOtp", code: wo.otpCode || "123456" }) +
      '</div>' +
      (d.phoneVerified
        ? '<div class="step-actions" style="justify-content:flex-start;">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="submit-worker">' + (isTrial ? (isEn ? "Show the matching factories (trial)" : "شوف المنشآت المناسبة (تجربة)") : (isEn ? "Save my profile" : "سجّل ملفي")) + '</button>' +
          '</div>'
        : '<p class="form-hint" style="margin:8px 0 0;">' + (isEn ? "The moment the code is confirmed the profile is saved — no button after that." : "أول ما تأكد الكود، ملفك بيتسجل على طول — مفيش زرار بعد كده.") + '</p>') +
    '</div>'
  );

  /* ---- side card: how the factory sees him ---- */
  var done = [
    !!(d.nameAr && d.zoneId),
    !!(d.roleId && d.experienceYears !== "")
  ];

  var preview =
    '<div class="card profile-preview">' +
      '<div class="preview-top">' +
        '<span class="badge badge-teal">' + (isEn ? "How factories see you" : "معاينة ملفك كما يراه المنشأة") + '</span>' +
        (d.idFront
          ? '<span class="badge badge-amber">' + (isEn ? "ID with us" : "البطاقة وصلتنا") + '</span>'
          : '<span class="badge badge-amber">' + (isEn ? "No ID photo yet" : "مفيش صورة بطاقة") + '</span>') +
      '</div>' +
      '<h3 class="preview-name">' + (d.nameAr || (isEn ? "Your name" : "اسمك يظهر هنا")) + '</h3>' +
      '<div class="preview-role">' + store.getRoleLabel(d.roleId) + '</div>' +
      '<div class="preview-rows">' +
        (d.workType
          ? '<div>\u{1F3AF} ' + ({
              factory: isEn ? "Factory work" : "شغل في منشأة",
              daily: isEn ? "Daily work" : "شغل باليومية",
              student: isEn ? "Work while studying" : "شغل وأنا طالب",
              disability: isEn ? "Work that fits me" : "شغل يناسب إعاقتي",
              any: isEn ? "Any work" : "أي شغل متاح"
            }[d.workType] || "") + '</div>'
          : "") +
        '<div>\u{1F4CD} ' + store.getGovLabel(d.govId) + ' — ' + store.getZoneLabel(d.zoneId) + '</div>' +
        '<div>\u{1F6E0} ' + (d.experienceYears === "" ? "-" : d.experienceYears) + ' ' + (isEn ? "years of experience" : "سنوات خبرة") + '</div>' +
        (d.idFront
          ? '<div>✅ ' + (isEn ? "ID card with us" : "البطاقة وصلتنا") + '</div>'
          : '') +
        '<div>\u{1F552} ' + store.getAvailabilityLabel(d.availability) + '</div>' +
        '<div>\u{1F4F1} ' + (d.phone || "010x xxx xxxx") + '</div>' +
      '</div>' +
      '<div class="progress-block">' +
        '<div class="progress-head"><span>' + (isEn ? "Profile completeness" : "اكتمال الملف") + '</span><strong>' + done.filter(Boolean).length + '/2</strong></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + (done.filter(Boolean).length * 50) + '%"></div></div>' +
      '</div>' +
    '</div>';

  /* ======================= STEP ZERO — what kind of work ======================= */
  var workTypes = [
    { id: "factory", icon: "factory", ar: "شغل في منشأة", en: "Factory work", subAr: "دوام ثابت في منشأة", subEn: "A steady shift in a factory" },
    { id: "daily", icon: "clock", ar: "شغل باليومية", en: "Daily work", subAr: "تشتغل الأيام اللي تحبها", subEn: "Work the days you choose" },
    { id: "student", icon: "layers", ar: "شغل وأنا طالب", en: "Work while I study", subAr: "مواعيد تناسب الدراسة", subEn: "Hours that fit your study" },
    { id: "disability", icon: "shield", ar: "شغل يناسب إعاقتي", en: "Work that fits my disability", subAr: "شغل تقدر تعمله براحتك", subEn: "Work you can do comfortably" },
    { id: "any", icon: "briefcase", ar: "أي شغل متاح", en: "Any work available", subAr: "ورّيني كل اللي موجود", subEn: "Show me everything open" }
  ];
  var chosenType = workTypes.filter(function (t) { return t.id === d.workType; })[0] || null;

  var typeCards = '<div class="type-grid" data-stagger>' +
    workTypes.map(function (t) {
      return '<button type="button" class="type-card ' + (d.workType === t.id ? "active" : "") + '" data-work-type="' + t.id + '">' +
        '<span class="type-icon">' + (window.FA.icons[t.icon] || window.FA.icons.briefcase) + '</span>' +
        '<strong>' + (isEn ? t.en : t.ar) + '</strong>' +
        '<span class="type-sub">' + (isEn ? t.subEn : t.subAr) + '</span>' +
      '</button>';
    }).join("") +
  '</div>';

  var typePick = sec("٠", isEn ? "What kind of work are you after?" : "بتدوّر على شغل إيه؟",
    isEn ? "Pick one and the rest of the form fits itself to it." : "اختار واحدة، والباقي بيتظبط على اختيارك.",
    typeCards);

  var typeChosenStrip = chosenType
    ? '<div class="type-chosen">' +
        '<span class="type-chosen-icon">' + (window.FA.icons[chosenType.icon] || window.FA.icons.briefcase) + '</span>' +
        '<div><span class="muted-sm">' + (isEn ? "You picked" : "اختارت") + '</span>' +
        '<strong>' + (isEn ? chosenType.en : chosenType.ar) + '</strong></div>' +
        '<button type="button" class="link-btn" data-action="change-work-type">' + (isEn ? "Change" : "غيّر") + '</button>' +
      '</div>'
    : "";

  var introHtml =
    '<div class="worker-intro">' +
      '<div>' +
        '<h1 class="page-title">' + (isEn ? "Register in four steps" : "سجّل ملفك في ٤ خطوات") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "Matters not whether you work in a factory, a shop, a restaurant or by the day: the form is the same four steps."
          : 'سواء بتشتغل في منشأة، أو محل، أو مطعم، أو باليومية — الفورم هو نفسه أربع خطوات.') + '</p>' +
      '</div>' +
      (isTrial
        ? window.FA.demoNote(isEn, isEn
            ? "Trial run: the four steps are filled with sample data, and nothing is saved. Leave when you have seen the matches."
            : 'تجربة: الخطوات الأربعة مليانة ببيانات أمثلة، ومفيش حاجة بتتحفظ. اخرج براحتك بعد ما تشوف المنشآت.', "strong")
        : "") +
      '<div class="worker-intro-side">' +
        '<span class="badge badge-teal">' + (isEn ? "Four steps" : "٤ خطوات") + '</span>' +
        '<strong>' + (isEn ? "The number is the last step" : "الرقم آخر خطوة") + '</strong>' +
        '<span class="muted-sm">' + (isEn ? "ID front · markaz · trade · mobile" : "وش البطاقة · المركز · الصنعة · الموبايل") + '</span>' +
      '</div>' +
    '</div>';

  /* Nothing else is asked until he picks a type: that is the first screen. */
  if (!chosenType) {
    return '<section class="section-sm"><div class="container">' +
      introHtml +
      '<div class="card wf-page">' + typePick + '</div>' +
    '</div></section>';
  }

  return '<section class="section-sm"><div class="container">' +
    introHtml +
    typeChosenStrip +
    '<div class="worker-layout"><div class="card wf-page">' +
      sec1 + sec2 + sec3 + sec4 +
    '</div>' + preview + '</div>' +
  '</div></section>';
};
