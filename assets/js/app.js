/* Darou Darman Pars (DDP) — Minimal Editorial Multi-Page Demo v3.0
 * Bilingual (FA/EN), RTL/LTR, zero external CDN dependency, zero hardcoded duplicate data.
 * Routes: #/ | #/products | #/products/{slug} | #/about | #/quality-rd | #/news | #/articles/{slug} | #/news/{slug} | #/contact | #/adr
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const STATIC = SITE.static_pages || {};
  const EN = window.DDP_EN || { meta: {}, areas: {}, areaDescs: {}, forms: {}, doseLabels: {}, classes: {}, products: {}, article: {}, event: {}, about: { intros: [], policy: [], mission: [], vision: [], timeline: [], depts: [] } };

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
      nav_rd: "کیفیت و R&D",
      nav_news: "اخبار",
      nav_contact: "تماس با ما",
      adr_short: "گزارش عوارض دارویی",
      search_pill: "جست‌وجوی دارو…",
      search_placeholder: "نام تجاری، ژنریک، ماده مؤثره یا دوز…",
      search_no_results: "دارویی با این عبارت یافت نشد.",
      search_view_all: "مشاهده همه نتایج در صفحه محصولات ←",
      hero_title_1: "داروهای تخصصی شیمیایی و گیاهی",
      hero_title_2: "با تکیه بر دانش، کیفیت و ایمنی بیمار",
      hero_lead: "دارو درمان پارس (زیرمجموعه گروه دارویی اوین)؛ همراه کادر درمان و بیماران در ۱۱ حوزه درمانی.",
      hero_cta_products: "محصولات",
      hero_cta_about: "درباره ما",
      about_kicker: "معرفی شرکت",
      about_home_title: "تعهد به دسترسی پایدار به داروهای تخصصی",
      about_home_p: "شرکت داروسازی دارو درمان پارس (DDP) با بیش از دو دهه فعالیت در صنعت داروی ایران، سبدی متشکل از ۳۸ داروی تخصصی شیمیایی و گیاهی را با تمرکز بر کنترل کیفیت و نیازهای بالینی عرضه می‌کند.",
      about_home_cta: "آشنایی بیشتر با DDP ←",
      stat_products: "داروی تخصصی",
      stat_areas: "حوزه درمانی",
      stat_years: "دهه سابقه فعالیت",
      stat_years_val: "۲+",
      band_kicker: "بانک دارویی DDP",
      band_title: "دسترسی سریع به ۳۸ داروی تخصصی",
      band_sub: "بر اساس نام تجاری، نام ژنریک، ماده مؤثره یا دوز جست‌وجو کنید.",
      band_btn: "مشاهده همه ۳۸ محصول",
      areas_kicker: "سبد دارویی بر اساس بیماری",
      areas_title: "۱۱ حوزه درمانی دارو درمان پارس",
      areas_sub: "با انتخاب هر حوزه درمانی، داروهای مرتبط را داخل کادر اسکرول کنید و برای مشخصات کامل روی هر محصول بزنید.",
      areas_view_full: "مشاهده صفحه این حوزه ←",
      areas_unit: "دارو",
      areas_scroll_hint: "برای مشاهده همه داروها اسکرول کنید",
      rd_kicker: "کیفیت و تحقیق و توسعه",
      rd_home_title: "کیفیت، از فرمولاسیون تا پایش ایمنی پس از عرضه",
      rd_home_p: "واحدهای کنترل کیفیت و تحقیق و توسعه در دارو درمان پارس بر آزمون‌های فیزیکوشیمیایی، مطالعات پایداری و مستندسازی علمی فرآورده‌ها تمرکز دارند تا اثربخشی و ایمنی هر دارو به‌صورت پیوسته پایش شود.",
      rd_home_cta: "مشاهده صفحه کیفیت و R&D ←",
      news_kicker: "رسانه و مجله علمی",
      news_title: "اخبار، رویدادها و مطالب علمی",
      news_all_cta: "مشاهده همه اخبار ←",
      read_more: "مطالعه کامل ←",
      journal_note_title: "نقش کنترل کیفیت و مطالعات پایداری در داروهای تخصصی",
      journal_note_cat: "یادداشت علمی",
      journal_note_date: "۱۴۰۴/۱۰/۲۲",
      journal_note_summary: "آشنایی کوتاه با آزمون‌های آنالیتیک، پایش پایداری و مستندسازی علمی در تضمین کیفیت داروهای شیمیایی و گیاهی.",
      footer_about: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین.",
      footer_links: "دسترسی سریع",
      footer_contact: "راه‌های ارتباطی",
      footer_safety: "ایمنی دارو",
      footer_safety_p: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را از طریق فرم یا سامانه‌های رسمی گزارش دهید.",
      footer_wa_label: "واتساپ:",
      pending_scientific: "در انتظار تأیید علمی",
      pending_mgmt: "نیازمند بازبینی مدیریت",
      mega_title: "حوزه‌های درمانی DDP",
      mega_all: "مشاهده همه ۳۸ محصول ←",
      products_title: "محصولات دارویی DDP",
      products_sub: "فهرست کامل ۳۸ داروی تخصصی شیمیایی و گیاهی در ۱۱ حوزه درمانی.",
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
      back_products: "← بازگشت به همه محصولات",
      lbl_generic: "نام ژنریک",
      lbl_active: "ماده مؤثره",
      lbl_area: "حوزه درمانی",
      lbl_class: "دسته دارویی",
      lbl_form: "شکل دارویی",
      lbl_dose: "دوز",
      lbl_review: "وضعیت تأیید علمی",
      lbl_summary: "خلاصه اطلاعات علمی",
      lbl_specs: "مشخصات فنی",
      lbl_safety: "اطلاعات ایمنی و فارماکوویژیلنس",
      lbl_safety_text: "اطلاعات اختصاصی هشدارها، تداخلات و موارد منع مصرف باید از بروشور رسمی محصول یا پزشک و داروساز استعلام شود.",
      lbl_downloads: "برگه راهنما",
      lbl_downloads_none: "فایل PDF بروشور این محصول هنوز بارگذاری نشده است.",
      lbl_inquiry_title: "درخواست اطلاعات علمی",
      lbl_adr_link: "ثبت گزارش عوارض جانبی",
      lbl_high_alert: "توجه: این فرآورده نیازمند پایش دقیق پزشک معالج و استناد به بروشور رسمی تجویز است.",
      form_demo_note: "نسخه دمو: اطلاعات این فرم ذخیره یا ارسال نمی‌شود. برای پیگیری واقعی با 021-88610479 تماس بگیرید.",
      form_name: "نام و نام خانوادگی",
      form_org: "نام سازمان / شرکت",
      form_phone: "شماره تماس",
      form_email: "ایمیل",
      form_msg: "شرح پیام / درخواست",
      form_submit: "ثبت آزمایشی (دمو)",
      form_sent_demo: "این نسخه نمایشی است؛ پیام شما ارسال نشد.",
      about_page_title: "درباره دارو درمان پارس",
      about_page_sub: "هویت، مأموریت، چشم‌انداز، تاریخچه و دپارتمان‌های تخصصی",
      about_policy: "خط‌مشی کیفیت",
      about_mission: "مأموریت ما",
      about_vision: "چشم‌انداز ما",
      about_timeline: "تاریخچه و نقاط عطف",
      about_depts: "دپارتمان‌های تخصصی",
      rd_page_title: "تحقیق و توسعه (R&D) و کنترل کیفیت",
      rd_page_sub: "تمرکز بر فرمولاسیون تخصصی، آزمون‌های تحلیلی، مطالعات پایداری و پایش ایمنی پس از عرضه.",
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
      adr_title: "ثبت گزارش عوارض ناخواسته دارویی (ADR)",
      adr_sub: "این فرم برای ارزیابی علمی ایمنی دارو در واحد فارماکوویژیلنس طراحی شده است. در موارد اورژانسی با اورژانس (۱۱۵) تماس بگیرید.",
      adr_official: "مسیرهای رسمی سازمان غذا و دارو:",
      adr_step_of: (n) => `مرحله ${fmtNum(n)} از ۴`,
      adr_steps: ["مشخصات گزارشگر", "مشخصات بیمار", "داروی مشکوک", "شرح عارضه و پیامد"],
      adr_prev: "مرحله قبل",
      adr_next: "مرحله بعد",
      adr_finish: "تأیید و ثبت آزمایشی",
      adr_first: "نام *",
      adr_last: "نام خانوادگی *",
      adr_role: "سمت / نسبت",
      adr_mobile: "شماره تماس *",
      adr_age: "سن بیمار *",
      adr_age_unit: "واحد سن",
      adr_gender: "جنسیت",
      adr_preg: "بارداری / شیردهی",
      adr_drug: "نام تجاری یا ژنریک دارو *",
      adr_dose_in: "دوز مصرفی",
      adr_route: "روش مصرف",
      adr_desc: "شرح کامل عارضه ناخواسته *",
      adr_serious: "جدی‌بودن عارضه *",
      adr_outcome: "پیامد فعلی",
      adr_choose: "انتخاب کنید",
      adr_consent: "تأیید می‌کنم این اطلاعات صرفاً جهت ارزیابی ایمنی دارو در واحد فارماکوویژیلنس به کار می‌رود.",
      adr_demo_done: "این پیش‌نمایش نمایشی است و هیچ اطلاعاتی ذخیره یا به سرور ارسال نشده است. برای ثبت واقعی از سامانه adr.ttac.ir یا تلفن ۱۹۰ استفاده کنید.",
      adr_unsaved: "اطلاعات واردشده در فرم گزارش عوارض ثبت نشده است. آیا از خروج اطمینان دارید؟",
      not_found_t: "صفحه یا محتوای مورد نظر پیدا نشد",
      not_found_b: "ممکن است آدرس تغییر کرده باشد. می‌توانید به صفحه اصلی یا فهرست محصولات بازگردید.",
      back_home: "بازگشت به صفحه اصلی"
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
      search_pill: "Search medicines…",
      search_placeholder: "Brand name, generic, active ingredient, or dose…",
      search_no_results: "No medicines matched your search.",
      search_view_all: "View all results in Products →",
      hero_title_1: "Specialty Chemical & Herbal Medicines",
      hero_title_2: "Driven by Science, Quality & Patient Safety",
      hero_lead: "Darou Darman Pars (Avin Darou Group) — supporting clinicians and patients across 11 therapeutic areas.",
      hero_cta_products: "Products",
      hero_cta_about: "About Us",
      about_kicker: "About DDP",
      about_home_title: "Committed to Reliable Access to Specialty Medicines",
      about_home_p: "With over two decades of presence in Iran's pharmaceutical sector, Darou Darman Pars (DDP) provides 38 specialty chemical and herbal medicines focused on quality control and clinical needs.",
      about_home_cta: "Learn more about DDP →",
      stat_products: "Specialty Medicines",
      stat_areas: "Therapeutic Areas",
      stat_years: "Decades of Experience",
      stat_years_val: "2+",
      band_kicker: "DDP Portfolio",
      band_title: "Quick Search Across 38 Specialty Medicines",
      band_sub: "Search by brand name, generic name, active ingredient, or strength.",
      band_btn: "View All 38 Products",
      areas_kicker: "Medicines by Condition",
      areas_title: "11 Therapeutic Areas",
      areas_sub: "Select any therapeutic area to scroll through its medicines and click any card for full scientific details.",
      areas_view_full: "Open full category →",
      areas_unit: "items",
      areas_scroll_hint: "Scroll to explore all medicines",
      rd_kicker: "Quality & R&D",
      rd_home_title: "Quality from Formulation to Post-Market Safety",
      rd_home_p: "DDP's Quality Control and R&D teams focus on physicochemical testing, stability studies, and scientific documentation to safeguard medicine efficacy and patient safety.",
      rd_home_cta: "Explore Quality & R&D →",
      news_kicker: "Media & Scientific Journal",
      news_title: "News, Events & Scientific Insights",
      news_all_cta: "View all news →",
      read_more: "Read full story →",
      journal_note_title: "Quality Control & Stability Studies in Specialty Medicines",
      journal_note_cat: "Scientific Note",
      journal_note_date: "2026-01-12",
      journal_note_summary: "A concise overview of analytical testing, stability monitoring, and scientific documentation behind chemical and herbal formulations.",
      footer_about: "Specialty chemical and herbal pharmaceutical company, subsidiary of Avin Darou Group.",
      footer_links: "Quick Links",
      footer_contact: "Contact Info",
      footer_safety: "Drug Safety",
      footer_safety_p: "Report any suspected adverse drug reaction via our reporting guide or official health authority channels.",
      footer_wa_label: "WhatsApp:",
      pending_scientific: "Pending Scientific Approval",
      pending_mgmt: "Pending Management Review",
      mega_title: "DDP Therapeutic Areas",
      mega_all: "View all 38 medicines →",
      products_title: "DDP Pharmaceutical Portfolio",
      products_sub: "Complete catalog of 38 specialty chemical and herbal medicines across 11 therapeutic areas.",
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
      back_products: "← Back to all products",
      lbl_generic: "Generic Name",
      lbl_active: "Active Ingredient",
      lbl_area: "Therapeutic Area",
      lbl_class: "Drug Class",
      lbl_form: "Dosage Form",
      lbl_dose: "Strength / Dose",
      lbl_review: "Scientific Review Status",
      lbl_summary: "Scientific Summary",
      lbl_specs: "Specifications",
      lbl_safety: "Safety & Pharmacovigilance",
      lbl_safety_text: "Specific warnings, contraindications, and interactions must be verified against the official prescribing leaflet or a healthcare professional.",
      lbl_downloads: "Leaflet / Documents",
      lbl_downloads_none: "Official PDF leaflet is not uploaded yet.",
      lbl_inquiry_title: "Scientific Information Request",
      lbl_adr_link: "Report Adverse Event",
      lbl_high_alert: "Note: This medicine requires close clinician monitoring and adherence to official prescribing information.",
      form_demo_note: "Demo mode: submissions are not saved or transmitted. For real inquiries call 021-88610479.",
      form_name: "Full Name",
      form_org: "Organization / Company",
      form_phone: "Phone Number",
      form_email: "Email",
      form_msg: "Message / Inquiry",
      form_submit: "Test Submit (Demo)",
      form_sent_demo: "Demo preview: your message was not sent.",
      about_page_title: "About Darou Darman Pars",
      about_page_sub: "Identity, mission, vision, milestones, and specialized departments",
      about_policy: "Quality Policy",
      about_mission: "Our Mission",
      about_vision: "Our Vision",
      about_timeline: "History & Milestones",
      about_depts: "Specialized Departments",
      rd_page_title: "Research & Development & Quality Control",
      rd_page_sub: "Specialized formulation, analytical testing, stability studies, and post-market safety monitoring.",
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
      adr_title: "Adverse Drug Reaction (ADR) Report",
      adr_sub: "Designed for pharmacovigilance safety evaluation. For emergencies call local emergency services (115).",
      adr_official: "Official Iran FDA channels:",
      adr_step_of: (n) => `Step ${n} of 4`,
      adr_steps: ["Reporter", "Patient", "Suspected Drug", "Event & Outcome"],
      adr_prev: "Previous",
      adr_next: "Next",
      adr_finish: "Confirm Demo Submission",
      adr_first: "First Name *",
      adr_last: "Last Name *",
      adr_role: "Role / Relationship",
      adr_mobile: "Phone Number *",
      adr_age: "Patient Age *",
      adr_age_unit: "Age Unit",
      adr_gender: "Gender",
      adr_preg: "Pregnancy / Lactation",
      adr_drug: "Brand or Generic Drug Name *",
      adr_dose_in: "Dose",
      adr_route: "Route of Administration",
      adr_desc: "Adverse Event Description *",
      adr_serious: "Seriousness *",
      adr_outcome: "Outcome",
      adr_choose: "Select…",
      adr_consent: "I confirm this information is submitted solely for pharmacovigilance safety evaluation.",
      adr_demo_done: "Demo preview only: no data was stored or transmitted. Use adr.ttac.ir or call 190 for official reporting.",
      adr_unsaved: "You have unsaved entries in the ADR form. Leave this page?",
      not_found_t: "Page or content not found",
      not_found_b: "The requested route may have moved. Return to the homepage or browse all products.",
      back_home: "Back to Home"
    }
  };

  const HIGH_ALERT_SLUGS = new Set(["متادون", "بوپرنورفین", "فلریتم", "کاردلا", "اپینکسا", "تاکسوکین", "زایولید", "ریلوکا"]);

  /* Minimal line-art SVG medical icons (Abidi-inspired clarity) */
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
  let adrState = { step: 1, dirty: false, done: false, data: {} };
  let lastRoute = "#/";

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
  const safeImgSrc = (u, fb) => {
    const s = String(u || "").trim();
    return /^(https?:|assets\/|\.\/assets\/|data:image\/svg\+xml)/i.test(s) ? s : fb;
  };
  const toFaDigits = (s) => String(s ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const fmtNum = (n) => (currentLang === "fa" ? toFaDigits(n) : String(n));
  const norm = (s) => String(s ?? "")
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/ي/g, "ی").replace(/ك/g, "ک")
    .replace(/[\u200c\u200f\u064b-\u065f\u0640/\-_+(),®]/g, " ")
    .toLowerCase().replace(/\s+/g, " ").trim();

  function fallbackSvg(label) {
    const short = String(label || "DDP").slice(0, 14);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210"><rect width="280" height="210" fill="#F4F7FA"/><rect x="98" y="48" width="84" height="84" rx="22" fill="#EBF2FF"/><path d="M140 72v36M122 90h36" stroke="#0052CC" stroke-width="5" stroke-linecap="round"/><text x="140" y="164" text-anchor="middle" fill="#0A2540" font-family="sans-serif" font-size="14" font-weight="700">${esc(short)}</text></svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function whatsappSvg(cls = "w-5 h-5") {
    return `<svg class="${cls} shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4C9.4 4 4 9.2 4 15.7c0 2.3.7 4.4 1.9 6.2L4.2 28l6.4-1.7c1.6.9 3.5 1.3 5.4 1.3 6.6 0 12-5.2 12-11.7C28 9.2 22.6 4 16 4z" fill="#25D366" stroke="#FFFFFF" stroke-width="1.5"/><path d="M21.9 19.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5-.1-.1-.6-1.6-.9-2.1-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z" fill="#FFFFFF"/></svg>`;
  }

  /* Product Accessors (Localized) */
  const splitVals = (v) => String(v || "").split("|").map((x) => x.trim()).filter(Boolean);
  const pEn = (p) => EN.products[p.slug] || {};
  const pName = (p) => (currentLang === "en" && pEn(p).name) ? pEn(p).name : p.name;
  const pAreaLabel = (fa) => (currentLang === "en" ? (EN.areas[fa] || fa) : fa);
  const pAreaList = (p) => splitVals(p.acf_fields?.therapeutic_area);
  const pGeneric = (p) => {
    const raw = p.acf_fields?.generic_name;
    if (!raw || raw === MISSING_RAW) return t("pending_scientific");
    return (currentLang === "en" && pEn(p).generic) ? pEn(p).generic : raw;
  };
  const pActive = (p) => {
    const raw = p.acf_fields?.active_ingredient;
    if (!raw || raw === MISSING_RAW) return t("pending_scientific");
    return (currentLang === "en" && pEn(p).active) ? pEn(p).active : raw;
  };
  const pForm = (p) => {
    const raw = p.acf_fields?.dosage_form;
    if (!raw || raw === MISSING_RAW) return t("pending_scientific");
    return (currentLang === "en" ? (EN.forms[raw] || raw) : raw);
  };
  const pClass = (p) => {
    const raw = p.drug_class || "";
    if (!raw) return "—";
    return (currentLang === "en" ? (EN.classes[raw] || raw) : raw);
  };
  const pDoseRaw = (p) => {
    const raw = p.acf_fields?.dosage;
    if (!raw || raw === MISSING_RAW) return "";
    return raw;
  };
  const pDoseShort = (p) => {
    const parts = splitVals(pDoseRaw(p));
    if (!parts.length) return t("pending_scientific");
    let first = parts[0];
    if (currentLang === "en") first = first.replace("قرص", "Tablet").replace("شربت", "Syrup");
    return parts.length > 1
      ? (currentLang === "fa" ? `${first} (${toFaDigits(parts.length)} دوز)` : `${first} (${parts.length} doses)`)
      : first;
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

  /* Minimal CinnaGen-inspired Product Card (#F4F7FA frame + Brand / Generic / Dose ONLY) */
  function renderProductCard(p) {
    const nm = pName(p);
    const gen = pGeneric(p);
    const dose = pDoseShort(p);
    const fb = fallbackSvg(nm);
    const imgSrc = safeImgSrc(p.featured_image, fb);
    const genCls = /^[A-Za-z]/.test(gen) ? "font-latin" : "";
    const isPending = p.needs_scientific_review;
    return `
      <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-product-card group">
        <div class="ddp-product-thumb">
          <img src="${esc(imgSrc)}" data-fb="${esc(fb)}" alt="${esc(nm)}" width="280" height="210" loading="lazy" />
          ${isPending ? `<span class="ddp-review-dot">${esc(t("pending_scientific"))}</span>` : ""}
        </div>
        <div class="pt-3 px-0.5 space-y-0.5 min-w-0">
          <div class="text-[15px] font-bold text-[#0A2540] group-hover:text-[#0052CC] transition-colors truncate">${esc(nm)}</div>
          <div class="text-xs text-[#475569] truncate ${genCls}">${esc(gen)}</div>
          <div class="text-[12px] font-semibold ${dose === t("pending_scientific") ? "text-[#92400E]" : "text-[#0F766E]"} pt-0.5 truncate">${dose === t("pending_scientific") ? esc(dose) : `<bdi dir="ltr" class="font-latin">${esc(splitVals(pDoseRaw(p))[0].replace(currentLang === "en" ? "قرص" : "__NO__", "Tablet").replace(currentLang === "en" ? "شربت" : "__NO__", "Syrup"))}</bdi>${splitVals(pDoseRaw(p)).length > 1 ? ` <span class="text-[#475569] font-normal">(${esc(fmtNum(splitVals(pDoseRaw(p)).length))} ${currentLang === "fa" ? "دوز" : "doses"})</span>` : ""}`}</div>
        </div>
      </a>`;
  }

  /* Unified News/Journal Data (3 Distinct Real/Editorial Items) */
  function getNewsItems() {
    const items = [];
    const realEv = NEWS_EVENTS.find((e) => e.slug === "کنگره-قلب-عروق");
    if (realEv) {
      items.push({
        id: "ev-" + realEv.slug,
        type: "event",
        date: currentLang === "fa" ? "۱۴۰۴/۱۱/۲۸" : "2026-02-17",
        cat: currentLang === "fa" ? "رویداد و کنگره" : "Congress & Event",
        title: currentLang === "en" ? (EN.event.title || realEv.title) : realEv.title,
        summary: currentLang === "en" ? (EN.event.summary || realEv.summary) : realEv.summary,
        img: "assets/img/congress-cardio-25.jpg",
        href: `#/news/${encodeURIComponent(realEv.slug)}`
      });
    }
    const realArt = ARTICLES[0];
    if (realArt) {
      items.push({
        id: "art-" + realArt.slug,
        type: "article",
        date: currentLang === "fa" ? "۱۴۰۴/۰۸/۱۴" : "2025-11-05",
        cat: currentLang === "fa" ? "مجله علمی" : "Scientific Journal",
        title: currentLang === "en" ? (EN.article.title || realArt.title) : realArt.title,
        summary: currentLang === "en" ? (EN.article.summary || realArt.summary) : realArt.summary,
        img: "assets/img/article-diabetes-ckd.jpg",
        href: `#/articles/${encodeURIComponent(realArt.slug)}`
      });
    }
    items.push({
      id: "note-qc",
      type: "article",
      date: t("journal_note_date"),
      cat: t("journal_note_cat"),
      title: t("journal_note_title"),
      summary: t("journal_note_summary"),
      img: "assets/img/news-medical-research.jpg",
      href: "#/quality-rd"
    });
    return items;
  }

  /* Header, Mega Menu & Footer */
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

    // Mega menu (11 therapeutic areas)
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

    // Footer
    const waNum = "09042804953";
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
            <li><a href="${esc(safeUrl(META.phone_href))}" class="hover:text-white transition-colors font-latin"><bdi dir="ltr">${esc(META.phone_display || "021-88610479")}</bdi></a></li>
            <li><a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 hover:text-white transition-colors">${whatsappSvg("w-5 h-5")}<span>${esc(t("footer_wa_label"))} <bdi class="font-latin" dir="ltr">${esc(waNum)}</bdi></span></a></li>
            <li><a href="mailto:${esc(META.email || "info@ddp-group.com")}" class="hover:text-white transition-colors font-latin"><bdi dir="ltr">${esc(META.email || "info@ddp-group.com")}</bdi></a></li>
            <li class="text-xs text-slate-300 leading-6">${esc(addr)}</li>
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

  /* ============================================================
     ROUTE 1: Clean Home (#/) — Target ~4,000–4,500px Desktop
     ============================================================ */
  function renderHome() {
    document.title = t("site_title");
    if (metaDesc) metaDesc.setAttribute("content", currentLang === "fa" ? META.home_meta_description : EN.meta.home_meta_description);

    const activeAreaProducts = productsByArea(selectedHomeArea);
    const newsItems = getNewsItems();

    appRoot.innerHTML = `
      <!-- 1. Hero (Full-Bleed Natural Photo, 2 Buttons Only) -->
      <section class="ddp-hero">
        <img src="assets/img/hero-pharma-team.jpg" alt="${esc(t("site_title"))}" width="1600" height="900" class="ddp-hero-media" />
        <div class="ddp-hero-scrim" aria-hidden="true"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 relative z-10">
          <div class="max-w-2xl space-y-5 text-white">
            <h1 class="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.38] sm:leading-[1.32] tracking-tight">
              <span class="block">${esc(t("hero_title_1"))}</span>
              <span class="block text-[#BFDBFE] mt-1">${esc(t("hero_title_2"))}</span>
            </h1>
            <p class="text-sm sm:text-base lg:text-lg text-slate-100 leading-8 max-w-xl">${esc(t("hero_lead"))}</p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a href="#/products" class="ddp-btn-primary">${esc(t("hero_cta_products"))}</a>
              <a href="#/about" class="ddp-btn-ghost-light">${esc(t("hero_cta_about"))}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Short Brand Intro + 3 Real Numbers (Clean, No Box Clutter) -->
      <section class="py-14 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="text-xs font-bold text-[#0052CC]">${esc(t("about_kicker"))}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(t("about_home_title"))}</h2>
            <p class="text-sm sm:text-[15px] text-[#475569] leading-8">${esc(t("about_home_p"))}</p>
            <div class="grid grid-cols-3 gap-4 pt-5 border-t border-[#E7E9ED]">
              <div>
                <div class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(fmtNum(PRODUCTS.length))}</div>
                <div class="text-xs text-[#475569] mt-1">${esc(t("stat_products"))}</div>
              </div>
              <div class="border-s border-[#E7E9ED] ps-4">
                <div class="text-2xl sm:text-3xl font-extrabold text-[#0052CC]">${esc(fmtNum(AREA_ORDER.length))}</div>
                <div class="text-xs text-[#475569] mt-1">${esc(t("stat_areas"))}</div>
              </div>
              <div class="border-s border-[#E7E9ED] ps-4">
                <div class="text-2xl sm:text-3xl font-extrabold text-[#0F766E]">${esc(t("stat_years_val"))}</div>
                <div class="text-xs text-[#475569] mt-1">${esc(t("stat_years"))}</div>
              </div>
            </div>
            <div class="pt-1">
              <a href="#/about" class="text-sm font-bold text-[#0052CC] hover:underline">${esc(t("about_home_cta"))}</a>
            </div>
          </div>
          <div class="lg:col-span-6">
            <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] bg-[#F4F7FA] aspect-[4/3]">
              <img src="assets/img/about-qc-brand.jpg" alt="${esc(t("about_home_title"))}" width="1200" height="900" class="w-full h-full object-cover" />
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
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span class="text-xs font-bold text-[#0052CC]">${esc(t("areas_kicker"))}</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">${esc(t("areas_title"))}</h2>
              <p class="text-sm text-[#475569] mt-1.5 max-w-2xl">${esc(t("areas_sub"))}</p>
            </div>
          </div>

          <!-- Mobile Horizontal Snap Tabs -->
          <div class="lg:hidden ddp-area-tabs-mobile" role="tablist" aria-label="${esc(t("areas_title"))}">
            ${AREA_ORDER.map((area) => `
              <button type="button" role="tab" aria-selected="${area === selectedHomeArea}" data-home-area="${esc(area)}" class="ddp-chip ${area === selectedHomeArea ? "is-active" : ""}">
                <span>${esc(pAreaLabel(area))}</span>
                <span class="ddp-chip-num">${esc(fmtNum(productsByArea(area).length))}</span>
              </button>`).join("")}
          </div>

          <div class="grid lg:grid-cols-12 gap-6 items-start">
            <!-- Desktop Vertical List (Right in RTL) -->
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

            <!-- Scrolling Medicine Frame (Left in RTL; Horizontal Snap Carousel on Mobile) -->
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

      <!-- 5. Quality & R&D Teaser (Reversed 2-Col Editorial) -->
      <section class="py-14 sm:py-20 bg-[#F4F7FA] border-y border-[#E7E9ED]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div class="lg:col-span-6 order-2 lg:order-1">
            <figure class="rounded-2xl overflow-hidden border border-[#E7E9ED] bg-white aspect-[4/3]">
              <img src="assets/img/rd-glassware.jpg" alt="${esc(t("rd_home_title"))}" width="1200" height="900" class="w-full h-full object-cover" />
            </figure>
          </div>
          <div class="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span class="text-xs font-bold text-[#0F766E]">${esc(t("rd_kicker"))}</span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.4]">${esc(t("rd_home_title"))}</h2>
            <p class="text-sm sm:text-[15px] text-[#475569] leading-8">${esc(t("rd_home_p"))}</p>
            <div class="pt-1">
              <a href="#/quality-rd" class="ddp-btn-outline">${esc(t("rd_home_cta"))}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. News & Scientific Journal (3 Cards with Real/Editorial Photos & Date Badges) -->
      <section class="py-14 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span class="text-xs font-bold text-[#0052CC]">${esc(t("news_kicker"))}</span>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">${esc(t("news_title"))}</h2>
            </div>
            <a href="#/news" class="text-sm font-bold text-[#0052CC] hover:underline whitespace-nowrap">${esc(t("news_all_cta"))}</a>
          </div>
          <div class="grid md:grid-cols-3 gap-6">
            ${newsItems.map((n) => `
              <a href="${esc(n.href)}" class="ddp-news-card group">
                <div class="relative aspect-[16/9] bg-[#F4F7FA] overflow-hidden">
                  <img src="${esc(n.img)}" alt="${esc(n.title)}" width="1280" height="720" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                  <span class="ddp-date-badge">${esc(n.date)}</span>
                </div>
                <div class="p-5 flex flex-col flex-1 gap-2">
                  <span class="text-[11px] font-bold text-[#0052CC]">${esc(n.cat)}</span>
                  <h3 class="font-bold text-base text-[#0A2540] leading-snug group-hover:text-[#0052CC] transition-colors">${esc(n.title)}</h3>
                  <p class="text-xs text-[#475569] leading-6 line-clamp-2 flex-1">${esc(n.summary)}</p>
                  <span class="text-xs font-bold text-[#0052CC] pt-2">${esc(t("read_more"))}</span>
                </div>
              </a>`).join("")}
          </div>
        </div>
      </section>`;

    bindImageFallbacks(appRoot);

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
     ROUTE 2: Products Archive (#/products) — CinnaGen-inspired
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

    appRoot.innerHTML = `
      <section class="bg-[#F4F7FA] border-b border-[#E7E9ED] py-10 sm:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(t("products_title"))}</h1>
              <p class="text-sm text-[#475569] mt-1.5">${esc(t("products_sub"))}</p>
            </div>
            <!-- CinnaGen-inspired Display Mode Tabs -->
            <div class="inline-flex items-center p-1 rounded-full bg-white border border-[#E7E9ED] self-start">
              ${[["categories", t("tab_categories")], ["az", t("tab_az")], ["latest", t("tab_latest")]].map(([m, lbl]) => `
                <button type="button" data-mode="${m}" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${archiveState.mode === m ? "bg-[#0052CC] text-white" : "text-[#475569] hover:text-[#0A2540]"}">${esc(lbl)}</button>`).join("")}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <input id="archSearch" type="search" maxlength="100" value="${esc(archiveState.q)}" placeholder="${esc(t("search_placeholder"))}" class="ddp-input flex-1 max-w-xl rounded-full px-5 py-2.5" />
            <button id="toggleMoreFilters" type="button" class="ddp-btn-outline px-4 py-2 text-xs shrink-0">${esc(t("filter_more"))}</button>
            <button id="archResetBtn" type="button" class="text-xs font-bold text-[#0052CC] hover:underline px-2 shrink-0">${esc(t("filter_reset"))}</button>
          </div>

          <div id="moreFiltersBar" class="${archiveState.showMore ? "" : "hidden"} grid sm:grid-cols-3 gap-3 pt-1">
            <select id="archActive" class="ddp-select" aria-label="${esc(t("filter_active"))}">
              <option value="">${esc(t("filter_active"))}: ${esc(t("filter_all"))}</option>
              ${actives.map((v) => `<option value="${esc(v)}" ${archiveState.active === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
            </select>
            <select id="archForm" class="ddp-select" aria-label="${esc(t("filter_form"))}">
              <option value="">${esc(t("filter_form"))}: ${esc(t("filter_all"))}</option>
              ${forms.map((v) => `<option value="${esc(v)}" ${archiveState.form === v ? "selected" : ""}>${esc(currentLang === "en" ? (EN.forms[v] || v) : v)}</option>`).join("")}
            </select>
            <select id="archDose" class="ddp-select" aria-label="${esc(t("filter_dose"))}">
              <option value="">${esc(t("filter_dose"))}: ${esc(t("filter_all"))}</option>
              ${doses.map((v) => `<option value="${esc(v)}" ${archiveState.dose === v ? "selected" : ""}>${esc(v)}</option>`).join("")}
            </select>
          </div>

          <!-- Pill Chips Bar -->
          <div class="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="${esc(t("areas_title"))}">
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

      <section class="py-10 sm:py-14 bg-white">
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
        mount.innerHTML = `<div class="rounded-2xl border border-dashed border-[#CBD5E1] py-16 text-center text-sm text-[#475569]">${esc(t("search_no_results"))}</div>`;
        return;
      }

      if (archiveState.mode === "categories" && !archiveState.area && !nq) {
        mount.innerHTML = AREA_ORDER.map((area) => {
          const list = filtered.filter((p) => pAreaList(p).includes(area));
          if (!list.length) return "";
          return `<div class="mb-12">
            <div class="flex items-center justify-between border-b border-[#E7E9ED] pb-2.5 mb-5">
              <h2 class="text-lg font-extrabold text-[#0A2540]">${esc(pAreaLabel(area))}</h2>
              <span class="text-xs font-bold text-[#0052CC]">${esc(fmtNum(list.length))} ${esc(t("areas_unit"))}</span>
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

    document.getElementById("archSearch").addEventListener("input", (e) => { archiveState.q = e.target.value; updateGrid(); });
    document.getElementById("toggleMoreFilters").addEventListener("click", () => {
      archiveState.showMore = !archiveState.showMore;
      document.getElementById("moreFiltersBar").classList.toggle("hidden", !archiveState.showMore);
    });
    document.getElementById("archActive").addEventListener("change", (e) => { archiveState.active = e.target.value; updateGrid(); });
    document.getElementById("archForm").addEventListener("change", (e) => { archiveState.form = e.target.value; updateGrid(); });
    document.getElementById("archDose").addEventListener("change", (e) => { archiveState.dose = e.target.value; updateGrid(); });
    document.getElementById("archResetBtn").addEventListener("click", () => {
      archiveState = { area: "", q: "", mode: "categories", active: "", form: "", dose: "", showMore: false };
      renderProductsArchive();
    });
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
     ROUTE 3: Single Product (#/products/{slug})
     ============================================================ */
  function renderSingleProduct(slug) {
    const p = PRODUCTS.find((x) => x.slug === slug);
    if (!p) return renderNotFound();

    const nm = pName(p);
    const gen = pGeneric(p);
    const act = pActive(p);
    const form = pForm(p);
    const dose = pDoseRaw(p) ? splitVals(pDoseRaw(p)).join(" | ") : t("pending_scientific");
    const fb = fallbackSvg(nm);
    document.title = `${nm} — DDP`;
    if (metaDesc) metaDesc.setAttribute("content", `${nm} (${act}) — ${pSummary(p).slice(0, 140)}`);

    const reviewRow = p.needs_scientific_review
      ? `<tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold w-44">${esc(t("lbl_review"))}</th><td class="px-4 py-3 bg-[#FFFBEB] text-[#92400E] font-bold">${esc(t("pending_scientific"))}</td></tr>`
      : "";

    appRoot.innerHTML = `
      <section class="py-10 sm:py-14 bg-[#F4F7FA] border-b border-[#E7E9ED]">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <a href="#/products" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("back_products"))}</a>
          <div class="bg-white border border-[#E7E9ED] rounded-2xl p-6 sm:p-8 grid md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-5 aspect-[4/3] rounded-xl bg-[#F4F7FA] border border-[#E7E9ED] p-6 flex items-center justify-center">
              <img src="${esc(safeImgSrc(p.featured_image, fb))}" data-fb="${esc(fb)}" alt="${esc(nm)}" class="max-w-full max-h-full object-contain" />
            </div>
            <div class="md:col-span-7 space-y-4">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold px-3 py-1 rounded-full bg-[#EEF4FF] text-[#0052CC]">${esc(pAreaList(p).map(pAreaLabel).join(" | "))}</span>
                ${p.needs_scientific_review ? `<span class="text-xs font-bold px-3 py-1 rounded-full bg-[#FFFBEB] text-[#92400E] border border-[#FCD34D]">${esc(t("pending_scientific"))}</span>` : ""}
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(nm)}</h1>
              <p class="text-sm text-[#475569] ${/^[A-Za-z]/.test(act) ? "font-latin" : ""}">${esc(gen !== t("pending_scientific") ? `${gen} — ${act}` : act)}</p>
              <div class="pt-2">
                <h2 class="text-sm font-bold text-[#0A2540] mb-1.5">${esc(t("lbl_summary"))}</h2>
                <p class="text-sm text-[#334155] leading-8">${esc(pSummary(p))}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="py-10 sm:py-14 bg-white">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <h2 class="text-lg font-extrabold text-[#0A2540] mb-3">${esc(t("lbl_specs"))}</h2>
            <div class="border border-[#E7E9ED] rounded-xl overflow-x-auto">
              <table class="w-full text-sm">
                <tbody class="divide-y divide-[#E7E9ED]">
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold w-44">${esc(t("lbl_generic"))}</th><td class="px-4 py-3">${esc(gen)}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold">${esc(t("lbl_active"))}</th><td class="px-4 py-3 font-latin">${esc(act)}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold">${esc(t("lbl_class"))}</th><td class="px-4 py-3">${esc(pClass(p))}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold">${esc(t("lbl_form"))}</th><td class="px-4 py-3">${esc(form)}</td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold">${esc(t("lbl_dose"))}</th><td class="px-4 py-3 ${pDoseRaw(p) ? "font-latin" : "text-[#92400E] font-bold"}"><bdi dir="${pDoseRaw(p) ? "ltr" : "auto"}">${esc(dose)}</bdi></td></tr>
                  <tr><th class="bg-[#F4F7FA] text-start px-4 py-3 text-[#475569] font-semibold">${esc(t("lbl_downloads"))}</th><td class="px-4 py-3 text-[#475569]">${esc(t("lbl_downloads_none"))}</td></tr>
                  ${reviewRow}
                </tbody>
              </table>
            </div>
          </div>

          <div class="ddp-safety-box p-5 space-y-3">
            <h2 class="text-sm font-extrabold text-[#B91C1C]">${esc(t("lbl_safety"))}</h2>
            <p class="text-sm text-[#7F1D1D] leading-7">${esc(t("lbl_safety_text"))}</p>
            ${HIGH_ALERT_SLUGS.has(p.slug) ? `<p class="text-xs font-bold text-[#991B1B] bg-white border border-[#FECACA] rounded-lg p-3">${esc(t("lbl_high_alert"))}</p>` : ""}
            <a href="#/adr" class="ddp-btn-safety">${esc(t("lbl_adr_link"))}</a>
          </div>

          <div class="border border-[#E7E9ED] rounded-2xl p-6 bg-[#F4F7FA] space-y-4">
            <h2 class="text-base font-extrabold text-[#0A2540]">${esc(t("lbl_inquiry_title"))}</h2>
            <p class="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg p-3">${esc(t("form_demo_note"))}</p>
            <form id="singleInquiryForm" class="space-y-3">
              <div class="grid sm:grid-cols-2 gap-3">
                <input name="full_name" required maxlength="100" class="ddp-input" placeholder="${esc(t("form_name"))}" />
                <input name="email" type="email" required maxlength="120" class="ddp-input font-latin" placeholder="${esc(t("form_email"))}" />
              </div>
              <textarea name="message" rows="3" required maxlength="1000" class="ddp-input" placeholder="${esc(t("form_msg"))}"></textarea>
              <button type="submit" class="ddp-btn-primary">${esc(t("form_submit"))}</button>
              <div id="singleInqFb" class="hidden text-xs font-bold text-[#92400E]"></div>
            </form>
          </div>
        </div>
      </section>`;

    bindImageFallbacks(appRoot);
    document.getElementById("singleInquiryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fbEl = document.getElementById("singleInqFb");
      fbEl.textContent = t("form_sent_demo");
      fbEl.classList.remove("hidden");
    });
  }

  /* ============================================================
     ROUTE 4: About & History (#/about)
     ============================================================ */
  function renderAbout() {
    document.title = `${t("about_page_title")} — DDP`;
    const ab = STATIC.about || {};
    const intros = currentLang === "en" ? (EN.about.intros || []) : (ab.intro_paragraphs || []);
    const policyArr = currentLang === "en"
      ? (EN.about.policy || [])
      : [].concat(ab.policy?.intro || [], ab.policy?.bullets || []);
    const missionArr = currentLang === "en"
      ? (EN.about.mission || [])
      : (ab.mission?.paragraphs || []);
    const visionArr = currentLang === "en"
      ? (EN.about.vision || [])
      : (ab.vision?.paragraphs || []);
    const timeline = ab.timeline || [];
    const depts = ab.departments || [];

    appRoot.innerHTML = `
      <section class="relative bg-[#0A2540] text-white overflow-hidden">
        <img src="assets/img/about-qc-brand.jpg" alt="${esc(t("about_page_title"))}" class="w-full h-[300px] sm:h-[360px] object-cover opacity-35" />
        <div class="absolute inset-0 flex items-center">
          <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-2">
            <h1 class="text-3xl sm:text-4xl font-extrabold">${esc(t("about_page_title"))}</h1>
            <p class="text-sm sm:text-base text-slate-200 max-w-2xl">${esc(t("about_page_sub"))}</p>
          </div>
        </div>
      </section>

      <section class="py-14 bg-white border-b border-[#E7E9ED]">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="space-y-4 text-sm sm:text-base text-[#334155] leading-8">
            ${intros.slice(0, 3).map((x) => `<p>${esc(x)}</p>`).join("")}
          </div>
          <div class="grid md:grid-cols-3 gap-5 pt-2">
            <div class="rounded-2xl border border-[#E7E9ED] bg-[#F4F7FA] p-6 space-y-2">
              <h2 class="font-extrabold text-[#0A2540] text-base">${esc(t("about_mission"))}</h2>
              <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(missionArr.join(" ") || "—")}</p>
            </div>
            <div class="rounded-2xl border border-[#E7E9ED] bg-[#F4F7FA] p-6 space-y-2">
              <h2 class="font-extrabold text-[#0A2540] text-base">${esc(t("about_vision"))}</h2>
              <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(visionArr.join(" ") || "—")}</p>
            </div>
            <div class="rounded-2xl border border-[#E7E9ED] bg-[#F4F7FA] p-6 space-y-2">
              <h2 class="font-extrabold text-[#0A2540] text-base">${esc(t("about_policy"))}</h2>
              <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(policyArr.slice(0, 3).join(" ") || "—")}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-14 bg-[#F4F7FA] border-b border-[#E7E9ED]">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 class="text-2xl font-extrabold text-[#0A2540]">${esc(t("about_timeline"))}</h2>
          <div class="space-y-3">
            ${timeline.map((it, idx) => {
              const enIt = (EN.about.timeline || [])[idx] || {};
              const txt = currentLang === "en" ? (enIt.text || it.text) : it.text;
              const yr = currentLang === "en" ? (enIt.year || it.year) : it.year;
              return `<div class="rounded-xl border ${it.needs_management_review ? "border-[#FCD34D] bg-[#FFFBEB]" : "border-[#E7E9ED] bg-white"} p-5 flex flex-col sm:flex-row gap-3 sm:gap-6 items-start">
                <span class="px-3 py-1 rounded-full bg-[#0A2540] text-white text-xs font-bold shrink-0">${esc(yr)}</span>
                <div class="space-y-1.5 min-w-0">
                  ${it.needs_management_review ? `<span class="inline-block text-[11px] font-bold text-[#92400E] bg-white border border-[#FCD34D] px-2.5 py-0.5 rounded-full">${esc(t("pending_mgmt"))}</span>` : ""}
                  <p class="text-sm text-[#334155] leading-7">${esc(txt)}</p>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>
      </section>

      <section class="py-14 bg-white">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 class="text-2xl font-extrabold text-[#0A2540]">${esc(t("about_depts"))}</h2>
          <div class="grid sm:grid-cols-2 gap-4">
            ${depts.map((d, idx) => {
              const enD = (EN.about.depts || [])[idx] || {};
              const title = currentLang === "en" ? (enD.name || enD.title || d.name || d.title || "") : (d.name || d.title || "");
              const body = currentLang === "en" ? (enD.description || enD.body || d.description || d.body || "") : (d.description || d.body || "");
              return `<div class="rounded-2xl border ${d.needs_management_review ? "border-[#FCD34D] bg-[#FFFBEB]" : "border-[#E7E9ED] bg-[#F4F7FA]"} p-5 space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="font-bold text-[#0A2540]">${esc(title)}</h3>
                  ${d.needs_management_review ? `<span class="text-[11px] font-bold text-[#92400E]">${esc(t("pending_mgmt"))}</span>` : ""}
                </div>
                <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(body)}</p>
              </div>`;
            }).join("")}
          </div>
        </div>
      </section>`;
  }

  /* ============================================================
     ROUTE 5: Quality & R&D (#/quality-rd)
     ============================================================ */
  function renderQualityRd() {
    document.title = `${t("rd_page_title")} — DDP`;
    const blocks = currentLang === "fa" ? [
      { img: "assets/img/rd-glassware.jpg", tag: "تحقیق و توسعه", title: "فرمولاسیون تخصصی و انتقال فناوری", body: "طراحی و بهینه‌سازی اشکال دارویی روکش‌دار، دولایه، پیوسته‌رهش، بازشونده در دهان و فرآورده‌های گیاهی با تکیه بر داده‌های علمی و مستندسازی دقیق." },
      { img: "assets/img/placeholder-lab-qc.jpg", tag: "کنترل کیفیت (QC)", title: "آزمون‌های تحلیلی و تضمین کیفیت", body: "اجرای آزمون‌های فیزیکوشیمیایی، میکروبی و آنالیز دستگاهی مواد اولیه و محصول نهایی در تمام مراحل تولید و پیش از آزادسازی." },
      { img: "assets/img/placeholder-stability-study.jpg", tag: "مطالعات پایداری", title: "پایش پیوسته پایداری و ایمنی", body: "نگهداری و پایش نمونه‌ها در شرایط کنترل‌شده دمایی و رطوبتی جهت تضمین حفظ کیفیت و اثربخشی دارو تا پایان عمر قفسه‌ای." }
    ] : [
      { img: "assets/img/rd-glassware.jpg", tag: "R&D", title: "Specialized Formulation & Tech Transfer", body: "Development and optimization of film-coated, bilayer, extended-release, ODT, and herbal dosage forms guided by scientific documentation." },
      { img: "assets/img/placeholder-lab-qc.jpg", tag: "Quality Control", title: "Analytical Testing & Quality Assurance", body: "Physicochemical, microbiological, and instrumental testing of raw materials and finished products prior to batch release." },
      { img: "assets/img/placeholder-stability-study.jpg", tag: "Stability", title: "Ongoing Stability & Safety Monitoring", body: "Controlled temperature and humidity testing ensuring consistent potency, safety, and efficacy across shelf life." }
    ];

    appRoot.innerHTML = `
      <section class="bg-[#0A2540] text-white py-14 sm:py-16">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 class="text-3xl sm:text-4xl font-extrabold">${esc(t("rd_page_title"))}</h1>
          <p class="text-sm sm:text-base text-slate-200 max-w-2xl leading-7">${esc(t("rd_page_sub"))}</p>
        </div>
      </section>
      <section class="py-14 bg-white">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          ${blocks.map((b, i) => `
            <div class="grid md:grid-cols-12 gap-8 items-center">
              <div class="md:col-span-6 ${i % 2 === 1 ? "md:order-2" : ""}">
                <img src="${esc(b.img)}" alt="${esc(b.title)}" class="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E7E9ED]" />
              </div>
              <div class="md:col-span-6 space-y-3 ${i % 2 === 1 ? "md:order-1" : ""}">
                <span class="text-xs font-bold text-[#0F766E]">${esc(b.tag)}</span>
                <h2 class="text-2xl font-extrabold text-[#0A2540]">${esc(b.title)}</h2>
                <p class="text-sm text-[#475569] leading-8">${esc(b.body)}</p>
              </div>
            </div>`).join("")}
          <div class="ddp-safety-box p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 class="text-base font-extrabold text-[#B91C1C]">${esc(t("footer_safety"))}</h2>
              <p class="text-sm text-[#7F1D1D] mt-1">${esc(t("footer_safety_p"))}</p>
            </div>
            <a href="#/adr" class="ddp-btn-safety shrink-0">${esc(t("adr_short"))}</a>
          </div>
        </div>
      </section>`;
  }

  /* ============================================================
     ROUTE 6: News Hub (#/news) + Readers (#/articles/{slug}, #/news/{slug})
     ============================================================ */
  function renderNewsHub() {
    document.title = `${t("news_page_title")} — DDP`;
    const all = getNewsItems();
    const list = newsFilter === "all" ? all : all.filter((x) => x.type === newsFilter);

    appRoot.innerHTML = `
      <section class="bg-[#F4F7FA] border-b border-[#E7E9ED] py-10 sm:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 class="text-3xl font-extrabold text-[#0A2540]">${esc(t("news_page_title"))}</h1>
          <p class="text-sm text-[#475569]">${esc(t("news_page_sub"))}</p>
          <div class="flex flex-wrap gap-2 pt-2">
            ${[["all", t("news_filter_all")], ["event", t("news_filter_events")], ["article", t("news_filter_articles")]].map(([k, lbl]) => `
              <button type="button" data-nfilter="${k}" class="ddp-chip ${newsFilter === k ? "is-active" : ""}">${esc(lbl)}</button>`).join("")}
          </div>
        </div>
      </section>
      <section class="py-12 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          ${list.map((n) => `
            <a href="${esc(n.href)}" class="ddp-news-card group">
              <div class="relative aspect-[16/9] bg-[#F4F7FA] overflow-hidden">
                <img src="${esc(n.img)}" alt="${esc(n.title)}" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                <span class="ddp-date-badge">${esc(n.date)}</span>
              </div>
              <div class="p-5 flex flex-col flex-1 gap-2">
                <span class="text-[11px] font-bold text-[#0052CC]">${esc(n.cat)}</span>
                <h2 class="font-bold text-base text-[#0A2540] leading-snug">${esc(n.title)}</h2>
                <p class="text-xs text-[#475569] leading-6 flex-1">${esc(n.summary)}</p>
                <span class="text-xs font-bold text-[#0052CC] pt-2">${esc(t("read_more"))}</span>
              </div>
            </a>`).join("")}
        </div>
      </section>`;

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
    const img = kind === "article" ? "assets/img/article-diabetes-ckd.jpg" : "assets/img/congress-cardio-25.jpg";
    document.title = `${title} — DDP`;

    appRoot.innerHTML = `
      <article class="py-10 sm:py-14 bg-[#F4F7FA]">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <a href="#/news" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("back_news"))}</a>
          <div class="bg-white border border-[#E7E9ED] rounded-2xl p-6 sm:p-10 space-y-6">
            <header class="space-y-3 border-b border-[#E7E9ED] pb-5">
              <div class="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span class="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0052CC] font-bold">${esc(kind === "article" ? t("news_filter_articles") : t("news_filter_events"))}</span>
                <span class="font-latin">${esc(src.date || "")}</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540] leading-[1.45]">${esc(title)}</h1>
            </header>
            <img src="${esc(img)}" alt="${esc(title)}" class="w-full aspect-[16/9] object-cover rounded-xl border border-[#E7E9ED]" />
            <div class="space-y-4 text-sm sm:text-[15px] text-[#1E293B] leading-8">
              ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>
          </div>
        </div>
      </article>`;
  }

  /* ============================================================
     ROUTE 7: Contact & Partnerships (#/contact)
     ============================================================ */
  function renderContact() {
    document.title = `${t("contact_page_title")} — DDP`;
    const addr = currentLang === "fa" ? META.address : (EN.meta.address || META.address);
    const hrs = currentLang === "fa" ? META.working_hours : (EN.meta.working_hours || META.working_hours);

    appRoot.innerHTML = `
      <section class="bg-[#F4F7FA] border-b border-[#E7E9ED] py-10 sm:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 class="text-3xl font-extrabold text-[#0A2540]">${esc(t("contact_page_title"))}</h1>
          <p class="text-sm text-[#475569]">${esc(t("contact_page_sub"))}</p>
        </div>
      </section>
      <section class="py-12 bg-white space-y-14">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            <div class="border border-[#E7E9ED] rounded-2xl p-5 space-y-1">
              <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_phone"))}</div>
              <a href="${esc(safeUrl(META.phone_href))}" class="text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin"><bdi dir="ltr">${esc(META.phone_display)}</bdi></a>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 space-y-1">
              <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_wa"))}</div>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin">${whatsappSvg("w-5 h-5")}<bdi dir="ltr">09042804953</bdi></a>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 space-y-1">
              <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_email"))}</div>
              <a href="mailto:${esc(META.email)}" class="text-[15px] font-bold text-[#0A2540] hover:text-[#0052CC] font-latin break-all"><bdi dir="ltr">${esc(META.email)}</bdi></a>
            </div>
            <div class="border border-[#E7E9ED] rounded-2xl p-5 space-y-1">
              <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_hours"))}</div>
              <div class="text-sm font-bold text-[#0A2540]">${esc(hrs)}</div>
            </div>
            <div class="border border-[#E7E9ED] bg-[#F4F7FA] rounded-2xl p-5 sm:col-span-2 space-y-1">
              <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_address"))}</div>
              <div class="text-sm font-bold text-[#0A2540] leading-7">${esc(addr)}</div>
            </div>
          </div>
          <div class="lg:col-span-6 border border-[#E7E9ED] bg-[#F4F7FA] rounded-2xl p-6 space-y-4">
            <p class="text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FCD34D] rounded-lg p-3">${esc(t("form_demo_note"))}</p>
            <form id="contactPageForm" class="space-y-3">
              <div class="grid sm:grid-cols-2 gap-3">
                <input name="full_name" required maxlength="100" class="ddp-input" placeholder="${esc(t("form_name"))}" />
                <input name="phone" type="tel" maxlength="20" class="ddp-input font-latin" placeholder="${esc(t("form_phone"))}" />
              </div>
              <input name="email" type="email" required maxlength="120" class="ddp-input font-latin" placeholder="${esc(t("form_email"))}" />
              <textarea name="message" rows="4" required maxlength="1000" class="ddp-input" placeholder="${esc(t("form_msg"))}"></textarea>
              <button type="submit" class="ddp-btn-primary">${esc(t("form_submit"))}</button>
              <div id="contactPageFb" class="hidden text-xs font-bold text-[#92400E]"></div>
            </form>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 class="text-2xl font-extrabold text-[#0A2540]">${esc(t("partner_title"))}</h2>
          <div class="grid md:grid-cols-3 gap-5">
            ${t("partner_tracks").map((tr, i) => `
              <div class="rounded-2xl border border-[#E7E9ED] bg-white p-6 space-y-2">
                <span class="text-xs font-bold text-[#0052CC] font-latin">0${i + 1}</span>
                <h3 class="font-extrabold text-[#0A2540]">${esc(tr.t)}</h3>
                <p class="text-xs sm:text-sm text-[#475569] leading-7">${esc(tr.d)}</p>
              </div>`).join("")}
          </div>
        </div>
      </section>`;

    document.getElementById("contactPageForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fbEl = document.getElementById("contactPageFb");
      fbEl.textContent = t("form_sent_demo");
      fbEl.classList.remove("hidden");
    });
  }

  /* ============================================================
     ROUTE 8: 4-Step ADR Reporting Wizard (#/adr) — Preserved
     ============================================================ */
  function renderAdrPage() {
    document.title = `${t("adr_title")} — DDP`;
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
      </div>`;
    } else if (step === 2) {
      stepHtml = `<div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_age"))}</label><input id="adrAgeIn" data-adr="age" type="number" min="0" max="${ageMax}" value="${esc(d.age || "")}" required class="ddp-input font-latin" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_age_unit"))}</label><select id="adrAgeUnit" data-adr="age_unit" class="ddp-select"><option value="سال" ${(!d.age_unit || d.age_unit === "سال") ? "selected" : ""}>سال (۰–۱۲۵)</option><option value="ماه" ${d.age_unit === "ماه" ? "selected" : ""}>ماه (۰–۱۵۰۰)</option><option value="روز" ${d.age_unit === "روز" ? "selected" : ""}>روز (۰–۴۵۰۰۰)</option></select></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_gender"))}</label><select data-adr="gender" class="ddp-select"><option value="">${esc(t("adr_choose"))}</option><option value="زن" ${d.gender === "زن" ? "selected" : ""}>زن</option><option value="مرد" ${d.gender === "مرد" ? "selected" : ""}>مرد</option></select></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_preg"))}</label><select data-adr="preg" class="ddp-select"><option value="نامشخص">نامشخص / کاربرد ندارد</option><option value="باردار" ${d.preg === "باردار" ? "selected" : ""}>باردار</option><option value="شیرده" ${d.preg === "شیرده" ? "selected" : ""}>شیرده</option></select></div>
      </div>`;
    } else if (step === 3) {
      stepHtml = `<div class="grid sm:grid-cols-3 gap-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_drug"))}</label><input data-adr="drug" value="${esc(d.drug || "")}" required maxlength="120" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_dose_in"))}</label><input data-adr="dose" dir="auto" value="${esc(d.dose || "")}" maxlength="80" placeholder="500 mg" class="ddp-input" /></div>
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_route"))}</label><input data-adr="route" value="${esc(d.route || "")}" maxlength="80" class="ddp-input" /></div>
      </div>`;
    } else {
      stepHtml = `<div class="space-y-4">
        <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_desc"))}</label><textarea data-adr="desc" rows="4" required maxlength="2000" class="ddp-input">${esc(d.desc || "")}</textarea></div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_serious"))}</label><select data-adr="serious" required class="ddp-select"><option value="">${esc(t("adr_choose"))}</option>${["غیرجدی", "نیاز به بستری", "تهدیدکننده حیات", "ناتوانی پایدار", "سایر موارد مهم"].map((v) => `<option value="${esc(v)}" ${d.serious === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
          <div><label class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("adr_outcome"))}</label><select data-adr="outcome" class="ddp-select"><option value="">${esc(t("adr_choose"))}</option>${["بهبود یافته", "در حال بهبود", "بهبود نیافته", "نامشخص"].map((v) => `<option value="${esc(v)}" ${d.outcome === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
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
        <div class="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-[#475569]">
            <span>${esc(t("adr_step_of")(step))} — ${esc(t("adr_steps")[step - 1])}</span>
            <div class="flex gap-1.5">${[1, 2, 3, 4].map((n) => `<span class="w-8 h-1.5 rounded-full ${n <= step ? "bg-[#B91C1C]" : "bg-[#CBD5E1]"}"></span>`).join("")}</div>
          </div>
          ${adrState.done ? `<div class="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-5 text-sm text-[#065F46] font-semibold leading-7">${esc(t("adr_demo_done"))}</div>` : `
          <form id="adrWizardForm" class="bg-white border border-[#E7E9ED] rounded-2xl p-6 space-y-6">
            ${stepHtml}
            <div class="flex items-center justify-between pt-4 border-t border-[#E7E9ED]">
              <button id="adrPrevBtn" type="button" class="ddp-btn-outline ${step === 1 ? "invisible" : ""}">${esc(t("adr_prev"))}</button>
              <button type="submit" class="${step === 4 ? "ddp-btn-safety" : "ddp-btn-primary"}">${esc(step === 4 ? t("adr_finish") : t("adr_next"))}</button>
            </div>
          </form>`}
        </div>
      </section>`;

    if (!adrState.done) {
      const form = document.getElementById("adrWizardForm");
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
      document.getElementById("adrPrevBtn")?.addEventListener("click", () => {
        saveAdrFields(form);
        adrState.step = Math.max(1, adrState.step - 1);
        renderAdrPage();
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        saveAdrFields(form);
        if (adrState.step < 4) {
          adrState.step += 1;
        } else {
          adrState.done = true;
          adrState.dirty = false;
        }
        renderAdrPage();
      });
    }
  }

  function saveAdrFields(form) {
    form.querySelectorAll("[data-adr]").forEach((el) => {
      const k = el.getAttribute("data-adr");
      adrState.data[k] = el.type === "checkbox" ? el.checked : el.value;
    });
  }

  function renderNotFound() {
    appRoot.innerHTML = `<section class="py-24 text-center px-4 space-y-4">
      <div class="text-6xl font-extrabold text-[#0052CC] font-latin">404</div>
      <h1 class="text-2xl font-extrabold text-[#0A2540]">${esc(t("not_found_t"))}</h1>
      <p class="text-sm text-[#475569]">${esc(t("not_found_b"))}</p>
      <a href="#/" class="ddp-btn-primary">${esc(t("back_home"))}</a>
    </section>`;
  }

  /* Quick Search Overlay */
  function openQuickSearch() {
    quickSearchOverlay.classList.remove("hidden");
    quickSearchInput.value = "";
    renderQuickResults("");
    setTimeout(() => quickSearchInput.focus(), 40);
  }
  function closeQuickSearchOverlay() {
    quickSearchOverlay.classList.add("hidden");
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
        <span class="text-xs font-semibold text-[#0F766E] font-latin shrink-0">${esc(pDoseShort(p))}</span>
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
      adrState = { step: 1, dirty: false, done: false, data: {} };
    }
    lastRoute = raw;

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
      if (params.has("area")) archiveState.area = safeDecode(params.get("area") || "");
      if (params.has("q")) archiveState.q = safeDecode(params.get("q") || "");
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
    if (e.key === "Escape") { closeQuickSearchOverlay(); megaProductsPanel.classList.add("hidden"); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openQuickSearch(); }
  });
  window.addEventListener("hashchange", () => route(true));

  renderChrome();
  route(false);
})();
