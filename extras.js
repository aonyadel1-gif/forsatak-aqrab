/* ==========================================================================
   Extras: the shared demo notice, the field-interview story, the numbers page
   and the admin mock-up. Everything here reads the sample data that already
   ships in the build and says out loud that it is sample data.
   ========================================================================== */
window.FA = window.FA || {};

/* ---------------- the one demo label used everywhere ---------------- */
window.FA.demoNote = function (isEn, text, variant) {
  return '<div class="demo-note' + (variant ? " demo-note-" + variant : "") + '" role="note">' +
    '<span class="demo-note-tag">' + (isEn ? "Demo" : "تجريبي") + '</span>' +
    '<span class="demo-note-text">' + text + '</span>' +
  '</div>';
};

/* ---------------- the owner / demo area: one code, then two screens ----------------
   THE DEMO CODE LIVES HERE AND NOWHERE ELSE.
   To change it later, edit this one line. Nothing else in the build holds the code.
   --------------------------------------------------------------------------------- */
var DEMO_CODE = "2026";
var DEMO_MAX_TRIES = 5;
var DEMO_LOCK_MS = 15000;

function ss(key, val) {
  try {
    if (val === undefined) return sessionStorage.getItem(key);
    sessionStorage.setItem(key, val);
  } catch (e) {}
  return null;
}

window.FA.demoAccess = function () { return ss("fa-demo") === "1"; };

window.FA.demoGateState = function () {
  var until = Number(ss("fa-demo-lock") || 0);
  return {
    tries: Number(ss("fa-demo-tries") || 0),
    lockedUntil: until,
    waitMs: Math.max(0, until - Date.now())
  };
};

/* the code is checked here so the view and the click handler agree */
window.FA.checkDemoCode = function (code) {
  var st = window.FA.demoGateState();
  if (st.waitMs > 0) return { ok: false, waitMs: st.waitMs };
  if (String(code || "").trim() === DEMO_CODE) {
    ss("fa-demo", "1");
    try { sessionStorage.removeItem("fa-demo-tries"); sessionStorage.removeItem("fa-demo-lock"); } catch (e) {}
    return { ok: true };
  }
  var tries = st.tries + 1;
  if (tries >= DEMO_MAX_TRIES) {
    ss("fa-demo-tries", "0");
    ss("fa-demo-lock", String(Date.now() + DEMO_LOCK_MS));
    return { ok: false, locked: true, waitMs: DEMO_LOCK_MS };
  }
  ss("fa-demo-tries", String(tries));
  return { ok: false, wrong: true, left: DEMO_MAX_TRIES - tries };
};

window.FA.lockDemo = function () {
  try {
    sessionStorage.removeItem("fa-demo");
    sessionStorage.removeItem("fa-demo-tries");
    sessionStorage.removeItem("fa-demo-lock");
  } catch (e) {}
};

/* the gate: one field, nothing about what is behind it */
window.FA.renderDemoGate = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var wait = window.FA.demoGateState().waitMs;
  var err = state.demoError || "";

  return '<section class="section-sm demo-gate-wrap">' +
    '<div class="container">' +
      '<form id="demo-gate" class="card demo-gate" autocomplete="off">' +
        '<span class="demo-gate-icon">' + (window.FA.icons.shield || "") + '</span>' +
        '<label class="form-label" for="demo-code">' + (isEn ? "Access code" : "كود الدخول") + '</label>' +
        '<input class="form-control ltr-input" id="demo-code" name="code" inputmode="numeric" autocomplete="off" ' +
          (wait > 0 ? "disabled " : "") + 'placeholder="••••" />' +
        '<button type="submit" class="btn btn-primary btn-block" style="margin-top:12px;"' + (wait > 0 ? " disabled" : "") + '>' +
          (isEn ? "Open" : "دخول") + '</button>' +
        (err ? '<p class="demo-gate-err">' + err + '</p>' : "") +
        (wait > 0 ? '<p class="demo-gate-err">' + (isEn ? "Wait " : "استنى ") + Math.ceil(wait / 1000) + (isEn ? "s and try again." : ' ثانية وجرب تاني.') + '</p>' : "") +
      '</form>' +
    '</div>' +
  '</section>';
};

