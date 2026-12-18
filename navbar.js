/* ==========================================================================
   Navigation Bar, SVG Icons & Footer Components
   ========================================================================== */
window.FA = window.FA || {};

window.FA.icons = {
  factory: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>',
  zap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  trending: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  userCheck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>',
  briefcase: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  cash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>',
  clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13A4 4 0 0 1 19 7a4 4 0 0 1-3 3.87"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  idcard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16.5a3 3 0 0 1 5 0"/><path d="M14 10h5M14 13h4"/></svg>',
  star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2.5 14.9 9 22 9.8 16.8 14.6 18.2 21.5 12 18 5.8 21.5 7.2 14.6 2 9.8 9.1 9 12 2.5"/></svg>',
  sparkle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/></svg>',
  arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 5 5 12 12 19"/></svg>',
  alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/></svg>'
};

window.FA.navGroups = function (isEn) {
  return {
    /* The four things a visitor actually needs */
    primary: [
      { view: "landing", ar: "الرئيسية", en: "Home" },
      { view: "factory", ar: "أنا صاحب مصنع", en: "I own a factory", icon: "briefcase" },
      { view: "worker", ar: "أنا عامل", en: "I want a job", icon: "userCheck" },
      { view: "jobs", ar: "الوظائف", en: "Jobs" }
    ],
    /* Everything else, behind "More" */
    sections: [
      { view: "trust", ar: "الثقة والتحقق", en: "Trust & verification" },
      { view: "numbers", ar: "أرقام المنصة", en: "Numbers" },
      { view: "admin", ar: "لوحة الإدارة (عرض)", en: "Admin (mock-up)" },
      { view: "about", ar: "عن المنصة بالتفصيل", en: "About the platform" },
      { view: "governorates", ar: "الوظائف حسب المركز", en: "Jobs by markaz" },
      { view: "idverify", ar: "توثيق الهوية بالبطاقة", en: "ID verification" },
      { view: "training", ar: "التدريب والشهادات", en: "Training & certificates" },
      { view: "accessibility", ar: "ذوو الهمم", en: "Accessibility" },
      { view: "exchange", ar: "تبادل العمالة بين المصانع", en: "Labour exchange" },
      { view: "startups", ar: "المشاريع الناشئة", en: "Startups" },
      { view: "support", ar: "الدعم والمشكلات", en: "Support" },
      { view: "bmc", ar: "نموذج العمل (BMC)", en: "Business model (BMC)" }
    ]
  };
};

window.FA.renderNavbar = function () {
  var state = window.FA.store.getState();
  var t = window.FA.t;
  var isEn = state.lang === "en";
  var root = document.getElementById("navbar-root");
  if (!root) return;
  var g = window.FA.navGroups(isEn);
  var inSections = g.sections.some(function (s) { return s.view === state.view; });

  var primary = g.primary.map(function (n) {
    return '<button type="button" class="nav-tab ' + (state.view === n.view ? "active" : "") + '" data-nav="' + n.view + '">' +
      (n.icon ? window.FA.icons[n.icon] : "") + '<span>' + (isEn ? n.en : n.ar) + '</span></button>';
  }).join("");

  var drawerSections = g.sections.map(function (n) {
    return '<button type="button" class="drawer-link ' + (state.view === n.view ? "active" : "") + '" data-nav="' + n.view + '">' + (isEn ? n.en : n.ar) + '</button>';
  }).join("");

  var dropdown = g.sections.map(function (n) {
    return '<button type="button" class="nav-drop-link ' + (state.view === n.view ? "active" : "") + '" data-nav="' + n.view + '">' + (isEn ? n.en : n.ar) + '</button>';
  }).join("");

  root.innerHTML =
    '<div class="container navbar-inner">' +
      '<div class="brand-lockup" data-action="go-landing" role="button" tabindex="0" aria-label="' + t("brandName") + '">' +
        '<img class="brand-logo" src="logo.png" alt="' + t("brandName") + ' — Forsatak Aqrab" />' +
        '<img class="brand-logo-mark" src="logo-mark.png" alt="' + t("brandName") + '" />' +
      '</div>' +
      '<nav class="nav-links" aria-label="Main navigation">' + primary +
        '<div class="nav-drop" id="nav-drop">' +
          '<button type="button" class="nav-tab nav-drop-btn ' + (inSections ? "active" : "") + '" id="nav-drop-btn" aria-expanded="false">' +
            '<span>' + (isEn ? "More" : "المزيد") + '</span>' + window.FA.icons.chevron + '</button>' +
          '<div class="nav-drop-panel" id="nav-drop-panel">' + dropdown + '</div>' +
        '</div>' +
      '</nav>' +
      '<div class="nav-actions">' +
        '<button type="button" class="lang-toggle" data-action="toggle-lang" aria-label="Switch language">' + t("langBtn") + '</button>' +
        '<button type="button" class="btn btn-primary btn-sm nav-start-btn" data-action="scroll-start">' +
          (isEn ? "Start — register" : "ابدأ التسجيل") + '</button>' +
        '<button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu" aria-expanded="false">' + window.FA.icons.menu + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="mobile-drawer" id="mobile-drawer">' +
      '<div class="drawer-roles">' +
        '<button type="button" class="btn btn-primary btn-block" data-nav="factory">' + (isEn ? "I own a factory" : "أنا صاحب مصنع") + '</button>' +
        '<button type="button" class="btn btn-amber btn-block" data-nav="worker">' + (isEn ? "I want a job" : "أنا عامل بدوّر على شغل") + '</button>' +
      '</div>' +
      g.primary.filter(function (n) { return n.view === "landing" || n.view === "jobs"; }).map(function (n) {
        return '<button type="button" class="drawer-link ' + (state.view === n.view ? "active" : "") + '" data-nav="' + n.view + '">' + (isEn ? n.en : n.ar) + '</button>';
      }).join("") +
      '<div class="drawer-sep">' + (isEn ? "More" : "المزيد") + '</div>' +
      drawerSections +
    '</div>';
};

