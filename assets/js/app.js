/* Darou Darman Pars (DDP) — Redesign Platform (Unified Bilingual FA/EN)
 * Full Persian & English localization, Scientific Premium contrast banding,
 * Bento therapeutic grid, Roche-inspired Scrollytelling, unified Journal & Events hub,
 * designer-grade Partnership visuals, uniform contact UI, and hardened ADR wizard.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const STATIC = SITE.static_pages || {};
  const EN = window.DDP_EN || { meta: {}, areas: {}, areaDescs: {}, forms: {}, doseLabels: {}, classes: {}, products: {}, article: {}, event: {}, about: { intros: [], policy: [], mission: [], vision: [], timeline: [], depts: [] }, gallery: { items: [] } };

  const MISSING_RAW = "نیازمند تأیید علمی";
  const FEATURED_SLUGS = ["ریگارو", "کورنو", "رسمیرا", "کیدیزول"];
  const PAGE_SIZE = 12;

  const HIGH_ALERT_SLUGS = new Set([
    "متادون", "بوپرنورفین", "فلریتم", "کاردلا", "اپینکسا", "تاکسوکین", "زایولید", "ریلوکا"
  ]);

  const AREA_FLAGSHIPS = {
    "قلبی و عروقی": ["کورنو", "انترسکور", "اپینکسا"],
    "سیستم گوارشی": ["کیدیزول", "هلیپراز", "امسیس"],
    "ضد دیابت": ["داکسلا", "گلایسنمین", "لیجاردین"],
    "مغز و اعصاب": ["ریگارو", "بریلپتو", "لایرولیکس"],
    "بیماری‌های نادر و متابولیک": ["بایولا", "رسمیرا", "سنتیدا"]
  };

  /* 4×4 Zero-Orphan Asymmetric Bento Layout */
  const BENTO_ORDER = [
    { name: "قلبی و عروقی", span: "sm:col-span-2", desc_fa: "سبد متمرکز کنترل نارسایی قلبی، فشار خون، آنژین و پیشگیری از ترومبوز با تمرکز بر پیامدهای قلبی-کلیوی." },
    { name: "سیستم گوارشی", span: "sm:col-span-2", desc_fa: "درمان‌های تخصصی ریفلاکس اطفال و بزرگسالان، کنترل تهوع و مدیریت اختلالات عملکردی و متابولیک کبد و گوارش." },
    { name: "ضد دیابت", span: "sm:col-span-2", desc_fa: "نسل جدید مهارکننده‌های SGLT2 و DPP-4 و ترکیبات ثابت دوگانه برای کنترل هدفمند قند خون." },
    { name: "مغز و اعصاب", span: "sm:col-span-1", desc_fa: "فرمولاسیون‌های پیشرفته کنترل میگرن حاد، صرع، درد نوروپاتیک و اختلالات عصبی." },
    { name: "بیماری‌های نادر و متابولیک", span: "sm:col-span-1", desc_fa: "داروهای تخصصی متابولیک، کلیوی، کبدی و بیماری‌های نادر با تمرکز بر تأمین مستمر." },
    { name: "بیماری‌های عفونی", span: "sm:col-span-1", desc_fa: "آنتی‌بیوتیک‌های هدفمند خوراکی برای عفونت‌های باکتریایی مقاوم و تنفسی." },
    { name: "سیستم تنفسی و آلرژی", span: "sm:col-span-1", desc_fa: "آنتی‌هیستامین‌های نسل دوم غیرخواب‌آور در اشکال قرص و شربت برای کودکان و بزرگسالان." },
    { name: "ضد درد و التهاب", span: "sm:col-span-1", desc_fa: "داروهای تسکین درد و کنترل التهاب حاد و مزمن با تجویز پزشک معالج." },
    { name: "داروهای گیاهی", span: "sm:col-span-1", desc_fa: "فرآورده‌های گیاهی با تکیه بر عصاره‌های طبیعی برای سرفه و گوارش." },
    { name: "جایگزین مخدر", span: "sm:col-span-2", desc_fa: "داروهای تحت نظارت ویژه درمان نگهدارنده و ترک اعتیاد مطابق پروتکل‌های رسمی درمانی." },
    { name: "سلامت مردان", span: "sm:col-span-2", desc_fa: "فرآورده تخصصی تحت نسخه پزشک در حوزه سلامت جنسی مردان." }
  ];

  const TIMELINE_TITLES_FA = {
    "۱۳۸۳": "آغاز فعالیت در بازار دارویی ایران",
    "۱۳۸۴": "اخذ نخستین مجوز تولید قراردادی در کشور",
    "۱۳۸۷": "تأسیس و تجهیز آزمایشگاه کنترل کیفیت",
    "۱۳۸۹": "راه‌اندازی آزمایشگاه تحقیق و توسعه",
    "۱۳۹۰": "ورود به حوزه تولید داروهای گیاهی",
    "۱۳۹۸": "طراحی و احداث سایت تولیدی بهارستان",
    "۱۳۹۹": "همکاری استراتژیک با نانو داروپژوهان پردیس",
    "حالا": "توسعه سبد مکمل‌های دارویی و همکاری‌های جدید"
  };

  /* Scrollytelling 4 Phases (Bilingual FA/EN) */
  const SCROLLY_PHASES = [
    {
      key: "formulation",
      step_fa: "مرحله ۱ از ۴", step_en: "Phase 1 of 4",
      code_fa: "فرمولاسیون تخصصی", code_en: "Formulation & R&D",
      title_fa: "فرمولاسیون تخصصی و توسعه دارویی", title_en: "Advanced Formulation & R&D",
      desc_fa: "طراحی ترکیبات ثابت دوگانه، قرص‌های دولایه، پیوسته‌رهش و بازشونده در دهان با هدف افزایش زیست‌فراهمی و بهبود پذیرش درمان توسط بیماران.",
      desc_en: "Developing fixed-dose combinations, bilayer tablets, extended-release (ER), and orally disintegrating tablets (ODT) to improve bioavailability and patient adherence.",
      bullets_fa: [
        "جداسازی فیزیکی دو ماده مؤثره ناسازگار در قرص‌های دولایه",
        "بهینه‌سازی رهایش دارو در فرم‌های پیوسته‌رهش و بازشونده در دهان",
        "سوسپانسیون‌های اختصاصی اطفال و عصاره‌های گیاهی"
      ],
      bullets_en: [
        "Physical separation of incompatible APIs in bilayer tablet designs",
        "Optimized release kinetics in ER and ODT dosage forms",
        "Dedicated pediatric oral suspensions and herbal extracts"
      ],
      image: "assets/img/rd-scientific-art.jpg", imageClass: "ddp-placeholder-rd", imgW: 1100, imgH: 619,
      caption_fa: "تحقیق و توسعه فرمولاسیون دارویی", caption_en: "Pharmaceutical formulation R&D",
      badge_fa: "پژوهش و فرمولاسیون", badge_en: "R&D",
      isSafety: false,
      cta_fa: "مطالعه جزئیات فرمولاسیون ←", cta_en: "Explore Formulation →"
    },
    {
      key: "qc_gmp",
      step_fa: "مرحله ۲ از ۴", step_en: "Phase 2 of 4",
      code_fa: "کنترل کیفیت · GMP", code_en: "QC & GMP",
      title_fa: "کنترل کیفیت و اصول تولید مطلوب (GMP)", title_en: "Quality Control & GMP Principles",
      desc_fa: "پایش مستمر از مرحله تأمین مواد اولیه دارویی تا آزادسازی محصول نهایی در محیط‌های کنترل‌شده همراه با مستندسازی شفاف و قابل ردیابی.",
      desc_en: "Continuous oversight from API sourcing through finished-product release in controlled environments with full traceability.",
      bullets_fa: [
        "انجام آزمون‌های آنالیز دستگاهی مطابق ضوابط کنترل کیفیت و فارماکوپه",
        "جلوگیری از آلودگی متقاطع و پایش سیستم‌های تهویه و نظافت",
        "ثبت و نگهداری مستندات ردیابی هر سری ساخت در واحد تضمین کیفیت"
      ],
      bullets_en: [
        "Instrumental testing aligned with pharmacopeial QC standards",
        "Cross-contamination prevention and HVAC/hygiene monitoring",
        "Batch-level documentation maintained by Quality Assurance"
      ],
      image: "assets/img/placeholder-lab-qc.jpg", imageClass: "ddp-placeholder-qc", imgW: 1200, imgH: 675,
      caption_fa: "آزمایشگاه کنترل کیفیت و آنالیز دستگاهی", caption_en: "Quality control laboratory testing",
      badge_fa: "کنترل کیفیت و GMP", badge_en: "Quality & GMP",
      isSafety: false,
      cta_fa: "آشنایی با GMP", cta_en: "About GMP"
    },
    {
      key: "stability",
      step_fa: "مرحله ۳ از ۴", step_en: "Phase 3 of 4",
      code_fa: "پایداری و بسته‌بندی", code_en: "Stability & Packaging",
      title_fa: "مطالعات پایداری و حفاظت بسته‌بندی", title_en: "Stability Studies & Packaging",
      desc_fa: "ارزیابی رفتار فیزیکوشیمیایی و میکروبی دارو در شرایط کنترل‌شده دما و رطوبت روی سری‌های منتخب و دوره‌ای برای تضمین کیفیت تا پایان تاریخ مصرف.",
      desc_en: "Evaluating physicochemical and microbiological integrity on selected periodic batches under controlled temperature and humidity throughout shelf life.",
      bullets_fa: [
        "آزمون‌های دوره‌ای پایداری درون چمبرهای دما و رطوبت استاندارد",
        "انتخاب بسته‌بندی محافظ در برابر نور و رطوبت (بلیستر و ویال)",
        "بررسی یکنواختی دوز و ویژگی‌های فیزیکی در طول عمر قفسه‌ای"
      ],
      bullets_en: [
        "Periodic testing inside calibrated climate chambers",
        "Light- and moisture-protective blister and vial packaging",
        "Ongoing dose-uniformity verification across shelf life"
      ],
      image: "assets/img/placeholder-stability-study.jpg", imageClass: "ddp-placeholder-stability", imgW: 1200, imgH: 675,
      caption_fa: "پایش پایداری دارو در شرایط کنترل‌شده دما و رطوبت", caption_en: "Controlled climate stability monitoring",
      badge_fa: "مطالعات پایداری", badge_en: "Stability",
      isSafety: false,
      cta_fa: "آشنایی با مطالعات پایداری ←", cta_en: "Stability Overview →"
    },
    {
      key: "pv",
      step_fa: "مرحله ۴ از ۴", step_en: "Phase 4 of 4",
      code_fa: "فارماکوویژیلنس", code_en: "Pharmacovigilance",
      title_fa: "فارماکوویژیلنس و پایش ایمنی پس از عرضه", title_en: "Pharmacovigilance & Patient Safety",
      desc_fa: "تعهد دارو درمان پارس با عرضه محصول پایان نمی‌یابد؛ راهنمای ثبت گزارش عوارض جانبی (ADR) و مسیرهای رسمی گزارش‌دهی برای پزشکان، داروسازان و بیماران در دسترس است.",
      desc_en: "Our commitment continues after market release: step-by-step ADR reporting guidance and official national reporting channels for clinicians and patients.",
      bullets_fa: [
        "راهنمای ۴ مرحله‌ای تکمیل اطلاعات ضروری گزارش عارضه دارویی",
        "معرفی مسیر رسمی مرکز ملی ثبت عوارض (سازمان غذا و دارو — فرم زرد)",
        "همکاری در ارزیابی ایمنی و به‌روزرسانی راهنمای مصرف بیماران"
      ],
      bullets_en: [
        "4-step guide covering essential ADR report elements",
        "Direct reference to Iran FDA Yellow Card portal (adr.ttac.ir)",
        "Ongoing safety evaluation supporting patient information updates"
      ],
      image: "", imageClass: "", imgW: 0, imgH: 0,
      caption_fa: "پایش ایمنی دارو و راهنمای گزارش عوارض جانبی", caption_en: "Drug safety & ADR reporting guidance",
      badge_fa: "ایمنی دارو", badge_en: "Drug Safety",
      isSafety: true,
      cta_fa: "مشاهده راهنمای گزارش عوارض ←", cta_en: "Open ADR Guide →"
    }
  ];

  const RD_TOPICS = {
    formulation: {
      color: "#0F766E", soft: "#E6F7F5",
      badge_fa: "فرمولاسیون و پژوهش", badge_en: "Formulation & R&D",
      code_fa: "فرمولاسیون", code_en: "R&D",
      title_fa: "فرمولاسیون تخصصی و توسعه دارویی", title_en: "Advanced Pharmaceutical Formulation",
      desc_fa: "تیم تحقیق و توسعه دارو درمان پارس با تمرکز بر اشکال دارویی نوین و ترکیبات ثابت دوگانه، به دنبال افزایش زیست‌فراهمی، پایداری فیزیکوشیمیایی و بهبود پذیرش درمان توسط بیماران در بیماری‌های مزمن است.",
      desc_en: "DDP's R&D team focuses on modern dosage forms and fixed-dose combinations to improve bioavailability, stability, and patient adherence in chronic care.",
      standards_fa: [
        "طراحی فرمولاسیون قرص‌های ترکیبی با دوز ثابت جهت کاهش بار دارویی بیمار",
        "بهینه‌سازی رهایش دارو در اشکال روکش‌دار، پیوسته‌رهش و بازشونده در دهان",
        "مطالعات پیش‌فرمولاسیون، سازگاری مواد جانبی و ارزیابی پایداری",
        "همکاری با شرکت‌های دانش‌بنیان جهت انتقال فناوری و بومی‌سازی فرآورده‌های تخصصی"
      ],
      standards_en: [
        "Fixed-dose combination tablets reducing daily pill burden",
        "Release optimization across coated, ER, and ODT forms",
        "Pre-formulation, excipient compatibility, and stability studies",
        "Technology transfer partnerships with knowledge-based institutes"
      ],
      icon: `<circle cx="16" cy="10" r="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><path d="M12 14l-5 10a2 2 0 001.8 3h14.4a2 2 0 001.8-3l-5-10" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10.5 21h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
    },
    qc_gmp: {
      color: "#0052CC", soft: "#E6F0FF",
      badge_fa: "اصول تولید مطلوب", badge_en: "Good Manufacturing Practice",
      code_fa: "GMP", code_en: "GMP",
      title_fa: "آشنایی با استانداردهای GMP (تولید مطلوب دارویی)", title_en: "Understanding GMP Standards",
      desc_fa: "تولید مطلوب دارویی (Good Manufacturing Practice) مجموعه‌ای از اصول و الزامات علمی است که تضمین می‌کند هر دارو به‌صورت یکنواخت، ایمن، خالص و مطابق با استانداردهای کیفیت تعریف‌شده تولید، آزمایش و بسته‌بندی می‌شود.",
      desc_en: "GMP encompasses scientific principles ensuring every medicine is consistently manufactured, tested, and packaged safely according to defined quality standards.",
      standards_fa: [
        "کنترل دقیق محیط تولید، تهویه، نظافت و جلوگیری از آلودگی متقاطع میان داروها",
        "استفاده از مواد اولیه دارویی تأییدشده و تجهیزات کالیبره‌شده و صحه‌گذاری‌شده",
        "ثبت دقیق تمام مراحل ساخت و کنترل کیفیت برای ردیابی کامل هر سری ساخت",
        "آموزش مستمر تیم‌های فنی و تضمین کیفیت برای پیشگیری از خطا پیش از بروز آن"
      ],
      standards_en: [
        "Controlled production environments, HVAC, and cross-contamination prevention",
        "Qualified APIs and calibrated, validated analytical equipment",
        "Complete batch record traceability across production and QC",
        "Continuous training of technical and QA personnel"
      ],
      icon: `<circle cx="16" cy="16" r="10" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/><path d="M11.5 16.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    stability: {
      color: "#0E7490", soft: "#ECFEFF",
      badge_fa: "کنترل و تضمین کیفیت", badge_en: "Quality Assurance",
      code_fa: "مطالعات پایداری", code_en: "Stability",
      title_fa: "مطالعات پایداری و کنترل کیفیت محصول", title_en: "Stability Studies & Quality Control",
      desc_fa: "سری‌های منتخب و دوره‌ای ساخت در شرایط استاندارد دما و رطوبت پایش می‌شوند تا اثربخشی، ایمنی و ویژگی‌های فیزیکوشیمیایی دارو از زمان تولید تا پایان تاریخ مصرف پایدار بماند.",
      desc_en: "Selected periodic production batches are monitored under controlled temperature and humidity conditions to verify potency, safety, and quality until expiration.",
      standards_fa: [
        "ارزیابی پایداری تسریع‌شده و بلندمدت در چمبرهای کالیبره‌شده",
        "بررسی نفوذپذیری و مقاومت بسته‌بندی در برابر نور و رطوبت",
        "مستندسازی کامل پرونده‌های آنالیز و نتایج آزمون‌ها پیش از عرضه"
      ],
      standards_en: [
        "Accelerated and long-term studies in calibrated chambers",
        "Packaging barrier verification against light and moisture",
        "Documented analytical testing prior to batch release"
      ],
      icon: `<path d="M16 4l10 4v7.5c0 6-4.2 10.6-10 12.5-5.8-1.9-10-6.5-10-12.5V8l10-4z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 16l2.8 2.8L20.5 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  };

  /* Complete UI Dictionary (100% FA + 100% EN) */
  const I18N = {
    fa: {
      page_title: "شرکت داروسازی دارو درمان پارس (DDP)",
      top_adr: "گزارش عوارض جانبی",
      top_adr_tooltip: "راهنمای ثبت گزارش عوارض دارویی برای پزشکان و بیماران",
      header_search_label: "جست‌وجوی داروها",
      kicker_areas: "حوزه‌های درمانی تخصصی",
      kicker_quality: "کیفیت و پژوهش",
      kicker_featured: "محصولات شاخص",
      kicker_archive: "سبد تخصصی دارویی",
      kicker_resources: "وبلاگ و رسانه علمی",
      kicker_about: "آشنایی با شرکت",
      kicker_part: "فرصت‌های همکاری تجاری",
      kicker_contact: "راه‌های ارتباطی",
      hero_chip_1: "پژوهش و توسعه دارویی",
      hero_chip_2: "تضمین کیفیت و ایمنی دارو",
      nav_products: "محصولات",
      nav_company: "شرکت ما",
      nav_about: "درباره ما",
      nav_areas: "حوزه‌های درمانی",
      nav_quality: "کیفیت و پژوهش",
      nav_resources: "مجله علمی",
      nav_news: "رویدادها",
      nav_gallery: "گالری تصاویر",
      nav_contact: "تماس با ما",
      nav_cta: "درخواست همکاری",
      mega_all_products: "مشاهده تمام ۳۸ محصول ←",
      mega_products_title: "دسته‌بندی بر اساس حوزه درمانی",
      mega_company_title: "آشنایی با شرکت دارو درمان پارس",
      hero_badge: "سبد تخصصی ۳۸ داروی شیمیایی و گیاهی — دارو درمان پارس",
      hero_title_1: "داروهای تخصصی",
      hero_title_2: "در ۱۱ حوزه درمانی",
      hero_lead: "دارو درمان پارس (زیرمجموعه گروه دارویی اوین)؛ تأمین‌کننده ۳۸ داروی تخصصی شیمیایی و گیاهی برای کادر درمان و بیماران.",
      hero_cta_primary: "مشاهده ۳۸ محصول",
      hero_cta_secondary: "حوزه‌های درمانی",
      hero_trust_1: "۱۱ حوزه درمانی تخصصی",
      hero_trust_2: "راهنمای گزارش عوارض دارویی",
      path_hcp_title: "پزشک و داروساز",
      path_hcp_desc: "جست‌وجوی سریع بر اساس ماده مؤثره، شکل دارویی و دوز.",
      path_patient_title: "بیماران و همراهان",
      path_patient_desc: "مطالعه راهنمای بیمار و دسترسی سریع به مسیر گزارش عوارض جانبی دارو.",
      path_partner_title: "همکاری تجاری و پخش",
      path_partner_desc: "توزیع سراسری، تولید قراردادی و صادرات.",
      areas_title: "حوزه‌های درمانی DDP",
      areas_subtitle: "برای دیدن توضیح و نمونه داروها، یک حوزه را انتخاب کنید.",
      rd_title: "از فرمولاسیون تا پایش ایمنی بیمار",
      rd_desc: "با اسکرول یا انتخاب هر مرحله، چرخه کیفیت، مطالعات پایداری و فارماکوویژیلنس دارو درمان پارس را ببینید.",
      featured_title: "نمونه‌ای از محصولات",
      featured_all: "مشاهده همه ۳۸ محصول ←",
      archive_title: "فهرست محصولات",
      archive_subtitle: "جست‌وجو با نام تجاری، ماده مؤثره یا دوز",
      search_label: "جست‌وجو در محصولات",
      filter_reset: "پاک کردن فیلترها",
      search_placeholder: "مثال: ریگارو، لووفلوکساسین، Rimegepant، ۵۰۰ یا تلمیسارتان...",
      filter_area: "حوزه درمانی",
      filter_active: "ماده مؤثره",
      filter_form: "شکل دارویی",
      filter_dose: "دوز",
      all_option: "همه موارد",
      archive_rx_note: "اطلاعات این بخش صرفاً جهت اطلاع‌رسانی علمی است.",
      load_more: (rem) => `مشاهده محصولات بیشتر (${toFaDigits(rem)} مورد باقی‌مانده)`,
      empty_title: "محصولی پیدا نشد. عبارت را تغییر دهید یا فیلترها را پاک کنید.",
      empty_sub: "می‌توانید از دکمه «پاک کردن فیلترها» برای نمایش دوباره همه محصولات استفاده کنید.",
      res_title: "مجله علمی، وبلاگ و رویدادها",
      res_subtitle: "مقالات آموزشی، تازه‌های علمی و گزارش حضور دارو درمان پارس در کنگره‌های تخصصی در یک بخش یکپارچه.",
      ed_tab_all: "همه مطالب",
      ed_tab_articles: "مجله علمی",
      ed_tab_events: "اخبار و رویدادها",
      badge_journal: "مجله علمی",
      badge_event: "اخبار و رویدادها",
      badge_featured_event: "رویداد شاخص",
      badge_koreno_tag: "معرفی داروی کورِنو (فینرنون)",
      about_compact_lead: "دارو درمان پارس با بیش از دو دهه سابقه در تولید داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین فعالیت می‌کند.",
      about_full_btn: "معرفی کامل شرکت",
      about_timeline_btn: "تاریخچه و نقاط عطف (۸ مرحله)",
      about_timeline_t: "تاریخچه و نقاط عطف",
      about_depts_t: "دپارتمان‌های تخصصی",
      about_policy_t: "خط‌مشی کیفیت",
      about_mission_t: "مأموریت سازمان",
      about_vision_t: "چشم‌انداز",
      gallery_open_full: "مشاهده گالری ←",
      back_home: "بازگشت به صفحه اصلی",
      part_title: "فرصت‌های همکاری تجاری",
      part_subtitle: "مسیر همکاری متناسب با کسب‌وکار خود را انتخاب کنید تا فرم تخصصی همان حوزه برایتان باز شود.",
      part_btn: "ثبت درخواست همکاری",
      part_1_t: "شبکه پخش و توزیع",
      part_1_d: "همکاری با شرکت‌های پخش سراسری و استانی برای دسترسی پایدار به سبد داروهای تخصصی DDP.",
      part_1_tag: "پوشش سراسری",
      part_1_cta: "درخواست همکاری پخش ←",
      part_2_t: "تولید قراردادی و انتقال فناوری",
      part_2_d: "مشارکت در توسعه و تولید اشکال دارویی نوین با استانداردهای کنترل کیفیت یکپارچه.",
      part_2_tag: "فرمولاسیون و ساخت",
      part_2_cta: "درخواست تولید قراردادی ←",
      part_3_t: "بازارهای منطقه‌ای و صادرات",
      part_3_d: "توسعه حضور بین‌المللی و آماده‌سازی پرونده‌های رگولاتوری جهت صادرات به بازارهای هدف.",
      part_3_tag: "پرونده رگولاتوری",
      part_3_cta: "درخواست همکاری صادراتی ←",
      cta_title: "نیاز به اطلاعات علمی یا مذاکره همکاری تجاری دارید؟",
      cta_sub: "تیم‌های علمی و توسعه کسب‌وکار دارو درمان پارس از طریق تماس مستقیم یا واتساپ پاسخگو هستند.",
      cta_partner: "درخواست همکاری",
      cta_whatsapp: "گفت‌وگو در واتساپ",
      contact_phone: "تلفن تماس",
      contact_hours: "ساعت کاری",
      contact_address: "نشانی دفتر مرکزی",
      contact_email: "ایمیل رسمی",
      contact_wa: "واتساپ",
      contact_form_t: "ارسال پیام",
      footer_links: "دسترسی سریع",
      footer_contact: "راه‌های ارتباطی",
      footer_safety: "ایمنی دارو",
      footer_safety_desc: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را از طریق مسیرهای رسمی گزارش کنید.",
      footer_about_note: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین.",
      tab_overview: "نمای کلی",
      tab_specs: "مشخصات فنی",
      tab_clinical: "خلاصه اطلاعات علمی",
      tab_safety: "اطلاعات ایمنی",
      tab_inquiry: "درخواست اطلاعات علمی",
      lbl_generic: "نام ژنریک",
      lbl_active: "ماده مؤثره",
      lbl_area: "حوزه درمانی",
      lbl_form: "شکل دارویی",
      lbl_dose: "دوز",
      lbl_class: "دسته دارویی",
      lbl_review_status: "وضعیت تأیید علمی",
      pending_scientific: "در انتظار تأیید علمی",
      missing_public: "در انتظار تأیید علمی",
      view_details: "مشاهده جزئیات",
      read_full: "مطالعه متن کامل ←",
      samples_heading: "نمونه محصولات این حوزه:",
      filter_area_btn: (cnt, name) => `مشاهده ${toFaDigits(cnt)} محصول «${name}» ←`,
      stat_1_label: "داروی تخصصی فعال", stat_1_cta: "مشاهده فهرست ←",
      stat_2_label: "حوزه درمانی متمایز", stat_2_cta: "کاوش در حوزه‌ها ←",
      stat_3_val: "بیش از ۲ دهه", stat_3_label: "سابقه فعالیت دارویی", stat_3_cta: "مشاهده تاریخچه ←",
      stat_4_label: "شکل دارویی متنوع", stat_4_cta: "فیلتر شکل دارویی ←",
      adr_badge_label: "فارماکوویژیلنس و ایمنی دارو",
      adr_title: "گزارش عوارض جانبی دارو (فارماکوویژیلنس)",
      adr_demo_notice: "این نسخه آزمایشی است و هیچ اطلاعاتی به سرور ارسال نمی‌شود. برای ثبت واقعی عارضه دارویی، از مسیرهای رسمی زیر استفاده کنید.",
      adr_national_hint: "مرکز ملی ثبت و بررسی عوارض ناخواسته دارو (فرم زرد سازمان غذا و دارو):",
      adr_tel_hint: "تلفن سراسری وزارت بهداشت:",
      adr_step_of: (cur, tot) => `مرحله ${toFaDigits(cur)} از ${toFaDigits(tot)}`,
      adr_prev: "مرحله قبلی",
      adr_next: "مرحله بعد",
      adr_submit: "مشاهده پیش‌نمایش (ارسال نمی‌شود)",
      adr_reset: "پاک کردن فرم و شروع دوباره",
      adr_official_link: "صفحه گزارش عوارض DDP ↗",
      adr_national_short: "فرم زرد سازمان غذا و دارو ↗",
      adr_footer_note: "پیش‌نمایش بدون ارسال اطلاعات · تلفن ملی گزارش: ۱۹۰ (داخلی ۳)",
      adr_done_title: "گزارش ارسال نشده است. برای ثبت رسمی، از مسیرهای زیر اقدام کنید.",
      adr_done_sub: "این خلاصه فقط برای پیش‌نمایش اطلاعاتی است که وارد کرده‌اید و به دارو درمان پارس یا سازمان غذا و دارو مخابره نشده است.",
      adr_steps: ["اطلاعات گزارشگر", "اطلاعات بیمار", "داروی مشکوک", "شرح عارضه"],
      adr_roles: ["پزشک", "داروساز", "پرستار / کادر درمان", "بیمار یا همراه بیمار", "سایر"],
      adr_age_units: ["سال", "ماه", "روز"],
      adr_genders: ["نامشخص", "زن", "مرد"],
      adr_pregnancy: ["نامشخص / غیرمرتبط", "باردار", "شیرده", "هیچ‌کدام"],
      adr_routes: ["خوراکی", "زیرزبانی", "تزریقی", "موضعی", "استنشاقی", "سایر"],
      adr_select_placeholder: "— انتخاب کنید —",
      adr_seriousness: ["غیرجدی", "جدی — بستری یا طولانی‌شدن بستری", "جدی — تهدیدکننده حیات", "جدی — ناتوانی یا آسیب ماندگار", "جدی — فوت", "جدی — ناهنجاری مادرزادی", "جدی — سایر موارد با اهمیت پزشکی"],
      adr_outcomes: ["در حال بهبود", "بهبودی کامل", "بهبود با عارضه ماندگار", "نیازمند مراجعه یا بستری", "بدون تغییر", "فوت", "نامشخص"],
      adr_lbl: {
        first: "نام", last: "نام خانوادگی", role: "سمت گزارشگر", mobile: "شماره تماس / موبایل", email: "نشانی ایمیل (اختیاری)",
        age: "سن بیمار", ageUnit: "واحد سن", gender: "جنسیت", preg: "وضعیت بارداری یا شیردهی", history: "سابقه بیماری یا حساسیت دارویی (اختیاری)",
        drug: "نام داروی مشکوک از سبد DDP", drugOther: "نام داروی دیگر", drugOptOther: "سایر / داروی خارج از فهرست", drugPlaceholder: "— انتخاب محصول دارویی —",
        dose: "دوز مصرفی", dosePh: "مثال: روزی یک عدد ۵۰ mg", route: "راه مصرف", indication: "علت تجویز دارو", indicationPh: "مثال: کنترل فشار خون",
        drugStart: "تاریخ شروع مصرف", drugStop: "تاریخ قطع یا وضعیت مصرف", drugStopPh: "در حال مصرف / تاریخ قطع", batch: "شماره سری ساخت (اختیاری)", concurrent: "داروهای همزمان (اختیاری)",
        desc: "شرح کامل عارضه مشاهده‌شده", eventStart: "تاریخ بروز عارضه", serious: "جدی‌بودن عارضه", outcome: "سرانجام عارضه", treat: "اقدام درمانی انجام‌شده (اختیاری)",
        consent: "می‌دانم این فرم در نسخه دمو هیچ اطلاعاتی ارسال نمی‌کند و در سامانه نهایی با رعایت محرمانگی و ضوابط حریم خصوصی ثبت خواهد شد.",
        sumReporter: "گزارشگر:", sumContact: "تماس:", sumPatient: "بیمار:", sumDrug: "داروی مشکوک:", sumSerious: "شدت / جدی‌بودن:", sumOutcome: "سرانجام عارضه:", sumDesc: "شرح عارضه:"
      },
      adr_err_1: "نام، نام خانوادگی و شماره تماس گزارشگر را وارد کنید.",
      adr_err_2: (unit, maxVal) => `سن معتبر بیمار (۰ تا ${toFaDigits(maxVal)} ${unit}) را وارد کنید.`,
      adr_err_3: "نام داروی مشکوک را انتخاب یا وارد کنید.",
      adr_err_4: "شرح عارضه مشاهده‌شده را وارد کنید.",
      adr_err_seriousness: "لطفاً جدی‌بودن عارضه را انتخاب کنید.",
      adr_err_consent: "برای نمایش خلاصه پیش‌نمایش، گزینه تأیید مطالعه اطلاعیه محرمانگی را علامت بزنید.",
      adr_confirm_discard: "اطلاعات واردشده در فرم پیش‌نمایش پاک می‌شود. آیا مایل به بستن هستید؟",
      clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
      clinical_disclaimer: "اطلاعات این صفحه صرفاً برای آگاهی عمومی و کادر درمان ارائه شده است. تصمیم درمانی باید بر اساس ارزیابی پزشک معالج و منابع رسمی تجویز اتخاذ شود.",
      safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
      safety_body: "اطلاعات اختصاصی هشدارها، منع مصرف و تداخلات هر دارو باید از بروشور رسمی محصول یا پزشک و داروساز استعلام شود. در این نسخه نمایشی، متن تخصصی اختصاصی تک‌تک داروها هنوز بارگذاری نشده است. در صورت بروز هرگونه عارضه ناخواسته دارویی، فوراً با پزشک معالج مشورت کنید و گزارش خود را از طریق مسیرهای رسمی ثبت کنید.",
      safety_high_alert: "توجه: این فرآورده نیازمند پایش دقیق پزشک و استناد به بروشور رسمی تجویز، منع مصرف و تداخلات دارویی است.",
      safety_btn: "راهنمای گزارش عوارض این محصول",
      dl_live_short: "صفحه رسمی محصول ↗",
      dl_leaflet_d: "برگه راهنما هنوز منتشر نشده؛ برای دریافت آن درخواست دهید.",
      dl_request_btn: "درخواست برگه راهنما ←",
      leaflet_prefill: (nm) => `لطفاً برگه راهنمای رسمی داروی «${nm}» را ارسال کنید.`,
      form_name: "نام و نام خانوادگی",
      form_role: "سمت / حرفه",
      role_physician: "پزشک",
      role_pharmacist: "داروساز",
      role_researcher: "پژوهشگر",
      role_partner: "شریک تجاری / پخش",
      form_email: "ایمیل",
      form_phone: "شماره تماس",
      form_product: "محصول مورد نظر",
      form_message: "شرح درخواست",
      form_demo_banner: "نسخه نمایشی: ارسال پیام در این دمو فعال نیست. برای پیگیری واقعی با ۰۲۱-۸۸۶۱۰۴۷۹ تماس بگیرید.",
      form_submit_demo: "بررسی پیام (ارسال نمی‌شود)",
      form_not_sent_demo: "این نسخه آزمایشی است و پیام ارسال نشد. برای ارتباط مستقیم با ۰۲۱-۸۸۶۱۰۴۷۹ تماس بگیرید یا در واتساپ پیام دهید.",
      modal_footer_adr: "گزارش عوارض جانبی این دارو",
      modal_footer_inquiry: "درخواست اطلاعات علمی",
      part_modal_title: "درخواست همکاری تجاری",
      part_org: "نام سازمان / شرکت",
      part_type: "نوع همکاری",
      part_msg: "توضیحات",
      sources_label: "منابع علمی",
      open_live_source: "مشاهده در وب‌سایت رسمی ↗",
      not_found_title: "محتوای مورد نظر یافت نشد",
      not_found_desc: "آدرس درخواستی نامعتبر است یا این صفحه در حال حاضر وجود ندارد.",
      showing_label: (shown, total) => `نمایش ${toFaDigits(shown)} از ${toFaDigits(total)} محصول`
    },

    en: {
      page_title: "Darou Darman Pars Pharmaceutical Co. (DDP)",
      top_adr: "Report Adverse Event",
      top_adr_tooltip: "Adverse drug reaction (ADR) reporting guide for clinicians and patients",
      header_search_label: "Search Medicines",
      kicker_areas: "THERAPEUTIC AREAS",
      kicker_quality: "QUALITY & RESEARCH",
      kicker_featured: "PORTFOLIO HIGHLIGHTS",
      kicker_archive: "PRODUCT PORTFOLIO",
      kicker_resources: "JOURNAL & MEDIA",
      kicker_about: "ABOUT DDP",
      kicker_part: "PARTNERSHIPS & B2B",
      kicker_contact: "CONTACT US",
      hero_chip_1: "Pharmaceutical R&D",
      hero_chip_2: "Quality Assurance & Safety",
      nav_products: "Products",
      nav_company: "Company",
      nav_about: "About Us",
      nav_areas: "Therapeutic Areas",
      nav_quality: "Quality & R&D",
      nav_resources: "Scientific Journal",
      nav_news: "Events",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      nav_cta: "Partner Inquiry",
      mega_all_products: "View all 38 products →",
      mega_products_title: "Browse by Therapeutic Area",
      mega_company_title: "About Darou Darman Pars",
      hero_badge: "38 Specialty Chemical & Herbal Medicines — Darou Darman Pars",
      hero_title_1: "Specialty Medicines",
      hero_title_2: "Across 11 Therapeutic Areas",
      hero_lead: "Darou Darman Pars (Avin Darou Group) — supplying 38 specialty chemical and herbal medicines for healthcare professionals and patients.",
      hero_cta_primary: "View 38 Products",
      hero_cta_secondary: "Therapeutic Areas",
      hero_trust_1: "11 Specialty Therapeutic Areas",
      hero_trust_2: "Adverse Event Reporting Guide",
      path_hcp_title: "Physicians & Pharmacists",
      path_hcp_desc: "Filter quickly by active ingredient, dosage form, and strength.",
      path_patient_title: "Patients & Caregivers",
      path_patient_desc: "Read patient education guides and access adverse event reporting paths.",
      path_partner_title: "Business Partners",
      path_partner_desc: "Nationwide distribution, contract manufacturing, and export.",
      areas_title: "DDP Therapeutic Areas",
      areas_subtitle: "Select any area to view its clinical focus and sample medicines.",
      rd_title: "From Formulation to Patient Safety",
      rd_desc: "Scroll or select any phase to explore DDP's quality, stability, and pharmacovigilance cycle.",
      featured_title: "Selected Products",
      featured_all: "View all 38 products →",
      archive_title: "Product Directory",
      archive_subtitle: "Search by brand name, active ingredient, or strength",
      search_label: "Search medicines",
      filter_reset: "Reset Filters",
      search_placeholder: "e.g. Rimegepant, Finerenone, 500 mg, Telmisartan...",
      filter_area: "Therapeutic Area",
      filter_active: "Active Ingredient",
      filter_form: "Dosage Form",
      filter_dose: "Strength",
      all_option: "All",
      archive_rx_note: "Provided for scientific reference only.",
      load_more: (rem) => `Load more products (${rem} remaining)`,
      empty_title: "No medicines found. Try changing your search or clearing filters.",
      empty_sub: "Click Reset Filters to display the full portfolio again.",
      res_title: "Scientific Journal, Blog & Events",
      res_subtitle: "Medical articles, clinical updates, and DDP participation in scientific congresses in one unified editorial hub.",
      ed_tab_all: "All",
      ed_tab_articles: "Scientific Journal",
      ed_tab_events: "News & Events",
      badge_journal: "Scientific Journal",
      badge_event: "News & Events",
      badge_featured_event: "Featured Event",
      badge_koreno_tag: "Koreno® (Finerenone) Showcase",
      about_compact_lead: "With over two decades of experience in specialty chemical and herbal pharmaceuticals, Darou Darman Pars operates under Avin Darou Group.",
      about_full_btn: "Full Company Profile",
      about_timeline_btn: "History & Milestones (8)",
      about_timeline_t: "History & Milestones",
      about_depts_t: "Specialized Departments",
      about_policy_t: "Quality Policy",
      about_mission_t: "Mission",
      about_vision_t: "Vision",
      gallery_open_full: "Open Gallery →",
      back_home: "Back to Home",
      part_title: "Partnership Opportunities",
      part_subtitle: "Choose the track relevant to your organization to open the tailored inquiry form.",
      part_btn: "Partner Inquiry",
      part_1_t: "Distribution Network",
      part_1_d: "Partnering with national and regional distributors for reliable access to DDP specialty medicines.",
      part_1_tag: "Nationwide Reach",
      part_1_cta: "Inquire About Distribution →",
      part_2_t: "Contract Manufacturing & Tech Transfer",
      part_2_d: "Co-developing and manufacturing modern dosage forms under unified quality control.",
      part_2_tag: "Formulation & Build",
      part_2_cta: "Inquire About Manufacturing →",
      part_3_t: "Regional Markets & Export",
      part_3_d: "Expanding international presence and preparing regulatory dossiers for target markets.",
      part_3_tag: "Regulatory Dossier",
      part_3_cta: "Inquire About Export →",
      cta_title: "Need scientific documentation or B2B collaboration?",
      cta_sub: "Reach DDP's scientific and business development teams by phone or WhatsApp.",
      cta_partner: "Partner Inquiry",
      cta_whatsapp: "Chat on WhatsApp",
      contact_phone: "Phone",
      contact_hours: "Working Hours",
      contact_address: "Head Office Address",
      contact_email: "Official Email",
      contact_wa: "WhatsApp",
      contact_form_t: "Send a Message",
      footer_links: "Quick Links",
      footer_contact: "Contact Information",
      footer_safety: "Drug Safety",
      footer_safety_desc: "Report any suspected adverse drug reaction through official pharmacovigilance channels.",
      footer_about_note: "Specialty chemical and herbal pharmaceutical manufacturer, Avin Darou Group.",
      tab_overview: "Overview",
      tab_specs: "Specifications",
      tab_clinical: "Scientific Summary",
      tab_safety: "Safety Info",
      tab_inquiry: "Scientific Inquiry",
      lbl_generic: "Generic Name",
      lbl_active: "Active Ingredient",
      lbl_area: "Therapeutic Area",
      lbl_form: "Dosage Form",
      lbl_dose: "Strength",
      lbl_class: "Drug Class",
      lbl_review_status: "Scientific Review Status",
      pending_scientific: "Pending Scientific Approval",
      missing_public: "Pending Scientific Approval",
      view_details: "View Details",
      read_full: "Read Full Article →",
      samples_heading: "Sample products in this area:",
      filter_area_btn: (cnt, name) => `View ${cnt} products in ${name} →`,
      stat_1_label: "Active Specialty Medicines", stat_1_cta: "View directory →",
      stat_2_label: "Therapeutic Areas", stat_2_cta: "Explore areas →",
      stat_3_val: "2+ Decades", stat_3_label: "Pharmaceutical Heritage", stat_3_cta: "View timeline →",
      stat_4_label: "Dosage Forms", stat_4_cta: "Filter by form →",
      adr_badge_label: "Pharmacovigilance & Drug Safety",
      adr_title: "Adverse Drug Reaction (ADR) Report Guide",
      adr_demo_notice: "This is a preview demo and no data is transmitted to any server. To submit a real ADR report, use the official channels below.",
      adr_national_hint: "Iran FDA National Pharmacovigilance Center (Yellow Card):",
      adr_tel_hint: "Ministry of Health Hotline:",
      adr_step_of: (cur, tot) => `Step ${cur} of ${tot}`,
      adr_prev: "Previous Step",
      adr_next: "Next Step",
      adr_submit: "Preview Summary (Not Sent)",
      adr_reset: "Clear Form & Restart",
      adr_official_link: "DDP Safety Page ↗",
      adr_national_short: "Iran FDA Yellow Card ↗",
      adr_footer_note: "Preview only — no server submission · National hotline: 190 (ext. 3)",
      adr_done_title: "Report not sent. Use the official channels below to submit.",
      adr_done_sub: "This summary is strictly a local preview and has not been transmitted to Darou Darman Pars or Iran FDA.",
      adr_steps: ["Reporter", "Patient", "Suspected Drug", "Reaction"],
      adr_roles: ["Physician", "Pharmacist", "Nurse / HCP", "Patient or Caregiver", "Other"],
      adr_age_units: ["Years", "Months", "Days"],
      adr_genders: ["Unspecified", "Female", "Male"],
      adr_pregnancy: ["Unknown / N/A", "Pregnant", "Breastfeeding", "Neither"],
      adr_routes: ["Oral", "Sublingual", "Injection", "Topical", "Inhalation", "Other"],
      adr_select_placeholder: "— Select —",
      adr_seriousness: ["Non-serious", "Serious — Hospitalization", "Serious — Life-threatening", "Serious — Persistent disability", "Serious — Fatal", "Serious — Congenital anomaly", "Serious — Other medically important"],
      adr_outcomes: ["Recovering", "Recovered completely", "Recovered with sequelae", "Hospitalization required", "Not recovered", "Fatal", "Unknown"],
      adr_lbl: {
        first: "First Name", last: "Last Name", role: "Reporter Role", mobile: "Phone / Mobile", email: "Email (optional)",
        age: "Patient Age", ageUnit: "Unit", gender: "Sex", preg: "Pregnancy / Breastfeeding", history: "Medical History or Allergies (optional)",
        drug: "Suspected DDP Medicine", drugOther: "Other Medicine Name", drugOptOther: "Other / Non-DDP Medicine", drugPlaceholder: "— Select medicine —",
        dose: "Dose Taken", dosePh: "e.g. 50 mg once daily", route: "Route of Administration", indication: "Indication (Reason for use)", indicationPh: "e.g. Hypertension",
        drugStart: "Start Date", drugStop: "Stop Date / Ongoing", drugStopPh: "Ongoing or stop date", batch: "Batch / Lot Number (optional)", concurrent: "Concomitant Medications (optional)",
        desc: "Detailed Description of Adverse Event", eventStart: "Onset Date", serious: "Seriousness", outcome: "Outcome", treat: "Action / Treatment Taken (optional)",
        consent: "I understand this demo form does not send any data, and the final portal handles reports under strict privacy rules.",
        sumReporter: "Reporter:", sumContact: "Contact:", sumPatient: "Patient:", sumDrug: "Suspected Drug:", sumSerious: "Seriousness:", sumOutcome: "Outcome:", sumDesc: "Event Description:"
      },
      adr_err_1: "Enter the reporter's first name, last name, and phone number.",
      adr_err_2: (unit, maxVal) => `Enter a valid patient age (0 to ${maxVal} ${unit}).`,
      adr_err_3: "Select or enter the suspected medicine.",
      adr_err_4: "Enter a description of the adverse event.",
      adr_err_seriousness: "Please select the seriousness of the adverse event.",
      adr_err_consent: "Check the privacy acknowledgment box to view the preview summary.",
      adr_confirm_discard: "Entered preview data will be cleared. Close this window?",
      clinical_heading: "Scientific Summary & Drug Class",
      clinical_disclaimer: "Provided for general and healthcare professional reference only. Treatment decisions must rely on physician assessment and official prescribing documents.",
      safety_heading: "Safety Information & Pharmacovigilance",
      safety_body: "Specific warnings, contraindications, and interactions must be confirmed from the official prescribing leaflet or a physician/pharmacist. Individual monographs are not yet loaded in this preview. If you experience any adverse event, consult your physician immediately and report it via official channels.",
      safety_high_alert: "Caution: This medicine requires careful physician monitoring and reference to the official prescribing monograph.",
      safety_btn: "ADR Reporting Guide for This Product",
      dl_live_short: "Official product page ↗",
      dl_leaflet_d: "Leaflet not yet published; request a copy via scientific inquiry.",
      dl_request_btn: "Request Leaflet →",
      leaflet_prefill: (nm) => `Please provide the official leaflet for ${nm}.`,
      form_name: "Full Name",
      form_role: "Profession / Role",
      role_physician: "Physician",
      role_pharmacist: "Pharmacist",
      role_researcher: "Researcher",
      role_partner: "Business Partner / Distributor",
      form_email: "Email",
      form_phone: "Phone",
      form_product: "Medicine",
      form_message: "Message",
      form_demo_banner: "Preview mode: online submission is disabled in this demo. Call +98 21 8861 0479 for real inquiries.",
      form_submit_demo: "Preview Message (Not Sent)",
      form_not_sent_demo: "This is a preview demo and your message was not sent. Contact us directly at +98 21 8861 0479 or via WhatsApp.",
      modal_footer_adr: "Report Adverse Event",
      modal_footer_inquiry: "Scientific Inquiry",
      part_modal_title: "B2B Partnership Inquiry",
      part_org: "Organization / Company",
      part_type: "Collaboration Track",
      part_msg: "Details",
      sources_label: "Scientific References",
      open_live_source: "View on official website ↗",
      not_found_title: "Content Not Found",
      not_found_desc: "The requested address is invalid or does not exist.",
      showing_label: (shown, total) => `Showing ${shown} of ${total} products`
    }
  };

  let currentLang = "fa";
  let editorialFilter = "all";
  let lastActiveProduct = null;
  let visibleLimit = PAGE_SIZE;
  let selectedBentoArea = "قلبی و عروقی";
  let activeScrollyIdx = 0;
  let scrollyInView = false;
  let revealObserver = null;
  let scrollySectionObserver = null;
  let counterObserver = null;
  let countersAnimated = false;
  let heroCanvasRaf = null;
  let heroInView = true;
  let heroCanvasObserver = null;
  let lastFocusedEl = null;
  let adrWizardState = createInitialAdrState("");

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key] !== undefined) ? I18N[currentLang][key] : I18N.fa[key];
  }

  function toFaDigits(val) {
    return String(val ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  }

  function fmtNum(val) {
    return currentLang === "fa" ? toFaDigits(val) : String(val);
  }

  /* Product localization helpers */
  function pName(p) {
    return (currentLang === "en" && EN.products[p.slug]?.name) || p.name;
  }
  function pGeneric(p) {
    const raw = p.acf_fields.generic_name;
    if (raw === MISSING_RAW) return t("missing_public");
    return (currentLang === "en" && EN.products[p.slug]?.generic) || raw;
  }
  function pActive(p) {
    const raw = p.acf_fields.active_ingredient;
    if (raw === MISSING_RAW) return t("missing_public");
    return (currentLang === "en" && EN.products[p.slug]?.active) || raw;
  }
  function pClass(p) {
    const raw = p.drug_class || "";
    if (!raw) return "—";
    return (currentLang === "en" && EN.classes[raw]) || raw;
  }
  function pForm(raw) {
    if (!raw || raw === MISSING_RAW) return t("missing_public");
    return (currentLang === "en" && EN.forms[raw]) || raw;
  }
  function pAreaLabel(rawArea) {
    if (currentLang === "fa") return rawArea;
    return splitMulti(rawArea).map((a) => EN.areas[a] || a).join(" | ");
  }
  function pSummary(p) {
    return (currentLang === "en" && EN.products[p.slug]?.summary) || p.summary || "";
  }
  function pAreaSingle(faArea) {
    return currentLang === "en" ? (EN.areas[faArea] || faArea) : faArea;
  }
  function pAreaDesc(item) {
    return currentLang === "en" ? (EN.areaDescs[item.name] || item.desc_fa) : item.desc_fa;
  }

  function createInitialAdrState(preselect) {
    return {
      step: 1, maxStep: 1, submitted: false, error: "", dirty: false,
      data: {
        reporter_first: "", reporter_last: "", reporter_role: t("adr_roles")[0], reporter_email: "", reporter_mobile: "",
        patient_age: "", patient_age_unit: t("adr_age_units")[0], patient_gender: t("adr_genders")[0], patient_pregnancy: t("adr_pregnancy")[0], patient_history: "",
        drug_name: preselect || "", drug_other: "", drug_dose: "", drug_route: t("adr_routes")[0], drug_indication: "",
        drug_batch: "", drug_start: "", drug_stop: "", drug_concurrent: "",
        adr_desc: "", adr_start: "", adr_seriousness: "", adr_outcome: t("adr_outcomes")[0], adr_treatment: "", adr_consent: false
      }
    };
  }

  const els = {
    metaDesc: document.getElementById("metaDescriptionTag"),
    progressBar: document.getElementById("readingProgressBar"),
    header: document.querySelector("header.ddp-header"),
    footer: document.querySelector("footer"),
    frontMain: document.getElementById("frontPageMain"),
    galleryRouteView: document.getElementById("galleryRouteView"),
    galleryRouteMount: document.getElementById("galleryRouteMount"),
    megaProductsBtn: document.getElementById("megaProductsBtn"),
    megaProductsPanel: document.getElementById("megaProductsPanel"),
    megaCompanyBtn: document.getElementById("megaCompanyBtn"),
    megaCompanyPanel: document.getElementById("megaCompanyPanel"),
    search: document.getElementById("productSearch"),
    filterArea: document.getElementById("filterArea"),
    filterActive: document.getElementById("filterActive"),
    filterForm: document.getElementById("filterForm"),
    filterDose: document.getElementById("filterDose"),
    resetBtn: document.getElementById("resetFiltersBtn"),
    resultsCount: document.getElementById("resultsCount"),
    grid: document.getElementById("productsGrid"),
    loadMoreWrap: document.getElementById("loadMoreWrap"),
    loadMoreBtn: document.getElementById("loadMoreBtn"),
    emptyState: document.getElementById("emptyState"),
    langToggle: document.getElementById("langToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileMenu: document.getElementById("mobileMenu"),
    headerSearchBtn: document.getElementById("headerSearchBtn"),
    headerPartnerCta: document.getElementById("headerPartnerCta"),
    productModal: document.getElementById("productModal"),
    closeProductModal: document.getElementById("closeProductModal"),
    readerModal: document.getElementById("readerModal"),
    closeReaderModal: document.getElementById("closeReaderModal"),
    partnerModal: document.getElementById("partnerModal"),
    closePartnerModal: document.getElementById("closePartnerModal"),
    scientificForm: document.getElementById("scientificInquiryForm"),
    inquiryFeedback: document.getElementById("inquiryFeedback"),
    partnerForm: document.getElementById("partnerForm"),
    partnerFeedback: document.getElementById("partnerFeedback"),
    modalJumpInquiry: document.getElementById("modalJumpInquiry"),
    modalRequestLeafletBtn: document.getElementById("modalRequestLeafletBtn")
  };

  /* Official WhatsApp Logo SVG (Recognizable speech bubble + tail + phone handset) */
  function whatsappLogoSvg(cls = "w-5 h-5") {
    return `<svg class="${cls}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4C9.4 4 4 9.2 4 15.7c0 2.3.7 4.4 1.9 6.2L4.2 28l6.4-1.7c1.6.9 3.5 1.3 5.4 1.3 6.6 0 12-5.2 12-11.7C28 9.2 22.6 4 16 4z" fill="#25D366" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M21.9 19.3c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5-.1-.1-.6-1.6-.9-2.1-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.3-.6-.4z" fill="#FFFFFF"/>
    </svg>`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(u) {
    const raw = String(u || "").trim();
    if (!raw) return "#";
    if (/^(https?:|mailto:|tel:|#)/i.test(raw)) return raw;
    return "#";
  }

  function safeImgSrc(u, fallback) {
    const raw = String(u || "").trim();
    if (/^assets\/img\/[a-zA-Z0-9._-]+$/i.test(raw)) return raw;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "https:" && /(^|\.)ddp-group\.com$/i.test(parsed.hostname)) return parsed.href;
    } catch (_e) { /* invalid url */ }
    return fallback;
  }

  function norm(str) {
    const map = { "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9", "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
    return String(str ?? "")
      .replace(/[۰-۹٠-٩]/g, (d) => map[d] || d)
      .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/ة/g, "ه")
      .replace(/[\u0640\u064b-\u065f\u0670\u200c\/\-–—]+/g, " ")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }

  function splitMulti(val) {
    return String(val || "").split("|").map((s) => s.trim()).filter(Boolean);
  }

  function formatDosePart(part) {
    const s = String(part || "").trim();
    if (!s || s === MISSING_RAW) return null;
    const m = s.match(/^([0-9./+\sA-Za-z-]+?)\s*\(([^)]+)\)\s*$/);
    if (m) {
      const lbl = m[2].trim();
      return { ltr: m[1].trim(), label: currentLang === "en" ? (EN.doseLabels[lbl] || lbl) : lbl };
    }
    return { ltr: s, label: "" };
  }

  function renderDoseChips(rawDose, maxCount = 6) {
    const parts = splitMulti(rawDose).map(formatDosePart).filter(Boolean);
    if (!parts.length) return `<span class="text-xs font-medium text-[#475569]">${esc(t("missing_public"))}</span>`;
    return parts.slice(0, maxCount).map((d) =>
      `<span class="inline-flex items-center gap-1"><bdi class="ddp-dose-chip" dir="ltr">${esc(d.ltr)}</bdi>${d.label ? `<span class="text-[11px] font-medium text-[#475569]">(${esc(d.label)})</span>` : ""}</span>`
    ).join("");
  }

  function renderDoseInline(rawDose) {
    const parts = splitMulti(rawDose).map(formatDosePart).filter(Boolean);
    if (!parts.length) return `<span class="text-[#475569]">${esc(t("missing_public"))}</span>`;
    const first = parts[0];
    const extra = parts.length > 1 ? ` <bdi class="text-[10px] font-semibold text-[#475569] ms-0.5" dir="ltr">+${parts.length - 1}</bdi>` : "";
    return `<bdi class="font-latin font-bold" dir="ltr">${esc(first.ltr)}</bdi>${first.label ? ` <span class="text-[11px] font-medium text-[#475569]">(${esc(first.label)})</span>` : ""}${extra}`;
  }

  function formatWorkingHours(raw) {
    if (currentLang === "en") return EN.meta.working_hours || "Saturday to Wednesday, 8:00 AM – 5:00 PM";
    return toFaDigits(String(raw || "شنبه تا چهارشنبه ساعت ۸ تا ۱۷").replace(/\s*الی\s*/g, " تا "));
  }

  function setMetaDescription(text) {
    if (els.metaDesc && text) els.metaDesc.setAttribute("content", text);
  }

  function setPageTitle(subTitle) {
    document.title = subTitle ? `${subTitle} | ${t("page_title")}` : t("page_title");
  }

  function fallbackSvg(label) {
    const safe = esc((label || "DDP").slice(0, 18));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="#F4F7FA"/><circle cx="160" cy="96" r="30" fill="#E6F0FF"/><path d="M148 96h24M160 84v24" stroke="#0052CC" stroke-width="3.5" stroke-linecap="round"/><text x="160" y="156" font-family="Vazirmatn,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#0A2540">${safe}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function attachFallbacks(root) {
    root.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        img.src = img.getAttribute("data-fallback");
      });
    });
  }

  function getAreaCounts() {
    const counts = new Map();
    PRODUCTS.forEach((p) => {
      splitMulti(p.acf_fields.therapeutic_area).forEach((area) => counts.set(area, (counts.get(area) || 0) + 1));
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }

  function getPublicNewsEvents() {
    return NEWS_EVENTS.filter((ev) => !ev.needs_management_review && ev.featured_image && Array.isArray(ev.paragraphs) && ev.paragraphs.length > 0);
  }

  function getTherapeuticVisual(area) {
    const a = String(area || "");
    if (a.includes("قلب")) return { color: "#B91C1C", soft: "rgba(185,28,28,0.10)", bg: "#FEF2F2", svg: `<path d="M16 26S6 19.6 6 12.2C6 8.8 8.7 6 12 6c1.9 0 3.2.9 4 2.1C16.8 6.9 18.1 6 20 6c3.3 0 6 2.8 6 6.2C26 19.6 16 26 16 26z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 15.5h3l1.7-3.5 2.6 7 1.7-3.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` };
    if (a.includes("گوارش")) return { color: "#0F766E", soft: "rgba(15,118,110,0.11)", bg: "#E6F7F5", svg: `<path d="M14 5v5c0 2.5-5 3.5-5 9.5C9 23.6 12 26 15.5 26c4.2 0 7.5-3.2 7.5-7.8 0-4.4-3-7.7-6-8.2V5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="18.5" r="2.2" fill="currentColor"/>` };
    if (a.includes("دیابت")) return { color: "#0052CC", soft: "rgba(0,82,204,0.11)", bg: "#E6F0FF", svg: `<path d="M16 5S8 13.8 8 19.2A8 8 0 0024 19.2C24 13.8 16 5 16 5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 19.5h6M16 16.5v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    if (a.includes("مغز") || a.includes("اعصاب")) return { color: "#4338CA", soft: "rgba(67,56,202,0.11)", bg: "#EEF2FF", svg: `<path d="M16 7a5 5 0 00-5 5 4 4 0 00-3 3.9 4 4 0 002.6 3.7A4 4 0 0016 25M16 7a5 5 0 015 5 4 4 0 013 3.9 4 4 0 01-2.6 3.7A4 4 0 0116 25" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 7v18M12 13h2M18 17h2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>` };
    if (a.includes("نادر") || a.includes("متابولیک")) return { color: "#0E7490", soft: "rgba(14,116,144,0.11)", bg: "#ECFEFF", svg: `<polygon points="16,5 25,10.2 25,21.8 16,27 7,21.8 7,10.2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="3.2" fill="currentColor"/>` };
    if (a.includes("درد") || a.includes("التهاب")) return { color: "#C2410C", soft: "rgba(194,65,12,0.11)", bg: "#FFF7ED", svg: `<path d="M18 4L8 18h7l-1 10 10-14h-7l1-10z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` };
    if (a.includes("تنفس") || a.includes("آلرژی")) return { color: "#0284C7", soft: "rgba(2,132,199,0.11)", bg: "#F0F9FF", svg: `<path d="M16 6v9M16 12c-3-1-8 1-9 7.5-.4 3.2 1.8 5.5 4.5 5.5 2.5 0 3.5-2 3.5-6M16 12c3-1 8 1 9 7.5.4 3.2-1.8 5.5-4.5 5.5-2.5 0-3.5-2-3.5-6" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    if (a.includes("عفونی")) return { color: "#7C3AED", soft: "rgba(124,58,237,0.11)", bg: "#F5F3FF", svg: `<path d="M16 5l9 3.6v7.1c0 5.4-3.7 9.4-9 11.3-5.3-1.9-9-5.9-9-11.3V8.6L16 5z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12.5 16l2.3 2.3 4.7-4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` };
    if (a.includes("گیاهی")) return { color: "#15803D", soft: "rgba(21,128,61,0.11)", bg: "#F0FDF4", svg: `<path d="M25 7C14 7 7 13.5 7 23c9.5 0 18-5.5 18-16z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 25c3.5-5 8-9 14-12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    if (a.includes("مخدر")) return { color: "#334155", soft: "rgba(51,65,85,0.11)", bg: "#F1F5F9", svg: `<path d="M16 6v20M9 11h14M10 11l-3 7h6l-3-7zm12 0l-3 7h6l-3-7z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` };
    return { color: "#0A2540", soft: "rgba(10,37,64,0.10)", bg: "#F1F5F9", svg: `<rect x="7" y="7" width="18" height="18" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/><path d="M16 12v8M12 16h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>` };
  }

  /* Accessible Modal Focus Trap, inert Background & Restore */
  function getActiveModal() {
    if (!els.partnerModal.classList.contains("hidden")) return els.partnerModal;
    if (!els.readerModal.classList.contains("hidden")) return els.readerModal;
    if (!els.productModal.classList.contains("hidden")) return els.productModal;
    return null;
  }

  function setBackgroundInert(inert) {
    [els.header, els.frontMain, els.galleryRouteView, els.footer].forEach((node) => {
      if (!node) return;
      if (inert) { node.setAttribute("inert", ""); node.setAttribute("aria-hidden", "true"); }
      else { node.removeAttribute("inert"); node.removeAttribute("aria-hidden"); }
    });
  }

  function getFocusable(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((el) => el.offsetParent !== null && !el.closest(".hidden"));
  }

  function onModalOpen(modalEl) {
    if (!lastFocusedEl) lastFocusedEl = document.activeElement;
    document.body.style.overflow = "hidden";
    setBackgroundInert(true);
    const focusables = getFocusable(modalEl);
    if (focusables.length) setTimeout(() => focusables[0].focus({ preventScroll: true }), 20);
  }

  function syncBodyLockAndRestore() {
    if (!getActiveModal()) {
      document.body.style.overflow = "";
      setBackgroundInert(false);
      setPageTitle("");
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function" && document.body.contains(lastFocusedEl)) {
        lastFocusedEl.focus({ preventScroll: true });
      }
      lastFocusedEl = null;
    }
  }

  function clearAdrPiiIfDoneOrDiscard(askConfirm) {
    if (adrWizardState.submitted || !adrWizardState.dirty) {
      adrWizardState = createInitialAdrState("");
      return true;
    }
    if (askConfirm && !window.confirm(t("adr_confirm_discard"))) return false;
    adrWizardState = createInitialAdrState("");
    return true;
  }

  function getAgeMax(unit) {
    const u = String(unit || "");
    if (u === "ماه" || u === "Months") return 1500;
    if (u === "روز" || u === "Days") return 45000;
    return 125;
  }

  function isValidPatientAge(ageVal, unit) {
    if (ageVal === "" || ageVal === null || ageVal === undefined) return false;
    const n = Number(ageVal);
    return Number.isFinite(n) && n >= 0 && n <= getAgeMax(unit);
  }

  function resetAllFilters(keepArea = "") {
    els.search.value = "";
    els.filterArea.value = keepArea;
    els.filterActive.value = "";
    els.filterForm.value = "";
    els.filterDose.value = "";
    visibleLimit = PAGE_SIZE;
    applyFilters();
  }

  function closeAllModals(askAdrConfirm = false) {
    const wasAdrOpen = !els.readerModal.classList.contains("hidden") && Boolean(document.getElementById("adrWizardRoot"));
    if (wasAdrOpen && !clearAdrPiiIfDoneOrDiscard(askAdrConfirm)) return false;
    els.productModal.classList.add("hidden");
    els.readerModal.classList.add("hidden");
    els.partnerModal.classList.add("hidden");
    document.getElementById("readerBody").innerHTML = "";
    closeMegaMenus();
    closeMobileMenu();
    syncBodyLockAndRestore();
    return true;
  }

  /* 1. Reading Progress Bar */
  function initReadingProgressBar() {
    let ticking = false;
    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      if (els.progressBar) els.progressBar.style.width = `${pct.toFixed(1)}%`;
      document.body.classList.toggle("is-scrolled", scrollTop > 40);
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* 2. Lightweight Hero Molecular Canvas */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroMolecularCanvas");
    const heroSection = document.getElementById("top");
    if (!canvas || !heroSection) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (heroCanvasRaf) cancelAnimationFrame(heroCanvasRaf);
    if (heroCanvasObserver) heroCanvasObserver.disconnect();

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, dpr = 1, lastResizeWidth = 0, lastResizeHeight = 0, nodes = [];

    const seedNodes = () => {
      const count = width < 640 ? 18 : 42;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: i % 5 === 0 ? 2.5 : 1.7, teal: i % 3 === 0
      }));
    };

    const resize = (forceSeed) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const nextW = Math.max(300, Math.round(rect.width));
      const nextH = Math.max(300, Math.round(rect.height));
      const wChanged = Math.abs(nextW - lastResizeWidth) >= 2;
      const hChanged = Math.abs(nextH - lastResizeHeight) >= 2;
      if (!forceSeed && !wChanged && !hChanged) return false;
      width = nextW; height = nextH; lastResizeWidth = nextW; lastResizeHeight = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (forceSeed || wChanged || !nodes.length) seedNodes();
      else nodes.forEach((n) => { if (n.y > height) n.y = height - 4; if (n.x > width) n.x = width - 4; });
      return true;
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 90 : 132;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (advance) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.2;
            ctx.strokeStyle = a.teal ? `rgba(94, 234, 212, ${alpha.toFixed(3)})` : `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        ctx.fillStyle = a.teal ? "rgba(94, 234, 212, 0.52)" : "rgba(147, 197, 253, 0.52)";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    resize(true); drawFrame(false);
    window.addEventListener("resize", () => {
      if (resize(false)) drawFrame(false);
    }, { passive: true });

    if (prefersReduced || window.innerWidth < 640) return;

    const startLoop = () => {
      if (heroCanvasRaf) return;
      const loop = () => {
        if (!heroInView || document.hidden) { heroCanvasRaf = null; return; }
        drawFrame(true);
        heroCanvasRaf = requestAnimationFrame(loop);
      };
      heroCanvasRaf = requestAnimationFrame(loop);
    };

    if ("IntersectionObserver" in window) {
      heroCanvasObserver = new IntersectionObserver((entries) => {
        heroInView = entries.some((e) => e.isIntersecting);
        if (heroInView) startLoop();
        else if (heroCanvasRaf) { cancelAnimationFrame(heroCanvasRaf); heroCanvasRaf = null; }
      }, { threshold: 0.05 });
      heroCanvasObserver.observe(heroSection);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && heroInView) startLoop(); });
    startLoop();
  }

  /* 3. Header, Mega Menus & Footer (Uniform typography + Official WhatsApp logo) */
  function closeMegaMenus() {
    els.megaProductsPanel.classList.add("hidden");
    els.megaCompanyPanel.classList.add("hidden");
    els.megaProductsBtn.setAttribute("aria-expanded", "false");
    els.megaCompanyBtn.setAttribute("aria-expanded", "false");
  }
  function closeMobileMenu() {
    els.mobileMenu.classList.add("hidden");
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function bindAnchorLinks(root) {
    root.querySelectorAll("a.nav-anchor[href^='#']").forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href.startsWith("#/")) return;
        const targetId = href.slice(1);
        closeMegaMenus(); closeMobileMenu();
        if (!els.galleryRouteView.classList.contains("hidden")) {
          e.preventDefault();
          hideGalleryRouteView();
          history.replaceState(null, "", href);
          const el = document.getElementById(targetId);
          if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
        }
      });
    });
  }

  function bindMobileMenuLinks() {
    els.mobileMenu.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        const href = el.getAttribute("href") || "";
        closeMobileMenu(); closeMegaMenus();
        if (href.startsWith("#/")) setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 20);
      });
    });
  }

  function renderMegaMenus() {
    const areaCounts = getAreaCounts();
    els.megaProductsPanel.innerHTML = `
      <div class="text-xs font-bold text-[#475569] mb-3 pb-2 border-b border-[#E2E8F0]">${esc(t("mega_products_title"))}</div>
      <div class="grid grid-cols-2 gap-1.5">
        ${areaCounts.map(([area, count]) => `
          <button type="button" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-start text-xs font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC] transition-colors" data-mega-area="${esc(area)}">
            <span class="truncate">${esc(pAreaSingle(area))}</span>
            <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#E6F0FF] text-[#0052CC] shrink-0">${esc(fmtNum(count))}</span>
          </button>`).join("")}
      </div>
      <div class="mt-3 pt-2.5 border-t border-[#E2E8F0]">
        <button type="button" class="text-xs font-bold text-[#0052CC] hover:underline" data-mega-all="1">${esc(t("mega_all_products"))}</button>
      </div>`;

    els.megaProductsPanel.querySelectorAll("[data-mega-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const area = btn.getAttribute("data-mega-area");
        closeMegaMenus(); hideGalleryRouteView();
        if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
        selectedBentoArea = area;
        resetAllFilters(area);
        renderBentoAreas();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    els.megaProductsPanel.querySelector("[data-mega-all]")?.addEventListener("click", () => {
      closeMegaMenus(); hideGalleryRouteView();
      if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
      resetAllFilters("");
      document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    els.megaCompanyPanel.innerHTML = `
      <div class="text-xs font-bold text-[#475569] mb-2 pb-2 border-b border-[#E2E8F0]">${esc(t("mega_company_title"))}</div>
      <div class="space-y-1">
        <a href="#/page/about" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_about"))}</a>
        <a href="#/page/history" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("about_timeline_t"))}</a>
        <a href="#quality-rd" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_quality"))}</a>
        <a href="#/page/gallery" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_gallery"))}</a>
      </div>`;
    bindAnchorLinks(els.megaCompanyPanel);
  }

  function renderHeaderAndFooter() {
    const waDigits = String(META.whatsapp_href || "").replace(/\D/g, "").replace(/^98/, "0") || "09042804953";
    const groupText = currentLang === "fa"
      ? `زیرمجموعه ${META.parent_group_fa || "گروه دارویی اوین"}`
      : `Subsidiary of ${EN.meta.parent_group || "Avin Darou Group"}`;
    const addressText = currentLang === "fa" ? META.address : (EN.meta.address || META.address);
    const copyrightText = currentLang === "fa" ? META.copyright_fa : (EN.meta.copyright || META.copyright_en);

    document.getElementById("topUtilityBar").innerHTML = `
      <div class="flex items-center gap-3 sm:gap-4 min-w-0">
        <span class="hidden sm:inline opacity-85 truncate">${esc(groupText)}</span>
        <a href="${esc(safeUrl(META.phone_href))}" class="font-latin hover:underline opacity-95 inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span>${esc(META.phone_display)}</span>
        </a>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <a href="#/page/adr" class="adr-top-btn" data-tooltip="${esc(t("top_adr_tooltip"))}" aria-label="${esc(t("top_adr"))}">
          <span class="adr-pulse-dot" aria-hidden="true"></span>
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
          <span>${esc(t("top_adr"))}</span>
        </a>
      </div>`;

    /* Uniform size & color across all footer contact rows + official WhatsApp icon */
    document.getElementById("footerMount").innerHTML = `
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="assets/img/logo-ddp-white.png" alt="${esc(currentLang === "fa" ? "لوگوی سفید شرکت داروسازی دارو درمان پارس (DDP)" : "Darou Darman Pars (DDP) white logo")}" width="161" height="160" class="ddp-logo-footer" />
          <p class="text-xs leading-relaxed text-slate-300">${esc(t("footer_about_note"))}</p>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_links"))}</h3>
          <ul class="space-y-2.5 text-sm text-slate-200">
            <li><a href="#products-archive" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_products"))}</a></li>
            <li><a href="#therapeutic-areas" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_areas"))}</a></li>
            <li><a href="#quality-rd" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_quality"))}</a></li>
            <li><a href="#/page/about" class="hover:text-white transition-colors">${esc(t("nav_about"))}</a></li>
            <li><a href="#/page/gallery" class="hover:text-white transition-colors">${esc(t("nav_gallery"))}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_contact"))}</h3>
          <ul class="space-y-3 break-words">
            <li>
              <a href="${esc(safeUrl(META.phone_href))}" class="footer-contact-uniform inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-slate-100 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </span>
                <bdi class="font-latin" dir="ltr">${esc(META.phone_display)}</bdi>
              </a>
            </li>
            <li>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="footer-contact-uniform inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0">
                  ${whatsappLogoSvg("w-8 h-8")}
                </span>
                <span>${esc(t("contact_wa"))}: <bdi class="font-latin" dir="ltr">${esc(waDigits)}</bdi></span>
              </a>
            </li>
            <li>
              <a href="mailto:${esc(META.email || "")}" class="footer-contact-uniform inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-slate-100 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </span>
                <bdi class="font-latin" dir="ltr">${esc(META.email)}</bdi>
              </a>
            </li>
            <li class="footer-contact-uniform flex items-start gap-2.5 pt-0.5">
              <span class="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-slate-100 inline-flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </span>
              <span>${esc(addressText)}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_safety"))}</h3>
          <p class="text-xs text-slate-300 leading-relaxed mb-4">${esc(t("footer_safety_desc"))}</p>
          <a href="#/page/adr" class="btn-safety inline-flex items-center gap-2 px-4 py-2.5 text-xs">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
            <span>${esc(t("top_adr"))}</span>
          </a>
        </div>
      </div>
      <div class="pt-6 text-center sm:text-start text-xs text-slate-300">${esc(copyrightText)}</div>`;

    bindAnchorLinks(document.getElementById("footerMount"));
  }

  /* 4. Hero Trust, Quick Paths (Patients & Caregivers), Rich Interactive Stat Cards (Zero new URLs!) */
  function renderHeroAndQuickPaths() {
    document.getElementById("heroTrustPoints").innerHTML = `
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#14B8A6]"></span>${esc(t("hero_trust_1"))}</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-red-400"></span>${esc(t("hero_trust_2"))}</span>`;

    document.getElementById("audiencePathsGrid").innerHTML = `
      <a href="#products-archive" class="nav-anchor quick-path-card group" style="--accent-color:#0052CC;">
        <div class="w-12 h-12 rounded-xl bg-[#E6F0FF] text-[#0052CC] flex items-center justify-center shrink-0">
          <svg class="w-6 h-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="6" y="4" width="20" height="24" rx="4" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2"/>
            <path d="M12 4.5h8v4h-8z" fill="#06182B"/>
            <path d="M16 12v8M12 16h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
        </div>
        <div>
          <h2 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(t("path_hcp_title"))}</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_hcp_desc"))}</p>
        </div>
      </a>
      <a href="#/page/adr" class="quick-path-card group" style="--accent-color:#B91C1C;">
        <div class="w-12 h-12 rounded-xl bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
          <svg class="w-6 h-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 27S5 20 5 11.8C5 8.1 7.9 5 11.6 5c2 0 3.5 1 4.4 2.3C16.9 6 18.4 5 20.4 5 24.1 5 27 8.1 27 11.8 27 20 16 27 16 27z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            <path d="M8.5 16h4l2-4 3 8 2-4h4" stroke="#06182B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div>
          <h2 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#B91C1C] transition-colors">${esc(t("path_patient_title"))}</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_patient_desc"))}</p>
        </div>
      </a>
      <a href="#partnership" class="nav-anchor quick-path-card group" style="--accent-color:#0F766E;">
        <div class="w-12 h-12 rounded-xl bg-[#E6F7F5] text-[#0F766E] flex items-center justify-center shrink-0">
          <svg class="w-6 h-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="11" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2"/>
            <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#06182B" stroke-width="1.8"/>
            <path d="M5.5 16h21" stroke="currentColor" stroke-width="1.7"/>
          </svg>
        </div>
        <div>
          <h2 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0F766E] transition-colors">${esc(t("path_partner_title"))}</h2>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_partner_desc"))}</p>
        </div>
      </a>`;
    bindAnchorLinks(document.getElementById("audiencePathsGrid"));

    const areaCount = getAreaCounts().length;
    const formSet = new Set();
    PRODUCTS.forEach((p) => {
      String(p.acf_fields.dosage_form || "").split("/").map((s) => s.trim()).filter((s) => s && s !== MISSING_RAW).forEach((f) => formSet.add(f));
    });

    /* Rich tinted, graphic, animated & clickable stat cards (zero new URLs!) */
    const statCards = [
      {
        id: "statArchive", action: "archive",
        target: PRODUCTS.length,
        label: t("stat_1_label"), cta: t("stat_1_cta"),
        accent: "#0052CC", border: "#BFDBFE", bg: "linear-gradient(145deg, #EFF6FF 0%, #FFFFFF 100%)", glow: "rgba(0,82,204,0.18)",
        icon: `<rect x="4" y="7" width="16" height="10" rx="5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><path d="M12 7v10" stroke="currentColor" stroke-width="2"/>`
      },
      {
        id: "statAreas", action: "areas",
        target: areaCount,
        label: t("stat_2_label"), cta: t("stat_2_cta"),
        accent: "#0F766E", border: "#99F6E4", bg: "linear-gradient(145deg, #F0FDFA 0%, #FFFFFF 100%)", glow: "rgba(15,118,110,0.18)",
        icon: `<polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>`
      },
      {
        id: "statHistory", action: "history",
        textOnly: t("stat_3_val"),
        label: t("stat_3_label"), cta: t("stat_3_cta"),
        accent: "#0A2540", border: "#CBD5E1", bg: "linear-gradient(145deg, #F1F5F9 0%, #FFFFFF 100%)", glow: "rgba(10,37,64,0.16)",
        icon: `<circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
      },
      {
        id: "statForms", action: "forms",
        target: formSet.size,
        label: t("stat_4_label"), cta: t("stat_4_cta"),
        accent: "#4338CA", border: "#C7D2FE", bg: "linear-gradient(145deg, #EEF2FF 0%, #FFFFFF 100%)", glow: "rgba(67,56,202,0.18)",
        icon: `<rect x="4" y="4" width="7" height="7" rx="2" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="4" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="13" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="16.5" cy="16.5" r="3.5" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8"/>`
      }
    ];

    const grid = document.getElementById("animatedStatsGrid");
    grid.innerHTML = statCards.map((s) => `
      <button type="button" class="stat-card-v2 group" style="--stat-accent:${s.accent};--stat-border:${s.border};--stat-bg:${s.bg};--stat-glow:${s.glow};" data-stat-action="${s.action}">
        <svg class="stat-card-watermark" viewBox="0 0 24 24" fill="none" aria-hidden="true">${s.icon}</svg>
        <div class="flex items-center justify-between gap-2 mb-3 relative z-10">
          <span class="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm" style="background-color:#FFFFFF;border:1px solid ${s.border};color:${s.accent};">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">${s.icon}</svg>
          </span>
        </div>
        <div class="relative z-10">
          ${s.textOnly
            ? `<div class="stat-number text-2xl sm:text-[1.7rem] font-extrabold" style="color:${s.accent};">${esc(s.textOnly)}</div>`
            : `<div class="stat-number text-3xl sm:text-4xl font-extrabold" style="color:${s.accent};" dir="ltr" data-counter-target="${s.target}">${esc(fmtNum(s.target))}</div>`}
          <div class="text-xs sm:text-sm font-bold text-[#0F172A] mt-1.5">${esc(s.label)}</div>
          <div class="text-[11px] font-bold mt-2 inline-flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity" style="color:${s.accent};">${esc(s.cta)}</div>
        </div>
      </button>`).join("");

    grid.querySelectorAll("[data-stat-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-stat-action");
        if (act === "archive") {
          document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "areas") {
          document.getElementById("therapeutic-areas").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "history") {
          openHistoryModal();
        } else if (act === "forms") {
          document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => els.filterForm.focus(), 420);
        }
      });
    });

    initStatsCounters();
  }

  function initStatsCounters() {
    const section = document.getElementById("statsCounterSection");
    if (!section) return;
    const counters = Array.from(section.querySelectorAll("[data-counter-target]"));
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window) || countersAnimated) return;

    counters.forEach((el) => { el.textContent = fmtNum(0); });
    if (counterObserver) counterObserver.disconnect();
    counterObserver = new IntersectionObserver((entries, obs) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      countersAnimated = true; obs.disconnect();
      const duration = 900, start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        counters.forEach((el) => { el.textContent = fmtNum(Math.round((Number(el.getAttribute("data-counter-target")) || 0) * eased)); });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.25 });
    counterObserver.observe(section);
  }

  /* 5. Bento Grid */
  function renderBentoAreas() {
    const countMap = new Map(getAreaCounts());
    const grid = document.getElementById("bentoAreasGrid");
    grid.innerHTML = BENTO_ORDER.map((item) => {
      const count = countMap.get(item.name) || 0;
      const vis = getTherapeuticVisual(item.name);
      const isSelected = selectedBentoArea === item.name;
      const unitWord = currentLang === "fa" ? `${toFaDigits(count)} محصول` : `${count} product${count === 1 ? "" : "s"}`;
      return `
        <button type="button" class="bento-tile ${item.span} ${isSelected ? "is-selected" : ""}" style="--area-color:${vis.color};--area-soft:${vis.soft};" data-bento-area="${esc(item.name)}" aria-pressed="${isSelected ? "true" : "false"}">
          <div class="flex items-start justify-between gap-2 w-full mb-3">
            <span class="bento-icon-wrap w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background-color:${vis.bg};color:${vis.color};">
              <svg class="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">${vis.svg}</svg>
            </span>
            <span class="bento-count text-xs font-extrabold px-2.5 py-0.5 rounded-full shrink-0" style="background-color:${vis.bg};color:${vis.color};">${esc(fmtNum(count))}</span>
          </div>
          <div>
            <div class="bento-title font-extrabold text-sm text-[#0A2540] leading-snug">${esc(pAreaSingle(item.name))}</div>
            <div class="bento-sub text-[11px] text-[#475569] mt-0.5">${esc(unitWord)}</div>
          </div>
        </button>`;
    }).join("");

    grid.querySelectorAll("[data-bento-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedBentoArea = btn.getAttribute("data-bento-area");
        grid.querySelectorAll("[data-bento-area]").forEach((b) => {
          const active = b.getAttribute("data-bento-area") === selectedBentoArea;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderBentoShowcasePanel(selectedBentoArea);
      });
    });
    renderBentoShowcasePanel(selectedBentoArea);
  }

  function pickAreaSamples(areaName, matching) {
    const preferred = AREA_FLAGSHIPS[areaName];
    if (!preferred || !preferred.length) return matching.slice(0, 3);
    const chosen = [];
    preferred.forEach((slug) => {
      const found = matching.find((p) => p.slug === slug || p.name === slug);
      if (found && !chosen.includes(found)) chosen.push(found);
    });
    matching.forEach((p) => { if (chosen.length < 3 && !chosen.includes(p)) chosen.push(p); });
    return chosen.slice(0, 3);
  }

  function renderBentoShowcasePanel(areaName) {
    const panel = document.getElementById("bentoShowcasePanel");
    const meta = BENTO_ORDER.find((x) => x.name === areaName) || BENTO_ORDER[0];
    const vis = getTherapeuticVisual(meta.name);
    const matching = PRODUCTS.filter((p) => splitMulti(p.acf_fields.therapeutic_area).includes(meta.name));
    const samples = pickAreaSamples(meta.name, matching);
    const displayName = pAreaSingle(meta.name);
    const countBadge = currentLang === "fa" ? `${toFaDigits(matching.length)} داروی فعال` : `${matching.length} active drug${matching.length === 1 ? "" : "s"}`;

    panel.innerHTML = `
      <div class="bento-panel-animate">
        <div class="p-6 text-white" style="background: linear-gradient(135deg, #06182B 0%, ${vis.color} 150%);">
          <div class="flex items-center justify-between gap-3 mb-3">
            <span class="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" viewBox="0 0 32 32" fill="none" aria-hidden="true">${vis.svg}</svg>
            </span>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25">${esc(countBadge)}</span>
          </div>
          <h3 class="text-xl font-extrabold">${esc(displayName)}</h3>
          <p class="text-xs sm:text-sm text-slate-100/90 mt-2 leading-6">${esc(pAreaDesc(meta))}</p>
        </div>

        <div class="p-5 space-y-3">
          <div class="text-xs font-bold text-[#475569]">${esc(t("samples_heading"))}</div>
          <div class="space-y-2.5">
            ${samples.map((p) => {
              const fb = fallbackSvg(pName(p));
              return `
                <a href="#/products/${encodeURIComponent(p.slug)}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0052CC] hover:bg-white transition-colors text-start">
                  <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="${esc(pName(p))}" width="48" height="48" class="w-12 h-12 rounded-lg object-contain bg-white border border-[#E2E8F0] p-1 shrink-0" data-fallback="${esc(fb)}" />
                  <div class="min-w-0 flex-1">
                    <div class="font-bold text-sm text-[#0A2540] truncate">${esc(pName(p))}</div>
                    <div class="text-[11px] text-[#475569] truncate font-latin">${esc(pActive(p))}</div>
                  </div>
                  <span class="text-[11px] shrink-0">${renderDoseInline(p.acf_fields.dosage)}</span>
                </a>`;
            }).join("")}
          </div>
          <button type="button" id="bentoFilterArchiveBtn" class="btn-primary w-full py-2.5 text-sm mt-2">${esc(t("filter_area_btn")(matching.length, displayName))}</button>
        </div>
      </div>`;

    attachFallbacks(panel);
    document.getElementById("bentoFilterArchiveBtn")?.addEventListener("click", () => {
      resetAllFilters(meta.name);
      document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* 6. Scrollytelling Quality & R&D (Bilingual) */
  function pvStageSvg() {
    return `
      <div class="w-full h-full flex flex-col items-center justify-center p-6 text-center" style="background: radial-gradient(circle at 50% 42%, rgba(185,28,28,0.34) 0%, #06182B 68%);">
        <div class="relative w-28 h-28 flex items-center justify-center mb-4">
          <span class="absolute inset-0 rounded-full border border-red-400/35"></span>
          <span class="absolute inset-3 rounded-full border border-red-300/40 bg-red-500/10"></span>
          <svg class="w-16 h-16 text-red-200 relative z-10" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M18 4l12 4.5v8.5c0 6.8-5 12-12 14.5C11 29 6 23.8 6 17V8.5L18 4z" fill="#B91C1C" fill-opacity="0.35" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
            <path d="M10.5 18.5h4.2l2-4.5 3.1 9 2-4.5h3.7" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="text-lg font-extrabold text-white">${esc(currentLang === "fa" ? "فارماکوویژیلنس و پایش ایمنی" : "Pharmacovigilance & Safety Monitoring")}</div>
        <p class="text-xs text-red-100/85 mt-1.5 max-w-sm leading-relaxed">${esc(currentLang === "fa" ? "راهنمای گزارش عوارض دارویی و دسترسی به مسیرهای رسمی سازمان غذا و دارو" : "ADR reporting guidance and direct links to official national channels")}</p>
      </div>`;
  }

  function renderScrollytelling() {
    const stage = document.getElementById("scrollyVisualStage");
    const stepsEl = document.getElementById("scrollyStepsList");
    const dotsEl = document.getElementById("scrollyProgressDots");

    stage.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <div class="scrolly-visual-layer ${idx === activeScrollyIdx ? "is-active" : ""}" data-scrolly-layer="${idx}">
        ${ph.image
          ? `<img src="${esc(ph.image)}" alt="${esc(currentLang === "fa" ? ph.caption_fa : ph.caption_en)}" width="${ph.imgW}" height="${ph.imgH}" class="w-full h-full object-cover ${esc(ph.imageClass)}" loading="${idx === 0 ? "eager" : "lazy"}" />
             <div class="absolute inset-0 bg-gradient-to-t from-[#06182B]/85 via-transparent to-[#06182B]/20"></div>`
          : pvStageSvg()}
        <div class="absolute top-3.5 start-3.5 flex items-center gap-2">
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#06182B]/80 border border-white/20 text-white backdrop-blur-sm">${esc(currentLang === "fa" ? ph.code_fa : ph.code_en)}</span>
        </div>
      </div>`).join("");

    dotsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <button type="button" class="scrolly-dot-btn ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-jump="${idx}" aria-label="${esc(currentLang === "fa" ? ph.title_fa : ph.title_en)}"></button>`).join("");

    stepsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <article class="scrolly-step ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-step="${idx}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="text-xs font-bold px-3 py-1 rounded-full ${ph.isSafety ? "bg-red-500/20 text-red-200 border border-red-400/35" : "bg-[#14B8A6]/15 text-[#5EEAD4] border border-[#14B8A6]/35"}">${esc(currentLang === "fa" ? ph.step_fa : ph.step_en)} · ${esc(currentLang === "fa" ? ph.badge_fa : ph.badge_en)}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white leading-snug">${esc(currentLang === "fa" ? ph.title_fa : ph.title_en)}</h3>
        <p class="text-sm text-slate-200/90 mt-2.5 leading-7">${esc(currentLang === "fa" ? ph.desc_fa : ph.desc_en)}</p>
        <ul class="mt-4 space-y-2 text-xs sm:text-sm text-slate-200">
          ${(currentLang === "fa" ? ph.bullets_fa : ph.bullets_en).map((b) => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${ph.isSafety ? "bg-red-400" : "bg-[#14B8A6]"}"></span><span>${esc(b)}</span></li>`).join("")}
        </ul>
        <div class="mt-5">
          <button type="button" class="${ph.isSafety ? "btn-safety" : "btn-primary"} px-4 py-2 text-xs sm:text-sm" data-scrolly-action="${esc(ph.key)}">${esc(currentLang === "fa" ? ph.cta_fa : ph.cta_en)}</button>
        </div>
      </article>`).join("");

    updateScrollyCaption(activeScrollyIdx);

    dotsEl.querySelectorAll("[data-scrolly-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-scrolly-jump"));
        setScrollyPhase(idx);
        stepsEl.querySelector(`[data-scrolly-step="${idx}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    stepsEl.querySelectorAll("[data-scrolly-step]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-scrolly-action]")) return;
        setScrollyPhase(Number(card.getAttribute("data-scrolly-step")));
      });
    });

    stepsEl.querySelectorAll("[data-scrolly-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-scrolly-action");
        if (key === "pv") { history.pushState({ modal: "adr" }, "", "#/page/adr"); openAdrWizard(""); }
        else openRdTopicReader(key);
      });
    });

    initScrollyObserver();
  }

  function updateScrollyCaption(idx) {
    const ph = SCROLLY_PHASES[idx] || SCROLLY_PHASES[0];
    const bar = document.getElementById("scrollyCaptionBar");
    if (!bar) return;
    bar.innerHTML = `<span class="truncate">${esc(currentLang === "fa" ? ph.caption_fa : ph.caption_en)}</span>
      <span class="font-bold shrink-0 ${ph.isSafety ? "text-red-300" : "text-[#5EEAD4]"}">${esc(currentLang === "fa" ? ph.step_fa : ph.step_en)}</span>`;
  }

  function setScrollyPhase(idx) {
    const nextIdx = Math.max(0, Math.min(SCROLLY_PHASES.length - 1, idx));
    if (nextIdx === activeScrollyIdx) return;
    activeScrollyIdx = nextIdx;
    document.querySelectorAll("[data-scrolly-layer]").forEach((el) => el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-layer")) === activeScrollyIdx));
    document.querySelectorAll("[data-scrolly-step]").forEach((el) => el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-step")) === activeScrollyIdx));
    document.querySelectorAll("[data-scrolly-jump]").forEach((el) => el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-jump")) === activeScrollyIdx));
    updateScrollyCaption(activeScrollyIdx);
  }

  let scrollyScrollHandler = null;
  function initScrollyObserver() {
    if (scrollyScrollHandler) window.removeEventListener("scroll", scrollyScrollHandler);
    if (scrollySectionObserver) scrollySectionObserver.disconnect();
    const section = document.getElementById("quality-rd");
    const steps = Array.from(document.querySelectorAll("[data-scrolly-step]"));
    if (!section || !steps.length) return;
    let ticking = false;
    const syncActive = () => {
      ticking = false;
      if (!scrollyInView) return;
      const targetY = window.innerHeight * 0.48;
      let bestIdx = 0, bestDist = Infinity;
      steps.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - targetY);
        if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
      });
      const lastRect = steps[steps.length - 1].getBoundingClientRect();
      if (lastRect.bottom <= window.innerHeight + 40 && lastRect.top < window.innerHeight * 0.72) bestIdx = steps.length - 1;
      setScrollyPhase(bestIdx);
    };
    scrollyScrollHandler = () => { if (!scrollyInView || ticking) return; ticking = true; requestAnimationFrame(syncActive); };
    window.addEventListener("scroll", scrollyScrollHandler, { passive: true });
    if ("IntersectionObserver" in window) {
      scrollySectionObserver = new IntersectionObserver((entries) => {
        scrollyInView = entries.some((e) => e.isIntersecting);
        if (scrollyInView) syncActive();
      }, { threshold: 0.02, rootMargin: "120px 0px" });
      scrollySectionObserver.observe(section);
    } else scrollyInView = true;
  }

  function openRdTopicReader(key) {
    const topic = RD_TOPICS[key] || RD_TOPICS.formulation;
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background:${topic.soft};color:${topic.color};">${esc(currentLang === "fa" ? topic.badge_fa : topic.badge_en)}</span><span class="text-xs font-bold px-2 py-0.5 rounded-full bg-[#06182B] text-white">${esc(currentLang === "fa" ? topic.code_fa : topic.code_en)}</span>`,
      title: currentLang === "fa" ? topic.title_fa : topic.title_en,
      bodyHtml: `
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-xl border border-[#E2E8F0]" style="background:${topic.soft};">
          <div class="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0" style="color:${topic.color};">
            <svg class="w-9 h-9" viewBox="0 0 32 32" fill="none" aria-hidden="true">${topic.icon}</svg>
          </div>
          <p class="text-sm leading-7 text-[#1E293B]">${esc(currentLang === "fa" ? topic.desc_fa : topic.desc_en)}</p>
        </div>
        <ul class="space-y-2">
          ${(currentLang === "fa" ? topic.standards_fa : topic.standards_en).map((st) => `
            <li class="flex items-start gap-2.5 text-sm text-[#334155] p-3 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0]">
              <svg class="w-4 h-4 shrink-0 mt-0.5" style="color:${topic.color};" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
              <span>${esc(st)}</span>
            </li>`).join("")}
        </ul>`,
      footerHtml: `<a href="#products-archive" class="text-xs font-semibold text-[#0052CC] hover:underline" data-jump-archive="1">${esc(t("featured_all"))}</a>`
    });
    document.getElementById("readerFooter").querySelector("[data-jump-archive]")?.addEventListener("click", (e) => {
      e.preventDefault(); closeReaderModal(true); document.getElementById("products-archive").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* 7. Editorial Featured Products & 38-Product Archive */
  function renderEditorialFeatured() {
    const picked = FEATURED_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s || p.name.includes(s))).filter(Boolean);
    const list = picked.length >= 4 ? picked.slice(0, 4) : PRODUCTS.slice(0, 4);
    const hero = list[0], rest = list.slice(1);
    const mount = document.getElementById("editorialFeaturedGrid");
    if (!hero) return;
    const hFb = fallbackSvg(pName(hero));
    const heroHtml = `
      <a href="#/products/${encodeURIComponent(hero.slug)}" class="lg:col-span-6 ddp-card ddp-card-interactive overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#F4F7FA] to-white">
        <div class="p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1">
          <div>
            <span class="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full badge-blue mb-2">${esc(pAreaLabel(hero.acf_fields.therapeutic_area))}</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(pName(hero))}</h3>
            <p class="text-sm text-[#475569] font-latin mt-1">${esc(pActive(hero))}</p>
            <p class="text-sm text-[#334155] mt-3 leading-7 line-clamp-3">${esc(pSummary(hero))}</p>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span class="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#0A2540] inline-flex items-center gap-1.5">${esc(pForm(hero.acf_fields.dosage_form))} · ${renderDoseInline(hero.acf_fields.dosage)}</span>
            <span class="text-xs font-bold text-[#0052CC]">${esc(t("view_details"))} ${currentLang === "fa" ? "←" : "→"}</span>
          </div>
        </div>
        <div class="px-6 pb-6 pt-3 flex items-center justify-center bg-white border-t border-[#E2E8F0] h-56 sm:h-64">
          <img src="${esc(safeImgSrc(hero.featured_image, hFb))}" alt="${esc(pName(hero))}" width="320" height="240" class="max-h-full max-w-full object-contain mix-blend-multiply" data-fallback="${esc(hFb)}" />
        </div>
      </a>`;

    const restHtml = `
      <div class="lg:col-span-6 grid gap-4">
        ${rest.map((p) => {
          const fb = fallbackSvg(pName(p));
          return `
            <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-card ddp-card-interactive p-4 flex items-center gap-4">
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="${esc(pName(p))}" width="112" height="112" class="max-h-full max-w-full object-contain" data-fallback="${esc(fb)}" />
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <span class="text-[11px] font-bold text-[#0052CC] block truncate">${esc(pAreaLabel(p.acf_fields.therapeutic_area))}</span>
                <h3 class="text-lg font-extrabold text-[#0A2540] truncate">${esc(pName(p))}</h3>
                <p class="text-xs text-[#475569] font-latin truncate">${esc(pActive(p))}</p>
                <div class="text-xs text-[#334155] pt-1">${esc(pForm(p.acf_fields.dosage_form))} · ${renderDoseInline(p.acf_fields.dosage)}</div>
              </div>
            </a>`;
        }).join("")}
      </div>`;

    mount.innerHTML = heroHtml + restHtml;
    attachFallbacks(mount);
  }

  function populateSelect(selectEl, pairs, prevValue) {
    const sorted = pairs.sort((a, b) => a[1].localeCompare(b[1], currentLang));
    selectEl.innerHTML = `<option value="">${esc(t("all_option"))}</option>` +
      sorted.map(([val, label]) => `<option value="${esc(val)}">${esc(label)}</option>`).join("");
    if (prevValue && sorted.some(([val]) => val === prevValue)) selectEl.value = prevValue;
  }

  function buildFilters() {
    const areas = new Map(), actives = new Map(), forms = new Map(), doses = new Map();
    PRODUCTS.forEach((p) => {
      const f = p.acf_fields;
      splitMulti(f.therapeutic_area).forEach((a) => areas.set(a, pAreaSingle(a)));
      if (f.active_ingredient && f.active_ingredient !== MISSING_RAW) actives.set(f.active_ingredient, pActive(p));
      if (f.dosage_form && f.dosage_form !== MISSING_RAW) forms.set(f.dosage_form, pForm(f.dosage_form));
      if (f.dosage && f.dosage !== MISSING_RAW) splitMulti(f.dosage).forEach((d) => {
        const fp = formatDosePart(d);
        doses.set(d, fp ? (fp.label ? `${fp.ltr} (${fp.label})` : fp.ltr) : d);
      });
    });
    populateSelect(els.filterArea, Array.from(areas.entries()), els.filterArea.value);
    populateSelect(els.filterActive, Array.from(actives.entries()), els.filterActive.value);
    populateSelect(els.filterForm, Array.from(forms.entries()), els.filterForm.value);
    populateSelect(els.filterDose, Array.from(doses.entries()), els.filterDose.value);
  }

  function createProductCard(p) {
    const f = p.acf_fields;
    const actText = pActive(p);
    const activeCls = /^[A-Za-z]/.test(actText || "") ? "font-latin" : "";
    const fb = fallbackSvg(pName(p));
    return `
      <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-card ddp-card-interactive overflow-hidden flex flex-col">
        <div class="product-thumb relative">
          <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="${esc(`${pName(p)} (${actText})`)}" width="320" height="240" loading="lazy" data-fallback="${esc(fb)}" />
          ${p.needs_scientific_review ? `<span class="badge-review absolute top-2.5 end-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[#92400E] shrink-0"></span>${esc(t("pending_scientific"))}</span>` : ""}
        </div>
        <div class="p-4 flex flex-col flex-1">
          <span class="text-[11px] font-semibold text-[#0052CC] truncate mb-1">${esc(pAreaLabel(f.therapeutic_area))}</span>
          <h3 class="font-bold text-base text-[#0A2540]">${esc(pName(p))}</h3>
          <p class="text-xs text-[#475569] mt-0.5 truncate ${activeCls}">${esc(actText)}</p>
          <div class="mt-3 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-[11px]">
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(t("lbl_form"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${esc(pForm(f.dosage_form))}</span>
            </div>
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(t("lbl_dose"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${renderDoseInline(f.dosage)}</span>
            </div>
          </div>
          <div class="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-[#0052CC]">
            <span>${esc(t("view_details"))}</span>
            <svg class="w-3.5 h-3.5 rtl:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>
      </a>`;
  }

  function applyFilters() {
    const qNorm = norm(els.search.value);
    const areaVal = els.filterArea.value;
    const activeVal = els.filterActive.value;
    const formVal = els.filterForm.value;
    const doseVal = els.filterDose.value;

    const filtered = PRODUCTS.filter((p) => {
      const f = p.acf_fields;
      if (areaVal && !splitMulti(f.therapeutic_area).includes(areaVal)) return false;
      if (activeVal && f.active_ingredient !== activeVal) return false;
      if (formVal && f.dosage_form !== formVal) return false;
      if (doseVal && !splitMulti(f.dosage).includes(doseVal)) return false;
      if (qNorm) {
        const hay = norm([
          p.name, pName(p), p.slug, f.generic_name, pGeneric(p),
          f.active_ingredient, pActive(p), f.therapeutic_area, pAreaLabel(f.therapeutic_area),
          f.dosage_form, pForm(f.dosage_form), f.dosage, p.drug_class || "", pClass(p), p.summary || "", pSummary(p)
        ].join(" "));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

    const displayed = filtered.slice(0, visibleLimit);
    els.resultsCount.textContent = t("showing_label")(displayed.length, filtered.length);
    if (filtered.length === 0) {
      els.grid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      els.loadMoreWrap.classList.add("hidden");
    } else {
      els.emptyState.classList.add("hidden");
      els.grid.innerHTML = displayed.map(createProductCard).join("");
      attachFallbacks(els.grid);
      const remaining = filtered.length - displayed.length;
      if (remaining > 0) {
        els.loadMoreBtn.textContent = t("load_more")(remaining);
        els.loadMoreWrap.classList.remove("hidden");
      } else els.loadMoreWrap.classList.add("hidden");
    }
  }

  /* 8. Unified Editorial Hub: Scientific Journal, Blog & Events (ZERO Duplication!) */
  function renderEditorialHub() {
    const tabsEl = document.getElementById("editorialFilterTabs");
    const grid = document.getElementById("editorialHubGrid");
    const tabs = [
      { key: "all", label: t("ed_tab_all") },
      { key: "articles", label: t("ed_tab_articles") },
      { key: "events", label: t("ed_tab_events") }
    ];
    tabsEl.innerHTML = tabs.map((tb) =>
      `<button type="button" role="tab" aria-selected="${editorialFilter === tb.key}" class="editorial-filter-tab ${editorialFilter === tb.key ? "is-active" : ""}" data-ed-filter="${tb.key}">${esc(tb.label)}</button>`
    ).join("");
    tabsEl.querySelectorAll("[data-ed-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editorialFilter = btn.getAttribute("data-ed-filter");
        renderEditorialHub();
      });
    });

    const showArticles = editorialFilter === "all" || editorialFilter === "articles";
    const showEvents = editorialFilter === "all" || editorialFilter === "events";

    const articleCards = showArticles ? ARTICLES.map((a) => {
      const title = currentLang === "en" ? (EN.article.title || a.title) : a.title;
      const sum = currentLang === "en" ? (EN.article.summary || a.summary) : a.summary;
      const fb = fallbackSvg(title);
      const artImgSrc = String(a.featured_image || "").includes("kidney-structure") ? "assets/img/article-diabetes-ckd.jpg" : safeImgSrc(a.featured_image, fb);
      return `
        <a href="${esc(safeUrl(a.hash_route))}" class="featured-event-card grid lg:grid-cols-12 items-stretch group">
          <div class="lg:col-span-5 relative bg-[#06182B] min-h-[220px] lg:min-h-[270px] overflow-hidden">
            <img src="${esc(artImgSrc)}" alt="${esc(title)}" width="480" height="300" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" data-fallback="${esc(fb)}" />
            <span class="absolute top-3 start-3 text-[11px] font-bold px-3 py-1 rounded-full bg-[#0F766E] text-white shadow-sm">${esc(t("badge_journal"))}</span>
          </div>
          <div class="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center gap-2.5 text-xs">
                <span class="font-bold px-2.5 py-0.5 rounded-full badge-teal">${esc(t("badge_journal"))}</span>
                <span class="font-latin text-[#475569] font-semibold">${esc(a.date)}</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-[#0A2540] group-hover:text-[#0052CC] transition-colors leading-snug">${esc(title)}</h3>
              <p class="text-sm text-[#475569] leading-7">${esc(sum)}</p>
            </div>
            <div><span class="text-sm font-bold text-[#0F766E]">${esc(t("read_full"))}</span></div>
          </div>
        </a>`;
    }) : [];

    const eventCards = showEvents ? getPublicNewsEvents().map((ev) => {
      const title = currentLang === "en" ? (EN.event.title || ev.title) : ev.title;
      const sum = currentLang === "en" ? (EN.event.summary || ev.summary) : ev.summary;
      const fb = fallbackSvg(title);
      const imgSrc = ev.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : safeImgSrc(ev.featured_image, fb);
      return `
        <a href="${esc(safeUrl(ev.hash_route))}" class="featured-event-card grid lg:grid-cols-12 items-stretch group">
          <div class="lg:col-span-5 relative bg-[#06182B] min-h-[220px] lg:min-h-[270px] overflow-hidden">
            <img src="${esc(imgSrc)}" alt="${esc(title)}" width="864" height="608" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" data-fallback="${esc(fb)}" />
            <span class="absolute top-3 start-3 text-[11px] font-bold px-3 py-1 rounded-full bg-[#06182B]/85 border border-white/25 text-white backdrop-blur-sm">${esc(t("badge_featured_event"))}</span>
          </div>
          <div class="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center gap-2.5 text-xs">
                <span class="font-bold px-2.5 py-0.5 rounded-full badge-blue">${esc(t("badge_event"))}</span>
                ${ev.date ? `<span class="font-latin text-[#475569] font-semibold">${esc(ev.date)}</span>` : ""}
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-[#0A2540] group-hover:text-[#0052CC] transition-colors leading-snug">${esc(title)}</h3>
              <p class="text-sm text-[#475569] leading-7">${esc(sum)}</p>
              <div class="flex flex-wrap gap-2 pt-0.5">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#F1F5F9] text-[#0A2540] border border-[#CBD5E1]">${esc(t("badge_koreno_tag"))}</span>
              </div>
            </div>
            <div><span class="btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm">${esc(t("read_full"))}</span></div>
          </div>
        </a>`;
    }) : [];

    grid.innerHTML = [...articleCards, ...eventCards].join("");
    attachFallbacks(grid);
  }

  function renderAboutGateway() {
    const about = STATIC.about || {};
    document.getElementById("aboutSectionHeading").textContent = currentLang === "en" ? (EN.about.title || t("nav_about")) : (about.title || t("nav_about"));
    const hBtn = document.getElementById("openHistoryModalBtn");
    if (hBtn) hBtn.onclick = () => { history.pushState({ modal: "history" }, "", "#/page/history"); openHistoryModal(); };
  }

  /* 9. Designer-Grade Partnership Scene Cards + Uniform Contact & Official WhatsApp Icon */
  function partnerSceneDistribution() {
    return `<svg class="partner-scene" viewBox="0 0 280 120" fill="none" aria-hidden="true">
      <circle cx="46" cy="36" r="24" fill="#38BDF8" fill-opacity="0.16"/>
      <path d="M40 84 C88 26, 154 22, 238 66" stroke="#93C5FD" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
      <path d="M52 84 C112 96, 178 92, 230 76" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.5"/>
      <g transform="translate(88,42)">
        <rect x="0" y="10" width="60" height="32" rx="5" fill="#FFFFFF" fill-opacity="0.96"/>
        <path d="M60 18h18l11 12v12H60V18z" fill="#DBEAFE"/>
        <path d="M63 21h12l8 9H63V21z" fill="#0A2540" fill-opacity="0.75"/>
        <rect x="14" y="21" width="32" height="10" rx="2" fill="#0052CC" fill-opacity="0.18"/>
        <path d="M30 22.5v7M26.5 26h7" stroke="#0052CC" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="44" r="7" fill="#06182B"/><circle cx="18" cy="44" r="3" fill="#FFFFFF"/>
        <circle cx="72" cy="44" r="7" fill="#06182B"/><circle cx="72" cy="44" r="3" fill="#FFFFFF"/>
      </g>
      <g><circle cx="42" cy="80" r="10" fill="#FFFFFF"/><circle cx="42" cy="80" r="4.5" fill="#0052CC"/></g>
      <g><circle cx="234" cy="64" r="11" fill="#38BDF8"/><circle cx="234" cy="64" r="5" fill="#FFFFFF"/></g>
      <circle cx="164" cy="24" r="5" fill="#93C5FD"/>
    </svg>`;
  }

  function partnerSceneManufacturing() {
    return `<svg class="partner-scene" viewBox="0 0 280 120" fill="none" aria-hidden="true">
      <circle cx="215" cy="36" r="34" fill="#14B8A6" fill-opacity="0.18"/>
      <rect x="28" y="34" width="66" height="62" rx="10" fill="#FFFFFF" fill-opacity="0.95"/>
      <rect x="40" y="47" width="16" height="16" rx="8" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="65" y="47" width="16" height="16" rx="8" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="40" y="70" width="16" height="16" rx="8" fill="#0F766E" fill-opacity="0.22" stroke="#0F766E" stroke-width="1.8"/>
      <rect x="65" y="70" width="16" height="16" rx="8" fill="#14B8A6" stroke="#0F766E" stroke-width="1.8"/>
      <path d="M98 62h38" stroke="#5EEAD4" stroke-width="2.5" stroke-dasharray="4 4"/>
      <g transform="translate(136,20)">
        <path d="M30 8h20v18l22 44a8 8 0 01-7.2 11.5H15.2A8 8 0 018 70l22-44V8z" fill="#FFFFFF" fill-opacity="0.94"/>
        <path d="M18 58h44l9 18a4 4 0 01-3.6 5.5H12.6A4 4 0 019 76l9-18z" fill="#14B8A6" fill-opacity="0.65"/>
        <rect x="26" y="4" width="28" height="6" rx="3" fill="#0F766E"/>
        <circle cx="34" cy="68" r="3" fill="#FFFFFF"/><circle cx="47" cy="72" r="2.2" fill="#FFFFFF"/>
      </g>
      <circle cx="234" cy="66" r="18" fill="none" stroke="#5EEAD4" stroke-width="2.2" stroke-dasharray="6 4"/>
      <circle cx="234" cy="66" r="7" fill="#FFFFFF" fill-opacity="0.9"/>
      <path d="M234 55v22M223 66h22" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  function partnerSceneExport() {
    return `<svg class="partner-scene" viewBox="0 0 280 120" fill="none" aria-hidden="true">
      <circle cx="116" cy="60" r="44" fill="#1E3A8A" fill-opacity="0.35" stroke="#93C5FD" stroke-width="1.6"/>
      <ellipse cx="116" cy="60" rx="22" ry="44" stroke="#93C5FD" stroke-opacity="0.6" stroke-width="1.4"/>
      <path d="M72 60h88M80 39h72M80 81h72" stroke="#93C5FD" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M116 56 Q168 18 228 38" stroke="#5EEAD4" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round"/>
      <path d="M126 68 Q174 52 228 76" stroke="#93C5FD" stroke-width="1.8" stroke-dasharray="4 4" stroke-linecap="round"/>
      <circle cx="116" cy="56" r="7" fill="#5EEAD4"/><circle cx="116" cy="56" r="3" fill="#06182B"/>
      <circle cx="228" cy="38" r="7" fill="#FFFFFF"/><circle cx="228" cy="38" r="3" fill="#0052CC"/>
      <circle cx="228" cy="76" r="6" fill="#FFFFFF"/><circle cx="228" cy="76" r="2.6" fill="#0F766E"/>
      <g transform="translate(184,78)">
        <rect x="0" y="0" width="44" height="30" rx="6" fill="#FFFFFF" fill-opacity="0.96"/>
        <path d="M8 10h16M8 17h26M8 23h12" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="34" cy="10" r="5" fill="#0F766E"/>
        <path d="M31.6 10l1.6 1.6 3.2-3.2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`;
  }

  function renderPartnershipAndContact() {
    const partnerConfigs = [
      { idx: 1, type: "distribution", color: "#0052CC", accent2: "#38BDF8", bannerBg: "linear-gradient(135deg, #06182B 0%, #0B3A7A 58%, #0052CC 100%)", scene: partnerSceneDistribution() },
      { idx: 2, type: "cmo", color: "#0F766E", accent2: "#14B8A6", bannerBg: "linear-gradient(135deg, #042F2E 0%, #0F5E58 56%, #0D9488 100%)", scene: partnerSceneManufacturing() },
      { idx: 3, type: "export", color: "#1E3A8A", accent2: "#5EEAD4", bannerBg: "linear-gradient(135deg, #06182B 0%, #102A54 55%, #1E40AF 100%)", scene: partnerSceneExport() }
    ];

    const partGrid = document.getElementById("partnershipGrid");
    partGrid.innerHTML = partnerConfigs.map((pc) => `
      <button type="button" class="partner-card group" style="--partner-color:${pc.color};--partner-accent2:${pc.accent2};--partner-banner-bg:${pc.bannerBg};" data-partner-type="${pc.type}">
        <div class="partner-visual-banner">
          <span class="absolute top-3 start-3 font-latin text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-white backdrop-blur-sm">0${pc.idx}</span>
          <span class="absolute top-3 end-3 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/90 text-[#0A2540]">${esc(t(`part_${pc.idx}_tag`))}</span>
          ${pc.scene}
        </div>
        <div class="p-6 flex flex-col flex-1 w-full">
          <h3 class="font-extrabold text-base sm:text-lg text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(t(`part_${pc.idx}_t`))}</h3>
          <p class="text-sm text-[#475569] mt-2 leading-relaxed flex-1">${esc(t(`part_${pc.idx}_d`))}</p>
          <div class="mt-5 pt-3.5 border-t border-[#E2E8F0] w-full flex items-center justify-between text-xs font-extrabold" style="color:${pc.color};">
            <span>${esc(t(`part_${pc.idx}_cta`))}</span>
          </div>
        </div>
      </button>`).join("");

    partGrid.querySelectorAll("[data-partner-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-partner-type");
        history.pushState({ modal: "partner", type }, "", "#/page/partner");
        openPartnerModal(type);
      });
    });

    const c = STATIC.contact || {};
    const addressText = currentLang === "fa" ? c.address : (EN.meta.address || c.address);
    const hoursText = formatWorkingHours(c.working_hours);
    const waDigits = c.whatsapp_display || "09042804953";

    document.getElementById("contactSectionHeading").textContent = currentLang === "fa" ? (c.title || t("nav_contact")) : "Contact Darou Darman Pars";

    /* Uniform font size & color across all 5 Contact cards + Official WhatsApp icon + No "مستقیم" */
    document.getElementById("contactContentMount").innerHTML = `
      <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
        <div class="ddp-card p-5 flex items-center gap-3.5">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg></span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_phone"))}</div>
            <a href="${esc(safeUrl(c.phone_href))}" class="contact-val-uniform font-latin block mt-0.5"><bdi dir="ltr">${esc(c.phone_display)}</bdi></a>
          </div>
        </div>
        <div class="ddp-card p-5 flex items-center gap-3.5">
          <span class="w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0">${whatsappLogoSvg("w-11 h-11")}</span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_wa"))}</div>
            <a href="${esc(safeUrl(c.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="contact-val-uniform font-latin block mt-0.5"><bdi dir="ltr">${esc(waDigits)}</bdi></a>
          </div>
        </div>
        <div class="ddp-card p-5 flex items-center gap-3.5">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_email"))}</div>
            <a href="mailto:${esc(c.email || "")}" class="contact-val-uniform font-latin block mt-0.5 break-all"><bdi dir="ltr">${esc(c.email)}</bdi></a>
          </div>
        </div>
        <div class="ddp-card p-5 flex items-center gap-3.5">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_hours"))}</div>
            <div class="contact-val-uniform mt-0.5">${esc(hoursText)}</div>
          </div>
        </div>
        <div class="ddp-card p-5 sm:col-span-2 flex items-center gap-3.5 bg-[#F8FAFC]">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>
          <div class="min-w-0">
            <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_address"))}</div>
            <div class="contact-val-uniform mt-0.5">${esc(addressText)}</div>
          </div>
        </div>
      </div>
      <div class="lg:col-span-6 ddp-card p-6 bg-[#F4F7FA]">
        <h3 class="font-bold text-[#0A2540] mb-3">${esc(t("contact_form_t"))}</h3>
        <div class="mb-4 p-3 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-xs text-[#92400E] leading-relaxed">${esc(t("form_demo_banner"))}</div>
        <form id="contactForm" class="space-y-3">
          <div class="grid sm:grid-cols-2 gap-3">
            <div><label for="contactName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_name"))}</label><input id="contactName" name="full_name" type="text" required maxlength="100" class="ddp-input w-full px-3 py-2" /></div>
            <div><label for="contactPhone" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_phone"))}</label><input id="contactPhone" name="phone" type="tel" maxlength="20" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          </div>
          <div><label for="contactEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_email"))}</label><input id="contactEmail" name="email" type="email" required maxlength="120" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          <div><label for="contactMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_message"))}</label><textarea id="contactMsg" name="message" rows="3" required maxlength="1000" class="ddp-input w-full px-3 py-2"></textarea></div>
          <div class="flex flex-wrap items-center gap-3"><button type="submit" class="btn-primary px-5 py-2.5 text-sm">${esc(t("form_submit_demo"))}</button></div>
          <div id="contactFeedback" class="hidden form-demo-warning" role="status"></div>
        </form>
      </div>`;

    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("contactFeedback");
      fb.textContent = t("form_not_sent_demo");
      fb.classList.remove("hidden");
    });

    document.getElementById("finalCtaMount").innerHTML = `
      <div class="max-w-2xl">
        <h2 class="text-2xl sm:text-3xl font-extrabold">${esc(t("cta_title"))}</h2>
        <p class="text-slate-300 mt-2 text-sm sm:text-base">${esc(t("cta_sub"))}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="open-partner-modal btn-primary px-6 py-3 text-sm">${esc(t("cta_partner"))}</button>
        <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-sm font-semibold transition-colors">${esc(t("cta_whatsapp"))}</a>
      </div>`;
    document.getElementById("finalCtaMount").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", () => {
      history.pushState({ modal: "partner" }, "", "#/page/partner"); openPartnerModal();
    }));
  }

  /* 10. Gallery View & Modals (Bilingual) */
  function showGalleryRouteView() {
    closeAllModals();
    const gallery = STATIC.gallery || {};
    const title = currentLang === "en" ? (EN.gallery.title || t("nav_gallery")) : (gallery.title || t("nav_gallery"));
    setMetaDescription(gallery.meta_description || META.home_meta_description);
    setPageTitle(title);

    els.frontMain.classList.add("hidden");
    els.galleryRouteView.classList.remove("hidden");
    els.galleryRouteMount.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <a href="#top" class="text-xs font-semibold text-[#0052CC] hover:underline inline-flex items-center gap-1 mb-2">${currentLang === "fa" ? "←" : "→"} ${esc(t("back_home"))}</a>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0A2540]">${esc(title)}</h1>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${(gallery.items || []).map((im, idx) => {
          const itemEn = EN.gallery.items?.[idx];
          const itemTitle = currentLang === "en" && itemEn ? itemEn.title : im.title;
          const itemCat = currentLang === "en" && itemEn ? itemEn.cat : im.category;
          const fb = fallbackSvg(itemTitle);
          const tag = im.heading_level === "h2" ? "h2" : "h3";
          return `
            <article class="ddp-card overflow-hidden">
              <div class="media-cover"><img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(itemTitle)}" width="480" height="300"${idx < 4 ? "" : ' loading="lazy"'} data-fallback="${esc(fb)}" /></div>
              <div class="p-4">
                <div class="text-xs font-semibold text-[#0052CC] mb-1">${esc(itemCat)}</div>
                <${tag} class="font-bold text-sm text-[#0A2540] leading-snug">${esc(itemTitle)}</${tag}>
              </div>
            </article>`;
        }).join("")}
      </div>`;
    attachFallbacks(els.galleryRouteMount);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function hideGalleryRouteView() {
    if (!els.galleryRouteView.classList.contains("hidden")) {
      els.galleryRouteView.classList.add("hidden");
      els.galleryRouteMount.innerHTML = "";
      els.frontMain.classList.remove("hidden");
      setMetaDescription(currentLang === "en" ? EN.meta.home_meta_description : META.home_meta_description);
      setPageTitle("");
    }
  }

  function openReader(opts) {
    document.getElementById("readerMetaBadges").innerHTML = opts.badges || "";
    document.getElementById("readerTitle").textContent = opts.title || "";
    document.getElementById("readerBody").innerHTML = opts.bodyHtml || "";
    document.getElementById("readerFooter").innerHTML = opts.footerHtml || "";
    if (opts.metaDescription) setMetaDescription(opts.metaDescription);
    setPageTitle(opts.title || "");
    attachFallbacks(document.getElementById("readerBody"));
    els.readerModal.classList.remove("hidden");
    onModalOpen(els.readerModal);
  }

  function closeReaderModal(updateHistory = true) {
    const isAdr = Boolean(document.getElementById("adrWizardRoot"));
    if (isAdr && !clearAdrPiiIfDoneOrDiscard(true)) return;
    els.readerModal.classList.add("hidden");
    document.getElementById("readerBody").innerHTML = "";
    syncBodyLockAndRestore();
    if (updateHistory && location.hash.startsWith("#/")) {
      history.replaceState(null, "", "#top");
    }
  }

  function openHistoryModal() {
    const about = STATIC.about || {};
    const faItems = about.timeline || [];
    const items = currentLang === "en" ? (EN.about.timeline || []) : faItems;
    const mgmtLabel = currentLang === "fa" ? "نیازمند بازبینی مدیریت" : "Pending Management Review";
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${esc(t("about_timeline_t"))}</span>`,
      title: `${currentLang === "en" ? EN.about.title : (about.title || t("nav_about"))} — ${t("about_timeline_t")}`,
      bodyHtml: `
        <div class="modal-timeline-spine">
          ${items.map((it, idx) => {
            const rawFa = faItems[idx] || {};
            const needsRev = Boolean(it.needs_management_review || rawFa.needs_management_review);
            const revNote = rawFa.review_note || "";
            return `
            <div class="modal-tl-item p-4 rounded-xl border ${needsRev ? "border-[#FDBA74] bg-[#FFF7ED]" : "border-[#E2E8F0] bg-[#F8FAFC]"}">
              <span class="modal-tl-dot ${needsRev ? "is-review" : ""}"></span>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-white ${needsRev ? "bg-[#C2410C]" : "bg-[#0A2540]"}">${esc(it.year)}</span>
                <span class="text-sm font-bold text-[#0A2540]">${esc(currentLang === "en" ? it.title : (TIMELINE_TITLES_FA[it.year] || ""))}</span>
                ${needsRev ? `<span class="badge-mgmt" title="${esc(revNote || mgmtLabel)}"><span class="w-1.5 h-1.5 rounded-full bg-[#C2410C] shrink-0"></span>${esc(mgmtLabel)}</span>` : ""}
              </div>
              <p class="text-xs sm:text-sm leading-7 text-[#334155]">${esc(it.text)}</p>
            </div>`;
          }).join("")}
        </div>`,
      footerHtml: `<a href="#/page/about" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("about_full_btn"))}</a>`
    });
  }

  function getUniqueDepartments(depts) {
    const seen = new Set();
    return (depts || []).filter((d) => {
      if (d.needs_management_review) return false;
      const key = norm(d.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function openAboutReader() {
    const a = STATIC.about || {};
    const fb = fallbackSvg("DDP");
    const isEn = currentLang === "en";
    const intros = isEn ? EN.about.intros : (a.intro_paragraphs || []);
    const policy = isEn ? EN.about.policy : (a.policy?.bullets || []);
    const mission = isEn ? EN.about.mission : (a.mission?.paragraphs || []).map((p) => p.replace(/\s*\(نیازمند ارائه گواهی معتبر\)/g, ""));
    const depts = isEn ? EN.about.depts : getUniqueDepartments(a.departments).map((d) => ({ name: d.name, desc: d.description }));

    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(t("nav_about"))}</span>`,
      title: isEn ? EN.about.title : a.title,
      metaDescription: a.meta_description,
      bodyHtml: `
        <div class="space-y-3">${intros.map((p) => `<p class="text-sm leading-7 text-[#1E293B]">${esc(p)}</p>`).join("")}</div>
        <div class="grid sm:grid-cols-2 gap-3">${(a.images || []).slice(0, 2).map((im) => `<img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(isEn ? "Darou Darman Pars" : im.alt)}" width="480" height="300" class="rounded-xl border border-[#E2E8F0] w-full aspect-[16/10] object-cover" data-fallback="${esc(fb)}" />`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_policy_t"))}</h3><ul class="list-disc ps-5 space-y-1.5 text-sm text-[#334155]">${policy.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_mission_t"))}</h3>${mission.map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-3">${esc(t("about_depts_t"))}</h3>
          <div class="space-y-3">${depts.map((d) => `
            <div class="p-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA]">
              <h4 class="font-bold text-sm text-[#0A2540] mb-1">${esc(d.name)}</h4>
              <p class="text-xs leading-7 text-[#334155] whitespace-pre-line">${esc(d.desc)}</p>
            </div>`).join("")}
          </div>
        </div>`,
      footerHtml: `<a href="${esc(safeUrl(a.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>`
    });
  }

  function openContentRecord(rec, kind) {
    const isEn = currentLang === "en";
    const isEvent = kind === "event";
    const title = isEn ? (isEvent ? EN.event.title : EN.article.title) : rec.title;
    const paras = isEn ? (isEvent ? EN.event.paragraphs : EN.article.paragraphs) : (rec.paragraphs || []);
    const badgeLbl = isEvent ? t("badge_event") : t("badge_journal");
    const fb = fallbackSvg(title);
    const featImg = rec.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : (String(rec.featured_image || "").includes("kidney-structure") ? "assets/img/article-diabetes-ckd.jpg" : safeImgSrc(rec.featured_image, fb));
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(badgeLbl)}</span>` +
        (rec.date ? `<span class="text-xs font-latin px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">${esc(rec.date)}</span>` : ""),
      title,
      metaDescription: rec.meta_description,
      bodyHtml: `
        ${rec.featured_image ? `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]"><img src="${esc(featImg)}" alt="${esc(title)}" width="864" height="608" class="w-full max-h-96 object-contain mx-auto" data-fallback="${esc(fb)}" /></div>` : ""}
        ${paras.map((p) => `<p class="text-sm leading-8 text-[#1E293B]">${esc(p)}</p>`).join("")}
        ${(rec.references || []).length ? `<div class="p-4 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]"><h3 class="font-bold text-xs text-[#0A2540] mb-2">${esc(t("sources_label"))}</h3><ul class="space-y-1 text-xs font-latin break-all">${rec.references.map((r) => `<li><a href="${esc(safeUrl(r))}" target="_blank" rel="noopener noreferrer" class="text-[#0052CC] hover:underline">${esc(r)}</a></li>`).join("")}</ul></div>` : ""}`,
      footerHtml: `<a href="${esc(safeUrl(rec.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>`
    });
  }

  function openNotFound(pathLabel) {
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-safety">404</span>`,
      title: t("not_found_title"),
      bodyHtml: `<div class="p-6 text-center space-y-3"><p class="text-sm text-[#475569]">${esc(t("not_found_desc"))}</p>${pathLabel ? `<p class="font-latin text-xs text-[#475569] break-all">${esc(pathLabel)}</p>` : ""}</div>`,
      footerHtml: `<a href="#top" class="btn-primary px-4 py-2 text-xs">${esc(t("back_home"))}</a>`
    });
  }

  /* Hardened 4-Step Bilingual ADR Wizard */
  function openAdrWizard(preselectProduct) {
    adrWizardState = createInitialAdrState(typeof preselectProduct === "string" ? preselectProduct : "");
    const adr = STATIC.adr || {};
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-safety">${esc(t("adr_badge_label"))}</span>`,
      title: t("adr_title"),
      metaDescription: adr.meta_description,
      bodyHtml: `<div id="adrWizardRoot" class="space-y-3.5"></div>`,
      footerHtml: `<div class="flex flex-wrap items-center gap-2">
        <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="btn-safety inline-flex items-center gap-1.5 px-3.5 py-2 text-xs">${esc(t("adr_national_short"))}</a>
        <a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 text-xs">${esc(t("adr_official_link"))}</a>
      </div>
      <span class="text-[11px] font-semibold text-[#92400E]">${esc(t("adr_footer_note"))}</span>`
    });
    renderAdrWizardStep();
  }

  function validateAdrAllSteps(d) {
    if (!d.reporter_first || !d.reporter_last || !d.reporter_mobile) return { step: 1, msg: t("adr_err_1") };
    if (!isValidPatientAge(d.patient_age, d.patient_age_unit)) return { step: 2, msg: t("adr_err_2")(d.patient_age_unit, getAgeMax(d.patient_age_unit)) };
    if (!d.drug_name || (d.drug_name === "__other__" && !d.drug_other)) return { step: 3, msg: t("adr_err_3") };
    if (!d.adr_desc) return { step: 4, msg: t("adr_err_4") };
    if (!d.adr_seriousness) return { step: 4, msg: t("adr_err_seriousness") };
    if (!d.adr_consent) return { step: 4, msg: t("adr_err_consent") };
    return null;
  }

  function renderAdrWizardStep() {
    const root = document.getElementById("adrWizardRoot");
    if (!root) return;
    const adr = STATIC.adr || {};
    const stepNames = t("adr_steps");
    const L = t("adr_lbl");
    const s = adrWizardState.step;
    const d = adrWizardState.data;
    const pct = Math.round((s / 4) * 100);
    const pctTxt = currentLang === "fa" ? `${toFaDigits(pct)}٪` : `${pct}%`;

    const noticeHtml = `
      <div class="safety-bar p-3.5 space-y-1.5">
        <div class="flex items-start gap-2.5 text-xs leading-6 text-[#7F1D1D]">
          <svg class="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
          <div><strong class="block text-[#991B1B]">${esc(t("adr_demo_notice"))}</strong>
          ${esc(t("adr_national_hint"))} <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="underline font-bold">adr.ttac.ir</a> · ${esc(t("adr_tel_hint"))} <bdi dir="ltr" class="font-bold">190</bdi></div>
        </div>
      </div>`;

    if (adrWizardState.submitted) {
      const drugLabel = d.drug_name === "__other__" ? d.drug_other : d.drug_name;
      root.innerHTML = `
        <div class="adr-wizard-pane rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-5 space-y-4">
          <div class="flex items-start gap-3">
            <span class="w-10 h-10 rounded-full bg-[#B91C1C] text-white inline-flex items-center justify-center shrink-0 font-bold">!</span>
            <div>
              <h3 class="font-extrabold text-base text-[#991B1B]">${esc(t("adr_done_title"))}</h3>
              <p class="text-xs text-[#7F1D1D] mt-1 leading-6">${esc(t("adr_done_sub"))}</p>
            </div>
          </div>
          <div class="grid sm:grid-cols-2 gap-3 text-xs bg-white rounded-xl border border-[#E2E8F0] p-4">
            <div><span class="text-[#475569] block">${esc(L.sumReporter)}</span><strong class="text-[#0A2540]">${esc(`${d.reporter_first} ${d.reporter_last}`.trim())} (${esc(d.reporter_role)})</strong></div>
            <div><span class="text-[#475569] block">${esc(L.sumContact)}</span><strong class="font-latin text-[#0A2540]">${esc(d.reporter_mobile)}</strong></div>
            <div><span class="text-[#475569] block">${esc(L.sumPatient)}</span><strong class="text-[#0A2540]">${esc(`${d.patient_age} ${d.patient_age_unit}`)} · ${esc(d.patient_gender)} · ${esc(d.patient_pregnancy)}</strong></div>
            <div><span class="text-[#475569] block">${esc(L.sumDrug)}</span><strong class="text-[#0A2540]">${esc(drugLabel)}${d.drug_dose ? ` (${esc(d.drug_dose)})` : ""}</strong></div>
            <div><span class="text-[#475569] block">${esc(L.sumSerious)}</span><strong class="text-[#0A2540]">${esc(d.adr_seriousness)}</strong></div>
            <div><span class="text-[#475569] block">${esc(L.sumOutcome)}</span><strong class="text-[#0A2540]">${esc(d.adr_outcome)}</strong></div>
            <div class="sm:col-span-2"><span class="text-[#475569] block">${esc(L.sumDesc)}</span><strong class="text-[#0A2540]">${esc(d.adr_desc)}</strong></div>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="btn-safety px-4 py-2 text-xs">${esc(t("adr_national_short"))}</a>
            <a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-outline px-4 py-2 text-xs">${esc(t("adr_official_link"))}</a>
            <button type="button" id="adrResetBtn" class="btn-outline px-4 py-2 text-xs">${esc(t("adr_reset"))}</button>
          </div>
        </div>`;
      document.getElementById("adrResetBtn")?.addEventListener("click", () => { adrWizardState = createInitialAdrState(""); renderAdrWizardStep(); });
      return;
    }

    const chipsHtml = stepNames.map((nm, idx) => {
      const n = idx + 1;
      const cls = n === s ? "is-active" : (n < s ? "is-done" : "");
      const locked = n > adrWizardState.maxStep;
      return `<button type="button" class="adr-step-chip ${cls}" data-adr-jump="${n}" ${locked ? 'disabled aria-disabled="true"' : ""}><span class="adr-step-num">${n < s ? "✓" : esc(fmtNum(n))}</span><span class="truncate">${esc(nm)}</span></button>`;
    }).join("");

    let fieldsHtml = "";
    if (s === 1) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrFirst" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.first)} <span class="text-[#B91C1C]">*</span></label><input id="adrFirst" name="reporter_first" type="text" maxlength="80" value="${esc(d.reporter_first)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrLast" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.last)} <span class="text-[#B91C1C]">*</span></label><input id="adrLast" name="reporter_last" type="text" maxlength="80" value="${esc(d.reporter_last)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrRole" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.role)}</label><select id="adrRole" name="reporter_role" class="ddp-select w-full px-3 py-2">${t("adr_roles").map((r) => `<option value="${esc(r)}" ${d.reporter_role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
        <div><label for="adrMobile" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.mobile)} <span class="text-[#B91C1C]">*</span></label><input id="adrMobile" name="reporter_mobile" type="tel" maxlength="20" value="${esc(d.reporter_mobile)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="09120000000" /></div>
        <div class="sm:col-span-2"><label for="adrEmail" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.email)}</label><input id="adrEmail" name="reporter_email" type="email" maxlength="120" value="${esc(d.reporter_email)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="name@example.com" /></div>
      </div>`;
    } else if (s === 2) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrAge" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.age)} <span class="text-[#B91C1C]">*</span></label><div class="flex gap-2"><input id="adrAge" name="patient_age" type="number" min="0" max="${getAgeMax(d.patient_age_unit)}" value="${esc(d.patient_age)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="45" /><select id="adrAgeUnit" name="patient_age_unit" class="ddp-select w-28 px-2 py-2" aria-label="${esc(L.ageUnit)}">${t("adr_age_units").map((u) => `<option value="${esc(u)}" ${d.patient_age_unit === u ? "selected" : ""}>${esc(u)}</option>`).join("")}</select></div></div>
        <div><label for="adrGender" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.gender)}</label><select id="adrGender" name="patient_gender" class="ddp-select w-full px-3 py-2">${t("adr_genders").map((g) => `<option value="${esc(g)}" ${d.patient_gender === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrPregnancy" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.preg)}</label><select id="adrPregnancy" name="patient_pregnancy" class="ddp-select w-full px-3 py-2">${t("adr_pregnancy").map((o) => `<option value="${esc(o)}" ${d.patient_pregnancy === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrHistory" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.history)}</label><textarea id="adrHistory" name="patient_history" rows="2" maxlength="500" class="ddp-input w-full px-3 py-2">${esc(d.patient_history)}</textarea></div>
      </div>`;
    } else if (s === 3) {
      const sortedOpts = PRODUCTS.map((p) => pName(p)).sort((a, b) => a.localeCompare(b, currentLang));
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDrug" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.drug)} <span class="text-[#B91C1C]">*</span></label><select id="adrDrug" name="drug_name" class="ddp-select w-full px-3 py-2"><option value="">${esc(L.drugPlaceholder)}</option>${sortedOpts.map((nm) => `<option value="${esc(nm)}" ${d.drug_name === nm ? "selected" : ""}>${esc(nm)}</option>`).join("")}<option value="__other__" ${d.drug_name === "__other__" ? "selected" : ""}>${esc(L.drugOptOther)}</option></select></div>
        <div id="adrDrugOtherWrap" class="${d.drug_name === "__other__" ? "" : "hidden"} sm:col-span-2"><label for="adrDrugOther" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.drugOther)}</label><input id="adrDrugOther" name="drug_other" type="text" maxlength="100" value="${esc(d.drug_other)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrDose" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.dose)}</label><input id="adrDose" name="drug_dose" type="text" dir="auto" maxlength="60" value="${esc(d.drug_dose)}" class="ddp-input w-full px-3 py-2" placeholder="${esc(L.dosePh)}" /></div>
        <div><label for="adrRoute" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.route)}</label><select id="adrRoute" name="drug_route" class="ddp-select w-full px-3 py-2">${t("adr_routes").map((r) => `<option value="${esc(r)}" ${d.drug_route === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrIndication" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.indication)}</label><input id="adrIndication" name="drug_indication" type="text" maxlength="120" value="${esc(d.drug_indication)}" class="ddp-input w-full px-3 py-2" placeholder="${esc(L.indicationPh)}" /></div>
        <div><label for="adrDrugStart" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.drugStart)}</label><input id="adrDrugStart" name="drug_start" type="text" maxlength="30" value="${esc(d.drug_start)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrDrugStop" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.drugStop)}</label><input id="adrDrugStop" name="drug_stop" type="text" maxlength="40" value="${esc(d.drug_stop)}" class="ddp-input w-full px-3 py-2" placeholder="${esc(L.drugStopPh)}" /></div>
        <div><label for="adrBatch" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.batch)}</label><input id="adrBatch" name="drug_batch" type="text" maxlength="40" value="${esc(d.drug_batch)}" class="ddp-input w-full px-3 py-2 font-latin" /></div>
        <div><label for="adrConcurrent" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.concurrent)}</label><input id="adrConcurrent" name="drug_concurrent" type="text" maxlength="180" value="${esc(d.drug_concurrent)}" class="ddp-input w-full px-3 py-2" /></div>
      </div>`;
    } else {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDesc" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.desc)} <span class="text-[#B91C1C]">*</span></label><textarea id="adrDesc" name="adr_desc" rows="2" maxlength="1000" class="ddp-input w-full px-3 py-2">${esc(d.adr_desc)}</textarea></div>
        <div><label for="adrEventStart" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.eventStart)}</label><input id="adrEventStart" name="adr_start" type="text" maxlength="30" value="${esc(d.adr_start)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrSeriousness" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.serious)} <span class="text-[#B91C1C]">*</span></label><select id="adrSeriousness" name="adr_seriousness" class="ddp-select w-full px-3 py-2"><option value="">${esc(t("adr_select_placeholder"))}</option>${t("adr_seriousness").map((o) => `<option value="${esc(o)}" ${d.adr_seriousness === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div><label for="adrOutcome" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.outcome)}</label><select id="adrOutcome" name="adr_outcome" class="ddp-select w-full px-3 py-2">${t("adr_outcomes").map((o) => `<option value="${esc(o)}" ${d.adr_outcome === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div><label for="adrTreat" class="block text-xs font-semibold text-[#334155] mb-1">${esc(L.treat)}</label><input id="adrTreat" name="adr_treatment" type="text" maxlength="300" value="${esc(d.adr_treatment)}" class="ddp-input w-full px-3 py-2" /></div>
        <label class="sm:col-span-2 flex items-start gap-2.5 p-3 rounded-lg border border-[#CBD5E1] bg-white text-xs text-[#334155] cursor-pointer leading-6">
          <input id="adrConsent" name="adr_consent" type="checkbox" class="mt-1 accent-[#B91C1C]" ${d.adr_consent ? "checked" : ""} />
          <span>${esc(L.consent)} <span class="text-[#B91C1C]">*</span></span>
        </label>
      </div>`;
    }

    root.innerHTML = `
      ${noticeHtml}
      <div class="space-y-2.5">
        <div class="flex items-center justify-between text-xs font-bold">
          <span class="text-[#B91C1C]">${esc(t("adr_step_of")(s, 4))} — ${esc(stepNames[s - 1])}</span>
          <span class="text-[#475569]">${esc(pctTxt)}</span>
        </div>
        <div class="adr-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="adr-progress-fill" style="width:${pct}%;"></div></div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${chipsHtml}</div>
      </div>
      <form id="adrStepForm" class="adr-wizard-pane p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3" novalidate>
        ${fieldsHtml}
        ${adrWizardState.error ? `<div class="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert">${esc(adrWizardState.error)}</div>` : ""}
        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
          <button type="button" id="adrPrevBtn" class="btn-outline px-4 py-2 text-xs ${s === 1 ? "invisible pointer-events-none" : ""}">${esc(t("adr_prev"))}</button>
          <button type="submit" id="adrNextBtn" class="${s === 4 ? "btn-safety" : "btn-primary"} px-5 py-2 text-xs sm:text-sm">${esc(s === 4 ? t("adr_submit") : t("adr_next"))}</button>
        </div>
      </form>`;

    const saveCurrentFields = () => {
      const form = document.getElementById("adrStepForm");
      if (!form) return;
      new FormData(form).forEach((v, k) => {
        if (k === "adr_consent") return;
        const val = String(v).trim();
        if (val && adrWizardState.data[k] !== val) adrWizardState.dirty = true;
        adrWizardState.data[k] = val;
      });
      const consent = document.getElementById("adrConsent");
      if (consent) adrWizardState.data.adr_consent = Boolean(consent.checked);
    };

    const ageUnitEl = document.getElementById("adrAgeUnit");
    const ageInputEl = document.getElementById("adrAge");
    if (ageUnitEl && ageInputEl) {
      ageUnitEl.addEventListener("change", () => ageInputEl.setAttribute("max", String(getAgeMax(ageUnitEl.value))));
    }
    const drugSelect = document.getElementById("adrDrug");
    if (drugSelect) drugSelect.addEventListener("change", () => document.getElementById("adrDrugOtherWrap")?.classList.toggle("hidden", drugSelect.value !== "__other__"));
    root.querySelectorAll("[data-adr-jump]").forEach((btn) => btn.addEventListener("click", () => {
      const target = Number(btn.getAttribute("data-adr-jump"));
      if (target > adrWizardState.maxStep) return;
      saveCurrentFields(); adrWizardState.error = ""; adrWizardState.step = target; renderAdrWizardStep();
    }));
    document.getElementById("adrPrevBtn")?.addEventListener("click", () => {
      saveCurrentFields(); adrWizardState.error = ""; adrWizardState.step = Math.max(1, s - 1); renderAdrWizardStep();
    });
    document.getElementById("adrStepForm").addEventListener("submit", (e) => {
      e.preventDefault(); saveCurrentFields();
      const dd = adrWizardState.data;
      if (s === 1 && (!dd.reporter_first || !dd.reporter_last || !dd.reporter_mobile)) { adrWizardState.error = t("adr_err_1"); renderAdrWizardStep(); return; }
      if (s === 2 && !isValidPatientAge(dd.patient_age, dd.patient_age_unit)) { adrWizardState.error = t("adr_err_2")(dd.patient_age_unit, getAgeMax(dd.patient_age_unit)); renderAdrWizardStep(); return; }
      if (s === 3 && (!dd.drug_name || (dd.drug_name === "__other__" && !dd.drug_other))) { adrWizardState.error = t("adr_err_3"); renderAdrWizardStep(); return; }
      if (s === 4) {
        const fail = validateAdrAllSteps(dd);
        if (fail) { adrWizardState.step = fail.step; adrWizardState.error = fail.msg; renderAdrWizardStep(); return; }
        adrWizardState.error = ""; adrWizardState.submitted = true; renderAdrWizardStep(); return;
      }
      adrWizardState.error = ""; adrWizardState.step = s + 1; adrWizardState.maxStep = Math.max(adrWizardState.maxStep, adrWizardState.step); renderAdrWizardStep();
    });
  }

  /* 11. Product & Partner Modals */
  function switchModalTab(tabKey, focusTab = false) {
    els.productModal.querySelectorAll(".ddp-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab) btn.focus();
    });
    els.productModal.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("hidden", panel.id !== `tab-${tabKey}`));
  }

  function openProductModal(p) {
    lastActiveProduct = p;
    const f = p.acf_fields;
    const nm = pName(p), gen = pGeneric(p), act = pActive(p);
    document.getElementById("modalProductName").textContent = nm;
    document.getElementById("modalGenericSubtitle").textContent = `${gen !== t("missing_public") ? gen + " — " : ""}${act}`;
    document.getElementById("modalCategoryBadge").textContent = pAreaLabel(f.therapeutic_area);
    const revBadge = document.getElementById("modalReviewBadge");
    if (revBadge) {
      if (p.needs_scientific_review) {
        revBadge.textContent = t("pending_scientific");
        revBadge.classList.remove("hidden");
      } else revBadge.classList.add("hidden");
    }

    const fb = fallbackSvg(nm);
    const modalImg = document.getElementById("modalImage");
    modalImg.src = safeImgSrc(p.featured_image, fb);
    modalImg.alt = nm;
    modalImg.onerror = () => { modalImg.onerror = null; modalImg.src = fb; };

    document.getElementById("modalSummary").textContent = pSummary(p);
    document.getElementById("modalQuickForm").textContent = pForm(f.dosage_form);
    document.getElementById("modalQuickDose").innerHTML = renderDoseChips(f.dosage);

    const specsRows = [
      [t("lbl_generic"), gen], [t("lbl_active"), act], [t("lbl_area"), pAreaLabel(f.therapeutic_area)],
      [t("lbl_class"), pClass(p)], [t("lbl_form"), pForm(f.dosage_form)]
    ];
    const doseHtml = renderDoseChips(f.dosage);
    const reviewStatusRow = p.needs_scientific_review
      ? `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(t("lbl_review_status"))}</th><td class="px-4 py-3 bg-[#FFFBEB] text-[#92400E] font-bold">${esc(t("pending_scientific"))}</td></tr>`
      : "";
    document.getElementById("modalSpecsTable").innerHTML =
      specsRows.map(([k, v]) => {
        const isPending = v === t("pending_scientific");
        return `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(k)}</th><td class="px-4 py-3 ${isPending ? "text-[#92400E] font-bold bg-[#FFFBEB]" : "text-[#0F172A] font-medium"} ${k === t("lbl_active") && !isPending && /^[A-Za-z]/.test(String(v)) ? "font-latin" : ""}">${esc(v)}</td></tr>`;
      }).join("") +
      `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(t("lbl_dose"))}</th><td class="px-4 py-3"><div class="flex flex-wrap gap-1.5">${doseHtml}</div></td></tr>` +
      reviewStatusRow;

    document.getElementById("modalClinicalText").textContent = pSummary(p);
    const highAlertBox = document.getElementById("modalSafetyHighAlert");
    if (HIGH_ALERT_SLUGS.has(p.slug)) {
      highAlertBox.textContent = t("safety_high_alert");
      highAlertBox.classList.remove("hidden");
    } else highAlertBox.classList.add("hidden");

    document.getElementById("modalLiveUrl").href = safeUrl(p.url);
    document.getElementById("inquiryProductField").value = nm;
    els.inquiryFeedback.textContent = "";
    els.inquiryFeedback.classList.add("hidden");

    setMetaDescription(`${nm} (${act}) — ${pForm(f.dosage_form)} | ${t("page_title")}`);
    setPageTitle(nm);
    switchModalTab("overview");
    els.productModal.classList.remove("hidden");
    onModalOpen(els.productModal);
  }

  function closeProductModal(updateHistory = true) {
    els.productModal.classList.add("hidden");
    syncBodyLockAndRestore();
    if (updateHistory && location.hash.startsWith("#/products/")) history.replaceState(null, "", "#products-archive");
  }

  function openPartnerModal(preselectType) {
    els.partnerFeedback.textContent = "";
    els.partnerFeedback.classList.add("hidden");
    const typeSelect = document.getElementById("partType");
    if (typeSelect && typeof preselectType === "string" && ["distribution", "cmo", "export"].includes(preselectType)) typeSelect.value = preselectType;
    setPageTitle(t("part_modal_title"));
    els.partnerModal.classList.remove("hidden");
    onModalOpen(els.partnerModal);
  }

  function closePartnerModal(updateHistory = true) {
    els.partnerModal.classList.add("hidden");
    syncBodyLockAndRestore();
    if (updateHistory && location.hash === "#/page/partner") history.replaceState(null, "", "#partnership");
  }

  /* Hash Router */
  function handleHashRoute() {
    const raw = location.hash || "";
    if (!closeAllModals(true)) {
      if (location.hash !== "#/page/adr") history.pushState({ modal: "adr" }, "", "#/page/adr");
      return;
    }
    if (!raw.startsWith("#/")) { hideGalleryRouteView(); return; }
    let decoded = "";
    try { decoded = decodeURIComponent(raw.slice(2)); }
    catch (_err) { hideGalleryRouteView(); openNotFound(raw); return; }

    const parts = decoded.split("/");
    const section = parts[0], slug = parts.slice(1).join("/");

    if (section === "page" && slug === "gallery") { showGalleryRouteView(); return; }
    hideGalleryRouteView();

    if (section === "articles") {
      const rec = ARTICLES.find((a) => a.slug === slug);
      if (rec) openContentRecord(rec, "article"); else openNotFound(raw);
    } else if (section === "news") {
      const rec = NEWS_EVENTS.find((n) => n.slug === slug);
      if (rec) openContentRecord(rec, "event"); else openNotFound(raw);
    } else if (section === "products") {
      const prod = PRODUCTS.find((p) => p.slug === slug || p.name === slug);
      if (prod) openProductModal(prod); else openNotFound(raw);
    } else if (section === "page" && slug === "about") openAboutReader();
    else if (section === "page" && slug === "adr") openAdrWizard("");
    else if (section === "page" && slug === "history") openHistoryModal();
    else if (section === "page" && slug === "partner") openPartnerModal(history.state?.type);
    else if (section === "page" && slug === "contact") document.getElementById("contact-us").scrollIntoView({ behavior: "smooth" });
    else openNotFound(raw);
  }

  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    if (!targets.length) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) { targets.forEach((el) => el.classList.add("is-visible")); return; }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    targets.forEach((el) => { if (!el.classList.contains("is-visible")) revealObserver.observe(el); });
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fa";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
    document.title = t("page_title");
    els.langToggle.textContent = currentLang === "fa" ? "EN" : "فارسی";
    els.langToggle.setAttribute("aria-label", currentLang === "fa" ? "EN — تغییر زبان سایت" : "فارسی — Switch Language");
    els.search.placeholder = t("search_placeholder");
    setMetaDescription(currentLang === "en" ? EN.meta.home_meta_description : (META.home_meta_description || ""));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] && typeof I18N[currentLang][key] === "string") el.textContent = I18N[currentLang][key];
    });

    renderHeaderAndFooter();
    renderMegaMenus();
    renderHeroAndQuickPaths();
    renderBentoAreas();
    renderScrollytelling();
    renderEditorialFeatured();
    buildFilters();
    applyFilters();
    renderEditorialHub();
    renderAboutGateway();
    renderPartnershipAndContact();
    initScrollReveal();

    if (!els.productModal.classList.contains("hidden") && lastActiveProduct) openProductModal(lastActiveProduct);
    if (!els.galleryRouteView.classList.contains("hidden")) showGalleryRouteView();
  }

  /* Event Wiring */
  const toggleMega = (btn, panel, otherBtn, otherPanel) => {
    const opening = panel.classList.contains("hidden");
    otherPanel.classList.add("hidden"); otherBtn.setAttribute("aria-expanded", "false");
    panel.classList.toggle("hidden", !opening); btn.setAttribute("aria-expanded", String(opening));
  };

  els.megaProductsBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleMega(els.megaProductsBtn, els.megaProductsPanel, els.megaCompanyBtn, els.megaCompanyPanel); });
  els.megaCompanyBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleMega(els.megaCompanyBtn, els.megaCompanyPanel, els.megaProductsBtn, els.megaProductsPanel); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".mega-container")) closeMegaMenus(); });

  els.search.addEventListener("input", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterArea.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterActive.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterForm.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterDose.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.loadMoreBtn.addEventListener("click", () => { visibleLimit += PAGE_SIZE; applyFilters(); });
  els.resetBtn.addEventListener("click", () => resetAllFilters(""));

  els.langToggle.addEventListener("click", () => applyLanguage(currentLang === "fa" ? "en" : "fa"));
  els.mobileMenuBtn.addEventListener("click", () => {
    const open = els.mobileMenu.classList.toggle("hidden") === false;
    els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });
  els.headerSearchBtn.addEventListener("click", () => {
    hideGalleryRouteView();
    if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
    document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => els.search.focus(), 360);
  });
  els.headerPartnerCta.addEventListener("click", () => { history.pushState({ modal: "partner" }, "", "#/page/partner"); openPartnerModal(); });
  document.querySelectorAll(".open-partner-modal").forEach((btn) => btn.addEventListener("click", () => { history.pushState({ modal: "partner" }, "", "#/page/partner"); openPartnerModal(); }));

  els.closeProductModal.addEventListener("click", () => closeProductModal(true));
  els.closeReaderModal.addEventListener("click", () => closeReaderModal(true));
  els.closePartnerModal.addEventListener("click", () => closePartnerModal(true));
  els.productModal.addEventListener("click", (e) => { if (e.target === els.productModal) closeProductModal(true); });
  els.readerModal.addEventListener("click", (e) => { if (e.target === els.readerModal) closeReaderModal(true); });
  els.partnerModal.addEventListener("click", (e) => { if (e.target === els.partnerModal) closePartnerModal(true); });

  const tabBtns = Array.from(els.productModal.querySelectorAll(".ddp-tab"));
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => switchModalTab(btn.getAttribute("data-tab")));
    btn.addEventListener("keydown", (e) => {
      const fwd = currentLang === "fa" ? "ArrowLeft" : "ArrowRight";
      const bwd = currentLang === "fa" ? "ArrowRight" : "ArrowLeft";
      let target = -1;
      if (e.key === fwd) target = (idx + 1) % tabBtns.length;
      else if (e.key === bwd) target = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = tabBtns.length - 1;
      if (target >= 0) { e.preventDefault(); switchModalTab(tabBtns[target].getAttribute("data-tab"), true); }
    });
  });

  els.modalJumpInquiry.addEventListener("click", () => switchModalTab("inquiry", true));
  els.modalRequestLeafletBtn?.addEventListener("click", () => {
    switchModalTab("inquiry", true);
    const msg = document.getElementById("inqMsg");
    if (msg && !msg.value && lastActiveProduct) msg.value = t("leaflet_prefill")(pName(lastActiveProduct));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMegaMenus(); closeMobileMenu();
      if (!els.partnerModal.classList.contains("hidden")) closePartnerModal(true);
      else if (!els.readerModal.classList.contains("hidden")) closeReaderModal(true);
      else if (!els.productModal.classList.contains("hidden")) closeProductModal(true);
      return;
    }
    if (e.key === "Tab") {
      const modal = getActiveModal();
      if (!modal) return;
      const focusables = getFocusable(modal);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  els.scientificForm.addEventListener("submit", (e) => { e.preventDefault(); els.inquiryFeedback.textContent = t("form_not_sent_demo"); els.inquiryFeedback.classList.remove("hidden"); });
  els.partnerForm.addEventListener("submit", (e) => { e.preventDefault(); els.partnerFeedback.textContent = t("form_not_sent_demo"); els.partnerFeedback.classList.remove("hidden"); });

  ["modalSafetyAdrLink", "modalFooterAdrLink"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      e.preventDefault();
      const prodName = lastActiveProduct ? pName(lastActiveProduct) : "";
      history.pushState({ modal: "adr", preselect: prodName }, "", "#/page/adr");
      closeProductModal(false);
      openAdrWizard(prodName);
    });
  });

  bindAnchorLinks(document);
  bindMobileMenuLinks();
  window.addEventListener("hashchange", handleHashRoute);

  applyLanguage("fa");
  initReadingProgressBar();
  initHeroCanvas();
  handleHashRoute();
})();