window.FA.renderDemoView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";

  if (!window.FA.demoAccess()) return window.FA.renderDemoGate();

  /* what actually came in on this phone, right where he opens the demo */
  function realStrip(isEn) {
    var real = window.FA.realRegistrations(state, isEn);
    var kinds = {};
    real.forEach(function (r) { var k = isEn ? r.kindEn : r.kindAr; kinds[k] = (kinds[k] || 0) + 1; });
    var chips = Object.keys(kinds).map(function (k) {
      return '<span class="badge badge-emerald">' + adminEsc(k) + ' ' + kinds[k] + '</span>';
    }).join(" ");
    return '<div class="card" style="margin-top:18px;" data-spot>' +
      '<div class="split-head">' +
        '<div>' +
          '<h2 class="card-title">' + (isEn ? "What came in on this device" : "اللي وصل من الجهاز ده") + '</h2>' +
          '<p class="muted-sm">' + (real.length
            ? (isEn
                ? real.length + " real registration" + (real.length === 1 ? "" : "s") + " saved on this phone. Open the admin view to see every one of them next to the sample rows."
                : real.length + ' تسجيل حقيقي محفوظ على الموبايل ده. افتح لوحة الإدارة تشوفهم كلهم جنب الصفوف التجريبية.')
            : (isEn
                ? "Nothing has been registered on this device yet. Register as a worker or a facility and it shows up here straight away."
                : 'لسه مفيش حاجة اتسجلت من الجهاز ده. سجّل كموظف أو كمنشأة وهتلاقيها هنا على طول.')) + '</p>' +
          (chips ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">' + chips + '</div>' : '') +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-nav="admin">' + (isEn ? "Open the admin view" : "افتح لوحة الإدارة") + '</button>' +
      '</div>' +
    '</div>';
  }

  function door(view, icon, title, text, btn) {
    return '<div class="card demo-door" data-spot>' +
      '<span class="feature-icon-box teal">' + (window.FA.icons[icon] || window.FA.icons.chart) + '</span>' +
      '<h2 class="card-title">' + title + '</h2>' +
      '<p class="muted-sm">' + text + '</p>' +
      '<button type="button" class="btn btn-primary btn-block" data-nav="' + view + '">' + btn + '</button>' +
    '</div>';
  }

  return '<section class="section-sm">' +
    '<div class="container container-narrow">' +
      '<div class="page-head">' +
        '<span class="section-eyebrow">' + (isEn ? "Demo area" : "نسخة العرض") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "The demo screens" : "شاشات العرض") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "This link is for you and the judges. Nothing here appears in the menu or the footer."
          : 'اللينك ده ليك انت واللجنة. مفيش حاجة من اللي هنا ظاهرة في القايمة ولا في الفوتر.') + '</p>' +
      '</div>' +
      window.FA.demoNote(isEn, isEn
        ? "The numbers screen reads the sample data inside this demo. The admin view shows both: what really came in on this device, and the sample rows."
        : 'شاشة الأرقام على البيانات التجريبية اللي جوه النسخة. لوحة الإدارة بتعرض الاتنين: اللي وصل فعلاً من الجهاز ده، والصفوف التجريبية.') +
      realStrip(isEn) +
      '<div class="grid-2" style="margin-top:18px;align-items:stretch;">' +
        door("numbers", "chart",
          isEn ? "The platform in numbers" : "أرقام المنصة",
          isEn ? "Workers, factories, hires and average days, counted from the sample rows."
               : 'الموظفين والمنشآت والتعيينات ومتوسط الأيام، محسوبين من الصفوف التجريبية.',
          isEn ? "Open the numbers" : "افتح الأرقام") +
        door("admin", "users",
          isEn ? "Admin (mock-up)" : "لوحة الإدارة (عرض)",
          isEn ? "Everyone registered, behind the code 2026: what came in on this device on top, the sample rows under it."
               : 'كل اللي سجلوا، ورا كود 2026: اللي وصل من الجهاز ده فوق، والصفوف التجريبية تحته.',
          isEn ? "Open the admin view" : "افتح لوحة الإدارة") +
        door("facility", "factory",
          isEn ? "The facility screen" : "شاشة المنشأة",
          isEn ? "Requests, candidates for each one, days to hire and commitment alerts, from the sample rows."
               : "الطلبات، والمرشحين لكل طلب، وأيام التوظيف، وتنبيهات الالتزام، من الصفوف التجريبية.",
          isEn ? "Open the facility screen" : "افتح شاشة المنشأة") +
        door("trial-facility", "userCheck",
          isEn ? "Try it as a facility" : "جرّبها كمنشأة",
          isEn ? "The facility form prefilled, ending in matched candidates. Nothing is saved."
               : "فورم المنشأة مليان بيانات جاهزة، وآخره مرشحين مطابقين. مفيش حاجة بتتحفظ.",
          isEn ? "Start the facility trial" : "ابدأ تجربة المنشأة") +
      '</div>' +
      '<div class="demo-lock-row">' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="demo-lock">' + (isEn ? "Lock" : "اقفل") + '</button>' +
        '<span class="muted-sm">' + (isEn
          ? "Locks both screens again for this tab."
          : 'بيقفل الشاشتين تاني في التاب ده.') + '</span>' +
      '</div>' +
    '</div>' +
  '</section>';
};