window.FA.renderFooter = function () {
  var state = window.FA.store.getState();
  var isEn = state.lang === "en";
  var root = document.getElementById("footer-root");
  if (!root) return;

  root.innerHTML =
    '<div class="container">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<div class="footer-logo-plate">' +
            '<img src="logo.png" alt="' + (isEn ? "Forsatak Aqrab" : "فرصتك أقرب") + '" />' +
          '</div>' +
          '<p style="font-size:0.9rem;color:#94a3b8;max-width:340px;">' +
            (isEn
              ? "A site that connects a factory owner with the worker who lives nearest to him: the factory posts what it needs, the worker registers once, and we rank the closest and most suitable."
              : 'موقع بيوصّل صاحب المصنع بالعامل اللي ساكن قريب منه: المصنع ينشر طلبه، والعامل يسجّل ملفه مرة واحدة، وإحنا بنرشّح الأقرب والأنسب.') +
          '</p>' +
        '</div>' +
        '<div>' +
          '<strong style="color:#fff;">' + (isEn ? "Start here" : "ابدأ من هنا") + '</strong>' +
          '<ul class="footer-links">' +
            '<li><button type="button" data-nav="factory">' + (isEn ? "I own a factory" : "أنا صاحب مصنع") + '</button></li>' +
            '<li><button type="button" data-nav="worker">' + (isEn ? "I want a job (free)" : "أنا عامل (مجاناً)") + '</button></li>' +
            '<li><button type="button" data-nav="jobs">' + (isEn ? "Open jobs" : "الوظائف المتاحة") + '</button></li>' +
            '<li><button type="button" data-nav="support">' + (isEn ? "Help & support" : "المساعدة والدعم") + '</button></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<strong style="color:#fff;">' + (isEn ? "More sections" : "أقسام أخرى") + '</strong>' +
          '<ul class="footer-links">' +
            '<li><button type="button" data-nav="trust">' + (isEn ? "Trust & verification" : "الثقة والتحقق") + '</button></li>' +
            '<li><button type="button" data-nav="about">' + (isEn ? "About the platform" : "عن المنصة") + '</button></li>' +
            '<li><button type="button" data-nav="governorates">' + (isEn ? "Jobs by markaz" : "الوظائف حسب المركز") + '</button></li>' +
            '<li><button type="button" data-nav="idverify">' + (isEn ? "ID verification" : "توثيق الهوية") + '</button></li>' +
            '<li><button type="button" data-nav="training">' + (isEn ? "Training" : "التدريب") + '</button></li>' +
            '<li><button type="button" data-nav="exchange">' + (isEn ? "Labour exchange" : "تبادل العمالة") + '</button></li>' +
            '<li><button type="button" data-nav="bmc">' + (isEn ? "Business model" : "نموذج العمل") + '</button></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<strong style="color:#fff;">' + (isEn ? "Demo note" : "ملاحظة عن العرض") + '</strong>' +
          '<p style="font-size:0.84rem;color:#94a3b8;margin-top:10px;">' +
            (isEn ? "This is a demo: the data is sample data saved in your browser only, and every verification step is simulated and labelled."
                  : 'دي نسخة تجريبية: البيانات كلها أمثلة وبتتحفظ في المتصفح بتاعك بس، وكل خطوات التحقق محاكاة ومكتوب عليها.') +
          '</p>' +
          '<button type="button" class="btn btn-outline-light btn-sm" data-action="reset-demo">' +
            (isEn ? "Reset sample data" : "إعادة ضبط البيانات التجريبية") +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:20px;font-size:0.82rem;color:#64748b;">' +
        '<span>© 2026 Forsatak Aqrab — ' + (isEn ? "All rights reserved" : "جميع الحقوق محفوظة لمنصة فرصتك أقرب") + '</span>' +
        '<span>' + (isEn ? "Phase 1: factories pay • workers free" : "المرحلة الأولى: المصانع بس بتدفع • العامل مجاناً") + '</span>' +
      '</div>' +
    '</div>';
};
