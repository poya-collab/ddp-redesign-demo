/* Darou Darman Pars (DDP) — Minimal Editorial Multi-Page Demo v3.1
 * Editable Home Config (heroSlides, aboutSection, animated stats, rdSection) via assets/js/home_config.js
 * Reapplies applicable P0/P1/P2/SEC/UXW fixes from DDP_Redesign_v2_Audit_Checklist.xlsx.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const EN = window.DDP_EN || { meta: {}, areas: {}, areaDescs: {}, forms: {}, doseLabels: {}, classes: {}, products: {}, article: {}, event: {}, about: { intros: [], policy: [], mission: [], vision: [], timeline: [], depts: [] } };
  const HOME_CFG = window.DDP_HOME_CONFIG || { heroAutoplayMs: 6500, heroSlides: [], aboutSection: { stats: [] }, rdSection: {} };
  const ABOUT_CFG = window.DDP_ABOUT_CONTENT || {};
  const MEDIA = window.DDP_MEDIA_CONFIG || { motion: {}, heroes: {}, quality_rd_blocks: {}, journal: {}, areaThemes: {} };
  const MOTION = MEDIA.motion || {};
  const REDUCED_MOTION = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const MOTION_ON = MOTION.enabled !== false && !(MOTION.respectReducedMotion !== false && REDUCED_MOTION);
  if (!MOTION_ON) document.body.classList.add("ddp-no-reveal", "ddp-no-kenburns");
  else {
    if (MOTION.heroKenBurns === false) document.body.classList.add("ddp-no-kenburns");
    if (MOTION.scrollReveal === false) document.body.classList.add("ddp-no-reveal");
  }
  let revealObserver = null;
  let activeScrollCleanup = null;

  const MISSING_RAW = "نیازمند تأیید علمی";
  const AREA_ORDER = [
    "قلبی و عروقی",
    "سیستم گوارشی",
    "ضد دیابت",
    "مغز و اعصاب",
    "بیماری‌های نادر و متابولیک",
    "بیماری‌های عفونی",
    "سیستم تنفسی و آلرژی",
    "ضد درد و التهاب",
    "داروهای گیاهی",
    "جایگزین مخدر",
    "سلامت مردان"
  ];

  const I18N = {
    fa: {
      site_title: "شرکت داروسازی دارو درمان پارس (DDP)",
      nav_home: "صفحه اصلی",
      nav_products: "محصولات",
      nav_about: "درباره ما",
      nav_rd: "کیفیت و پژوهش",
      nav_news: "اخبار",
      nav_contact: "تماس با ما",
      adr_short: "گزارش عوارض دارویی",
      search_pill: "جست‌وجوی داروها",
      search_placeholder: "نام تجاری، ژنریک، ماده مؤثره یا دوز…",
      search_no_results: "محصولی پیدا نشد. عبارت را تغییر دهید یا فیلترها را پاک کنید.",
      search_view_all: "مشاهده همه نتایج در فهرست محصولات ←",
      band_kicker: "بانک دارویی DDP",
      band_title: "دسترسی سریع به ۳۸ داروی تخصصی",
      band_sub: "بر اساس نام تجاری، نام ژنریک، ماده مؤثره یا دوز جست‌وجو کنید.",
      band_btn: "مشاهده همه ۳۸ محصول",
      areas_kicker: "سبد دارویی بر اساس بیماری",
      areas_title: "۱۱ حوزه درمانی دارو درمان پارس",
      areas_sub: "برای دیدن داروهای هر حوزه، یک گزینه را انتخاب کنید و داخل کادر اسکرول کنید.",
      areas_view_full: "مشاهده صفحه این حوزه ←",
      areas_unit: "دارو",
      areas_scroll_hint: "برای مشاهده همه داروها اسکرول کنید",
      news_kicker: "رسانه و مجله علمی",
      news_title: "اخبار، رویدادها و مطالب علمی",
      news_all_cta: "مشاهده همه اخبار ←",
      read_more: "مطالعه کامل ←",
      journal_note_title: "نقش کنترل کیفیت و مطالعات پایداری در داروهای تخصصی",
      journal_note_cat: "یادداشت علمی",
      journal_note_date: "۱۴۰۴/۱۰/۲۲",
      journal_note_summary: "آشنایی کوتاه با آزمون‌های آنالیز دستگاهی، پایش پایداری و مستندسازی علمی در تضمین کیفیت داروهای شیمیایی و گیاهی.",
      footer_about: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین.",
      footer_links: "دسترسی سریع",
      footer_contact: "راه‌های ارتباطی",
      footer_safety: "ایمنی دارو",
      footer_safety_p: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را از طریق راهنما یا سامانه‌های رسمی گزارش دهید.",
      footer_wa_label: "واتساپ:",
      mega_title: "حوزه‌های درمانی DDP",
      mega_all: "مشاهده همه ۳۸ محصول ←",
      products_title: "فهرست محصولات",
      products_sub: "جست‌وجو با نام تجاری، ماده مؤثره یا دوز",
      tab_categories: "دسته‌بندی‌ها",
      tab_az: "همه موارد (الفبا)",
      tab_latest: "جدیدترین",
      filter_all: "همه حوزه‌ها",
      filter_more: "فیلترهای بیشتر",
      filter_active: "ماده مؤثره",
      filter_form: "شکل دارویی",
      filter_dose: "دوز",
      filter_reset: "پاک کردن فیلترها",
      showing_count: (n, total) => `نمایش ${fmtNum(n)} از ${fmtNum(total)} محصول`,
      back_products: "← بازگشت به فهرست محصولات",
      lbl_generic: "نام ژنریک",
      lbl_active: "ماده مؤثره",
      lbl_area: "حوزه درمانی",
      lbl_class: "دسته دارویی",
      lbl_form: "شکل دارویی",
      lbl_dose: "دوز",
      lbl_summary: "خلاصه اطلاعات علمی",
      lbl_specs: "مشخصات فنی",
      lbl_safety: "اطلاعات ایمنی و فارماکوویژیلنس",
      lbl_safety_text: "اطلاعات اختصاصی هشدارها، تداخلات و موارد منع مصرف باید از بروشور رسمی محصول یا پزشک و داروساز استعلام شود.",
      lbl_downloads: "برگه راهنما",
      lbl_downloads_none: "برگه راهنما هنوز منتشر نشده؛ برای دریافت آن درخواست دهید.",
      lbl_downloads_req: "درخواست برگه راهنما ←",
      lbl_inquiry_title: "درخواست اطلاعات علمی",
      lbl_adr_link: "ثبت گزارش عوارض جانبی",
      lbl_high_alert: "توجه: این فرآورده نیازمند پایش دقیق پزشک معالج و استناد به بروشور رسمی تجویز است.",
      form_demo_note: "این نسخه آزمایشی است و پیام شما ارسال یا ذخیره نمی‌شود. برای ارتباط واقعی با \u2066021-88610479\u2069 تماس بگیرید.",
      form_name: "نام و نام خانوادگی",
      form_phone: "شماره تماس",
      form_email: "ایمیل",
      form_msg: "شرح پیام / درخواست",
      form_submit: "مشاهده پیش‌نمایش (ارسال نمی‌شود)",
      form_sent_demo: "این نسخه آزمایشی است؛ پیام شما ارسال نشده است.",
      about_page_title: "درباره دارو درمان پارس",
      about_page_sub: "هویت، مأموریت، چشم‌انداز، تاریخچه و دپارتمان‌های تخصصی",
      about_policy: "خط‌مشی کیفیت",
      about_mission: "مأموریت ما",
      about_vision: "چشم‌انداز ما",
      about_timeline: "تاریخچه و نقاط عطف",
      about_depts: "دپارتمان‌های تخصصی",
      rd_page_title: "کیفیت و پژوهش",
      rd_page_sub: "تمرکز بر فرمولاسیون تخصصی، آزمون‌های آنالیز دستگاهی، مطالعات پایداری و پایش ایمنی پس از عرضه.",
      news_page_title: "اخبار، رویدادها و مجله علمی",
      news_page_sub: "گزارش حضور در کنگره‌های علمی، مقالات آموزشی و تازه‌های سلامت.",
      news_filter_all: "همه مطالب",
      news_filter_events: "رویدادها و کنگره‌ها",
      news_filter_articles: "مجله علمی",
      back_news: "← بازگشت به اخبار و مجله علمی",
      contact_page_title: "تماس با دارو درمان پارس و همکاری تجاری",
      contact_page_sub: "راه‌های رسمی ارتباط، نشانی دفتر مرکزی و مسیرهای همکاری B2B.",
      contact_phone: "تلفن تماس",
      contact_wa: "واتساپ",
      contact_email: "ایمیل رسمی",
      contact_hours: "ساعت کاری",
      contact_address: "نشانی دفتر مرکزی",
      partner_title: "فرصت‌های همکاری تجاری",
      partner_tracks: [
        { k: "distribution", t: "شبکه پخش و توزیع", d: "همکاری با شرکت‌های پخش سراسری و استانی برای دسترسی پایدار به سبد داروهای تخصصی." },
        { k: "cmo", t: "تولید قراردادی و انتقال فناوری", d: "مشارکت در توسعه و تولید اشکال دارویی تخصصی با استانداردهای کنترل کیفیت یکپارچه." },
        { k: "export", t: "بازارهای منطقه‌ای و صادرات", d: "توسعه حضور بین‌المللی و آماده‌سازی مستندات رگولاتوری برای بازارهای هدف." }
      ],
      adr_title: "راهنمای گزارش عوارض ناخواسته دارویی (ADR)",
      adr_sub: "این پیش‌نمایش برای ارزیابی ایمنی دارو در واحد فارماکوویژیلنس طراحی شده است. در موارد اورژانسی با اورژانس (۱۱۵) تماس بگیرید.",
      adr_official: "مسیرهای رسمی سازمان غذا و دارو (فرم زرد):",
      adr_step_of: (n) => `مرحله ${fmtNum(n)} از ۴`,
      adr_steps: ["مشخصات گزارشگر", "مشخصات بیمار", "داروی مشکوک", "شرح عارضه و پیامد"],
      adr_prev: "مرحله قبل",
      adr_next: "مرحله بعد",
      adr_finish: "مشاهده پیش‌نمایش (ارسال نمی‌شود)",
      adr_clear: "پاک‌سازی فرم",
      adr_first: "نام *",
      adr_last: "نام خانوادگی *",
      adr_role: "سمت / نسبت",
      adr_mobile: "شماره تماس *",
      adr_email: "ایمیل (اختیاری)",
      adr_age: "سن بیمار *",
      adr_age_unit: "واحد سن",
      adr_gender: "جنسیت",
      adr_preg: "بارداری / شیردهی",
      adr_drug: "نام تجاری یا ژنریک دارو *",
      adr_dose_in: "دوز مصرفی",
      adr_route: "روش مصرف",
      adr_indication: "علت تجویز (اختیاری)",
      adr_start: "تاریخ شروع مصرف",
      adr_stop: "تاریخ قطع مصرف",
      adr_desc: "شرح کامل عارضه ناخواسته *",
      adr_serious: "جدی‌بودن عارضه *",
      adr_outcome: "پیامد فعلی",
      adr_choose: "انتخاب کنید",
      adr_consent: "تأیید می‌کنم این اطلاعات صرفاً جهت ارزیابی ایمنی دارو در واحد فارماکوویژیلنس به کار می‌رود.",
      adr_demo_done: "گزارش ارسال نشده است؛ این نسخه آزمایشی است و هیچ اطلاعاتی ذخیره یا به سرور ارسال نمی‌شود. برای ثبت واقعی از سامانه adr.ttac.ir یا تلفن ۱۹۰ استفاده کنید.",
      adr_unsaved: "اطلاعات واردشده در فرم گزارش عوارض ارسال نشده است. با خروج، همه داده‌ها پاک می‌شوند. ادامه می‌دهید؟",
      adr_err_age: "لطفاً سن معتبر را بر اساس واحد انتخابی وارد کنید.",
      adr_err_required: "لطفاً تمام فیلدهای الزامی را کامل کنید.",
      not_found_t: "صفحه یا محتوای مورد نظر پیدا نشد",
      not_found_b: "ممکن است آدرس تغییر کرده باشد. می‌توانید به صفحه اصلی یا فهرست محصولات بازگردید.",
      back_home: "بازگشت به صفحه اصلی",
      not_found_title: "یافت نشد — DDP",
      slide_prev: "بنر قبلی",
      slide_next: "بنر بعدی",
      slide_label: (i) => `رفتن به بنر ${fmtNum(i)}`
    },
    en: {
      site_title: "Darou Darman Pars Pharmaceutical Co. (DDP)",
      nav_home: "Home",
      nav_products: "Products",
      nav_about: "About",
      nav_rd: "Quality & R&D",
      nav_news: "News",
      nav_contact: "Contact",
      adr_short: "Report Adverse Event",
      search_pill: "Search medicines",
      search_placeholder: "Brand name, generic, active ingredient, or dose…",
      search_no_results: "No products found. Try another term or reset filters.",
      search_view_all: "View all results in Product List →",
      band_kicker: "DDP Portfolio",
      band_title: "Quick Search Across 38 Specialty Medicines",
      band_sub: "Search by brand name, generic name, active ingredient, or strength.",
      band_btn: "View All 38 Products",
      areas_kicker: "Medicines by Condition",
      areas_title: "11 Therapeutic Areas",
      areas_sub: "Select a therapeutic area to scroll through its medicines and open full product details.",
      areas_view_full: "Open full category →",
      areas_unit: "items",
      areas_scroll_hint: "Scroll to explore all medicines",
      news_kicker: "Media & Scientific Journal",
      news_title: "News, Events & Scientific Insights",
      news_all_cta: "View all news →",
      read_more: "Read full story →",
      journal_note_title: "Quality Control & Stability Studies in Specialty Medicines",
      journal_note_cat: "Scientific Note",
      journal_note_date: "2026-01-12",
      journal_note_summary: "A concise overview of instrumental analysis, stability monitoring, and scientific documentation behind chemical and herbal formulations.",
      footer_about: "Specialty chemical and herbal pharmaceutical company, subsidiary of Avin Darou Group.",
      footer_links: "Quick Links",
      footer_contact: "Contact Info",
      footer_safety: "Drug Safety",
      footer_safety_p: "Report any suspected adverse drug reaction via our reporting guide or official health authority channels.",
      footer_wa_label: "WhatsApp:",
      mega_title: "DDP Therapeutic Areas",
      mega_all: "View all 38 medicines →",
      products_title: "Product List",
      products_sub: "Search by brand name, active ingredient, or strength",
      tab_categories: "Categories",
      tab_az: "All (A–Z)",
      tab_latest: "Latest",
      filter_all: "All Areas",
      filter_more: "More Filters",
      filter_active: "Active Ingredient",
      filter_form: "Dosage Form",
      filter_dose: "Strength",
      filter_reset: "Reset Filters",
      showing_count: (n, total) => `Showing ${n} of ${total} products`,
      back_products: "← Back to Product List",
      lbl_generic: "Generic Name",
      lbl_active: "Active Ingredient",
      lbl_area: "Therapeutic Area",
      lbl_class: "Drug Class",
      lbl_form: "Dosage Form",
      lbl_dose: "Strength / Dose",
      lbl_summary: "Scientific Summary",
      lbl_specs: "Specifications",
      lbl_safety: "Safety & Pharmacovigilance",
      lbl_safety_text: "Specific warnings, contraindications, and interactions must be verified against the official prescribing leaflet or a healthcare professional.",
      lbl_downloads: "Leaflet / Documents",
      lbl_downloads_none: "The official leaflet has not been published yet; please request it.",
      lbl_downloads_req: "Request leaflet →",
      lbl_inquiry_title: "Scientific Information Request",
      lbl_adr_link: "Report Adverse Event",
      lbl_high_alert: "Note: This medicine requires close clinician monitoring and adherence to official prescribing information.",
      form_demo_note: "Demo preview: your message is not saved or transmitted. For real inquiries call 021-88610479.",
      form_name: "Full Name",
      form_phone: "Phone Number",
      form_email: "Email",
      form_msg: "Message / Inquiry",
      form_submit: "Preview Only (Not Sent)",
      form_sent_demo: "Demo preview: your message was not sent.",
      about_page_title: "About Darou Darman Pars",
      about_page_sub: "Identity, mission, vision, milestones, and specialized departments",
      about_policy: "Quality Policy",
      about_mission: "Our Mission",
      about_vision: "Our Vision",
      about_timeline: "History & Milestones",
      about_depts: "Specialized Departments",
      rd_page_title: "Quality & R&D",
      rd_page_sub: "Specialized formulation, instrumental analysis, stability studies, and post-market safety monitoring.",
      news_page_title: "News, Events & Scientific Journal",
      news_page_sub: "Medical congress reports, educational articles, and health science updates.",
      news_filter_all: "All",
      news_filter_events: "Events & Congresses",
      news_filter_articles: "Scientific Journal",
      back_news: "← Back to News & Journal",
      contact_page_title: "Contact DDP & Commercial Partnerships",
      contact_page_sub: "Official contact channels, head office address, and B2B collaboration tracks.",
      contact_phone: "Telephone",
      contact_wa: "WhatsApp",
      contact_email: "Official Email",
      contact_hours: "Working Hours",
      contact_address: "Head Office Address",
      partner_title: "Commercial Partnership Tracks",
      partner_tracks: [
        { k: "distribution", t: "Distribution Network", d: "Nationwide and regional pharmaceutical distribution ensuring continuous specialty supply." },
        { k: "cmo", t: "Contract Manufacturing & Tech Transfer", d: "Collaborative formulation and manufacturing under unified quality standards." },
        { k: "export", t: "Regional Markets & Export", d: "International expansion and regulatory dossier readiness for target markets." }
      ],
      adr_title: "Adverse Drug Reaction (ADR) Guide",
      adr_sub: "Designed for pharmacovigilance safety evaluation. For emergencies call local emergency services (115).",
      adr_official: "Official Iran FDA channels (Yellow Card):",
      adr_step_of: (n) => `Step ${n} of 4`,
      adr_steps: ["Reporter", "Patient", "Suspected Drug", "Event & Outcome"],
      adr_prev: "Previous",
      adr_next: "Next",
      adr_finish: "Preview Only (Not Sent)",
      adr_clear: "Clear Form",
      adr_first: "First Name *",
      adr_last: "Last Name *",
      adr_role: "Role / Relationship",
      adr_mobile: "Phone Number *",
      adr_email: "Email (Optional)",
      adr_age: "Patient Age *",
      adr_age_unit: "Age Unit",
      adr_gender: "Gender",
      adr_preg: "Pregnancy / Lactation",
      adr_drug: "Brand or Generic Drug Name *",
      adr_dose_in: "Dose",
      adr_route: "Route of Administration",
      adr_indication: "Indication (Optional)",
      adr_start: "Start Date",
      adr_stop: "Stop Date",
      adr_desc: "Adverse Event Description *",
      adr_serious: "Seriousness *",
      adr_outcome: "Outcome",
      adr_choose: "Select…",
      adr_consent: "I confirm this information is submitted solely for pharmacovigilance safety evaluation.",
      adr_demo_done: "Report was not sent: this is a demo preview and no data was saved. Use adr.ttac.ir or call 190 for official reporting.",
      adr_unsaved: "You have unsaved entries in the ADR form. Leaving clears all entered data. Continue?",
      adr_err_age: "Please enter a valid age for the selected unit.",
      adr_err_required: "Please complete all required fields.",
      not_found_t: "Page or content not found",
      not_found_b: "The requested route may have moved. Return to the homepage or browse the product list.",
      back_home: "Back to Home",
      not_found_title: "Not Found — DDP",
      slide_prev: "Previous slide",
      slide_next: "Next slide",
      slide_label: (i) => `Go to slide ${i}`
    }
  };

  const HIGH_ALERT_SLUGS = new Set(["متادون", "بوپرنورفین", "فلریتم", "کاردلا", "اپینکسا", "تاکسوکین", "زایولید", "ریلوکا"]);

  const AREA_ICONS = {
    "قلبی و عروقی": '<path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>',
    "سیستم گوارشی": '<path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
    "ضد دیابت": '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>',
    "مغز و اعصاب": '<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
    "بیماری‌های نادر و متابولیک": '<path stroke-linecap="round" stroke-linejoin="round" d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z"/>',
    "بیماری‌های عفونی": '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
    "سیستم تنفسی و آلرژی": '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v9m0 0c-2 0-5 1.5-5 5 0 2.5 1.5 4 3 4 1.5 0 2-1 2-2m0-7c2 0 5 1.5 5 5 0 2.5-1.5 4-3 4-1.5 0-2-1-2-2"/>',
    "ضد درد و التهاب": '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    "داروهای گیاهی": '<path stroke-linecap="round" stroke-linejoin="round" d="M5 21c1-9 7-14 14-14 0 7-5 13-14 14zm0 0l7-7"/>',
    "جایگزین مخدر": '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>',
    "سلامت مردان": '<path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>'
  };

  /* State */
  let currentLang = "fa";
  let selectedHomeArea = AREA_ORDER[0];
  let archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
  let newsFilter = "all";
  let adrState = { step: 1, maxStep: 1, dirty: false, done: false, data: {} };
  let lastRoute = "#/";
  let lastFocusedEl = null;
  let heroSlideIdx = 0;
  let heroTimer = null;
  let statsObserver = null;

  /* DOM refs */
  const appRoot = document.getElementById("appRoot");
  const footerMount = document.getElementById("footerMount");
  const megaProductsBtn = document.getElementById("megaProductsBtn");
  const megaProductsPanel = document.getElementById("megaProductsPanel");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const langToggle = document.getElementById("langToggle");
  const headerSearchBtn = document.getElementById("headerSearchBtn");
  const quickSearchOverlay = document.getElementById("quickSearchOverlay");
  const quickSearchInput = document.getElementById("quickSearchInput");
  const quickSearchResults = document.getElementById("quickSearchResults");
  const closeQuickSearch = document.getElementById("closeQuickSearch");
  const metaDesc = document.getElementById("metaDescriptionTag");

  /* Helpers */
  const t = (key) => I18N[currentLang][key];
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const safeUrl = (u) => {
    const s = String(u || "").trim();
    return /^(https?:|mailto:|tel:|#)/i.test(s) ? s : "#/";
  };
  /* SEC-1: strict allowlist (local assets/img/, inline SVG fallback, or https://ddp-group.com/) */
  const safeImgSrc = (u, fb) => {
    const s = String(u || "").trim();
    if (/^(\.\/)?assets\/img\//i.test(s)) return s;
    if (/^data:image\/svg\+xml/i.test(s)) return s;
    if (/^https:\/\/(www\.)?ddp-group\.com\//i.test(s)) return s;
    return fb;
  };
  const toFaDigits = (s) => String(s ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const fmtNum = (n) => (currentLang === "fa" ? toFaDigits(n) : String(n));
  const norm = (s) => String(s ?? "")
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/ي/g, "ی").replace(/ك/g, "ک")
    .replace(/[\u200c\u200f\u064b-\u065f\u0640/\-_+(),®]/g, " ")
    .toLowerCase().replace(/\s+/g, " ").trim();

  /* UXW-15: format working hours consistently */
  const formatWorkingHours = (raw) => {
    if (currentLang === "en") return EN.meta.working_hours || "Saturday to Wednesday, 8:00 AM – 5:00 PM";
    return toFaDigits(String(raw || "شنبه تا چهارشنبه ساعت ۸ تا ۱۷").replace(/\s*الی\s*/g, " تا "));
  };

  /* UXW-16: parse WhatsApp number dynamically from META.whatsapp_href */
  const getWhatsappDisplay = () => {
    const digits = String(META.whatsapp_href || "").replace(/\D/g, "");
    if (!digits) return "09042804953";
    return digits.startsWith("98") ? "0" + digits.slice(2) : digits;
  };

  /* Clean inline icons for Footer & Contact */
  const phoneIconSvg = (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>`;
  const emailIconSvg = (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`;
  const locationIconSvg = (cls = "w-4 h-4") => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
  const whatsappSvg = (cls = "w-5 h-5") => `<svg class="${cls} shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4C9.4 4 4 9.2 4 15.7c0 2.3.7 4.4 1.9 6.2L4.2 28l6.4-1.7c1.6.9 3.5 1.3 5.4 1.3 6.6 0 12-5.2 12-11.7C28 9.2 22.6 4 16 4z" fill="#25D366" stroke="#FFFFFF" stroke-width="1.5"/><path d="M21.9 19.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5-.1-.1-.6-1.6-.9-2.1-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z" fill="#FFFFFF"/></svg>`;

  function fallbackSvg(label) {
    const short = String(label || "DDP").slice(0, 14);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210"><rect width="280" height="210" fill="#F4F7FA"/><rect x="98" y="48" width="84" height="84" rx="22" fill="#EEF4FF"/><path d="M140 72v36M122 90h36" stroke="#0052CC" stroke-width="5" stroke-linecap="round"/><text x="140" y="164" text-anchor="middle" fill="#0A2540" font-family="sans-serif" font-size="14" font-weight="700">${esc(short)}</text></svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  /* Product Accessors (Localized, P0-7 clean) */
  const splitVals = (v) => String(v || "").split("|").map((x) => x.trim()).filter(Boolean);
  const pEn = (p) => EN.products[p.slug] || {};
  const pName = (p) => (currentLang === "en" && pEn(p).name) ? pEn(p).name : p.name;
  const pAreaLabel = (fa) => (currentLang === "en" ? (EN.areas[fa] || fa) : fa);
  const pAreaList = (p) => splitVals(p.acf_fields?.therapeutic_area);
  const pGeneric = (p) => {
    const raw = p.acf_fields?.generic_name;
    if (!raw || raw === MISSING_RAW) return "—";
    return (currentLang === "en" && pEn(p).generic) ? pEn(p).generic : raw;
  };
  const pActive = (p) => {
    const raw = p.acf_fields?.active_ingredient;
    if (!raw || raw === MISSING_RAW) return "—";
    return (currentLang === "en" && pEn(p).active) ? pEn(p).active : raw;
  };
  const pForm = (p) => {
    const raw = p.acf_fields?.dosage_form;
    if (!raw || raw === MISSING_RAW) return "—";
    return (currentLang === "en" ? (EN.forms[raw] || raw) : raw);
  };
  const pClass = (p) => {
    const raw = p.drug_class || "";
    if (!raw) return "—";
    return (currentLang === "en" ? (EN.classes[raw] || raw) : raw);
  };
  const pDoseParts = (p) => {
    const raw = p.acf_fields?.dosage;
    if (!raw || raw === MISSING_RAW) return [];
    return splitVals(raw).filter((x) => x && x !== MISSING_RAW);
  };
  const pDoseFirst = (p) => {
    const parts = pDoseParts(p);
    if (!parts.length) return "—";
    let first = parts[0];
    if (currentLang === "en") first = first.replace("قرص", "Tablet").replace("شربت", "Syrup");
    return first;
  };
  const pSummary = (p) => (currentLang === "en" && pEn(p).summary) ? pEn(p).summary : (p.summary || "");

  function productsByArea(area) {
    return area ? PRODUCTS.filter((p) => pAreaList(p).includes(area)) : PRODUCTS.slice();
  }

  function bindImageFallbacks(scope) {
    scope.querySelectorAll("img[data-fb]").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fbApplied) return;
        img.dataset.fbApplied = "1";
        img.src = img.dataset.fb;
      }, { once: true });
    });
  }

  /* Minimal CinnaGen-inspired Product Card (P0-7 clean, semantic H3, P1-7a clean dose text) */
  function renderProductCard(p) {
    const nm = pName(p);
    const gen = pGeneric(p);
    const parts = pDoseParts(p);
    const doseFirst = pDoseFirst(p);
    const fb = fallbackSvg(nm);
    const imgSrc = safeImgSrc(p.featured_image, fb);
    const genCls = /^[A-Za-z]/.test(gen) ? "font-latin" : "";
    const firstArea = pAreaList(p)[0] || "";
    const theme = (MEDIA.areaThemes || {})[firstArea] || {};
    return `
      <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-product-card group" style="--card-accent:${esc(theme.accent || "#0052CC")}">
        <div class="ddp-product-thumb">
          <img src="${esc(imgSrc)}" data-fb="${esc(fb)}" alt="${esc(nm)}" width="280" height="210" loading="lazy" class="ddp-news-img-zoom" />
        </div>
        <div class="pt-3 px-0.5 space-y-0.5 min-w-0">
          <h3 class="text-[15px] font-bold text-[#0A2540] group-hover:text-[#0052CC] transition-colors truncate">${esc(nm)}</h3>
          <div class="text-xs text-[#475569] truncate ${genCls}">${esc(gen)}</div>
          <div class="text-[12px] font-semibold text-[#0F766E] pt-0.5 truncate">
            ${parts.length ? `<bdi dir="ltr" class="font-latin">${esc(doseFirst)}</bdi>${parts.length > 1 ? ` <span class="text-[#475569] font-normal">(${esc(fmtNum(parts.length))} ${currentLang === "fa" ? "دوز" : "doses"})</span>` : ""}` : "—"}
          </div>
        </div>
      </a>`;
  }

  /* Reusable Breadcrumb Bar */
  function renderBreadcrumbs(items, dark = true) {
    const cls = dark ? "ddp-breadcrumb-light" : "ddp-breadcrumb-dark";
    const label = currentLang === "fa" ? "مسیر صفحه" : "Breadcrumb";
    const sep = currentLang === "fa" ? "‹" : "›";
    return `<nav aria-label="${esc(label)}" class="ddp-breadcrumb ${cls}">
      ${items.map((it, i) => {
        const last = i === items.length - 1;
        return `${i > 0 ? `<span aria-hidden="true" class="opacity-60">${sep}</span>` : ""}${last || !it.href ? `<span aria-current="page" class="font-semibold">${esc(it.label)}</span>` : `<a href="${esc(safeUrl(it.href))}">${esc(it.label)}</a>`}`;
      }).join("")}
    </nav>`;
  }

  /* Reusable Photographic Internal Page Hero (WP Media Library + Video + Mobile Crop Blueprint) */
  function renderPageHero(opts) {
    const slot = (MEDIA.heroes || {})[opts.slot] || {};
    const desktopImg = safeImgSrc(slot.desktopImage || opts.fallbackImg || "", "");
    const mobileImg = slot.mobileImage ? safeImgSrc(slot.mobileImage, desktopImg) : "";
    const focal = slot.focalPoint || "30% 40%";
    const alt = (currentLang === "fa" ? slot.alt_fa : slot.alt_en) || opts.title || "";
    const videoUrl = slot.videoUrl && /^(\.\/)?assets\/|^https:\/\//i.test(slot.videoUrl) ? slot.videoUrl : "";
    const poster = safeImgSrc(slot.poster || desktopImg, desktopImg);
    const mediaHtml = (videoUrl && MOTION_ON && window.innerWidth >= 768)
      ? `<video class="ddp-page-hero-media" autoplay muted loop playsinline poster="${esc(poster)}" aria-hidden="true"><source src="${esc(videoUrl)}" type="video/mp4" /></video>`
      : (mobileImg
        ? `<picture><source media="(max-width: 767px)" srcset="${esc(mobileImg)}" /><img src="${esc(desktopImg)}" alt="${esc(alt)}" width="1600" height="900" class="ddp-page-hero-media" style="object-position:${esc(focal)}" /></picture>`
        : `<img src="${esc(desktopImg)}" alt="${esc(alt)}" width="1600" height="900" class="ddp-page-hero-media" style="object-position:${esc(focal)}" />`);

    return `<section class="ddp-page-hero text-white">
      ${mediaHtml}
      <div class="ddp-page-hero-scrim" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 relative z-10">
        <div class="max-w-2xl space-y-4">
          ${opts.breadcrumbs ? renderBreadcrumbs(opts.breadcrumbs, true) : ""}
          ${opts.kicker ? `<span class="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-[#BFDBFE] backdrop-blur-sm">${esc(opts.kicker)}</span>` : ""}
          <h1 class="text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold leading-[1.38] tracking-tight">${esc(opts.title || "")}</h1>
          ${opts.subtitle ? `<p class="text-sm sm:text-base text-slate-100 leading-8 max-w-xl">${esc(opts.subtitle)}</p>` : ""}
          ${Array.isArray(opts.anchors) && opts.anchors.length ? `<div class="flex flex-wrap gap-2 pt-1">${opts.anchors.map((a) => `<button type="button" data-page-scroll="${esc(a.id)}" class="ddp-about-anchor">${esc(a.label)}</button>`).join("")}</div>` : ""}
          ${opts.extraHtml || ""}
        </div>
      </div>
    </section>`;
  }

  /* Reusable Motion Engine (Scroll Reveals, Reading Progress, Timeline Spine Draw) */
  function initMotionEngine(opts = {}) {
    if (typeof activeScrollCleanup === "function") {
      activeScrollCleanup();
      activeScrollCleanup = null;
    }
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    // Wire anchor buttons
    appRoot.querySelectorAll("[data-page-scroll]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-page-scroll"));
        if (target) target.scrollIntoView({ behavior: MOTION_ON ? "smooth" : "auto", block: "start" });
      });
    });

    // Scroll-reveal elements
    const reveals = Array.from(appRoot.querySelectorAll(".ddp-reveal"));
    if (reveals.length) {
      if (!MOTION_ON || MOTION.scrollReveal === false || !("IntersectionObserver" in window)) {
        reveals.forEach((el) => el.classList.add("is-in"));
      } else {
        revealObserver = new window.IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
        reveals.forEach((el) => revealObserver.observe(el));
      }
    }

    // Reading Progress Bar & Timeline Spine Progress (strictly disabled on ADR)
    const bar = document.getElementById("ddpReadProgress");
    const useProgress = Boolean(opts.readingProgress && MOTION_ON && MOTION.readingProgress !== false && bar);
    const tlWrap = opts.timelineProgress && MOTION_ON && MOTION.timelineProgress !== false ? document.querySelector(".ddp-tl-wrap") : null;
    if (bar && !useProgress) {
      bar.classList.remove("is-visible");
      bar.style.width = "0%";
    }
    if (!useProgress && !tlWrap) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        if (useProgress) {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
          bar.style.width = `${pct}%`;
          bar.classList.toggle("is-visible", scrollTop > 120);
        }
        if (tlWrap) {
          const rect = tlWrap.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          const total = Math.max(1, rect.height - vh * 0.25);
          const prog = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / total));
          tlWrap.style.setProperty("--tl-progress", prog.toFixed(3));
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    activeScrollCleanup = () => window.removeEventListener("scroll", onScroll);
  }

  function getNewsItems() {
    const jMedia = MEDIA.journal || {};
    const items = [];
    const realEv = NEWS_EVENTS.find((e) => e.slug === "کنگره-قلب-عروق");
    if (realEv) {
      items.push({
        id: "ev-" + realEv.slug,
        type: "event",
        date: currentLang === "fa" ? "۱۴۰۴/۱۱/۲۸" : "2026-02-17",
        readTime: currentLang === "fa" ? "۳ دقیقه مطالعه" : "3 min read",
        cat: currentLang === "fa" ? "رویداد و کنگره" : "Congress & Event",
        title: currentLang === "en" ? (EN.event.title || realEv.title) : realEv.title,
        summary: currentLang === "en" ? (EN.event.summary || realEv.summary) : realEv.summary,
        img: safeImgSrc(jMedia.congress_event, "assets/img/congress-cardio-25.jpg"),
        href: `#/news/${encodeURIComponent(realEv.slug)}`
      });
    }
    const realArt = ARTICLES[0];
    if (realArt) {
      items.push({
        id: "art-" + realArt.slug,
        type: "article",
        date: currentLang === "fa" ? "۱۴۰۴/۰۸/۱۴" : "2025-11-05",
        readTime: currentLang === "fa" ? "۵ دقیقه مطالعه" : "5 min read",
        cat: currentLang === "fa" ? "مجله علمی" : "Scientific Journal",
        title: currentLang === "en" ? (EN.article.title || realArt.title) : realArt.title,
        summary: currentLang === "en" ? (EN.article.summary || realArt.summary) : realArt.summary,
        img: safeImgSrc(jMedia.diabetes_article, "assets/img/article-diabetes-ckd.jpg"),
        href: `#/articles/${encodeURIComponent(realArt.slug)}`
      });
    }
    items.push({
      id: "note-qc",
      type: "article",
      date: t("journal_note_date"),
      readTime: currentLang === "fa" ? "۲ دقیقه مطالعه" : "2 min read",
      cat: t("journal_note_cat"),
      title: t("journal_note_title"),
      summary: t("journal_note_summary"),
      img: safeImgSrc(jMedia.scientific_note, "assets/img/journal-science-editorial.jpg"),
      href: "#/quality-rd"
    });
    return items;
  }

  /* Header, Mega Menu & Footer (with Phone, WhatsApp, Email, Location icons) */
  function renderChrome() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "fa" ? "rtl" : "ltr";
    langToggle.textContent = currentLang === "fa" ? "EN" : "فارسی";
    langToggle.setAttribute("aria-label", currentLang === "fa" ? "EN — تغییر زبان سایت" : "فارسی — Switch language");
    document.getElementById("topbarGroup").textContent = currentLang === "fa"
      ? `زیرمجموعه ${META.parent_group_fa || "گروه دارویی اوین"}`
      : `Subsidiary of ${EN.meta.parent_group || "Avin Darou Group"}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof I18N[currentLang][k] === "string") el.textContent = I18N[currentLang][k];
    });
    quickSearchInput.placeholder = t("search_placeholder");

    megaProductsPanel.innerHTML = `
      <div class="text-xs font-bold text-[#475569] pb-2.5 mb-2.5 border-b border-[#E7E9ED]">${esc(t("mega_title"))}</div>
      <div class="grid grid-cols-2 gap-1.5">
        ${AREA_ORDER.map((area) => {
          const count = productsByArea(area).length;
          return `<a href="#/products?area=${encodeURIComponent(area)}" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC] transition-colors">
            <span class="truncate">${esc(pAreaLabel(area))}</span>
            <span class="text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC] shrink-0">${esc(fmtNum(count))}</span>
          </a>`;
        }).join("")}
      </div>
      <div class="mt-3 pt-2.5 border-t border-[#E7E9ED]">
        <a href="#/products" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("mega_all"))}</a>
      </div>`;

    const waNum = getWhatsappDisplay();
    const addr = currentLang === "fa" ? META.address : (EN.meta.address || META.address);
    const copy = currentLang === "fa" ? META.copyright_fa : (EN.meta.copyright || META.copyright_en);
    footerMount.innerHTML = `
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="assets/img/logo-ddp-white.png" alt="${esc(t("site_title"))}" width="161" height="160" class="ddp-footer-logo" />
          <p class="text-xs text-slate-300 leading-6">${esc(t("footer_about"))}</p>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_links"))}</h3>
          <ul class="space-y-2.5">
            <li><a href="#/products" class="ddp-footer-link">${esc(t("nav_products"))}</a></li>
            <li><a href="#/about" class="ddp-footer-link">${esc(t("nav_about"))}</a></li>
            <li><a href="#/quality-rd" class="ddp-footer-link">${esc(t("nav_rd"))}</a></li>
            <li><a href="#/news" class="ddp-footer-link">${esc(t("nav_news"))}</a></li>
            <li><a href="#/contact" class="ddp-footer-link">${esc(t("nav_contact"))}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_contact"))}</h3>
          <ul class="space-y-3 text-sm text-slate-200">
            <li>
              <a href="${esc(safeUrl(META.phone_href))}" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <span class="ddp-footer-icon">${phoneIconSvg("w-4 h-4")}</span>
                <bdi dir="ltr" class="font-latin">${esc(META.phone_display || "021-88610479")}</bdi>
              </a>
            </li>
            <li>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <span class="ddp-footer-icon">${whatsappSvg("w-5 h-5")}</span>
                <span>${esc(t("footer_wa_label"))} <bdi class="font-latin" dir="ltr">${esc(waNum)}</bdi></span>
              </a>
            </li>
            <li>
              <a href="mailto:${esc(META.email || "info@ddp-group.com")}" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <span class="ddp-footer-icon">${emailIconSvg("w-4 h-4")}</span>
                <bdi dir="ltr" class="font-latin break-all">${esc(META.email || "info@ddp-group.com")}</bdi>
              </a>
            </li>
            <li class="flex items-start gap-2.5 text-xs text-slate-300 leading-6">
              <span class="ddp-footer-icon mt-0.5">${locationIconSvg("w-4 h-4")}</span>
              <span>${esc(addr)}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_safety"))}</h3>
          <p class="text-xs text-slate-300 leading-6 mb-4">${esc(t("footer_safety_p"))}</p>
          <a href="#/adr" class="ddp-btn-safety">${esc(t("adr_short"))}</a>
        </div>
      </div>
      <div class="pt-6 text-xs text-slate-400 text-center sm:text-start">${esc(copy)}</div>`;
  }

  function updateActiveNav(routePath) {
    document.querySelectorAll(".ddp-nav-item[data-route]").forEach((a) => {
      const r = a.getAttribute("data-route");
      const active = routePath === r || (r === "/news" && (routePath.startsWith("/articles/") || routePath.startsWith("/news/")));
      a.classList.toggle("is-active", active);
    });
    megaProductsBtn.classList.toggle("is-active", routePath.startsWith("/products"));
  }

  /* Hero Carousel Controller */
  function stopHeroAutoplay() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function initHeroCarousel(totalSlides) {
    stopHeroAutoplay();
    const heroEl = document.getElementById("heroCarousel");
    if (!heroEl || totalSlides <= 1) return;

    const slides = Array.from(heroEl.querySelectorAll(".ddp-hero-slide"));
    const dots = Array.from(heroEl.querySelectorAll(".ddp-hero-dot"));
    const showSlide = (idx) => {
      heroSlideIdx = ((idx % totalSlides) + totalSlides) % totalSlides;
      slides.forEach((s, i) => {
        const active = i === heroSlideIdx;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((d, i) => {
        const active = i === heroSlideIdx;
        d.classList.toggle("is-active", active);
        d.setAttribute("aria-current", active ? "true" : "false");
      });
    };

    const startAuto = () => {
      if (REDUCED_MOTION) return;
      stopHeroAutoplay();
      heroTimer = window.setInterval(() => showSlide(heroSlideIdx + 1), HOME_CFG.heroAutoplayMs || 6500);
    };

    heroEl.querySelector(".ddp-hero-prev")?.addEventListener("click", () => { showSlide(heroSlideIdx - 1); startAuto(); });
    heroEl.querySelector(".ddp-hero-next")?.addEventListener("click", () => { showSlide(heroSlideIdx + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); startAuto(); }));

    heroEl.addEventListener("mouseenter", stopHeroAutoplay);
    heroEl.addEventListener("mouseleave", startAuto);
    heroEl.addEventListener("focusin", stopHeroAutoplay);
    heroEl.addEventListener("focusout", startAuto);

    let touchX = 0;
    heroEl.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0]?.clientX || 0; }, { passive: true });
    heroEl.addEventListener("touchend", (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchX;
      if (Math.abs(dx) > 45) {
        const dirFactor = currentLang === "fa" ? 1 : -1;
        showSlide(heroSlideIdx + (dx * dirFactor > 0 ? 1 : -1));
        startAuto();
      }
    }, { passive: true });

    showSlide(heroSlideIdx);
    startAuto();
  }

  /* Animated KPI Counter (0 -> target on scroll into view) */
  function initStatCounters() {
    if (statsObserver) { statsObserver.disconnect(); statsObserver = null; }
    const nodes = Array.from(document.querySelectorAll("[data-count-target]"));
    if (!nodes.length) return;

    const formatStat = (val, prefix, suffix) => {
      const numStr = fmtNum(Math.round(val));
      return `${prefix || ""}${numStr}${suffix || ""}`;
    };

    const runCounter = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = Number(el.dataset.countTarget || 0);
      const prefix = el.dataset.countPrefix || "";
      const suffix = el.dataset.countSuffix || "";
      if (REDUCED_MOTION || target <= 0) {
        el.textContent = formatStat(target, prefix, suffix);
        return;
      }
      const duration = 1200;
      const start = window.performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatStat(target * eased, prefix, suffix);
        if (progress < 1) window.requestAnimationFrame(tick);
        else el.textContent = formatStat(target, prefix, suffix);
      };
      window.requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(runCounter);
      return;
    }

    statsObserver = new window.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    nodes.forEach((n) => statsObserver.observe(n));
  }

  /* ============================================================
     ROUTE 1: Clean Home (#/) — Editable Config, Hero Slider, Counters
     ============================================================ */
  function renderHome() {
    document.title = t("site_title");
    if (metaDesc) metaDesc.setAttribute("content", currentLang === "fa" ? META.home_meta_description : EN.meta.home_meta_description);

    const slides = Array.isArray(HOME_CFG.heroSlides) ? HOME_CFG.heroSlides : [];
    const abCfg = HOME_CFG.aboutSection || {};
    const rdCfg = HOME_CFG.rdSection || {};
    const stats = Array.isArray(abCfg.stats) ? abCfg.stats : [];
    const activeAreaProducts = productsByArea(selectedHomeArea);
    const newsItems = getNewsItems();

    const prevArrowPath = currentLang === "fa" ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7";
    const nextArrowPath = currentLang === "fa" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7";

    appRoot.innerHTML = `
      <!-- 1. Editable Multi-Banner Hero Carousel -->
      <section id="heroCarousel" class="ddp-hero" aria-roledescription="carousel" aria-label="${esc(t("site_title"))}">
        ${slides.map((s, idx) => {
          const isAct = idx === (heroSlideIdx % Math.max(1, slides.length));
          const title1 = currentLang === "fa" ? s.title1_fa : s.title1_en;
          const title2 = currentLang === "fa" ? s.title2_fa : s.title2_en;
          const title2Ltr = s.title2_ltr || "";
          const lead = currentLang === "fa" ? s.lead_fa : s.lead_en;
          const badge = currentLang === "fa" ? s.badge_fa : s.badge_en;
          const cta1 = currentLang === "fa" ? s.cta1_fa : s.cta1_en;
          const cta2 = currentLang === "fa" ? s.cta2_fa : s.cta2_en;
          const headingTag = idx === 0 ? "h1" : "h2";
          return `<div class="ddp-hero-slide ${s.variant === "soft-teal" ? "ddp-hero-slide-soft-teal" : ""} ${isAct ? "is-active" : ""}" aria-hidden="${String(!isAct)}">
            <img src="${esc(safeImgSrc(s.image, ""))}" alt="${esc(title1)}" width="1600" height="900" class="ddp-hero-media" style="object-position:${esc(s.imagePosition || "center center")}" />
            <div class="ddp-hero-scrim" aria-hidden="true"></div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 relative z-10">
              <div class="max-w-xl lg:max-w-[44rem] space-y-5 text-white">
                ${badge ? `<span class="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/30 text-xs font-bold text-white backdrop-blur-sm">${esc(badge)}</span>` : ""}
                <${headingTag} class="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.38] sm:leading-[1.32] tracking-tight">
                  <span class="block">${esc(title1)}</span>
                  <span class="block text-[#BFDBFE] mt-1">${esc(title2)}${title2Ltr ? ` <bdi dir="ltr" class="font-latin whitespace-nowrap">${esc(title2Ltr)}</bdi>` : ""}</span>
                </${headingTag}>
                <p class="text-sm sm:text-base lg:text-lg text-slate-100 leading-8 max-w-xl">${esc(lead)}</p>
                <div class="flex flex-wrap items-center gap-3 pt-2">
                  <a href="${esc(safeUrl(s.cta1_href))}" class="ddp-btn-primary">${esc(cta1)}</a>
                  <a href="${esc(safeUrl(s.cta2_href))}" class="ddp-btn-ghost-light">${esc(cta2)}</a>
                </div>
              </div>
            </div>
          </div>`;
        }).join("")}
        ${slides.length > 1 ? `
          <button type="button" class="ddp-hero-arrow ddp-hero-prev" aria-label="${esc(t("slide_prev"))}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${prevArrowPath}"/></svg>
          </button>
          <button type="button" class="ddp-hero-arrow ddp-hero-next" aria-label="${esc(t("slide_next"))}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${nextArrowPath}"/></svg>
          </button>
          <div class="ddp-hero-dots">
            ${slides.map((_, i) => `<button type="button" class="ddp-hero-dot ${i === (heroSlideIdx % slides.length) ? "is-active" : ""}" aria-label="${esc(t("slide_label")(i + 1))}"></button>`).join("")}
          </div>` : ""}
      </section>

      <!-- 2. Editable Brand Intro + Animated Count-Up KPIs -->
      <section class="py-14 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="text-xs font-bold text-[#0052CC]">${esc(currentLang === "fa" ? abCfg.kicker_fa : abCfg.kicker_en)}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(currentLang === "fa" ? abCfg.title_fa : abCfg.title_en)}</h2>
            <p class="text-sm sm:text-[15px] text-[#475569] leading-8">${esc(currentLang === "fa" ? abCfg.body_fa : abCfg.body_en)}</p>
            <div class="grid grid-cols-3 gap-4 pt-5 border-t border-[#E7E9ED]">
              ${stats.map((st, idx) => {
                const pref = currentLang === "fa" ? (st.prefix_fa || "") : (st.prefix_en || "");
                const suff = currentLang === "fa" ? (st.suffix_fa || "") : (st.suffix_en || "");
                const lbl = currentLang === "fa" ? st.label_fa : st.label_en;
                return `<div class="${idx > 0 ? "border-s border-[#E7E9ED] ps-4" : ""}">
                  <div class="ddp-stat-value text-2xl sm:text-3xl font-extrabold" style="color:${esc(st.color || "#0A2540")}" data-count-target="${esc(st.target)}" data-count-prefix="${esc(pref)}" data-count-suffix="${esc(suff)}">${esc(pref + fmtNum(0) + suff)}</div>
                  <div class="text-xs text-[#475569] mt-1">${esc(lbl)}</div>
                </div>`;
              }).join("")}
            </div>
            <div class="pt-1">
              <a href="${esc(safeUrl(abCfg.cta_href || "#/about"))}" class="text-sm font-bold text-[#0052CC] hover:underline">${esc(currentLang === "fa" ? abCfg.cta_fa : abCfg.cta_en)}</a>
            </div>
          </div>
          <div class="lg:col-span-6">
            <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] bg-[#F4F7FA] aspect-[4/3]">
              <img src="${esc(safeImgSrc(abCfg.image, "assets/img/about-qc-brand.jpg"))}" alt="${esc(currentLang === "fa" ? abCfg.title_fa : abCfg.title_en)}" width="1200" height="900" class="w-full h-full object-cover" />
            </figure>
          </div>
        </div>
      </section>

      <!-- 3. Dark Navy Quick Product Search Band (CinnaGen-inspired) -->
      <section class="ddp-search-band py-14 sm:py-16 text-white">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span class="inline-block text-xs font-bold text-[#93C5FD]">${esc(t("band_kicker"))}</span>
          <h2 class="text-2xl sm:text-3xl font-extrabold">${esc(t("band_title"))}</h2>
          <p class="text-sm text-slate-200">${esc(t("band_sub"))}</p>
          <form id="homeBandSearchForm" class="max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5 pt-1">
            <input id="homeBandSearchInput" type="search" maxlength="100" placeholder="${esc(t("search_placeholder"))}" class="flex-1 rounded-full px-5 py-3 bg-white/10 border border-white/25 text-white placeholder:text-slate-300 text-sm focus:outline-none focus:border-white focus:bg-white/15" />
            <button type="submit" class="ddp-btn-primary shrink-0 px-7">${esc(t("nav_products"))}</button>
          </form>
          <div class="pt-1">
            <a href="#/products" class="text-xs sm:text-sm font-semibold text-blue-200 hover:text-white underline underline-offset-4">${esc(t("band_btn"))}</a>
          </div>
        </div>
      </section>

      <!-- 4. 11 Therapeutic Areas + Scrolling Medicine Frame -->
      <section id="areas" class="py-14 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div>
            <span class="text-xs font-bold text-[#0052CC]">${esc(t("areas_kicker"))}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">${esc(t("areas_title"))}</h2>
            <p class="text-sm text-[#475569] mt-1.5 max-w-2xl">${esc(t("areas_sub"))}</p>
          </div>

          <div class="lg:hidden ddp-area-tabs-mobile" role="tablist" aria-label="${esc(t("areas_title"))}">
            ${AREA_ORDER.map((area) => `
              <button type="button" role="tab" aria-selected="${area === selectedHomeArea}" data-home-area="${esc(area)}" class="ddp-chip ${area === selectedHomeArea ? "is-active" : ""}">
                <span>${esc(pAreaLabel(area))}</span>
                <span class="ddp-chip-num">${esc(fmtNum(productsByArea(area).length))}</span>
              </button>`).join("")}
          </div>

          <div class="grid lg:grid-cols-12 gap-6 items-start">
            <div class="hidden lg:block lg:col-span-4 space-y-1 border border-[#E7E9ED] rounded-2xl p-3 bg-white" role="tablist" aria-label="${esc(t("areas_title"))}">
              ${AREA_ORDER.map((area) => {
                const active = area === selectedHomeArea;
                const count = productsByArea(area).length;
                return `<button type="button" role="tab" aria-selected="${active}" data-home-area="${esc(area)}" class="ddp-area-btn ${active ? "is-active" : ""}">
                  <span class="flex items-center gap-2.5 min-w-0">
                    <span class="ddp-area-icon"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">${AREA_ICONS[area] || ""}</svg></span>
                    <span class="truncate">${esc(pAreaLabel(area))}</span>
                  </span>
                  <span class="ddp-area-count">${esc(fmtNum(count))}</span>
                </button>`;
              }).join("")}
            </div>

            <div class="lg:col-span-8 border border-[#E7E9ED] rounded-2xl bg-white overflow-hidden">
              <div class="px-5 py-3.5 bg-[#F4F7FA] border-b border-[#E7E9ED] flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <h3 id="homeAreaHeading" class="font-extrabold text-base text-[#0A2540] truncate">${esc(pAreaLabel(selectedHomeArea))}</h3>
                  <span id="homeAreaBadge" class="text-xs font-bold px-2 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC]">${esc(fmtNum(activeAreaProducts.length))} ${esc(t("areas_unit"))}</span>
                </div>
                <span class="text-[11px] text-[#475569] hidden sm:inline">${esc(t("areas_scroll_hint"))}</span>
              </div>
              <div id="homeDrugsScrollBox" class="ddp-drugs-scroll-box">
                ${activeAreaProducts.map(renderProductCard).join("")}
              </div>
              <div class="px-5 py-3 border-t border-[#E7E9ED] bg-white flex items-center justify-end">
                <a id="homeAreaLink" href="#/products?area=${encodeURIComponent(selectedHomeArea)}" class="text-xs sm:text-sm font-bold text-[#0052CC] hover:underline">${esc(t("areas_view_full"))}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Editable Quality & Research Teaser -->
      <section class="py-14 sm:py-20 bg-[#F4F7FA] border-y border-[#E7E9ED]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-6 order-2 lg:order-1">
            <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] bg-white aspect-[4/3]">
              <img src="${esc(safeImgSrc(rdCfg.image, "assets/img/rd-glassware.jpg"))}" alt="${esc(currentLang === "fa" ? rdCfg.title_fa : rdCfg.title_en)}" width="1200" height="900" class="w-full h-full object-cover" />
            </figure>
          </div>
          <div class="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span class="text-xs font-bold text-[#0F766E]">${esc(currentLang === "fa" ? rdCfg.kicker_fa : rdCfg.kicker_en)}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(currentLang === "fa" ? rdCfg.title_fa : rdCfg.title_en)}</h2>
            <p class="text-sm sm:text-[15px] text-[#475569] leading-8">${esc(currentLang === "fa" ? rdCfg.body_fa : rdCfg.body_en)}</p>
            <div class="pt-1">
              <a href="${esc(safeUrl(rdCfg.cta_href || "#/quality-rd"))}" class="ddp-btn-outline">${esc(currentLang === "fa" ? rdCfg.cta_fa : rdCfg.cta_en)}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. News & Scientific Journal -->
      <section class="py-14 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span class="text-xs font-bold text-[#0052CC]">${esc(t("news_kicker"))}</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">${esc(t("news_title"))}</h2>
            </div>
            <a href="#/news" class="text-sm font-bold text-[#0052CC] hover:underline whitespace-nowrap">${esc(t("news_all_cta"))}</a>
          </div>
          <div class="grid lg:grid-cols-12 gap-6 items-stretch">
            ${newsItems.length ? `
              <a href="${esc(newsItems[0].href)}" class="lg:col-span-7 flex flex-col ddp-news-featured ddp-reveal group">
                <div class="relative aspect-[16/9] bg-[#F4F7FA] overflow-hidden">
                  <img src="${esc(newsItems[0].img)}" alt="${esc(newsItems[0].title)}" width="1280" height="720" loading="lazy" class="w-full h-full object-cover ddp-news-img-zoom" />
                  <span class="ddp-date-badge">${esc(newsItems[0].date)}</span>
                </div>
                <div class="p-6 flex flex-col flex-1 gap-2.5">
                  <div class="flex items-center gap-2 text-[11px] font-bold">
                    <span class="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC]">${esc(newsItems[0].cat)}</span>
                    <span class="text-[#475569] font-medium">${esc(newsItems[0].readTime || "")}</span>
                  </div>
                  <h3 class="font-extrabold text-xl text-[#0A2540] leading-snug group-hover:text-[#0052CC] transition-colors">${esc(newsItems[0].title)}</h3>
                  <p class="text-sm text-[#475569] leading-7 line-clamp-3 flex-1">${esc(newsItems[0].summary)}</p>
                  <span class="text-xs font-bold text-[#0052CC] pt-1">${esc(t("read_more"))}</span>
                </div>
              </a>` : ""}
            <div class="lg:col-span-5 flex flex-col gap-5">
              ${newsItems.slice(1).map((n, idx) => `
                <a href="${esc(n.href)}" class="ddp-news-side ddp-reveal group flex-1" style="--ddp-delay:${(idx + 1) * 70}ms">
                  <div class="relative sm:w-[44%] aspect-[16/10] sm:aspect-auto bg-[#F4F7FA] overflow-hidden shrink-0">
                    <img src="${esc(n.img)}" alt="${esc(n.title)}" width="1280" height="720" loading="lazy" class="w-full h-full object-cover ddp-news-img-zoom" />
                  </div>
                  <div class="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-2">
                    <div class="space-y-1.5">
                      <div class="flex flex-wrap items-center gap-2 text-[11px]">
                        <span class="font-bold text-[#0052CC]">${esc(n.cat)}</span>
                        <span class="text-[#64748B]">${esc(n.date)}</span>
                      </div>
                      <h3 class="font-bold text-sm sm:text-[15px] text-[#0A2540] leading-snug group-hover:text-[#0052CC] transition-colors line-clamp-2">${esc(n.title)}</h3>
                      <p class="text-xs text-[#475569] leading-6 line-clamp-2">${esc(n.summary)}</p>
                    </div>
                    <span class="text-xs font-bold text-[#0052CC]">${esc(t("read_more"))}</span>
                  </div>
                </a>`).join("")}
            </div>
          </div>
        </div>
      </section>`;

    bindImageFallbacks(appRoot);
    initHeroCarousel(slides.length);
    initStatCounters();
    initMotionEngine();

    document.getElementById("homeBandSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = document.getElementById("homeBandSearchInput").value.trim();
      location.hash = q ? `#/products?q=${encodeURIComponent(q)}` : "#/products";
    });

    appRoot.querySelectorAll("[data-home-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedHomeArea = btn.getAttribute("data-home-area");
        const list = productsByArea(selectedHomeArea);
        appRoot.querySelectorAll("[data-home-area]").forEach((b) => {
          const isAct = b.getAttribute("data-home-area") === selectedHomeArea;
          b.classList.toggle("is-active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });
        document.getElementById("homeAreaHeading").textContent = pAreaLabel(selectedHomeArea);
        document.getElementById("homeAreaBadge").textContent = `${fmtNum(list.length)} ${t("areas_unit")}`;
        document.getElementById("homeAreaLink").href = `#/products?area=${encodeURIComponent(selectedHomeArea)}`;
        const box = document.getElementById("homeDrugsScrollBox");
        box.innerHTML = list.map(renderProductCard).join("");
        box.scrollTop = 0;
        box.scrollLeft = 0;
        bindImageFallbacks(box);
      });
    });
  }

  /* ============================================================
     ROUTE 2: Products Archive (#/products) — Photographic Hero + Mobile Filter Drawer
     ============================================================ */
  function uniqueField(fn) {
    const set = new Set();
    PRODUCTS.forEach((p) => splitVals(fn(p)).forEach((v) => { if (v && v !== MISSING_RAW) set.add(v); }));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "fa"));
  }

  function renderProductsArchive() {
    document.title = `${t("products_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", t("products_sub"));

    const actives = uniqueField((p) => p.acf_fields?.active_ingredient);
    const forms = uniqueField((p) => p.acf_fields?.dosage_form);
    const doses = uniqueField((p) => p.acf_fields?.dosage);
    const activeFilterCount = [archiveState.area, archiveState.active, archiveState.form, archiveState.dose].filter(Boolean).length;

    appRoot.innerHTML = `
      ${renderPageHero({
        slot: "products",
        kicker: currentLang === "fa" ? `${fmtNum(PRODUCTS.length)} داروی تخصصی در ${fmtNum(AREA_ORDER.length)} حوزه درمانی` : `${PRODUCTS.length} Specialty Medicines · ${AREA_ORDER.length} Therapeutic Areas`,
        title: t("products_title"),
        subtitle: t("products_sub"),
        breadcrumbs: [
          { label: t("nav_home"), href: "#/" },
          { label: t("nav_products") }
        ]
      })}

      <!-- Desktop Filter Strip + Compact Mobile Search & Drawer Trigger -->
      <section class="bg-[#F4F7FA] border-b border-[#E7E9ED] py-5 sm:py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-1 min-w-[220px] max-w-xl items-center gap-2">
              <label for="archSearch" class="sr-only">${esc(t("search_placeholder"))}</label>
              <input id="archSearch" type="search" maxlength="100" value="${esc(archiveState.q)}" placeholder="${esc(t("search_placeholder"))}" class="ddp-input flex-1 rounded-full px-5 py-2.5" />
              <button id="openMobileFiltersBtn" type="button" class="md:hidden ddp-btn-outline px-4 py-2.5 text-xs shrink-0 whitespace-nowrap">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 018 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/></svg>
                <span>${esc(currentLang === "fa" ? "فیلترها" : "Filters")}${activeFilterCount ? ` (${esc(fmtNum(activeFilterCount))})` : ""}</span>
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex items-center p-1 rounded-full bg-white border border-[#E7E9ED]">
                ${[["categories", t("tab_categories")], ["az", t("tab_az")], ["latest", t("tab_latest")]].map(([m, lbl]) => `
                  <button type="button" data-mode="${m}" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${archiveState.mode === m ? "bg-[#0052CC] text-white" : "text-[#475569] hover:text-[#0A2540]"}">${esc(lbl)}</button>`).join("")}
              </div>
              <button id="toggleMoreFilters" type="button" class="hidden md:inline-flex ddp-btn-outline px-4 py-2 text-xs shrink-0">${esc(t("filter_more"))}</button>
              <button id="archResetBtn" type="button" class="hidden md:inline-flex text-xs font-bold text-[#0052CC] hover:underline px-2 shrink-0">${esc(t("filter_reset"))}</button>
            </div>
          </div>

          <div id="moreFiltersBar" class="hidden ${archiveState.showMore ? "md:grid" : ""} sm:grid-cols-3 gap-3 pt-1">
            <div>
              <label for="archActive" class="block text-[11px] font-semibold text-[#475569] mb-1">${esc(t("filter_active"))}</label>
              <select id="archActive" class="ddp-select">
                <option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>
                ${actives.map((v) => `<option value="${esc(v)}" ${archiveState.active === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="archForm" class="block text-[11px] font-semibold text-[#475569] mb-1">${esc(t("filter_form"))}</label>
              <select id="archForm" class="ddp-select">
                <option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>
                ${forms.map((v) => `<option value="${esc(v)}" ${archiveState.form === v ? "selected" : ""}>${esc(currentLang === "en" ? (EN.forms[v] || v) : v)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="archDose" class="block text-[11px] font-semibold text-[#475569] mb-1">${esc(t("filter_dose"))}</label>
              <select id="archDose" class="ddp-select">
                <option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>
                ${doses.map((v) => `<option value="${esc(v)}" ${archiveState.dose === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="hidden md:flex flex-wrap gap-2 pt-1" role="tablist" aria-label="${esc(t("areas_title"))}">
            <button type="button" data-arch-area="" class="ddp-chip ${!archiveState.area ? "is-active" : ""}">
              <span>${esc(t("filter_all"))}</span>
              <span class="ddp-chip-num">${esc(fmtNum(PRODUCTS.length))}</span>
            </button>
            ${AREA_ORDER.map((a) => `
              <button type="button" data-arch-area="${esc(a)}" class="ddp-chip ${archiveState.area === a ? "is-active" : ""}">
                <span>${esc(pAreaLabel(a))}</span>
                <span class="ddp-chip-num">${esc(fmtNum(productsByArea(a).length))}</span>
              </button>`).join("")}
          </div>
        </div>
      </section>

      <!-- Mobile Filter Drawer Sheet -->
      <div id="mobileFilterDrawer" class="ddp-filter-drawer hidden md:hidden" role="dialog" aria-modal="true" aria-label="${esc(currentLang === "fa" ? "فیلتر محصولات" : "Filter products")}">
        <div class="ddp-filter-sheet space-y-5">
          <div class="flex items-center justify-between border-b border-[#E7E9ED] pb-3">
            <h2 class="text-base font-extrabold text-[#0A2540]">${esc(currentLang === "fa" ? "فیلتر محصولات" : "Filter Products")}</h2>
            <button type="button" id="closeMobileFiltersBtn" class="text-xs font-bold px-3 py-1 rounded-full border border-[#E7E9ED] text-[#475569]">${esc(currentLang === "fa" ? "بستن" : "Close")}</button>
          </div>
          <div class="space-y-2">
            <div class="text-xs font-bold text-[#475569]">${esc(t("areas_title"))}</div>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-arch-area="" class="ddp-chip ${!archiveState.area ? "is-active" : ""}"><span>${esc(t("filter_all"))}</span><span class="ddp-chip-num">${esc(fmtNum(PRODUCTS.length))}</span></button>
              ${AREA_ORDER.map((a) => `<button type="button" data-arch-area="${esc(a)}" class="ddp-chip ${archiveState.area === a ? "is-active" : ""}"><span>${esc(pAreaLabel(a))}</span><span class="ddp-chip-num">${esc(fmtNum(productsByArea(a).length))}</span></button>`).join("")}
            </div>
          </div>
          <div class="grid gap-3">
            <div><label for="mobArchActive" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("filter_active"))}</label><select id="mobArchActive" class="ddp-select"><option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>${actives.map((v) => `<option value="${esc(v)}" ${archiveState.active === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
            <div><label for="mobArchForm" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("filter_form"))}</label><select id="mobArchForm" class="ddp-select"><option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>${forms.map((v) => `<option value="${esc(v)}" ${archiveState.form === v ? "selected" : ""}>${esc(currentLang === "en" ? (EN.forms[v] || v) : v)}</option>`).join("")}</select></div>
            <div><label for="mobArchDose" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("filter_dose"))}</label><select id="mobArchDose" class="ddp-select"><option value="">${esc(currentLang === "fa" ? "همه موارد" : "All")}</option>${doses.map((v) => `<option value="${esc(v)}" ${archiveState.dose === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
          </div>
          <div class="flex gap-2 pt-2">
            <button type="button" id="applyMobileFiltersBtn" class="ddp-btn-primary flex-1">${esc(currentLang === "fa" ? "اعمال فیلترها" : "Apply Filters")}</button>
            <button type="button" id="mobResetFiltersBtn" class="ddp-btn-outline px-4">${esc(t("filter_reset"))}</button>
          </div>
        </div>
      </div>

      <section class="py-8 sm:py-12 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div id="archCount" class="text-xs font-semibold text-[#475569]"></div>
          <div id="archGrid"></div>
        </div>
      </section>`;

    const updateGrid = () => {
      const nq = norm(archiveState.q);
      const filtered = PRODUCTS.filter((p) => {
        if (archiveState.area && !pAreaList(p).includes(archiveState.area)) return false;
        if (archiveState.active && !splitVals(p.acf_fields?.active_ingredient).includes(archiveState.active)) return false;
        if (archiveState.form && !splitVals(p.acf_fields?.dosage_form).includes(archiveState.form)) return false;
        if (archiveState.dose && !splitVals(p.acf_fields?.dosage).includes(archiveState.dose)) return false;
        if (nq) {
          const hay = norm([p.name, pEn(p).name, p.acf_fields?.generic_name, pEn(p).generic, p.acf_fields?.active_ingredient, p.acf_fields?.dosage, p.acf_fields?.therapeutic_area].join(" "));
          if (!hay.includes(nq)) return false;
        }
        return true;
      });

      document.getElementById("archCount").textContent = t("showing_count")(filtered.length, PRODUCTS.length);
      const mount = document.getElementById("archGrid");
      if (!filtered.length) {
        mount.innerHTML = `<div class="rounded-2xl border border-dashed border-[#CBD5E1] py-14 px-4 text-center space-y-4">
          <p class="text-sm text-[#475569]">${esc(t("search_no_results"))}</p>
          <button type="button" id="emptyResetBtn" class="ddp-btn-outline text-xs">${esc(t("filter_reset"))}</button>
        </div>`;
        document.getElementById("emptyResetBtn")?.addEventListener("click", () => {
          archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
          renderProductsArchive();
        });
        return;
      }

      if (archiveState.mode === "categories" && !archiveState.area && !nq) {
        mount.innerHTML = AREA_ORDER.map((area) => {
          const list = filtered.filter((p) => pAreaList(p).includes(area));
          if (!list.length) return "";
          const theme = (MEDIA.areaThemes || {})[area] || {};
          return `<div class="mb-12">
            <div class="flex items-center justify-between border-b border-[#E7E9ED] pb-2.5 mb-5">
              <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color:${esc(theme.accent || "#0052CC")}" aria-hidden="true"></span>
                <h2 class="text-lg font-extrabold text-[#0A2540]">${esc(pAreaLabel(area))}</h2>
              </div>
              <span class="text-xs font-bold" style="color:${esc(theme.accent || "#0052CC")}">${esc(fmtNum(list.length))} ${esc(t("areas_unit"))}</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">${list.map(renderProductCard).join("")}</div>
          </div>`;
        }).join("");
      } else {
        const sorted = filtered.slice();
        if (archiveState.mode === "az") sorted.sort((a, b) => pName(a).localeCompare(pName(b), currentLang === "fa" ? "fa" : "en"));
        else if (archiveState.mode === "latest") sorted.sort((a, b) => b.id - a.id);
        mount.innerHTML = `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">${sorted.map(renderProductCard).join("")}</div>`;
      }
      bindImageFallbacks(mount);
    };

    updateGrid();
    initMotionEngine();

    const drawer = document.getElementById("mobileFilterDrawer");
    document.getElementById("archSearch").addEventListener("input", (e) => { archiveState.q = e.target.value; updateGrid(); });
    document.getElementById("toggleMoreFilters")?.addEventListener("click", () => {
      archiveState.showMore = !archiveState.showMore;
      const bar = document.getElementById("moreFiltersBar");
      bar.classList.toggle("hidden", !archiveState.showMore);
      bar.classList.toggle("md:grid", archiveState.showMore);
    });
    const bindSelect = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", (e) => { archiveState[key] = e.target.value; updateGrid(); });
    };
    bindSelect("archActive", "active");
    bindSelect("archForm", "form");
    bindSelect("archDose", "dose");
    bindSelect("mobArchActive", "active");
    bindSelect("mobArchForm", "form");
    bindSelect("mobArchDose", "dose");

    document.getElementById("archResetBtn")?.addEventListener("click", () => {
      archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
      renderProductsArchive();
    });
    document.getElementById("openMobileFiltersBtn")?.addEventListener("click", () => drawer?.classList.remove("hidden"));
    document.getElementById("closeMobileFiltersBtn")?.addEventListener("click", () => drawer?.classList.add("hidden"));
    document.getElementById("applyMobileFiltersBtn")?.addEventListener("click", () => { drawer?.classList.add("hidden"); renderProductsArchive(); });
    document.getElementById("mobResetFiltersBtn")?.addEventListener("click", () => {
      archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
      renderProductsArchive();
    });
    drawer?.addEventListener("click", (e) => { if (e.target === drawer) drawer.classList.add("hidden"); });

    appRoot.querySelectorAll("[data-arch-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        archiveState.area = btn.getAttribute("data-arch-area");
        appRoot.querySelectorAll("[data-arch-area]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-arch-area") === archiveState.area));
        updateGrid();
      });
    });
    appRoot.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        archiveState.mode = btn.getAttribute("data-mode");
        renderProductsArchive();
      });
    });
  }

  /* ============================================================
     ROUTE 3: Single Product (#/products/{slug}) — Editorial Pharmaceutical Showcase
     Fixes duplicate generic/active subtitle, adds breadcrumbs, spec strip, related & prev/next.
     ============================================================ */
  function renderSingleProduct(slug) {
    const idx = PRODUCTS.findIndex((x) => x.slug === slug);
    if (idx === -1) return renderNotFound();
    const p = PRODUCTS[idx];
    const prevP = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
    const nextP = PRODUCTS[(idx + 1) % PRODUCTS.length];

    const nm = pName(p);
    const gen = pGeneric(p);
    const act = pActive(p);
    const form = pForm(p);
    const areas = pAreaList(p);
    const primaryArea = areas[0] || "";
    const theme = (MEDIA.areaThemes || {})[primaryArea] || { accent: "#0052CC", gradient: "linear-gradient(135deg, #0A2540 0%, #0052CC 100%)" };
    const doses = pDoseParts(p);
    const doseHtml = doses.length
      ? `<div class="flex flex-wrap gap-1.5">${doses.map((d) => `<span class="ddp-dose-chip"><bdi dir="ltr" class="font-latin">${esc(currentLang === "en" ? d.replace("قرص", "Tablet").replace("شربت", "Syrup") : d)}</bdi></span>`).join("")}</div>`
      : "—";
    const showBothNames = gen !== "—" && act !== "—" && norm(gen) !== norm(act);
    const related = PRODUCTS.filter((x) => x.slug !== p.slug && pAreaList(x).some((a) => areas.includes(a))).slice(0, 4);
    const fb = fallbackSvg(nm);

    document.title = `${nm} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", `${nm}${act !== "—" ? ` (${act})` : ""} — ${pSummary(p).slice(0, 140)}`);

    appRoot.innerHTML = `
      <!-- 1. Therapeutic-Area Tinted Editorial Product Hero -->
      <section class="ddp-product-hero-band py-10 sm:py-14" style="background:${esc(theme.gradient)}">
        <div class="ddp-product-hero-pattern" aria-hidden="true"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          ${renderBreadcrumbs([
            { label: t("nav_home"), href: "#/" },
            { label: t("nav_products"), href: "#/products" },
            { label: pAreaLabel(primaryArea), href: `#/products?area=${encodeURIComponent(primaryArea)}` },
            { label: nm }
          ], true)}

          <div class="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div class="md:col-span-5">
              <div class="ddp-product-stage aspect-[4/3] p-8 flex items-center justify-center">
                <img src="${esc(safeImgSrc(p.featured_image, fb))}" data-fb="${esc(fb)}" alt="${esc(nm)}" width="480" height="360" class="max-w-full max-h-full object-contain" />
              </div>
            </div>
            <div class="md:col-span-7 space-y-4">
              <div class="flex flex-wrap items-center gap-2">
                ${areas.map((a) => `<a href="#/products?area=${encodeURIComponent(a)}" class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors">${esc(pAreaLabel(a))}</a>`).join("")}
              </div>
              <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">${esc(nm)}</h1>
              <p class="text-base text-blue-100">
                ${showBothNames ? `${esc(gen)} — ` : ""}<bdi dir="ltr" class="${/^[A-Za-z]/.test(act) ? "font-latin" : ""}">${esc(act !== "—" ? act : gen)}</bdi>
              </p>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div class="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                  <div class="text-[11px] text-blue-100">${esc(t("lbl_form"))}</div>
                  <div class="text-xs sm:text-sm font-bold mt-0.5">${esc(form)}</div>
                </div>
                <div class="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                  <div class="text-[11px] text-blue-100">${esc(t("lbl_dose"))}</div>
                  <div class="text-xs sm:text-sm font-bold mt-0.5"><bdi dir="ltr" class="font-latin">${esc(pDoseFirst(p))}</bdi>${doses.length > 1 ? ` <span class="opacity-80 text-[11px]">(+${esc(fmtNum(doses.length - 1))})</span>` : ""}</div>
                </div>
                <div class="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 col-span-2 sm:col-span-1">
                  <div class="text-[11px] text-blue-100">${esc(t("lbl_class"))}</div>
                  <div class="text-xs sm:text-sm font-bold mt-0.5 truncate">${esc(pClass(p))}</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-3 pt-2">
                <button type="button" data-page-scroll="singleInquiryBox" class="ddp-btn-primary text-xs sm:text-sm">${esc(t("lbl_inquiry_title"))}</button>
                <a href="#/adr" class="ddp-btn-ghost-light text-xs sm:text-sm">${esc(t("lbl_adr_link"))}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Summary, Technical Specs & Safety -->
      <section class="py-12 sm:py-16 bg-white border-b border-[#E7E9ED]">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="ddp-reveal space-y-3">
            <h2 class="text-xl font-extrabold text-[#0A2540]">${esc(t("lbl_summary"))}</h2>
            <p class="text-sm sm:text-base text-[#334155] leading-8 bg-[#F4F7FA] border border-[#E7E9ED] rounded-2xl p-6">${esc(pSummary(p))}</p>
          </div>

          <div class="ddp-reveal space-y-3">
            <h2 class="text-xl font-extrabold text-[#0A2540]">${esc(t("lbl_specs"))}</h2>
            <div class="border border-[#E7E9ED] rounded-2xl overflow-x-auto">
              <table class="w-full text-sm">
                <tbody class="divide-y divide-[#E7E9ED]">
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold w-44">${esc(t("lbl_generic"))}</th><td class="px-5 py-3.5">${esc(gen)}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold">${esc(t("lbl_active"))}</th><td class="px-5 py-3.5"><bdi dir="ltr" class="${/^[A-Za-z]/.test(act) ? "font-latin" : ""}">${esc(act)}</bdi></td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold">${esc(t("lbl_class"))}</th><td class="px-5 py-3.5">${esc(pClass(p))}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold">${esc(t("lbl_form"))}</th><td class="px-5 py-3.5">${esc(form)}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold">${esc(t("lbl_dose"))}</th><td class="px-5 py-3.5">${doseHtml}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-5 py-3.5 text-[#475569] font-semibold">${esc(t("lbl_downloads"))}</th><td class="px-5 py-3.5 text-[#475569]">${esc(t("lbl_downloads_none"))} <button type="button" id="reqLeafletBtn" class="font-bold text-[#0052CC] hover:underline ms-1">${esc(t("lbl_downloads_req"))}</button></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="ddp-safety-box ddp-reveal p-6 space-y-3">
            <h2 class="text-base font-extrabold text-[#B91C1C]">${esc(t("lbl_safety"))}</h2>
            <p class="text-sm text-[#7F1D1D] leading-7">${esc(t("lbl_safety_text"))}</p>
            ${HIGH_ALERT_SLUGS.has(p.slug) ? `<p class="text-xs font-bold text-[#991B1B] bg-white border border-[#FECACA] rounded-lg p-3">${esc(t("lbl_high_alert"))}</p>` : ""}
            <a href="#/adr" class="ddp-btn-safety">${esc(t("lbl_adr_link"))}</a>
          </div>

          <div id="singleInquiryBox" class="ddp-about-section ddp-reveal border border-[#E7E9ED] rounded-2xl p-6 sm:p-7 bg-[#F4F7FA] space-y-4">
            <h2 class="text-lg font-extrabold text-[#0A2540]">${esc(t("lbl_inquiry_title"))}</h2>
            <p class="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg p-3">${esc(t("form_demo_note"))}</p>
            <form id="singleInquiryForm" class="space-y-4">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="sinqName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_name"))} *</label>
                  <input id="sinqName" name="full_name" required maxlength="100" class="ddp-input" />
                </div>
                <div>
                  <label for="sinqEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_email"))} *</label>
                  <input id="sinqEmail" name="email" type="email" dir="ltr" required maxlength="120" class="ddp-input font-latin" />
                </div>
              </div>
              <div>
                <label for="singleInqMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_msg"))} *</label>
                <textarea id="singleInqMsg" name="message" rows="3" required maxlength="1000" class="ddp-input"></textarea>
              </div>
              <button type="submit" class="ddp-btn-primary">${esc(t("form_submit"))}</button>
              <div id="singleInqFb" class="hidden text-xs font-bold text-[#92400E]" role="status"></div>
            </form>
          </div>
        </div>
      </section>

      <!-- 3. Related Medicines & Prev/Next Product Navigation -->
      <section class="py-12 sm:py-14 bg-[#F4F7FA]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          ${related.length ? `
            <div class="space-y-5">
              <div class="flex items-end justify-between gap-3">
                <h2 class="text-xl font-extrabold text-[#0A2540]">${esc(currentLang === "fa" ? `سایر داروهای حوزه ${pAreaLabel(primaryArea)}` : `Related Medicines in ${pAreaLabel(primaryArea)}`)}</h2>
                <a href="#/products?area=${encodeURIComponent(primaryArea)}" class="text-xs font-bold text-[#0052CC] hover:underline whitespace-nowrap">${esc(t("areas_view_full"))}</a>
              </div>
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">${related.map(renderProductCard).join("")}</div>
            </div>` : ""}

          <nav aria-label="${esc(currentLang === "fa" ? "ناوبری محصولات" : "Product navigation")}" class="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#E7E9ED]">
            <a href="#/products/${encodeURIComponent(prevP.slug)}" class="rounded-xl bg-white border border-[#E7E9ED] p-4 hover:border-[#0052CC] transition-colors flex flex-col gap-1">
              <span class="text-[11px] font-semibold text-[#475569]">${esc(currentLang === "fa" ? "← محصول قبلی" : "← Previous Product")}</span>
              <span class="font-bold text-sm text-[#0A2540]">${esc(pName(prevP))}</span>
            </a>
            <a href="#/products/${encodeURIComponent(nextP.slug)}" class="rounded-xl bg-white border border-[#E7E9ED] p-4 hover:border-[#0052CC] transition-colors flex flex-col gap-1 sm:items-end">
              <span class="text-[11px] font-semibold text-[#475569]">${esc(currentLang === "fa" ? "محصول بعدی →" : "Next Product →")}</span>
              <span class="font-bold text-sm text-[#0A2540]">${esc(pName(nextP))}</span>
            </a>
          </nav>
        </div>
      </section>`;

    bindImageFallbacks(appRoot);
    initMotionEngine();
    document.getElementById("reqLeafletBtn")?.addEventListener("click", () => {
      const msg = document.getElementById("singleInqMsg");
      if (msg) msg.value = currentLang === "fa" ? `درخواست دریافت برگه راهنمای رسمی داروی ${nm}` : `Requesting the official leaflet for ${nm}`;
      document.getElementById("singleInquiryBox")?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => msg?.focus(), 350);
    });
    document.getElementById("singleInquiryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fbEl = document.getElementById("singleInqFb");
      fbEl.textContent = t("form_sent_demo");
      fbEl.classList.remove("hidden");
    });
  }

  /* ============================================================
     ROUTE 4: About & History (#/about) — Modern Pharmaceutical Corporate Design
     Content sourced from window.DDP_ABOUT_CONTENT (FA & EN, zero invented claims).
     ============================================================ */
  function aboutIconSvg(name, cls = "w-6 h-6") {
    const map = {
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
      horizon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 17h18M5 17a7 7 0 0114 0M12 4v3M6.34 7.34l2.12 2.12M17.66 7.34l-2.12 2.12"/>',
      shield: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4"/>',
      flag: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 21V5m0 0h10l-1.5 4L15 13H5"/>',
      microscope: '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18h12M9 18v-2a5 5 0 015-5h1m-4-6l3 3-4 4-3-3 4-4z"/>',
      flask: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-5 0v6L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9V3M7.5 15h9"/>',
      leaf: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 20c0-8 5-14 14-15-1 9-7 14-14 15zm0 0l7-7"/>',
      handshake: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 11l3-3 4 4 3-3M3 12l4 4m14-4l-4 4M10 16l2 2 2-2"/>',
      layers: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3l9 5-9 5-9-5 9-5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
      server: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path stroke-linecap="round" d="M7 7h.01M7 17h.01"/>',
      network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path stroke-linecap="round" d="M10.7 7.2L6.3 15.8M13.3 7.2l4.4 8.6M7.5 18h9"/>'
    };
    return `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">${map[name] || map.layers}</svg>`;
  }

  function renderAbout() {
    const ab = ABOUT_CFG[currentLang] || ABOUT_CFG.fa || {};
    const hero = ab.hero || {};
    const intro = ab.intro || {};
    const pillars = ab.pillars || { items: [] };
    const tl = ab.timeline || { items: [] };
    const depts = ab.departments || { items: [] };
    const ctaBand = ab.cta_band || {};

    document.title = ab.meta_title || `${t("about_page_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", ab.meta_desc || t("about_page_sub"));

    appRoot.innerHTML = `
      <!-- 1. About Hero (Unified renderPageHero with Breadcrumbs) -->
      ${renderPageHero({
        slot: "about",
        kicker: hero.kicker || "",
        title: hero.title || "",
        subtitle: hero.subtitle || "",
        breadcrumbs: [
          { label: t("nav_home"), href: "#/" },
          { label: t("nav_about") }
        ],
        anchors: hero.anchors || []
      })}

      <!-- 2. Company Introduction (2-Column Editorial Layout) -->
      <section id="aboutIntro" class="ddp-about-section py-16 sm:py-20 bg-white border-b border-[#E7E9ED]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="text-xs font-bold text-[#0052CC]">${esc(intro.kicker || "")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(intro.title || "")}</h2>
            <blockquote class="ddp-about-quote text-sm sm:text-base font-bold text-[#0A2540] leading-8">
              ${esc(intro.highlight || "")}
            </blockquote>
            <div class="space-y-4 text-sm sm:text-[15px] text-[#334155] leading-8">
              ${(intro.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
            <div class="flex flex-wrap items-center gap-4 pt-2">
              <a href="#/products" class="ddp-btn-primary text-xs sm:text-sm">${esc(intro.cta_products || t("nav_products"))}</a>
              <a href="#/quality-rd" class="ddp-btn-outline text-xs sm:text-sm">${esc(intro.cta_rd || t("nav_rd"))}</a>
            </div>
          </div>
          <div class="lg:col-span-6">
            <div class="relative">
              <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] bg-[#F4F7FA] aspect-[4/3] shadow-sm">
                <img src="${esc(safeImgSrc(intro.image, "assets/img/placeholder-lab-qc.jpg"))}" alt="${esc(intro.image_alt || intro.title || "")}" width="1200" height="900" loading="lazy" class="w-full h-full object-cover" />
              </figure>
              <div class="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:inset-inline-start-5 inline-flex items-center gap-3 rounded-xl bg-[#0A2540] text-white px-5 py-3 shadow-lg border border-white/10">
                <span class="text-2xl font-extrabold tracking-tight text-[#93C5FD]" style="font-variant-numeric:tabular-nums">${esc(intro.badge_year || "")}</span>
                <span class="text-xs font-medium text-slate-200 border-s border-white/20 ps-3">${esc(intro.badge_label || "")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Mission, Vision & Quality Policy (3 Distinct Pillar Cards) -->
      <section id="aboutPillars" class="ddp-about-section py-16 sm:py-20 bg-[#F4F7FA] border-b border-[#E7E9ED]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="max-w-2xl space-y-2">
            <span class="text-xs font-bold text-[#0052CC]">${esc(pillars.kicker || "")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(pillars.title || "")}</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 items-stretch">
            ${(pillars.items || []).map((item) => `
              <article class="ddp-pillar-card ddp-pillar-${esc(item.accent || "navy")}">
                <div class="p-6 sm:p-7 flex flex-col flex-1 gap-4">
                  <div class="flex items-center gap-3.5">
                    <span class="ddp-pillar-icon">${aboutIconSvg(item.icon, "w-6 h-6")}</span>
                    <div class="min-w-0">
                      <span class="block text-[11px] font-bold uppercase tracking-wide text-[#64748B]">${esc(item.eyebrow || "")}</span>
                      <h3 class="text-base sm:text-lg font-extrabold text-[#0A2540] leading-snug">${esc(item.title || "")}</h3>
                    </div>
                  </div>
                  <p class="text-sm font-semibold text-[#0F172A] leading-7">${esc(item.lead || "")}</p>
                  <div class="space-y-3 text-xs sm:text-[13.5px] text-[#475569] leading-7 border-t border-[#F1F5F9] pt-4">
                    ${(item.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
                  </div>
                </div>
              </article>`).join("")}
          </div>
        </div>
      </section>

      <!-- 4. History & Milestones Visual Timeline (1384 -> Today) -->
      <section id="aboutTimeline" class="ddp-about-section py-16 sm:py-20 bg-white border-b border-[#E7E9ED]">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="text-center max-w-2xl mx-auto space-y-2">
            <span class="text-xs font-bold text-[#0F766E]">${esc(tl.kicker || "")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(tl.title || "")}</h2>
            <p class="text-sm text-[#475569] leading-7">${esc(tl.subtitle || "")}</p>
          </div>
          <div class="ddp-tl-wrap space-y-6 lg:space-y-8">
            <div class="ddp-tl-spine" aria-hidden="true"></div>
            <div class="ddp-tl-spine-progress" aria-hidden="true"></div>
            ${(tl.items || []).map((it, idx) => `
              <div class="ddp-tl-item ddp-reveal ${idx % 2 === 0 ? "is-start" : "is-end"}" style="--ddp-delay:${idx * 55}ms">
                <span class="ddp-tl-node" aria-hidden="true"></span>
                <article class="ddp-tl-card space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="ddp-tl-year">
                      ${aboutIconSvg(it.icon, "w-3.5 h-3.5")}
                      <span>${esc(it.year || "")}</span>
                    </span>
                  </div>
                  <h3 class="text-base sm:text-lg font-extrabold text-[#0A2540]">${esc(it.title || "")}</h3>
                  <p class="text-xs sm:text-sm text-[#334155] leading-7">${esc(it.text || "")}</p>
                </article>
              </div>`).join("")}
          </div>
        </div>
      </section>

      <!-- 5. Specialized Departments (3 Visual Cards with Expandable Details) -->
      <section id="aboutDepts" class="ddp-about-section py-16 sm:py-20 bg-[#F4F7FA]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="max-w-2xl space-y-2">
            <span class="text-xs font-bold text-[#0052CC]">${esc(depts.kicker || "")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(depts.title || "")}</h2>
            <p class="text-sm text-[#475569] leading-7">${esc(depts.subtitle || "")}</p>
          </div>
          <div class="grid md:grid-cols-3 gap-6 items-stretch">
            ${(depts.items || []).map((d) => {
              const badgeColor = d.accent === "teal" ? "bg-[#0F766E]" : (d.accent === "blue" ? "bg-[#0052CC]" : "bg-[#0A2540]");
              return `<article class="ddp-dept-card">
                <div class="relative aspect-[16/9] bg-[#E2E8F0] overflow-hidden">
                  <img src="${esc(safeImgSrc(d.image, "assets/img/rd-glassware.jpg"))}" alt="${esc(d.image_alt || d.title || "")}" width="1280" height="720" loading="lazy" class="w-full h-full object-cover" />
                  <span class="w-10 h-10 rounded-xl ${badgeColor} text-white inline-flex items-center justify-center shadow-md absolute bottom-3 inset-inline-start-3">${aboutIconSvg(d.icon, "w-5 h-5")}</span>
                </div>
                <div class="p-6 flex flex-col flex-1 gap-3">
                  <h3 class="text-lg font-extrabold text-[#0A2540]">${esc(d.title || "")}</h3>
                  <p class="text-sm text-[#334155] leading-7">${esc(d.lead || "")}</p>
                  ${(d.details || []).length ? `
                    <details class="ddp-dept-details mt-auto pt-2 border-t border-[#F1F5F9]">
                      <summary>
                        <span class="ddp-dept-more-lbl">${esc(depts.read_more || "")}</span>
                        <span class="ddp-dept-less-lbl">${esc(depts.read_less || "")}</span>
                        <svg class="w-4 h-4 ddp-dept-chevron" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                      </summary>
                      <div class="space-y-2.5 text-xs sm:text-[13.5px] text-[#475569] leading-7 pt-3">
                        ${(d.details || []).map((p) => `<p>${esc(p)}</p>`).join("")}
                      </div>
                    </details>` : ""}
                </div>
              </article>`;
            }).join("")}
          </div>
        </div>
      </section>

      <!-- 6. Contextual Internal Links Band -->
      <section class="bg-[#0A2540] text-white py-12 sm:py-14 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-1.5 max-w-2xl">
            <h2 class="text-xl sm:text-2xl font-extrabold">${esc(ctaBand.title || "")}</h2>
            <p class="text-sm text-slate-300 leading-7">${esc(ctaBand.subtitle || "")}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a href="#/products" class="ddp-btn-primary">${esc(ctaBand.btn_products || t("nav_products"))}</a>
            <a href="#/quality-rd" class="ddp-btn-ghost-light">${esc(ctaBand.btn_rd || t("nav_rd"))}</a>
          </div>
        </div>
      </section>`;

    initMotionEngine({ readingProgress: true, timelineProgress: true });
  }

  /* ============================================================
     ROUTE 5: Quality & Research (#/quality-rd) — Editorial Hero + 4-Stage Process Strip
     ============================================================ */
  function renderQualityRd() {
    document.title = `${t("rd_page_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", t("rd_page_sub"));
    const qm = MEDIA.quality_rd_blocks || {};
    const processSteps = currentLang === "fa" ? [
      { n: "۰۱", color: "#0F766E", icon: "flask", title: "فرمولاسیون تخصصی", desc: "طراحی و بهینه‌سازی اشکال دارویی با مستندسازی دقیق علمی." },
      { n: "۰۲", color: "#0052CC", icon: "microscope", title: "کنترل کیفیت (QC)", desc: "آزمون‌های آنالیز دستگاهی و فیزیکوشیمیایی مطابق ضوابط." },
      { n: "۰۳", color: "#0A2540", icon: "layers", title: "مطالعات پایداری", desc: "پایش کنترل‌شده نمونه‌ها در شرایط دمایی و رطوبتی استاندارد." },
      { n: "۰۴", color: "#B91C1C", icon: "shield", title: "پایش ایمنی (PV)", desc: "گردآوری و ارزیابی مستمر گزارش‌های عوارض دارویی پس از عرضه." }
    ] : [
      { n: "01", color: "#0F766E", icon: "flask", title: "Formulation", desc: "Developing and optimizing specialized dosage forms with scientific rigor." },
      { n: "02", color: "#0052CC", icon: "microscope", title: "Quality Control", desc: "Compliant instrumental and physicochemical testing prior to release." },
      { n: "03", color: "#0A2540", icon: "layers", title: "Stability Studies", desc: "Controlled temperature and humidity testing across product shelf life." },
      { n: "04", color: "#B91C1C", icon: "shield", title: "Safety Monitoring", desc: "Ongoing post-market pharmacovigilance and adverse-event evaluation." }
    ];
    const blocks = currentLang === "fa" ? [
      { id: "rdFormulation", img: safeImgSrc(qm.formulation?.desktopImage, "assets/img/rd-glassware.jpg"), tag: "پژوهش و فرمولاسیون", title: "فرمولاسیون تخصصی و انتقال فناوری", body: "طراحی و بهینه‌سازی اشکال دارویی روکش‌دار، دولایه، پیوسته‌رهش، بازشونده در دهان و فرآورده‌های گیاهی با تکیه بر داده‌های علمی و مستندسازی دقیق." },
      { id: "rdQc", img: safeImgSrc(qm.qc?.desktopImage, "assets/img/placeholder-lab-qc.jpg"), tag: "کنترل کیفیت (QC)", title: "آزمون‌های آنالیز دستگاهی و تضمین کیفیت", body: "اجرای آزمون‌های فیزیکوشیمیایی، میکروبی و آنالیز دستگاهی مطابق ضوابط برای سری‌های منتخب و دوره‌ای پیش از آزادسازی." },
      { id: "rdStability", img: safeImgSrc(qm.stability?.desktopImage, "assets/img/placeholder-stability-study.jpg"), tag: "مطالعات پایداری", title: "پایش پیوسته پایداری و ایمنی", body: "نگهداری و پایش نمونه‌ها در شرایط کنترل‌شده دمایی و رطوبتی جهت تضمین حفظ کیفیت و اثربخشی دارو تا پایان عمر قفسه‌ای." }
    ] : [
      { id: "rdFormulation", img: safeImgSrc(qm.formulation?.desktopImage, "assets/img/rd-glassware.jpg"), tag: "Research & Formulation", title: "Specialized Formulation & Tech Transfer", body: "Development and optimization of film-coated, bilayer, extended-release, ODT, and herbal dosage forms guided by scientific documentation." },
      { id: "rdQc", img: safeImgSrc(qm.qc?.desktopImage, "assets/img/placeholder-lab-qc.jpg"), tag: "Quality Control", title: "Instrumental Analysis & Quality Assurance", body: "Physicochemical, microbiological, and compliant instrumental testing on selected and periodic production batches prior to release." },
      { id: "rdStability", img: safeImgSrc(qm.stability?.desktopImage, "assets/img/placeholder-stability-study.jpg"), tag: "Stability", title: "Ongoing Stability & Safety Monitoring", body: "Controlled temperature and humidity testing ensuring consistent potency, safety, and efficacy across shelf life." }
    ];

    appRoot.innerHTML = `
      ${renderPageHero({
        slot: "quality_rd",
        kicker: currentLang === "fa" ? "استاندارد علمی و پایش کیفیت" : "Scientific Rigor & Quality Oversight",
        title: t("rd_page_title"),
        subtitle: t("rd_page_sub"),
        breadcrumbs: [
          { label: t("nav_home"), href: "#/" },
          { label: t("rd_page_title") }
        ],
        anchors: [
          { id: "rdProcess", label: currentLang === "fa" ? "فرآیند کنترل کیفیت" : "Quality Process" },
          { id: "rdFormulation", label: currentLang === "fa" ? "فرمولاسیون" : "Formulation" },
          { id: "rdQc", label: currentLang === "fa" ? "کنترل کیفیت" : "Quality Control" },
          { id: "rdStability", label: currentLang === "fa" ? "مطالعات پایداری" : "Stability" }
        ]
      })}

      <!-- 4-Stage Process Diagram -->
      <section id="rdProcess" class="ddp-about-section py-14 sm:py-16 bg-[#F4F7FA] border-b border-[#E7E9ED]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="max-w-2xl space-y-1.5">
            <span class="text-xs font-bold text-[#0F766E]">${esc(currentLang === "fa" ? "زنجیره علمی" : "Scientific Workflow")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(currentLang === "fa" ? "از ایده فرمولاسیون تا پایش ایمنی پس از عرضه" : "From Formulation to Post-Market Safety")}</h2>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${processSteps.map((st, i) => `
              <div class="ddp-process-step ddp-reveal" style="--ddp-delay:${i * 65}ms">
                <div class="flex items-center justify-between">
                  <span class="ddp-process-num" style="background-color:${esc(st.color)}">${esc(st.n)}</span>
                  <span style="color:${esc(st.color)}">${aboutIconSvg(st.icon, "w-5 h-5")}</span>
                </div>
                <h3 class="text-base font-extrabold text-[#0A2540]">${esc(st.title)}</h3>
                <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(st.desc)}</p>
              </div>`).join("")}
          </div>
        </div>
      </section>

      <!-- Alternating Editorial Blocks -->
      <section class="py-14 sm:py-20 bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          ${blocks.map((b, i) => `
            <div id="${esc(b.id)}" class="ddp-about-section ddp-reveal grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div class="md:col-span-6 ${i % 2 === 1 ? "md:order-2" : ""}">
                <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] shadow-sm bg-[#F4F7FA]">
                  <img src="${esc(b.img)}" alt="${esc(b.title)}" width="1200" height="900" loading="lazy" class="w-full aspect-[4/3] object-cover ddp-news-img-zoom" />
                </figure>
              </div>
              <div class="md:col-span-6 space-y-3.5 ${i % 2 === 1 ? "md:order-1" : ""}">
                <span class="inline-block px-3 py-1 rounded-full bg-[#ECFDF5] text-[#0F766E] text-xs font-bold">${esc(b.tag)}</span>
                <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.38]">${esc(b.title)}</h2>
                <p class="text-sm sm:text-[15px] text-[#475569] leading-8">${esc(b.body)}</p>
              </div>
            </div>`).join("")}

          <div class="ddp-safety-box ddp-reveal p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-base font-extrabold text-[#B91C1C]">${esc(t("footer_safety"))}</h2>
              <p class="text-sm text-[#7F1D1D] mt-1 leading-7">${esc(t("footer_safety_p"))}</p>
            </div>
            <a href="#/adr" class="ddp-btn-safety shrink-0">${esc(t("adr_short"))}</a>
          </div>
        </div>
      </section>

      <section class="bg-[#0A2540] text-white py-12 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-1">
            <h2 class="text-xl sm:text-2xl font-extrabold">${esc(currentLang === "fa" ? "آشنایی بیشتر با دپارتمان‌های تخصصی دارو درمان پارس" : "Meet the Specialized Departments Behind DDP")}</h2>
            <p class="text-sm text-slate-300">${esc(currentLang === "fa" ? "ساختار آزمایشگاه تحقیق و توسعه، واحد فناوری اطلاعات و تیم علمی در صفحه درباره ما." : "Explore R&D, Information Technology, and Sales & Marketing on the About page.")}</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="#/about" class="ddp-btn-primary">${esc(t("nav_about"))}</a>
            <a href="#/products" class="ddp-btn-ghost-light">${esc(t("nav_products"))}</a>
          </div>
        </div>
      </section>`;
    initMotionEngine({ readingProgress: true });
  }

  /* ============================================================
     ROUTE 6: News Hub (#/news) — Photographic Hero + Featured Story Editorial Layout
     ============================================================ */
  function renderNewsHub() {
    document.title = `${t("news_page_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", t("news_page_sub"));
    const all = getNewsItems();
    const list = newsFilter === "all" ? all : all.filter((x) => x.type === newsFilter);
    const featured = list[0];
    const rest = list.slice(1);

    appRoot.innerHTML = `
      ${renderPageHero({
        slot: "news",
        kicker: t("news_kicker"),
        title: t("news_page_title"),
        subtitle: t("news_page_sub"),
        breadcrumbs: [
          { label: t("nav_home"), href: "#/" },
          { label: t("nav_news") }
        ]
      })}

      <section class="bg-[#F4F7FA] border-b border-[#E7E9ED] py-4">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          ${[["all", t("news_filter_all")], ["event", t("news_filter_events")], ["article", t("news_filter_articles")]].map(([k, lbl]) => `
            <button type="button" data-nfilter="${k}" class="ddp-chip ${newsFilter === k ? "is-active" : ""}">${esc(lbl)}</button>`).join("")}
        </div>
      </section>

      <section class="py-12 sm:py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          ${featured ? `
            <a href="${esc(featured.href)}" class="ddp-news-featured ddp-reveal group grid lg:grid-cols-12 items-stretch">
              <div class="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto bg-[#F4F7FA] overflow-hidden min-h-[260px]">
                <img src="${esc(featured.img)}" alt="${esc(featured.title)}" width="1280" height="720" class="w-full h-full object-cover ddp-news-img-zoom" />
                <span class="ddp-date-badge">${esc(featured.date)}</span>
              </div>
              <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center gap-3.5">
                <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span class="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC]">${esc(featured.cat)}</span>
                  <span class="text-[#475569] font-medium">${esc(featured.readTime || "")}</span>
                </div>
                <h2 class="font-extrabold text-xl sm:text-2xl text-[#0A2540] leading-[1.4] group-hover:text-[#0052CC] transition-colors">${esc(featured.title)}</h2>
                <p class="text-sm text-[#475569] leading-7 line-clamp-4">${esc(featured.summary)}</p>
                <span class="text-xs font-bold text-[#0052CC] pt-1">${esc(t("read_more"))}</span>
              </div>
            </a>` : ""}

          ${rest.length ? `
            <div class="grid md:grid-cols-2 gap-6">
              ${rest.map((n, i) => `
                <a href="${esc(n.href)}" class="ddp-news-card ddp-reveal group" style="--ddp-delay:${i * 70}ms">
                  <div class="relative aspect-[16/9] bg-[#F4F7FA] overflow-hidden">
                    <img src="${esc(n.img)}" alt="${esc(n.title)}" width="1280" height="720" loading="lazy" class="w-full h-full object-cover ddp-news-img-zoom" />
                    <span class="ddp-date-badge">${esc(n.date)}</span>
                  </div>
                  <div class="p-6 flex flex-col flex-1 gap-2">
                    <div class="flex items-center gap-2 text-[11px]">
                      <span class="font-bold text-[#0052CC]">${esc(n.cat)}</span>
                      <span class="text-[#64748B]">· ${esc(n.readTime || "")}</span>
                    </div>
                    <h3 class="font-extrabold text-lg text-[#0A2540] leading-snug group-hover:text-[#0052CC] transition-colors">${esc(n.title)}</h3>
                    <p class="text-sm text-[#475569] leading-7 line-clamp-2 flex-1">${esc(n.summary)}</p>
                    <span class="text-xs font-bold text-[#0052CC] pt-2">${esc(t("read_more"))}</span>
                  </div>
                </a>`).join("")}
            </div>` : ""}
        </div>
      </section>`;

    initMotionEngine();
    appRoot.querySelectorAll("[data-nfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        newsFilter = btn.getAttribute("data-nfilter");
        renderNewsHub();
      });
    });
  }

  function renderArticleOrEvent(kind, slug) {
    const src = kind === "article" ? ARTICLES.find((a) => a.slug === slug) : NEWS_EVENTS.find((e) => e.slug === slug);
    if (!src) return renderNotFound();

    const enObj = kind === "article" ? EN.article : EN.event;
    const title = currentLang === "en" ? (enObj.title || src.title) : src.title;
    const paras = currentLang === "en" ? (enObj.paragraphs || src.paragraphs || []) : (src.paragraphs || []);
    const jMedia = MEDIA.journal || {};
    const img = kind === "article"
      ? safeImgSrc(jMedia.diabetes_article, "assets/img/article-diabetes-ckd.jpg")
      : safeImgSrc(jMedia.congress_event, "assets/img/congress-cardio-25.jpg");
    const related = getNewsItems().filter((x) => !x.href.includes(encodeURIComponent(slug))).slice(0, 2);
    document.title = `${title} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", src.meta_description || title);

    appRoot.innerHTML = `
      <article class="py-10 sm:py-14 bg-[#F4F7FA]">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          ${renderBreadcrumbs([
            { label: t("nav_home"), href: "#/" },
            { label: t("nav_news"), href: "#/news" },
            { label: title }
          ], false)}
          <div class="bg-white border border-[#E7E9ED] rounded-2xl p-6 sm:p-10 space-y-6 shadow-sm">
            <header class="space-y-3 border-b border-[#E7E9ED] pb-5">
              <div class="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span class="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC] font-bold">${esc(kind === "article" ? t("news_filter_articles") : t("news_filter_events"))}</span>
                <span class="font-latin">${esc(src.date || "")}</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.45]">${esc(title)}</h1>
            </header>
            <img src="${esc(img)}" alt="${esc(title)}" width="1280" height="720" class="w-full aspect-[16/9] object-cover rounded-xl border border-[#E7E9ED]" />
            <div class="space-y-4 text-sm sm:text-[15.5px] text-[#1E293B] leading-8">
              ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
          </div>
          ${related.length ? `
            <div class="pt-4 space-y-4">
              <h2 class="text-lg font-extrabold text-[#0A2540]">${esc(currentLang === "fa" ? "مطالب مرتبط" : "Related Reading")}</h2>
              <div class="grid sm:grid-cols-2 gap-4">
                ${related.map((r) => `
                  <a href="${esc(r.href)}" class="rounded-xl bg-white border border-[#E7E9ED] p-4 hover:border-[#0052CC] transition-colors space-y-1">
                    <span class="text-[11px] font-bold text-[#0052CC]">${esc(r.cat)}</span>
                    <div class="font-bold text-sm text-[#0A2540]">${esc(r.title)}</div>
                  </a>`).join("")}
              </div>
            </div>` : ""}
        </div>
      </article>`;
    initMotionEngine({ readingProgress: true });
  }

  /* ============================================================
     ROUTE 7: Contact & Partnerships (#/contact) — HQ Hero + Labeled Form + Interactive B2B
     ============================================================ */
  function renderContact() {
    document.title = `${t("contact_page_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", t("contact_page_sub"));
    const addr = currentLang === "fa" ? META.address : (EN.meta.address || META.address);
    const hrs = formatWorkingHours(META.working_hours);
    const waNum = getWhatsappDisplay();
    const b2bIcons = ["network", "flask", "layers"];
    const b2bAccents = ["#0052CC", "#0F766E", "#0A2540"];
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(META.address || "Tehran Sheikh Bahaei Darou Darman Pars")}`;

    appRoot.innerHTML = `
      ${renderPageHero({
        slot: "contact",
        kicker: currentLang === "fa" ? "ارتباط مستقیم و همکاری تجاری" : "Direct Contact & B2B Partnerships",
        title: t("contact_page_title"),
        subtitle: t("contact_page_sub"),
        breadcrumbs: [
          { label: t("nav_home"), href: "#/" },
          { label: t("nav_contact") }
        ],
        anchors: [
          { id: "contactChannels", label: currentLang === "fa" ? "راه‌های ارتباطی" : "Contact Channels" },
          { id: "contactB2b", label: t("partner_title") }
        ]
      })}

      <section id="contactChannels" class="ddp-about-section py-12 sm:py-16 bg-white space-y-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4 ddp-reveal">
            <div class="border border-[#E7E9ED] rounded-2xl p-5 flex items-center gap-3.5 bg-white shadow-sm">
              <span class="w-10 h-10 rounded-full bg-[#0A2540] text-white inline-flex items-center justify-center shrink-0">${phoneIconSvg("w-4 h-4")}</span>
              <div>
                <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_phone"))}</div>
                <a href="${esc(safeUrl(META.phone_href))}" class="text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin"><bdi dir="ltr">${esc(META.phone_display)}</bdi></a>
              </div>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 flex items-center gap-3.5 bg-white shadow-sm">
              <span class="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0">${whatsappSvg("w-10 h-10")}</span>
              <div>
                <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_wa"))}</div>
                <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin"><bdi dir="ltr">${esc(waNum)}</bdi></a>
              </div>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 flex items-center gap-3.5 bg-white shadow-sm">
              <span class="w-10 h-10 rounded-full bg-[#0A2540] text-white inline-flex items-center justify-center shrink-0">${emailIconSvg("w-4 h-4")}</span>
              <div class="min-w-0">
                <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_email"))}</div>
                <a href="mailto:${esc(META.email)}" class="text-sm sm:text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin break-all"><bdi dir="ltr">${esc(META.email)}</bdi></a>
              </div>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 flex items-center gap-3.5 bg-white shadow-sm">
              <span class="w-10 h-10 rounded-full bg-[#0A2540] text-white inline-flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </span>
              <div>
                <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_hours"))}</div>
                <div class="text-sm font-bold text-[#0A2540]">${esc(hrs)}</div>
              </div>
            </div>
            <div class="border border-[#E7E9ED] bg-[#F4F7FA] rounded-2xl p-5 sm:col-span-2 space-y-3">
              <div class="flex items-start gap-3.5">
                <span class="w-10 h-10 rounded-full bg-[#0A2540] text-white inline-flex items-center justify-center shrink-0">${locationIconSvg("w-4 h-4")}</span>
                <div class="space-y-1">
                  <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_address"))}</div>
                  <div class="text-sm font-bold text-[#0A2540] leading-7">${esc(addr)}</div>
                </div>
              </div>
              <a href="${esc(safeUrl(mapsUrl))}" target="_blank" rel="noopener noreferrer" class="ddp-btn-outline text-xs py-2 px-4">${esc(currentLang === "fa" ? "مسیریابی روی نقشه ↗" : "Open in Maps ↗")}</a>
            </div>
          </div>

          <div id="contactFormCard" class="lg:col-span-6 border border-[#E7E9ED] bg-[#F4F7FA] rounded-2xl p-6 sm:p-7 space-y-4 ddp-reveal">
            <h2 class="text-lg font-extrabold text-[#0A2540]">${esc(currentLang === "fa" ? "ارسال پیام یا درخواست همکاری" : "Send a Message or Inquiry")}</h2>
            <p class="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg p-3">${esc(t("form_demo_note"))}</p>
            <form id="contactPageForm" class="space-y-3.5">
              <div>
                <label for="cntTopic" class="block text-xs font-semibold text-[#475569] mb-1">${esc(currentLang === "fa" ? "موضوع پیام" : "Topic")}</label>
                <select id="cntTopic" name="topic" class="ddp-select">
                  <option value="general">${esc(currentLang === "fa" ? "ارتباط عمومی" : "General Inquiry")}</option>
                  ${t("partner_tracks").map((tr) => `<option value="${esc(tr.k)}">${esc(tr.t)}</option>`).join("")}
                </select>
              </div>
              <div class="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="cntName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_name"))} *</label>
                  <input id="cntName" name="full_name" required maxlength="100" class="ddp-input" />
                </div>
                <div>
                  <label for="cntPhone" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_phone"))}</label>
                  <input id="cntPhone" name="phone" type="tel" dir="ltr" maxlength="20" class="ddp-input font-latin" />
                </div>
              </div>
              <div>
                <label for="cntEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_email"))} *</label>
                <input id="cntEmail" name="email" type="email" dir="ltr" required maxlength="120" class="ddp-input font-latin" />
              </div>
              <div>
                <label for="cntMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_msg"))} *</label>
                <textarea id="cntMsg" name="message" rows="4" required maxlength="1000" class="ddp-input"></textarea>
              </div>
              <button type="submit" class="ddp-btn-primary">${esc(t("form_submit"))}</button>
              <div id="contactPageFb" class="hidden text-xs font-bold text-[#92400E]" role="status"></div>
            </form>
          </div>
        </div>

        <div id="contactB2b" class="ddp-about-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div class="max-w-2xl space-y-1.5">
            <span class="text-xs font-bold text-[#0052CC]">${esc(currentLang === "fa" ? "همکاری سازمانی (B2B)" : "B2B Cooperation")}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(t("partner_title"))}</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-5 items-stretch">
            ${t("partner_tracks").map((tr, i) => `
              <button type="button" data-b2b-track="${esc(tr.k)}" data-b2b-label="${esc(tr.t)}" class="ddp-b2b-card ddp-reveal group" style="--b2b-accent:${b2bAccents[i]};--ddp-delay:${i * 70}ms">
                <div class="flex items-center justify-between w-full">
                  <span class="w-11 h-11 rounded-xl text-white inline-flex items-center justify-center" style="background-color:${b2bAccents[i]}">${aboutIconSvg(b2bIcons[i], "w-5 h-5")}</span>
                  <span class="text-xs font-bold text-[#64748B] font-latin">0${i + 1}</span>
                </div>
                <h3 class="font-extrabold text-lg text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(tr.t)}</h3>
                <p class="text-xs sm:text-sm text-[#475569] leading-7 flex-1">${esc(tr.d)}</p>
                <span class="text-xs font-bold text-[#0052CC] pt-1">${esc(currentLang === "fa" ? "انتخاب این مسیر همکاری ←" : "Select this track →")}</span>
              </button>`).join("")}
          </div>
        </div>
      </section>`;

    initMotionEngine();
    appRoot.querySelectorAll("[data-b2b-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-b2b-track");
        const lbl = btn.getAttribute("data-b2b-label");
        const topic = document.getElementById("cntTopic");
        const msg = document.getElementById("cntMsg");
        if (topic) topic.value = k;
        if (msg && !msg.value.trim()) msg.value = currentLang === "fa" ? `درخواست همکاری در زمینه «${lbl}»` : `Inquiry regarding "${lbl}"`;
        document.getElementById("contactFormCard")?.scrollIntoView({ behavior: MOTION_ON ? "smooth" : "auto", block: "center" });
        setTimeout(() => document.getElementById("cntName")?.focus(), 350);
      });
    });

    document.getElementById("contactPageForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fbEl = document.getElementById("contactPageFb");
      fbEl.textContent = t("form_sent_demo");
      fbEl.classList.remove("hidden");
    });
  }

  /* ============================================================
     ROUTE 8: 4-Step ADR Wizard (#/adr) — P0-2, P0-3, P0-4, P1-13
     ============================================================ */
  function renderAdrPage() {
    document.title = `${t("adr_title")} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", t("adr_sub"));
    const d = adrState.data;
    const step = adrState.step;
    const ageMax = d.age_unit === "ماه" ? 1500 : (d.age_unit === "روز" ? 45000 : 125);

    let stepHtml = "";
    if (step === 1) {
      stepHtml = `<div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_first"))}</label><input data-adr="first" value="${esc(d.first || "")}" required maxlength="80" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_last"))}</label><input data-adr="last" value="${esc(d.last || "")}" required maxlength="80" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_role"))}</label><select data-adr="role" class="ddp-select">${["بیمار", "همراه بیمار", "پزشک", "داروساز", "کادر درمان"].map((v) => `<option value="${esc(v)}" ${d.role === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_mobile"))}</label><input data-adr="mobile" type="tel" dir="ltr" value="${esc(d.mobile || "")}" required maxlength="20" class="ddp-input font-latin" /></div>
        <div class="sm:col-span-2"><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_email"))}</label><input data-adr="email" type="email" dir="ltr" value="${esc(d.email || "")}" maxlength="120" class="ddp-input font-latin" /></div>
      </div>`;
    } else if (step === 2) {
      stepHtml = `<div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_age"))}</label><input id="adrAgeIn" data-adr="age" type="number" min="0" max="${ageMax}" value="${esc(d.age || "")}" required class="ddp-input font-latin" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_age_unit"))}</label><select id="adrAgeUnit" data-adr="age_unit" class="ddp-select"><option value="سال" ${(!d.age_unit || d.age_unit === "سال") ? "selected" : ""}>سال (۰–۱۲۵)</option><option value="ماه" ${d.age_unit === "ماه" ? "selected" : ""}>ماه (۰–۱۵۰۰)</option><option value="روز" ${d.age_unit === "روز" ? "selected" : ""}>روز (۰–۴۵۰۰۰)</option></select></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_gender"))}</label><select data-adr="gender" class="ddp-select"><option value="">${esc(t("adr_choose"))}</option><option value="زن" ${d.gender === "زن" ? "selected" : ""}>زن</option><option value="مرد" ${d.gender === "مرد" ? "selected" : ""}>مرد</option></select></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_preg"))}</label><select data-adr="preg" class="ddp-select"><option value="نامشخص">نامشخص / کاربرد ندارد</option><option value="باردار" ${d.preg === "باردار" ? "selected" : ""}>باردار</option><option value="شیرده" ${d.preg === "شیرده" ? "selected" : ""}>شیرده</option></select></div>
      </div>`;
    } else if (step === 3) {
      stepHtml = `<div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_drug"))}</label><input data-adr="drug" value="${esc(d.drug || "")}" required maxlength="120" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_dose_in"))}</label><input data-adr="dose" dir="auto" value="${esc(d.dose || "")}" maxlength="80" placeholder="500 mg" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_route"))}</label><input data-adr="route" value="${esc(d.route || "")}" maxlength="80" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_indication"))}</label><input data-adr="indication" value="${esc(d.indication || "")}" maxlength="120" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_start"))}</label><input data-adr="drug_start" type="date" value="${esc(d.drug_start || "")}" class="ddp-input font-latin" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_stop"))}</label><input data-adr="drug_stop" type="date" value="${esc(d.drug_stop || "")}" class="ddp-input font-latin" /></div>
      </div>`;
    } else {
      stepHtml = `<div class="space-y-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_desc"))}</label><textarea data-adr="desc" rows="4" required maxlength="2000" class="ddp-input">${esc(d.desc || "")}</textarea></div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_serious"))}</label><select data-adr="serious" required class="ddp-select"><option value="">${esc(t("adr_choose"))}</option>${["غیرجدی", "نیاز به بستری", "تهدیدکننده حیات", "ناتوانی پایدار", "فوت", "سایر موارد مهم"].map((v) => `<option value="${esc(v)}" ${d.serious === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
          <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_outcome"))}</label><select data-adr="outcome" class="ddp-select"><option value="">${esc(t("adr_choose"))}</option>${["بهبود یافته", "در حال بهبود", "بهبود با عارضه ماندگار", "بهبود نیافته", "فوت", "نامشخص"].map((v) => `<option value="${esc(v)}" ${d.outcome === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
        </div>
        <label class="flex items-start gap-2.5 text-xs text-[#7F1D1D] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 cursor-pointer">
          <input data-adr="consent" type="checkbox" required ${d.consent ? "checked" : ""} class="mt-0.5 accent-[#B91C1C]" />
          <span>${esc(t("adr_consent"))}</span>
        </label>
      </div>`;
    }

    appRoot.innerHTML = `
      <section class="bg-[#0A2540] text-white py-10 sm:py-12 border-b-4 border-[#B91C1C]">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 space-y-3">
          <h1 class="text-2xl sm:text-3xl font-extrabold">${esc(t("adr_title"))}</h1>
          <p class="text-sm text-slate-200 leading-7">${esc(t("adr_sub"))}</p>
          <div class="text-xs text-red-100 flex flex-wrap items-center gap-2 pt-1">
            <span>${esc(t("adr_official"))}</span>
            <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="underline font-bold">adr.ttac.ir ↗</a>
            <span>|</span>
            <a href="tel:190" class="underline font-bold">190</a>
          </div>
        </div>
      </section>
      <section class="py-10 sm:py-14 bg-[#F4F7FA]">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <!-- Calm, Visible Labeled Stepper (Locked to maxStep) -->
          <div class="flex flex-wrap gap-2" role="navigation" aria-label="${esc(t("adr_title"))}">
            ${[1, 2, 3, 4].map((n) => `<button type="button" data-adr-jump="${n}" ${n > adrState.maxStep ? "disabled" : ""} class="ddp-adr-step-chip ${n === step ? "is-active" : (n < step ? "is-done" : "")}">
              <span>${esc(fmtNum(n))}.</span>
              <span>${esc(t("adr_steps")[n - 1])}</span>
            </button>`).join("")}
          </div>
          ${adrState.done ? `<div class="rounded-xl bg-[#FFFBEB] border border-[#FCD34D] p-5 space-y-3 text-sm text-[#92400E] font-semibold leading-7" role="status">
            <p>${esc(t("adr_demo_done"))}</p>
            <button type="button" id="adrResetAllBtn" class="ddp-btn-outline text-xs">${esc(t("adr_clear"))}</button>
          </div>` : `
          <div class="grid lg:grid-cols-12 gap-6 items-start">
            <form id="adrWizardForm" class="lg:col-span-8 bg-white border border-[#E7E9ED] rounded-2xl p-6 space-y-6 shadow-sm">
              <div class="border-b border-[#E7E9ED] pb-3">
                <span class="text-[11px] font-bold text-[#B91C1C]">${esc(t("adr_step_of")(step))}</span>
                <h2 class="text-lg font-extrabold text-[#0A2540] mt-0.5">${esc(t("adr_steps")[step - 1])}</h2>
              </div>
              <p class="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg p-3">${esc(t("form_demo_note"))}</p>
              ${stepHtml}
              <div id="adrErrBox" class="hidden text-xs font-bold text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-3" role="alert"></div>
              <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7E9ED]">
                <div class="flex items-center gap-2">
                  <button id="adrPrevBtn" type="button" class="ddp-btn-outline ${step === 1 ? "invisible" : ""}">${esc(t("adr_prev"))}</button>
                  <button id="adrClearBtn" type="button" class="ddp-btn-outline text-xs py-2 px-4 text-[#475569] hover:text-[#B91C1C] hover:border-[#FECACA]">${esc(t("adr_clear"))}</button>
                </div>
                <button type="submit" class="${step === 4 ? "ddp-btn-safety" : "ddp-btn-primary"}">${esc(step === 4 ? t("adr_finish") : t("adr_next"))}</button>
              </div>
            </form>
            <aside class="lg:col-span-4 space-y-4">
              <div class="rounded-2xl bg-white border border-[#E7E9ED] p-5 space-y-2.5 text-xs text-[#475569] leading-6">
                <div class="flex items-center gap-2 text-[#0A2540] font-extrabold text-sm">
                  <span class="w-8 h-8 rounded-lg bg-[#FEF2F2] text-[#B91C1C] inline-flex items-center justify-center shrink-0">${aboutIconSvg("shield", "w-4 h-4")}</span>
                  <span>${esc(currentLang === "fa" ? "محرمانگی اطلاعات" : "Privacy & Safety")}</span>
                </div>
                <p>${esc(currentLang === "fa" ? "این نسخه آزمایشی هیچ اطلاعاتی را در سرور ذخیره نمی‌کند. با بستن صفحه یا پاک‌سازی فرم، داده‌ها فوراً از حافظه مرورگر حذف می‌شوند." : "This demo stores zero data on any server. Leaving the page or clicking Clear immediately removes entered fields from memory.")}</p>
              </div>
              <div class="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] p-5 space-y-2 text-xs text-[#7F1D1D] leading-6">
                <div class="font-extrabold text-[#B91C1C]">${esc(currentLang === "fa" ? "مسیر رسمی گزارش فوری" : "Official National Portal")}</div>
                <p>${esc(currentLang === "fa" ? "برای ثبت واقعی عارضه دارویی به سامانه فرم زرد سازمان غذا و دارو مراجعه کنید:" : "To file an official report, use Iran FDA's Yellow Card portal:")}</p>
                <div class="flex flex-wrap gap-2 pt-1 font-bold">
                  <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="underline">adr.ttac.ir ↗</a>
                  <span>·</span>
                  <a href="tel:190" class="underline">190</a>
                </div>
              </div>
            </aside>
          </div>`}
        </div>
      </section>`;

    initMotionEngine();
    if (adrState.done) {
      document.getElementById("adrResetAllBtn")?.addEventListener("click", () => {
        adrState = { step: 1, maxStep: 1, dirty: false, done: false, data: {} };
        renderAdrPage();
      });
      return;
    }

    const form = document.getElementById("adrWizardForm");
    const errBox = document.getElementById("adrErrBox");
    form.querySelectorAll("[data-adr]").forEach((el) => {
      el.addEventListener("input", () => { adrState.dirty = true; });
      el.addEventListener("change", () => {
        adrState.dirty = true;
        if (el.id === "adrAgeUnit") {
          const ageEl = document.getElementById("adrAgeIn");
          if (ageEl) ageEl.max = el.value === "ماه" ? "1500" : (el.value === "روز" ? "45000" : "125");
        }
      });
    });
    appRoot.querySelectorAll("[data-adr-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.getAttribute("data-adr-jump"));
        if (target <= adrState.maxStep) {
          saveAdrFields(form);
          adrState.step = target;
          renderAdrPage();
        }
      });
    });
    document.getElementById("adrPrevBtn")?.addEventListener("click", () => {
      saveAdrFields(form);
      adrState.step = Math.max(1, adrState.step - 1);
      renderAdrPage();
    });
    document.getElementById("adrClearBtn")?.addEventListener("click", () => {
      adrState = { step: 1, maxStep: 1, dirty: false, done: false, data: {} };
      renderAdrPage();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      saveAdrFields(form);
      const dAll = adrState.data;
      if (adrState.step === 2) {
        const max = dAll.age_unit === "ماه" ? 1500 : (dAll.age_unit === "روز" ? 45000 : 125);
        const ageNum = Number(dAll.age);
        if (dAll.age === "" || Number.isNaN(ageNum) || ageNum < 0 || ageNum > max) {
          errBox.textContent = t("adr_err_age");
          errBox.classList.remove("hidden");
          return;
        }
      }
      if (adrState.step < 4) {
        adrState.step += 1;
        adrState.maxStep = Math.max(adrState.maxStep, adrState.step);
      } else {
        const max = dAll.age_unit === "ماه" ? 1500 : (dAll.age_unit === "روز" ? 45000 : 125);
        const ageNum = Number(dAll.age);
        if (!dAll.first || !dAll.last || !dAll.mobile || !dAll.drug || !dAll.desc || !dAll.serious || !dAll.consent || Number.isNaN(ageNum) || ageNum < 0 || ageNum > max) {
          errBox.textContent = t("adr_err_required");
          errBox.classList.remove("hidden");
          return;
        }
        adrState = { step: 1, maxStep: 1, dirty: false, done: true, data: {} }; // Wipe PII immediately (P1-13)
      }
      renderAdrPage();
    });
  }

  function saveAdrFields(form) {
    form.querySelectorAll("[data-adr]").forEach((el) => {
      const k = el.getAttribute("data-adr");
      adrState.data[k] = el.type === "checkbox" ? el.checked : el.value;
    });
  }

  function renderNotFound() {
    document.title = t("not_found_title");
    appRoot.innerHTML = `<section class="py-24 text-center px-4 space-y-4">
      <div class="text-6xl font-extrabold text-[#0052CC] font-latin">404</div>
      <h1 class="text-2xl font-extrabold text-[#0A2540]">${esc(t("not_found_t"))}</h1>
      <p class="text-sm text-[#475569]">${esc(t("not_found_b"))}</p>
      <a href="#/" class="ddp-btn-primary">${esc(t("back_home"))}</a>
    </section>`;
  }

  /* Quick Search Overlay with Focus Trap & Restore Focus (P1-2) */
  function openQuickSearch() {
    lastFocusedEl = document.activeElement;
    quickSearchOverlay.classList.remove("hidden");
    quickSearchInput.value = "";
    renderQuickResults("");
    setTimeout(() => quickSearchInput.focus(), 40);
  }
  function closeQuickSearchOverlay() {
    if (quickSearchOverlay.classList.contains("hidden")) return;
    quickSearchOverlay.classList.add("hidden");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }
  function renderQuickResults(rawQ) {
    const q = norm(rawQ);
    const matches = q ? PRODUCTS.filter((p) => norm([p.name, pEn(p).name, p.acf_fields?.generic_name, pEn(p).generic, p.acf_fields?.active_ingredient, p.acf_fields?.dosage].join(" ")).includes(q)).slice(0, 8) : PRODUCTS.slice(0, 6);
    if (!matches.length) {
      quickSearchResults.innerHTML = `<div class="p-6 text-center text-xs text-[#475569]">${esc(t("search_no_results"))}</div>`;
      return;
    }
    quickSearchResults.innerHTML = matches.map((p) => `
      <a href="#/products/${encodeURIComponent(p.slug)}" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#F4F7FA] transition-colors">
        <div class="min-w-0">
          <div class="text-sm font-bold text-[#0A2540] truncate">${esc(pName(p))}</div>
          <div class="text-xs text-[#475569] truncate">${esc(pGeneric(p))}</div>
        </div>
        <span class="text-xs font-semibold text-[#0F766E] font-latin shrink-0">${esc(pDoseFirst(p))}</span>
      </a>`).join("") +
      `<div class="border-t border-[#E7E9ED] mt-1 pt-2 px-3 pb-1"><a href="#/products${rawQ.trim() ? "?q=" + encodeURIComponent(rawQ.trim()) : ""}" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("search_view_all"))}</a></div>`;
    quickSearchResults.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeQuickSearchOverlay));
  }

  /* Safe Hash Router */
  function safeDecode(s) {
    try { return decodeURIComponent(s); } catch (_e) { return s; }
  }

  function route(fromHashChange = false) {
    const raw = location.hash || "#/";
    if (fromHashChange && lastRoute === "#/adr" && raw !== "#/adr" && adrState.dirty && !adrState.done) {
      if (!window.confirm(t("adr_unsaved"))) {
        history.pushState(null, "", "#/adr");
        return;
      }
      adrState = { step: 1, maxStep: 1, dirty: false, done: false, data: {} }; // Wipe PII on confirm leave (P1-13)
    }
    lastRoute = raw;
    stopHeroAutoplay();

    megaProductsPanel.classList.add("hidden");
    megaProductsBtn.setAttribute("aria-expanded", "false");
    mobileMenu.classList.add("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "false");

    const clean = raw.replace(/^#/, "") || "/";
    const [pathPart, queryPart] = clean.split("?");
    const params = new window.URLSearchParams(queryPart || "");
    const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;

    updateActiveNav(path);

    if (path === "/" || path === "/home") renderHome();
    else if (path === "/products") {
      // Clear stale filters when returning to bare #/products without query params
      if (!params.has("area") && !params.has("q")) {
        archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
      } else {
        archiveState.area = params.has("area") ? safeDecode(params.get("area") || "") : "";
        archiveState.q = params.has("q") ? safeDecode(params.get("q") || "") : "";
        archiveState.active = "";
        archiveState.form = "";
        archiveState.dose = "";
      }
      renderProductsArchive();
    } else if (path.startsWith("/products/")) renderSingleProduct(safeDecode(path.slice("/products/".length)));
    else if (path === "/about") renderAbout();
    else if (path === "/quality-rd") renderQualityRd();
    else if (path === "/news") renderNewsHub();
    else if (path.startsWith("/articles/")) renderArticleOrEvent("article", safeDecode(path.slice("/articles/".length)));
    else if (path.startsWith("/news/")) renderArticleOrEvent("event", safeDecode(path.slice("/news/".length)));
    else if (path === "/contact") renderContact();
    else if (path === "/adr") renderAdrPage();
    else renderNotFound();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* Wiring */
  megaProductsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = megaProductsPanel.classList.contains("hidden");
    megaProductsPanel.classList.toggle("hidden", !opening);
    megaProductsBtn.setAttribute("aria-expanded", String(opening));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mega-wrap")) {
      megaProductsPanel.classList.add("hidden");
      megaProductsBtn.setAttribute("aria-expanded", "false");
    }
  });
  mobileMenuBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("hidden") === false;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "fa" ? "en" : "fa";
    renderChrome();
    route(false);
  });
  headerSearchBtn.addEventListener("click", openQuickSearch);
  closeQuickSearch.addEventListener("click", closeQuickSearchOverlay);
  quickSearchOverlay.addEventListener("click", (e) => { if (e.target === quickSearchOverlay) closeQuickSearchOverlay(); });
  quickSearchInput.addEventListener("input", (e) => renderQuickResults(e.target.value));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeQuickSearchOverlay();
      megaProductsPanel.classList.add("hidden");
      megaProductsBtn.setAttribute("aria-expanded", "false");
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openQuickSearch(); }
    if (e.key === "Tab" && !quickSearchOverlay.classList.contains("hidden")) {
      const f = Array.from(quickSearchOverlay.querySelectorAll("a[href], button:not([disabled]), input"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("hashchange", () => route(true));

  renderChrome();
  route(false);
})();