/* ---------------- field interviews, told as one short story ---------------- */
window.FA.fieldStory = function (isEn) {
  if (isEn) {
    return '<section class="section section-muted" id="field-story">' +
      '<div class="container container-narrow">' +
        '<div class="story-card" data-spot>' +
          '<span class="story-eyebrow">' + (isEn ? "From the field" : "من الميدان") + '</span>' +
          '<h2 class="story-title">' + (isEn ? "What we heard from owners of places in Sohag" : "اللي سمعناه من أصحاب أماكن في سوهاج") + '</h2>' +
          '<p class="story-lead">' + (isEn
            ? "The team sat with owners of restaurants, shops and a clinic in Sohag and asked one thing: how do you actually hire?"
            : 'الفريق قعد مع أصحاب أماكن في سوهاج — مطاعم ومحلات وعيادة — وسأل سؤال واحد: إنتو بتوظّفوا إزاي فعلاً؟') + '</p>' +
          '<p class="story-body">' + (isEn
            ? "The answer was the same everywhere: a name from a friend, or a post on Facebook. Nobody opens a job site. When someone leaves without warning, the search starts from zero, and an urgent vacancy usually takes a week or two to fill. And what keeps the owner up at night is not the first week — it is the person who stops coming, or keeps arriving late, and never says a word."
            : 'الإجابة كانت واحدة في كل مكان: اسم من صاحب أو بوست على فيسبوك. مفيش حد بيفتح موقع وظائف. ولما حد بيسيب الشغل من غير ما يقول، البحث بيرجع من الأول، والوظيفة المستعجلة بتاخد أسبوع أو اتنين لحد ما تتملا. واللي مخلّي صاحب المكان مش مرتاح مش أول أسبوع، ده اللي بيبطّل يجي أو بيتأخر كل يوم ومش بيقول حاجة.') + '</p>' +
          '<p class="story-note">' + (isEn
            ? "These are the team's own interviews with owners of places in Sohag, not factory data and not a statistic. The names stay out of it."
            : 'دي مقابلات الفريق نفسه مع أصحاب أماكن في سوهاج، مش بيانات منشآت ومش إحصائية. والأسماء مش منشورة.') + '</p>' +
        '</div>' +
      '</div>' +
    '</section>';
  }
  return '<section class="section section-muted" id="field-story">' +
    '<div class="container container-narrow">' +
      '<div class="story-card" data-spot>' +
        '<span class="story-eyebrow">من الميدان</span>' +
        '<h2 class="story-title">اللي سمعناه من أصحاب أماكن في سوهاج</h2>' +
        '<p class="story-lead">الفريق قعد مع أصحاب أماكن في سوهاج — مطاعم ومحلات وعيادة — وسأل سؤال واحد: إنتو بتوظّفوا إزاي فعلاً؟</p>' +
        '<p class="story-body">الإجابة كانت واحدة في كل مكان: اسم من صاحب أو بوست على فيسبوك. مفيش حد بيفتح موقع وظائف. ولما حد بيسيب الشغل من غير ما يقول، البحث بيرجع من الأول، والوظيفة المستعجلة بتاخد أسبوع أو اتنين لحد ما تتملا. واللي مخلّي صاحب المكان مش مرتاح مش أول أسبوع، ده اللي بيبطّل يجي أو بيتأخر كل يوم ومش بيقول حاجة.</p>' +
        '<p class="story-note">دي مقابلات الفريق نفسه مع أصحاب أماكن في سوهاج، مش بيانات منشآت ومش إحصائية. والأسماء مش منشورة.</p>' +
      '</div>' +
    '</div>' +
  '</section>';
};

/* ---------------- numbers page ---------------- */
window.FA.numbers = function (state) {
  var factories = {};
  (state.requests || []).forEach(function (r) {
    var key = r.factoryAr || r.factoryEn || r.id;
    factories[key] = 1;
  });
  var placements = state.placements || [];
  var days = [];
  placements.forEach(function (p) {
    var req = (state.requests || []).filter(function (r) { return r.id === p.requestId; })[0];
    if (!req || !req.createdAt || !p.startDate) return;
    var a = new Date(req.createdAt), b = new Date(p.startDate);
    var diff = Math.round((b - a) / 86400000);
    if (diff >= 0 && diff < 400) days.push(diff);
  });
  var avgDays = days.length ? Math.round(days.reduce(function (a, b) { return a + b; }, 0) / days.length) : null;

  var byZone = {};
  (state.workers || []).forEach(function (w) { byZone[w.zoneId] = (byZone[w.zoneId] || 0) + 1; });
  var zoneRows = Object.keys(byZone).map(function (z) {
    return { label: window.FA.store.getZoneLabel(z), n: byZone[z] };
  }).sort(function (a, b) { return b.n - a.n; });
  var maxZone = zoneRows.length ? zoneRows[0].n : 1;

  return {
    workers: (state.workers || []).length,
    zones: zoneRows.length,
    jobs: (state.jobPosts || []).length,
    factories: Object.keys(factories).length,
    hires: placements.length,
    avgDays: avgDays,
    zoneRows: zoneRows,
    maxZone: maxZone
  };
};

window.FA.renderNumbersView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var n = window.FA.numbers(state);

  var kpis = [
    { label: isEn ? "registered workers" : "موظف مسجّل", value: (state.workers || []).length, icon: "users" },
    { label: isEn ? "factories with a request" : "منشأة له طلب", value: n.factories, icon: "factory" },
    { label: isEn ? "completed hires" : "تعيين تم", value: n.hires, icon: "userCheck" },
    { label: isEn ? "average days to hire" : "متوسط أيام التوظيف", value: n.avgDays === null ? "—" : n.avgDays, icon: "clock" }
  ];

  return '<section class="section-sm">' +
    '<div class="container">' +
      '<div class="page-head">' +
        '<span class="section-eyebrow">' + (isEn ? "For factories" : "للمنشأة") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "The platform in numbers" : "أرقام المنصة") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "Everything below is counted from the sample data that ships inside this demo. It is an example of what the platform would report, not a measured result."
          : 'كل الأرقام اللي تحت محسوبة من البيانات التجريبية اللي جوه النسخة دي. دي أمثلة لشكل التقرير اللي المنصة هتعرضه، مش نتايج مقاسة.') + '</p>' +
      '</div>' +
      window.FA.demoNote(isEn, isEn
        ? "Sample data only: the workers, factories and hires below are examples built into the demo."
        : 'بيانات تجريبية بس: الموظفين والمنشآت والتعيينات اللي تحت أمثلة موجودة جوه النسخة.') +
      '<div class="kpi-cards">' +
        kpis.map(function (k) {
          return '<div class="kpi-card" data-spot>' +
            '<span class="kpi-icon">' + (window.FA.icons[k.icon] || window.FA.icons.chart) + '</span>' +
            '<strong class="kpi-num">' + k.value + '</strong>' +
            '<span class="kpi-label">' + k.label + '</span>' +
            '<span class="kpi-tag">' + (isEn ? "example" : "مثال") + '</span>' +
          '</div>';
        }).join("") +
      '</div>' +
      '<div class="grid-2" style="margin-top:22px;align-items:start;">' +
        '<div class="card">' +
          '<h2 class="card-title">' + (isEn ? "Workers by markaz (sample)" : "الموظفين حسب المركز (أمثلة)") + '</h2>' +
          '<ul class="bar-list">' +
            n.zoneRows.map(function (z) {
              return '<li><span class="bar-label">' + z.label + '</span>' +
                '<span class="bar-track"><span class="bar-fill" style="width:' + Math.max(6, Math.round(z.n / n.maxZone * 100)) + '%"></span></span>' +
                '<span class="bar-num">' + z.n + '</span></li>';
            }).join("") +
          '</ul>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">' + (isEn ? "How these numbers were counted" : "الأرقام دي اتحسبت إزاي") + '</h2>' +
          '<ul class="tick-list">' +
            '<li><span class="tick">' + window.FA.icons.check + '</span><span>' + (isEn ? "Workers: rows in the demo's worker list." : "الموظفين: عدد الصفوف في قائمة الموظفين التجريبية.") + '</span></li>' +
            '<li><span class="tick">' + window.FA.icons.check + '</span><span>' + (isEn ? "Factories: distinct factory names across the demo requests." : "المنشآت: أسماء المنشآت المختلفة في الطلبات التجريبية.") + '</span></li>' +
            '<li><span class="tick">' + window.FA.icons.check + '</span><span>' + (isEn ? "Hires: placements that exist in the demo." : "التعيينات: التعيينات الموجودة في النسخة التجريبية.") + '</span></li>' +
            '<li><span class="tick">' + window.FA.icons.check + '</span><span>' + (isEn ? "Average days: from the request date to the start date, over the demo placements only." : "متوسط الأيام: من تاريخ الطلب لتاريخ بدء العمل، على تعيينات النسخة بس.") + '</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:22px;">' +
        '<button type="button" class="btn btn-primary" data-nav="factory">' + (isEn ? "Open the factory portal" : "افتح بوابة المنشأة") + '</button>' +
        '<button type="button" class="btn btn-outline" data-nav="trust">' + (isEn ? "How the checks work" : "الثقة والتحقق") + '</button>' +
      '</div>' +
    '</div>' +
  '</section>';
};

/* ---------------- admin mock-up ----------------
   The sample rows ship inside the build. Anything a visitor registers is
   written to this device's localStorage, so the panel tells the two apart by
   id and lists what actually came in, next to the examples.
   ------------------------------------------------------------------------- */

function adminEsc(v) {
  return String(v === undefined || v === null ? "" : v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

var SAMPLE_IDS = null;
function sampleIdSets() {
  if (SAMPLE_IDS) return SAMPLE_IDS;
  var sets = { workers: {}, requests: {}, jobPosts: {}, exchangeListings: {}, placements: {} };
  ((window.FA.data && window.FA.data.initialWorkers) || []).forEach(function (w) { sets.workers[w.id] = 1; });
  ((window.FA.data && window.FA.data.initialRequests) || []).forEach(function (r) { sets.requests[r.id] = 1; });
  ((window.FA.spec && window.FA.spec.jobPosts) || []).forEach(function (j) { sets.jobPosts[j.id] = 1; });
  ((window.FA.spec && window.FA.spec.exchangeListings) || []).forEach(function (l) { sets.exchangeListings[l.id] = 1; });
  try {
    (window.FA.follow.seedPlacements() || []).forEach(function (p) { sets.placements[p.id] = 1; });
  } catch (e) {}
  SAMPLE_IDS = sets;
  return sets;
}

function adminStatusLabel(status, isEn) {
  var map = {
    matching: ["مطابقة جارية", "Matching"],
    held: ["محجوب للمراجعة", "Held for review"],
    completed: ["تم", "Done"],
    sent: ["اتبعت", "Sent"],
    open: ["مفتوح", "Open"],
    answered: ["اترد عليه", "Answered"],
    enrolled: ["مسجل", "Enrolled"],
    certified: ["معتمد", "Certified"],
    pending: ["قيد الانتظار", "Pending"],
    review: ["مراجعة", "In review"],
    incomplete: ["ناقص", "Incomplete"],
    active: ["شغال", "Active"],
    replacing: ["استبدال", "Replacing"],
    suspended: ["موقوف", "Suspended"]
  };
  var hit = map[String(status || "")];
  if (hit) return isEn ? hit[1] : hit[0];
  return status ? adminEsc(status) : "—";
}

/* Every kind the site accepts, read back from this device's saved state. */
window.FA.realRegistrations = function (state, isEn) {
  var sets = sampleIdSets();
  var S = window.FA.store;
  var rows = [];
  function zone(id) { return id ? S.getZoneLabel(id) : "—"; }
  function st(status) { return adminStatusLabel(status, isEn); }

  (state.workers || []).forEach(function (w) {
    if (sets.workers[w.id]) return;
    rows.push({
      kindAr: "موظف", kindEn: "Worker",
      title: w.nameAr || w.nameEn || "—",
      sub: [S.getRoleLabel(w.roleId), w.phone].filter(Boolean).join(" · "),
      place: zone(w.zoneId),
      date: w.availabilityUpdatedAt || "",
      status: w.verified ? (isEn ? "Verified" : "موثّق") : (isEn ? "Not yet" : "لسه")
    });
  });

  var p = state.factoryProfile || {};
  var facilityReal = !!(p.registryNo || p.registryFile || p.taxFile || p.officerName || p.officerPhone ||
    p.officerEmail || p.address || (p.photos || []).length || p.subscribed || p.confirmedByPhone ||
    p.gpsCaptured || p.activityAr);
  if (facilityReal) {
    rows.push({
      kindAr: "منشأة", kindEn: "Facility",
      title: p.nameAr || "—",
      sub: [p.activityAr, p.officerName, p.officerPhone].filter(Boolean).join(" · "),
      place: zone(p.zoneId),
      date: "",
      status: p.subscribed ? (isEn ? "Package active" : "الباقة مفعلة") : (isEn ? "File open" : "ملف مفتوح")
    });
  }

  (state.requests || []).forEach(function (r) {
    if (sets.requests[r.id]) return;
    rows.push({
      kindAr: "طلب توظيف", kindEn: "Hiring request",
      title: r.titleAr || "—",
      sub: [(r.neededCount || 1) + (isEn ? " needed" : " مطلوب"), p.nameAr].filter(Boolean).join(" · "),
      place: zone(r.zoneId),
      date: r.createdAt || "",
      status: st(r.status)
    });
  });

  (state.jobPosts || []).forEach(function (j) {
    if (sets.jobPosts[j.id]) return;
    rows.push({
      kindAr: "إعلان وظيفة", kindEn: "Job post",
      title: [j.factoryAr, S.getRoleLabel(j.roleId)].filter(Boolean).join(" — "),
      sub: (j.count || 1) + (isEn ? " needed" : " مطلوب"),
      place: zone(j.zoneId),
      date: j.postedAt || "",
      status: isEn ? "Published" : "منشور"
    });
  });

  (state.applications || []).forEach(function (a) {
    rows.push({
      kindAr: "تقديم على وظيفة", kindEn: "Job application",
      title: a.jobTitleAr || "—",
      sub: "",
      place: "—",
      date: a.createdAt || "",
      status: st(a.status)
    });
  });

  (state.tickets || []).forEach(function (t) {
    rows.push({
      kindAr: "رسالة دعم", kindEn: "Support message",
      title: t.subject || t.category || "—",
      sub: [t.name, t.phone].filter(Boolean).join(" · "),
      place: "—",
      date: t.createdAt || "",
      status: st(t.status)
    });
  });

  (state.enrollments || []).forEach(function (e) {
    rows.push({
      kindAr: "تسجيل في تدريب", kindEn: "Training enrollment",
      title: e.titleAr || "—",
      sub: e.certificateCode || "",
      place: "—",
      date: e.enrolledAt || "",
      status: st(e.status)
    });
  });

  (state.exchangeRequests || []).forEach(function (r) {
    rows.push({
      kindAr: "طلب تبادل عمالة", kindEn: "Labour exchange request",
      title: r.factoryName || "—",
      sub: [(r.needed || 1) + (isEn ? " workers" : " عامل"), r.contact].filter(Boolean).join(" · "),
      place: "—",
      date: r.createdAt || "",
      status: st(r.status)
    });
  });

  (state.exchangeListings || []).forEach(function (l) {
    if (sets.exchangeListings[l.id]) return;
    rows.push({
      kindAr: "عرض عمالة فائضة", kindEn: "Surplus listing",
      title: l.factoryAr || "—",
      sub: (l.surplus || 1) + (isEn ? " workers" : " عامل"),
      place: zone(l.zoneId),
      date: "",
      status: isEn ? "Published" : "منشور"
    });
  });

  (state.startupApplications || []).forEach(function (s) {
    rows.push({
      kindAr: "طلب مشروع", kindEn: "Startup application",
      title: s.name || "—",
      sub: [s.owner, s.scope].filter(Boolean).join(" · "),
      place: zone(s.zoneId),
      date: s.createdAt || "",
      status: st(s.status)
    });
  });

  (state.placements || []).forEach(function (pl) {
    if (sets.placements[pl.id]) return;
    var w = (state.workers || []).filter(function (x) { return x.id === pl.workerId; })[0];
    rows.push({
      kindAr: "تعيين جديد", kindEn: "New hire",
      title: w ? w.nameAr : pl.workerId,
      sub: [pl.requestId, pl.roleId ? S.getRoleLabel(pl.roleId) : ""].filter(Boolean).join(" · "),
      place: zone(pl.zoneId),
      date: pl.startDate || "",
      status: st(pl.status)
    });
  });

  rows.sort(function (a, b) {
    if (a.date && b.date) return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });
  return rows;
};

window.FA.renderAdminView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var open = !!state.adminOpen;

  if (!open) {
    return '<section class="section-sm">' +
      '<div class="container container-narrow">' +
        '<div class="page-head">' +
          '<span class="section-eyebrow">' + (isEn ? "Admin" : "الإدارة") + '</span>' +
          '<h1 class="page-title">' + (isEn ? "The admin view" : "لوحة الإدارة") + '</h1>' +
          '<p class="page-sub">' + (isEn
            ? "Everyone registered, behind a code: the real registrations made on this device, and the demo's sample rows under them."
            : 'كل اللي سجلوا، ورا كود: التسجيلات الحقيقية اللي اتعملت من الجهاز ده، وتحتها الصفوف التجريبية.') + '</p>' +
        '</div>' +
        window.FA.demoNote(isEn, isEn
          ? "View only: nothing behind the code can approve, delete or change anyone."
          : 'شاشة عرض بس: مفيش أي حاجة ورا الكود بتوافق أو بتحذف أو بتعدّل حد.') +
        '<form id="admin-gate" class="card" style="max-width:420px;margin-top:18px;">' +
          '<label class="form-label" for="admin-code">' + (isEn ? "Access code" : "كود الدخول") + '</label>' +
          '<input class="form-control ltr-input" id="admin-code" name="code" inputmode="numeric" autocomplete="off" placeholder="••••" />' +
          '<span class="form-hint">' + (isEn ? "Demo code: 2026" : "كود العرض التجريبي: 2026") + '</span>' +
          '<button type="submit" class="btn btn-primary btn-block" style="margin-top:12px;">' + (isEn ? "Open the view" : "افتح الشاشة") + '</button>' +
        '</form>' +
      '</div>' +
    '</section>';
  }

  var real = window.FA.realRegistrations(state, isEn);
  var sets = sampleIdSets();
  var workers = (state.workers || []).slice(0, 20);
  var factories = [];
  var seen = {};
  (state.requests || []).forEach(function (r) {
    var key = r.factoryAr || r.id;
    if (seen[key]) return;
    seen[key] = 1;
    factories.push({ name: key, zone: window.FA.store.getZoneLabel(r.zoneId), id: r.id, real: !sets.requests[r.id] });
  });
  var samplePlacements = (state.placements || []).filter(function (pl) { return sets.placements[pl.id]; }).length;

  var realTable = real.length
    ? '<div class="table-wrap"><table class="compare-table admin-table">' +
        '<thead><tr>' +
          '<th>' + (isEn ? "Kind" : "النوع") + '</th>' +
          '<th>' + (isEn ? "Details" : "التفاصيل") + '</th>' +
          '<th>' + (isEn ? "Markaz" : "المركز") + '</th>' +
          '<th>' + (isEn ? "Date" : "التاريخ") + '</th>' +
          '<th>' + (isEn ? "Status" : "الحالة") + '</th>' +
        '</tr></thead><tbody>' +
        real.map(function (r) {
          return '<tr>' +
            '<td><span class="badge badge-emerald">' + (isEn ? "Real" : "حقيقي") + '</span> ' + adminEsc(isEn ? r.kindEn : r.kindAr) + '</td>' +
            '<td><strong>' + adminEsc(r.title) + '</strong>' + (r.sub ? '<br /><span class="muted-sm">' + adminEsc(r.sub) + '</span>' : '') + '</td>' +
            '<td>' + adminEsc(r.place) + '</td>' +
            '<td class="ltr-input">' + adminEsc(r.date || "—") + '</td>' +
            '<td>' + adminEsc(r.status) + '</td>' +
          '</tr>';
        }).join("") +
      '</tbody></table></div>'
    : '<p class="muted-sm" style="margin-top:12px;">' + (isEn
        ? "Nothing real has come in on this device yet. Register as a worker or a facility and it appears here straight away."
        : 'لسه مفيش أي تسجيل حقيقي على الجهاز ده. سجّل كموظف أو كمنشأة وهتلاقيه هنا على طول.') + '</p>';

  return '<section class="section-sm">' +
    '<div class="container">' +
      '<div class="split-head">' +
        '<div>' +
          '<span class="section-eyebrow">' + (isEn ? "Admin" : "الإدارة") + '</span>' +
          '<h1 class="page-title">' + (isEn ? "Everyone registered" : "كل اللي سجلوا") + '</h1>' +
          '<p class="page-sub">' + (isEn
            ? "What actually came in on this device, then the demo's sample rows."
            : 'اللي وصل فعلاً من الجهاز ده، وتحته الصفوف التجريبية بتاعة النسخة.') + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="admin-lock">' + (isEn ? "Close" : "اقفل") + '</button>' +
      '</div>' +
      window.FA.demoNote(isEn, isEn
        ? "Rows tagged Real are registrations saved on this device. Rows tagged Example ship inside the demo. Nothing here can approve, delete or change anyone."
        : 'الصفوف اللي عليها شارة «حقيقي» دي تسجيلات محفوظة على الجهاز ده. واللي عليها «مثال» دي بيانات جوه النسخة. مفيش هنا أي موافقة أو حذف أو تعديل لأي حد.') +

      '<div class="kpi-cards" style="margin-top:18px;">' +
        '<div class="kpi-card"><strong class="kpi-num">' + real.length + '</strong><span class="kpi-label">' + (isEn ? "real registrations" : "تسجيل حقيقي") + '</span><span class="kpi-tag">' + (isEn ? "real" : "حقيقي") + '</span></div>' +
        '<div class="kpi-card"><strong class="kpi-num">' + workers.length + '</strong><span class="kpi-label">' + (isEn ? "workers" : "موظف") + '</span><span class="kpi-tag">' + (isEn ? "example" : "مثال") + '</span></div>' +
        '<div class="kpi-card"><strong class="kpi-num">' + factories.length + '</strong><span class="kpi-label">' + (isEn ? "factories" : "منشأة") + '</span><span class="kpi-tag">' + (isEn ? "example" : "مثال") + '</span></div>' +
        '<div class="kpi-card"><strong class="kpi-num">' + samplePlacements + '</strong><span class="kpi-label">' + (isEn ? "placements" : "تعيين") + '</span><span class="kpi-tag">' + (isEn ? "example" : "مثال") + '</span></div>' +
      '</div>' +

      '<div class="card" style="margin-top:18px;" data-spot>' +
        '<div class="split-head">' +
          '<div>' +
            '<h2 class="card-title">' + (isEn ? "Real registrations from this device" : "تسجيلات حقيقية من الجهاز ده") + '</h2>' +
            '<p class="muted-sm">' + (isEn
              ? "Anything the site accepts lands here: a worker, a facility, a hiring request, a job application, a support message, a training sign-up, a labour-exchange request, a startup application, a hire."
              : 'أي حاجة الموقع بيقبلها بتوصل هنا: موظف، منشأة، طلب توظيف، تقديم على وظيفة، رسالة دعم، تسجيل في تدريب، طلب تبادل عمالة، طلب مشروع، تعيين.') + '</p>' +
          '</div>' +
          '<span class="badge badge-emerald">' + real.length + (isEn ? " real" : " حقيقي") + '</span>' +
        '</div>' +
        realTable +
        '<p class="muted-sm" style="margin-top:10px;">' + (isEn
          ? "These rows are saved in this device's storage only, so a registration made on another phone does not show here."
          : 'الصفوف دي محفوظة على الجهاز ده بس، فالتسجيل اللي يتعمل من موبايل تاني مش هيظهر هنا.') + '</p>' +
      '</div>' +

      '<h2 class="card-title" style="margin-top:26px;">' + (isEn ? "Workers" : "الموظفين") + '</h2>' +
      '<div class="table-wrap"><table class="compare-table admin-table">' +
        '<thead><tr><th>' + (isEn ? "Name" : "الاسم") + '</th><th>' + (isEn ? "Trade" : "الصنعة") + '</th><th>' + (isEn ? "Markaz" : "المركز") + '</th><th>' + (isEn ? "Badge" : "الشارة") + '</th></tr></thead><tbody>' +
        workers.map(function (w) {
          var isReal = !sets.workers[w.id];
          var badge = isReal
            ? '<span class="badge badge-emerald">' + (isEn ? "Real" : "حقيقي") + (w.verified ? (isEn ? " · verified" : " · موثّق") : "") + '</span>'
            : '<span class="badge badge-navy">' + (isEn ? "Example" : "مثال") + '</span>';
          return '<tr><td>' + adminEsc(w.nameAr) + '</td><td>' + adminEsc(window.FA.store.getRoleLabel(w.roleId)) + '</td><td>' + adminEsc(window.FA.store.getZoneLabel(w.zoneId)) + '</td><td>' + badge + '</td></tr>';
        }).join("") +
      '</tbody></table></div>' +
      '<h2 class="card-title" style="margin-top:24px;">' + (isEn ? "Factories" : "المنشآت") + '</h2>' +
      '<div class="table-wrap"><table class="compare-table admin-table">' +
        '<thead><tr><th>' + (isEn ? "Factory" : "المنشأة") + '</th><th>' + (isEn ? "Area" : "المنطقة") + '</th><th>' + (isEn ? "Request" : "الطلب") + '</th><th>' + (isEn ? "Badge" : "الشارة") + '</th></tr></thead><tbody>' +
        factories.map(function (f) {
          return '<tr><td>' + adminEsc(f.name) + '</td><td>' + adminEsc(f.zone) + '</td><td class="ltr-input">' + adminEsc(f.id) + '</td><td>' +
            (f.real ? '<span class="badge badge-emerald">' + (isEn ? "Real" : "حقيقي") + '</span>' : '<span class="badge badge-navy">' + (isEn ? "Example" : "مثال") + '</span>') + '</td></tr>';
        }).join("") +
      '</tbody></table></div>' +
    '</div>' +
  '</section>';
};

/* ---------------- the public problem page: both sides report, we act ---------------- */
window.FA.renderProblemView = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var fu = window.FA.follow;
  var icons = window.FA.icons;

  function list(items) {
    return '<ul class="tick-list">' + items.map(function (t) {
      return '<li><span class="tick">' + icons.check + '</span><span>' + t + '</span></li>';
    }).join("") + '</ul>';
  }

  var factoryReasons = fu.reasonsFor("factory").map(function (r) { return isEn ? r.en : r.ar; });
  var workerReasons = fu.reasonsFor("worker").map(function (r) { return isEn ? r.en : r.ar; });
  var actions = fu.actions.map(function (a) { return isEn ? a.en : a.ar; });

  return '<section class="section-sm">' +
    '<div class="container container-narrow">' +
      '<div class="page-head">' +
        '<span class="section-eyebrow">' + (isEn ? "Problem report" : "بلاغ") + '</span>' +
        '<h1 class="page-title">' + (isEn ? "A problem between an establishment and an employee" : "مشكلة بين منشأة وموظف") + '</h1>' +
        '<p class="page-sub">' + (isEn
          ? "Both sides report here, and the platform acts on the report."
          : 'الطرفين بيبلّغوا هنا، والمنصة بتتحرك على البلاغ.') + '</p>' +
      '</div>' +
      window.FA.demoNote(isEn, isEn
        ? "Demo: the reports and placements below are sample rows inside this build."
        : 'تجريبي: البلاغات والتعيينات اللي تحت صفوف أمثلة جوه النسخة.') +

      '<div class="grid-2" style="margin-top:18px;align-items:start;">' +
        '<div class="card" data-spot>' +
          '<h2 class="card-title">' + (isEn ? "What the establishment reports" : "المنشأة بتبلّغ عن إيه؟") + '</h2>' +
          '<p class="muted-sm">' + (isEn ? "Anything that breaks the agreement after the hire." : 'أي حاجة بتكسر الاتفاق بعد التعيين.') + '</p>' +
          list(factoryReasons) +
        '</div>' +
        '<div class="card" data-spot>' +
          '<h2 class="card-title">' + (isEn ? "What the employee reports" : "الموظف بيبلّغ عن إيه؟") + '</h2>' +
          '<p class="muted-sm">' + (isEn ? "Anything wrong with the place or the deal." : 'أي مشكلة في المكان أو في الاتفاق.') + '</p>' +
          list(workerReasons) +
        '</div>' +
      '</div>' +

      '<div class="card" style="margin-top:18px;" data-spot>' +
        '<h2 class="card-title">' + (isEn ? "What the platform does" : "المنصة بتعمل إيه؟") + '</h2>' +
        '<p class="muted-sm">' + (isEn ? "One of four defined moves, and both sides see it." : 'واحد من أربع إجراءات محددة، والطرفين بيشوفوه.') + '</p>' +
        list(actions) +
      '</div>' +

      '<p class="muted-sm" style="margin-top:14px;">' + (isEn
        ? "Every report is tied to one placement, so the other side sees that a report exists and what it is about."
        : 'كل بلاغ مربوط بتعيين واحد، فالطرف التاني بيعرف إن فيه بلاغ وموضوعه إيه.') + '</p>' +

      '<div class="btn-row" style="margin-top:18px;">' +
        '<button type="button" class="btn btn-primary" data-action="go-factory-followup">' + (isEn ? "Report from the establishment" : "بلاغ من ناحية المنشأة") + '</button>' +
        '<button type="button" class="btn btn-amber" data-action="go-my-work">' + (isEn ? "Report as the employee" : "بلاغ من ناحية الموظف") + '</button>' +
      '</div>' +
    '</div>' +
  '</section>';
};
