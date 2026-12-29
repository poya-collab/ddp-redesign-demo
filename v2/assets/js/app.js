/* Darou Darman Pars (DDP) — Redesign v2
 * Scientific Premium Interactive Experience (Contrast Banding + Bento + Scrollytelling)
 * Preserves all 38 real products, 11 therapeutic areas, 4-step ADR wizard,
 * official branding, hardened security checks, and full Persianization.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const STATIC = SITE.static_pages || {};
  const MISSING_LABEL = "نیازمند تأیید علمی";
  const MGMT_REVIEW_LABEL = "نیازمند بازبینی مدیریت";
  const FEATURED_SLUGS = ["ریگارو", "کورنو", "رسمیرا", "کیدیزول"];
  const PAGE_SIZE = 12;

  /* 4×4 Zero-Orphan Asymmetric Bento Span Layout for all 11 Real Therapeutic Areas */
  const BENTO_ORDER = [
    { name: "قلبی و عروقی", span: "sm:col-span-2", desc: "سبد متمرکز کنترل نارسایی قلبی، فشار خون، آنژین و پیشگیری از ترومبوز با تمرکز بر پیامدهای قلبی-کلیوی." },
    { name: "سیستم گوارشی", span: "sm:col-span-2", desc: "درمان‌های تخصصی ریفلاکس اطفال و بزرگسالان، کنترل تهوع و مدیریت اختلالات عملکردی و متابولیک کبد و گوارش." },
    { name: "ضد دیابت", span: "sm:col-span-2", desc: "نسل جدید مهارکننده‌های SGLT2 و DPP-4 و ترکیبات ثابت دوگانه برای کنترل هدفمند قند خون و حفاظت قلبی-کلیوی." },
    { name: "مغز و اعصاب", span: "sm:col-span-1", desc: "فرمولاسیون‌های پیشرفته کنترل میگرن حاد، صرع، درد نوروپاتیک و اختلالات عصبی." },
    { name: "بیماری‌های نادر و متابولیک", span: "sm:col-span-1", desc: "تأمین داروهای تخصصی و راهبردی ویژه بیماری‌های متابولیک ارثی و نادر با دسترسی مستمر." },
    { name: "بیماری‌های عفونی", span: "sm:col-span-1", desc: "آنتی‌بیوتیک‌های هدفمند خوراکی برای عفونت‌های باکتریایی مقاوم و تنفسی." },
    { name: "سیستم تنفسی و آلرژی", span: "sm:col-span-1", desc: "آنتی‌هیستامین‌های نسل دوم غیرخواب‌آور در اشکال قرص و شربت برای کودکان و بزرگسالان." },
    { name: "ضد درد و التهاب", span: "sm:col-span-1", desc: "ترکیبات تسکین‌دهنده درد و کنترل التهاب حاد و مزمن با تحمل گوارشی مناسب." },
    { name: "داروهای گیاهی", span: "sm:col-span-1", desc: "فرآورده‌های گیاهی استانداردسازی‌شده با تکیه بر عصاره‌های طبیعی برای سرفه و گوارش." },
    { name: "جایگزین مخدر", span: "sm:col-span-2", desc: "داروهای تحت نظارت ویژه درمان نگهدارنده و ترک اعتیاد مطابق پروتکل‌های رسمی درمانی." },
    { name: "سلامت مردان", span: "sm:col-span-2", desc: "فرآورده تخصصی کنترل‌شده برای بهبود کیفیت زندگی و سلامت جنسی مردان با تجویز پزشک." }
  ];

  const TIMELINE_TITLES = {
    "۱۳۸۳": "آغاز فعالیت در بازار دارویی ایران (نیازمند تطبیق با ۱۳۸۱)",
    "۱۳۸۴": "اخذ نخستین مجوز تولید قراردادی در کشور",
    "۱۳۸۷": "تأسیس و تجهیز آزمایشگاه کنترل کیفیت (QC)",
    "۱۳۸۹": "راه‌اندازی آزمایشگاه تحقیق و توسعه (R&D)",
    "۱۳۹۰": "ورود به حوزه تولید داروهای گیاهی",
    "۱۳۹۸": "طراحی و احداث سایت تولیدی بهارستان",
    "۱۳۹۹": "همکاری استراتژیک با نانو داروپژوهان پردیس",
    "حالا": "توسعه سبد مکمل‌های دارویی و همکاری‌های جدید"
  };

  /* Roche-Inspired Scrollytelling 4 Phases (Dark Band #06182B) */
  const SCROLLY_PHASES = [
    {
      key: "formulation",
      stepLabel: "مرحله ۱ از ۴",
      code: "R&D · FDC / SR / ODT",
      title: "فرمولاسیون تخصصی و توسعه دارویی",
      title_en: "Advanced Formulation & R&D",
      desc: "طراحی ترکیبات ثابت دوگانه (FDC)، قرص‌های دولایه، پیوسته‌رهش (SR) و بازشونده در دهان (ODT) برای افزایش زیست‌فراهمی و پذیرش درمان توسط بیماران.",
      bullets: [
        "جداسازی فیزیکی دو ماده مؤثره ناسازگار در قرص‌های دولایه",
        "بهینه‌سازی رهایش دارو در فرم‌های SR و ODT مناسب اختلال بلع",
        "سوسپانسیون‌های اختصاصی اطفال و عصاره‌های گیاهی استانداردسازی‌شده"
      ],
      image: "assets/img/rd-scientific-art.jpg",
      imageClass: "ddp-placeholder-rd",
      caption: "آزمایشگاه تحقیق و توسعه فرمولاسیون (تصویر موقت قابل جایگزینی)",
      badge: "تحقیق و توسعه فرمولاسیون",
      isSafety: false,
      ctaLabel: "مطالعه جزئیات فرمولاسیون ←"
    },
    {
      key: "qc_gmp",
      stepLabel: "مرحله ۲ از ۴",
      code: "QA / QC · GMP",
      title: "کنترل کیفیت دقیق و اصول تولید مطلوب (GMP)",
      title_en: "Quality Control & GMP Principles",
      desc: "پایش مستمر از مرحله تأمین مواد اولیه دارویی (API) تا آزادسازی محصول نهایی در محیط‌های کنترل‌شده همراه با مستندسازی شفاف و قابل ردیابی.",
      bullets: [
        "آزمون‌های آنالیز دستگاهی (HPLC و فارماکوپه‌ای) روی تمام سری‌های ساخت",
        "جلوگیری از آلودگی متقاطع و پایش مستمر سیستم‌های تهویه و نظافت",
        "انتشار شماره گواهی‌های رسمی GMP پس از تأیید نهایی واحد تضمین کیفیت"
      ],
      image: "assets/img/placeholder-lab-qc.jpg",
      imageClass: "ddp-placeholder-qc",
      caption: "تجهیزات آنالیز و کنترل کیفیت HPLC (تصویر موقت قابل جایگزینی)",
      badge: "کنترل کیفیت و GMP",
      isSafety: false,
      ctaLabel: "توضیح ساده GMP ←"
    },
    {
      key: "stability",
      stepLabel: "مرحله ۳ از ۴",
      code: "Stability & Packaging",
      title: "مطالعات پایداری و حفاظت بسته‌بندی",
      title_en: "Stability Studies & Packaging",
      desc: "ارزیابی رفتار فیزیکوشیمیایی و میکروبی دارو در شرایط کنترل‌شده دما و رطوبت (تسریع‌شده و بلندمدت) برای تضمین کیفیت تا پایان تاریخ مصرف.",
      bullets: [
        "آزمون‌های دوره‌ای پایداری درون چمبرهای دما و رطوبت استاندارد",
        "انتخاب بسته‌بندی محافظ در برابر نور و رطوبت (بلیستر و ویال)",
        "تأیید یکنواختی دوز و زمان بازشدن دارو در طول عمر قفسه‌ای"
      ],
      image: "assets/img/placeholder-stability-study.jpg",
      imageClass: "ddp-placeholder-stability",
      caption: "چمبر مطالعات پایداری ویال و بلیستر (تصویر موقت قابل جایگزینی)",
      badge: "مطالعات پایداری",
      isSafety: false,
      ctaLabel: "مشاهده استانداردهای کیفیت ←"
    },
    {
      key: "pv",
      stepLabel: "مرحله ۴ از ۴",
      code: "Pharmacovigilance · PV",
      title: "فارماکوویژیلنس و پایش ایمنی پس از عرضه",
      title_en: "Post-Marketing Safety (PV)",
      desc: "تعهد دارو درمان پارس با عرضه محصول پایان نمی‌یابد؛ سامانه محرمانه گزارش عوارض جانبی (ADR) برای پزشکان، داروسازان و بیماران همیشه فعال است.",
      bullets: [
        "دریافت سریع و محرمانه گزارش عوارض ناخواسته در فرم ۴ مرحله‌ای",
        "تحلیل علمی سیگنال‌های ایمنی مطابق با ضوابط سازمان غذا و دارو",
        "به‌روزرسانی مستمر اطلاعات ایمنی و راهنمای مصرف برای بیماران"
      ],
      image: "",
      imageClass: "",
      caption: "پایش فعال ایمنی بیمار و سامانه گزارش عوارض جانبی (ADR)",
      badge: "ایمنی دارو و PV",
      isSafety: true,
      ctaLabel: "شروع گزارش عوارض جانبی ←"
    }
  ];

  const RD_TOPICS = {
    formulation: {
      badge: "فرمولاسیون و R&D",
      code: "R&D",
      color: "#0F766E",
      soft: "#E6F7F5",
      title: "فرمولاسیون تخصصی و توسعه دارویی",
      title_en: "Advanced Pharmaceutical Formulation",
      desc: "تیم تحقیق و توسعه دارو درمان پارس با تمرکز بر اشکال دارویی نوین و ترکیبات ثابت دوگانه، به دنبال افزایش زیست‌فراهمی، پایداری فیزیکوشیمیایی و بهبود پذیرش درمان توسط بیماران در بیماری‌های مزمن است.",
      standards: [
        "طراحی فرمولاسیون قرص‌های ترکیبی با دوز ثابت (FDC) جهت کاهش بار دارویی بیمار",
        "بهینه‌سازی رهایش دارو در اشکال روکش‌دار، پیوسته‌رهش (SR) و بازشونده در دهان (ODT)",
        "مطالعات پیش‌فرمولاسیون، سازگاری مواد جانبی و ارزیابی پایداری تسریع‌شده و بلندمدت",
        "همکاری با شرکت‌های دانش‌بنیان جهت انتقال فناوری و بومی‌سازی فرآورده‌های تخصصی"
      ],
      filterFn: (p) => String(p.acf_fields.dosage_form || "").includes("دولایه") || String(p.acf_fields.dosage_form || "").includes("پیوسته") || String(p.acf_fields.dosage_form || "").includes("بازشونده") || String(p.acf_fields.dosage || "").includes("/"),
      icon: `<circle cx="16" cy="10" r="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><path d="M12 14l-5 10a2 2 0 001.8 3h14.4a2 2 0 001.8-3l-5-10" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10.5 21h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
    },
    qc_gmp: {
      badge: "اصول تولید مطلوب",
      code: "GMP",
      color: "#0052CC",
      soft: "#E6F0FF",
      title: "استانداردهای GMP (تولید مطلوب دارویی) چیست؟",
      title_en: "What Is Good Manufacturing Practice (GMP)?",
      desc: "تولید مطلوب دارویی (Good Manufacturing Practice) مجموعه‌ای از اصول و الزامات علمی است که تضمین می‌کند هر دارو به‌صورت یکنواخت، ایمن، خالص و مطابق با استانداردهای کیفیت تعریف‌شده تولید، آزمایش و بسته‌بندی می‌شود.",
      standards: [
        "کنترل دقیق محیط تولید، تهویه، نظافت و جلوگیری از آلودگی متقاطع میان داروها",
        "استفاده از مواد اولیه دارویی تأییدشده و تجهیزات کالیبره‌شده و صحه‌گذاری‌شده",
        "ثبت دقیق تمام مراحل ساخت و کنترل کیفیت برای ردیابی کامل هر سری ساخت (Batch)",
        "آموزش مستمر تیم‌های فنی و تضمین کیفیت برای پیشگیری از خطا پیش از بروز آن"
      ],
      filterFn: () => false,
      note: "انتشار عمومی نام و شماره گواهی‌های رسمی GMP پس از تأیید نهایی واحد تضمین کیفیت شرکت انجام خواهد شد.",
      icon: `<circle cx="16" cy="16" r="10" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/><path d="M11.5 16.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    stability: {
      badge: "کنترل و تضمین کیفیت",
      code: "QA / QC · Stability",
      color: "#0E7490",
      soft: "#ECFEFF",
      title: "مطالعات پایداری و کنترل کیفیت محصول",
      title_en: "Stability Studies & Quality Assurance",
      desc: "تمام سری‌های ساخت در شرایط استاندارد دما و رطوبت پایش می‌شوند تا اثربخشی، ایمنی و ویژگی‌های فیزیکوشیمیایی دارو از لحظه تولید تا پایان تاریخ مصرف پایدار بماند.",
      standards: [
        "ارزیابی پایداری تسریع‌شده و بلندمدت در چمبرهای کالیبره‌شده",
        "بررسی نفوذپذیری و مقاومت بسته‌بندی در برابر نور و رطوبت",
        "مستندسازی کامل پرونده‌های آنالیز و نتایج آزمون‌ها پیش از عرضه"
      ],
      filterFn: (p) => !p.needs_scientific_review,
      icon: `<path d="M16 4l10 4v7.5c0 6-4.2 10.6-10 12.5-5.8-1.9-10-6.5-10-12.5V8l10-4z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 16l2.8 2.8L20.5 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  };

  const I18N = {
    fa: {
      page_title: "شرکت داروسازی دارو درمان پارس (DDP)",
      top_adr: "گزارش عوارض جانبی",
      top_adr_tooltip: "ثبت محرمانه و سریع گزارش عوارض دارویی برای پزشکان و بیماران",
      kicker_areas: "حوزه‌های درمانی تخصصی",
      kicker_quality: "کیفیت و تحقیق و توسعه",
      kicker_featured: "محصولات شاخص",
      kicker_archive: "سبد تخصصی دارویی",
      kicker_resources: "منابع علمی و ایمنی",
      kicker_about: "آشنایی با شرکت",
      kicker_news: "اخبار و رویدادها",
      kicker_part: "فرصت‌های همکاری تجاری",
      kicker_contact: "راه‌های ارتباطی",
      hero_chip_1: "تحقیق و توسعه · علوم مولکولی",
      hero_chip_2: "تضمین کیفیت · ایمنی دارو",
      nav_products: "محصولات",
      nav_company: "شرکت ما",
      nav_about: "درباره ما",
      nav_areas: "حوزه‌های درمانی",
      nav_quality: "کیفیت و R&D",
      nav_resources: "منابع پزشکی",
      nav_news: "اخبار و رویدادها",
      nav_gallery: "گالری تصاویر",
      nav_contact: "تماس با ما",
      nav_cta: "درخواست همکاری",
      mega_all_products: "مشاهده تمام ۳۸ محصول ←",
      mega_products_title: "دسته‌بندی بر اساس حوزه درمانی",
      mega_company_title: "آشنایی با شرکت دارو درمان پارس",
      hero_badge: "سبد تخصصی ۳۸ محصول شیمیایی و گیاهی — دارو درمان پارس",
      hero_title_1: "داروهای تخصصی شیمیایی و گیاهی",
      hero_title_2: "با استانداردهای علمی و کنترل کیفیت",
      hero_lead: "دارو درمان پارس (زیرمجموعه گروه دارویی اوین)؛ تأمین‌کننده ۳۸ داروی تخصصی در ۱۱ حوزه درمانی.",
      hero_cta_primary: "کاوش در سبد ۳۸ دارو",
      hero_cta_secondary: "درخواست همکاری تجاری",
      hero_trust_1: "تنوع ۱۱ حوزه درمانی تخصصی",
      hero_trust_2: "دسترسی مستقیم به سامانه فارماکوویژیلنس",
      path_hcp_title: "پزشک و داروساز",
      path_hcp_desc: "جست‌وجوی سریع بر اساس ماده مؤثره، شکل دارویی، دوز و دسترسی به مستندات علمی.",
      path_patient_title: "بیمار و عموم",
      path_patient_desc: "مطالعه راهنمای عمومی و ثبت محرمانه گزارش عوارض جانبی دارو (ADR).",
      path_partner_title: "همکاری تجاری و پخش",
      path_partner_desc: "توزیع سراسری، تولید قراردادی، صادرات و ثبت مستقیم درخواست همکاری B2B.",
      areas_title: "حوزه‌های درمانی DDP",
      areas_subtitle: "روی هر حوزه در چیدمان Bento کلیک کنید تا توضیح علمی و ۳ داروی شاخص همان حوزه بلافاصله نمایش داده شوند.",
      rd_title: "از فرمولاسیون تا پایش ایمنی بیمار",
      rd_desc: "با اسکرول یا انتخاب هر مرحله، چرخه کنترل کیفیت، مطالعات پایداری و فارماکوویژیلنس دارو درمان پارس را ببینید.",
      featured_title: "محصولات منتخب سبد",
      featured_all: "مشاهده همه ۳۸ محصول ←",
      archive_title: "بانک جامع محصولات دارویی",
      archive_subtitle: "جست‌وجوی زنده بر اساس نام برند، نام ژنریک، ماده مؤثره یا دوز (ارقام فارسی و انگلیسی).",
      search_label: "جست‌وجو در محصولات",
      filter_review_only: "فقط نیازمند تأیید علمی",
      filter_reset: "پاک کردن فیلترها",
      search_placeholder: "مثال: ریگارو، لووفلوکساسین، Rimegepant، ۵۰۰ یا تلمیسارتان هیدروکلروتیازید...",
      filter_area: "حوزه درمانی",
      filter_active: "ماده مؤثره",
      filter_form: "شکل دارویی",
      filter_dose: "دوز",
      all_option: "همه موارد",
      archive_rx_note: "اطلاعات این بخش صرفاً جهت اطلاع‌رسانی علمی و حرفه‌ای است.",
      load_more: (rem) => `مشاهده محصولات بیشتر (${toFaDigits(rem)} مورد باقی‌مانده)`,
      empty_title: "محصولی با این ترکیب فیلتر پیدا نشد.",
      empty_sub: "فیلترها یا عبارت جست‌وجو را تغییر دهید.",
      res_title: "منابع پزشکی، عمومی و حرفه‌ای",
      res_legend_public: "عمومی / بیمار",
      res_legend_pro: "حرفه‌ای / کادر درمان",
      about_compact_lead: "دارو درمان پارس با بیش از دو دهه سابقه در تولید داروهای تخصصی شیمیایی و گیاهی و زیرمجموعه گروه دارویی اوین فعالیت می‌کند. جزئیات کامل معرفی، خط‌مشی کیفیت، دپارتمان‌ها و تاریخچه شرکت در پنجره‌های اختصاصی در دسترس است.",
      about_full_btn: "معرفی کامل شرکت",
      about_timeline_btn: "تاریخچه و نقاط عطف (۸ مرحله)",
      about_timeline_t: "تاریخچه و نقاط عطف",
      about_depts_t: "دپارتمان‌های تخصصی",
      about_policy_t: "خط‌مشی کیفیت",
      about_mission_t: "مأموریت سازمان",
      about_vision_t: "چشم‌انداز",
      news_title: "اخبار، کنگره‌ها و رویدادها",
      gallery_open_full: "مشاهده گالری کامل ←",
      back_home: "بازگشت به صفحه اصلی",
      part_title: "فرصت‌های همکاری تجاری",
      part_btn: "ثبت درخواست همکاری",
      part_1_t: "شبکه پخش و توزیع",
      part_1_d: "همکاری با شرکت‌های پخش سراسری و استانی برای دسترسی پایدار به سبد داروهای تخصصی DDP.",
      part_2_t: "تولید قراردادی و انتقال فناوری",
      part_2_d: "مشارکت در توسعه و تولید اشکال دارویی نوین با استانداردهای کنترل کیفیت یکپارچه.",
      part_3_t: "بازارهای منطقه‌ای و صادرات",
      part_3_d: "توسعه حضور بین‌المللی و آماده‌سازی پرونده‌های رگولاتوری جهت صادرات به بازارهای هدف.",
      cta_title: "نیاز به اطلاعات علمی یا مذاکره همکاری تجاری دارید؟",
      cta_sub: "تیم‌های علمی و توسعه کسب‌وکار دارو درمان پارس از طریق تماس مستقیم، واتساپ یا فرم آنلاین پاسخگو هستند.",
      cta_partner: "ارسال درخواست همکاری",
      cta_whatsapp: "گفت‌وگو در واتساپ",
      contact_phone: "تلفن تماس",
      contact_hours: "ساعت کاری",
      contact_address: "نشانی دفتر مرکزی",
      contact_email: "ایمیل رسمی",
      contact_wa: "واتساپ مستقیم",
      contact_form_t: "ارسال پیام",
      footer_links: "دسترسی سریع",
      footer_contact: "راه‌های ارتباطی",
      footer_safety: "ایمنی دارو",
      footer_safety_desc: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را به‌صورت محرمانه ثبت نمایید.",
      footer_about_note: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین.",
      tab_overview: "نمای کلی",
      tab_specs: "مشخصات فنی",
      tab_clinical: "اطلاعات بالینی",
      tab_safety: "اطلاعات ایمنی",
      tab_downloads: "فایل‌ها",
      tab_inquiry: "درخواست اطلاعات علمی",
      lbl_generic: "نام ژنریک",
      lbl_active: "ماده مؤثره",
      lbl_area: "حوزه درمانی",
      lbl_form: "شکل دارویی",
      lbl_dose: "دوز",
      lbl_class: "دسته دارویی",
      lbl_status: "وضعیت بررسی علمی",
      status_verified: "مستند در اطلاعات محصول",
      status_needs_review: "نیازمند تأیید علمی",
      view_details: "مشاهده جزئیات",
      read_full: "مطالعه متن کامل ←",
      adr_badge_label: "فارماکوویژیلنس و ایمنی دارو",
      adr_demo_notice: "نسخه دمو: اطلاعات واردشده صرفاً برای پیش‌نمایش تعاملی است و به هیچ سروری ارسال نمی‌شود.",
      adr_step_of: (cur, tot) => `مرحله ${toFaDigits(cur)} از ${toFaDigits(tot)}`,
      adr_prev: "مرحله قبلی",
      adr_next: "مرحله بعد",
      adr_submit: "ثبت پیش‌نمایش گزارش",
      adr_reset: "ثبت گزارش جدید",
      adr_official_link: "ورود به سامانه رسمی گزارش عوارض ↗",
      adr_done_title: "پیش‌نمایش گزارش عوارض با موفقیت آماده شد",
      adr_done_sub: "این خروجی جهت بررسی تجربه کاربری در نسخه دمو تولید شده است. برای ارسال رسمی، از پیوند سامانه اصلی استفاده کنید.",
      tip_search: "جست‌وجوی سریع در ۳۸ محصول و مواد مؤثره",
      tip_lang: "تغییر زبان رابط کاربری به انگلیسی (پیش‌نمایش)",
      tip_partner: "ثبت درخواست همکاری پخش، تولید قراردادی یا صادرات",
      tip_menu: "باز کردن منوی ناوبری",
      tip_reset: "حذف تمام فیلترها و نمایش کل سبد محصولات",
      tip_close: "بستن پنجره",
      tip_wa_footer: "ارسال پیام مستقیم در واتساپ",
      clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
      clinical_disclaimer: "اطلاعات این صفحه صرفاً برای آگاهی عمومی و کادر درمان ارائه شده است. تصمیم درمانی باید بر اساس ارزیابی پزشک معالج و منابع رسمی تجویز اتخاذ شود.",
      safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
      safety_body: "مصرف این دارو صرفاً مطابق دستور پزشک معالج توصیه می‌شود. در صورت بروز هرگونه عارضه جانبی ناخواسته، تداخل دارویی مشکوک یا مصرف بیش‌ازحد، بلافاصله با پزشک یا داروساز مشورت کنید و گزارش خود را از طریق سامانه رسمی ثبت نمایید.",
      safety_btn: "ثبت گزارش عوارض جانبی این محصول",
      dl_live_t: "صفحه اصلی محصول در سایت DDP",
      dl_live_d: "مشاهده اطلاعات تکمیلی محصول در وب‌سایت رسمی",
      dl_open: "باز کردن ↗",
      dl_leaflet_t: "برگه راهنمای بیمار / مونوگراف علمی",
      dl_leaflet_d: "فایل در دسترس نیست",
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
      form_submit: "ثبت درخواست",
      modal_footer_adr: "گزارش عوارض جانبی این دارو",
      modal_footer_inquiry: "درخواست اطلاعات علمی",
      part_modal_title: "درخواست همکاری تجاری (B2B)",
      part_org: "نام سازمان / شرکت",
      part_type: "نوع همکاری",
      part_msg: "توضیحات",
      form_sent_demo: "درخواست شما با موفقیت ثبت شد (نسخه پیش‌نمایش).",
      products_unit: "محصول",
      sources_label: "منابع علمی",
      open_live_source: "مشاهده در وب‌سایت رسمی ↗",
      not_found_title: "محتوای مورد نظر یافت نشد",
      not_found_desc: "آدرس درخواستی نامعتبر است یا این صفحه در حال حاضر وجود ندارد.",
      showing_label: (shown, total) => `نمایش ${toFaDigits(shown)} از ${toFaDigits(total)} محصول`
    },
    en: {
      page_title: "Darou Darman Pars (DDP) — EN Preview",
      top_adr: "Report Adverse Event",
      top_adr_tooltip: "Submit a confidential adverse drug reaction report for HCPs and patients",
      kicker_areas: "THERAPEUTIC AREAS",
      kicker_quality: "QUALITY & R&D",
      kicker_featured: "PORTFOLIO HIGHLIGHTS",
      kicker_archive: "PRODUCT PORTFOLIO",
      kicker_resources: "MEDICAL RESOURCES",
      kicker_about: "ABOUT DDP",
      kicker_news: "NEWS & EVENTS",
      kicker_part: "PARTNERSHIPS & B2B",
      kicker_contact: "CONTACT DDP",
      hero_chip_1: "R&D · Molecular Science",
      hero_chip_2: "QA / QC · PV",
      nav_products: "Products",
      nav_company: "Company",
      nav_about: "About Us",
      nav_areas: "Therapeutic Areas",
      nav_quality: "Quality & R&D",
      nav_resources: "Medical Resources",
      nav_news: "News & Events",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      nav_cta: "Partner Inquiry",
      mega_all_products: "View all 38 products →",
      mega_products_title: "Browse by Therapeutic Area",
      mega_company_title: "About Darou Darman Pars",
      hero_badge: "EN (Preview) — Dynamic records labeled FA Content",
      hero_title_1: "Specialty Chemical & Herbal Medicines",
      hero_title_2: "Backed by Science & Quality Control",
      hero_lead: "Darou Darman Pars (Avin Darou Group) — supplying 38 specialty medicines across 11 therapeutic areas.",
      hero_cta_primary: "Explore 38 Products",
      hero_cta_secondary: "Partner Inquiry",
      hero_trust_1: "11 Specialized Therapeutic Areas",
      hero_trust_2: "Direct Pharmacovigilance Reporting",
      path_hcp_title: "Physicians & Pharmacists",
      path_hcp_desc: "Filter by active ingredient, dosage form, and strength with scientific dossiers.",
      path_patient_title: "Patients & Public",
      path_patient_desc: "Read public health guides and submit confidential ADR reports.",
      path_partner_title: "Business Partners",
      path_partner_desc: "Distribution, contract manufacturing, export readiness, and B2B inquiries.",
      areas_title: "DDP Therapeutic Areas",
      areas_subtitle: "Click any Bento tile to preview its scientific scope and 3 flagship products live.",
      rd_title: "From Formulation to Patient Safety",
      rd_desc: "Scroll or click any phase to follow DDP's formulation, QC/GMP, stability, and PV lifecycle.",
      featured_title: "Featured Portfolio",
      featured_all: "View all 38 products →",
      archive_title: "Full Product Database",
      archive_subtitle: "Live search by brand, generic, active ingredient, or strength (FA & EN digits).",
      search_label: "Search products",
      filter_review_only: "Pending scientific review only",
      filter_reset: "Reset filters",
      search_placeholder: "e.g. Rimegepant, Telmisartan, 500 mg...",
      filter_area: "Therapeutic Area",
      filter_active: "Active Ingredient",
      filter_form: "Dosage Form",
      filter_dose: "Dosage",
      all_option: "All",
      archive_rx_note: "For scientific and healthcare professional reference only.",
      load_more: (rem) => `Load more products (${rem} remaining)`,
      empty_title: "No products match the selected filters.",
      empty_sub: "Try clearing one or more filters or changing the search term.",
      res_title: "Medical Resources — Public & Professional",
      res_legend_public: "Public / Patient",
      res_legend_pro: "Professional / HCP",
      about_compact_lead: "With over two decades of experience, Darou Darman Pars develops specialty chemical and herbal medicines under Avin Darou Group. Open full details, history timeline, and gallery below.",
      about_full_btn: "Full About Profile",
      about_timeline_btn: "History & Milestones (8)",
      about_timeline_t: "Timeline & Milestones",
      about_depts_t: "Departments",
      about_policy_t: "Quality Policy",
      about_mission_t: "Mission",
      about_vision_t: "Vision",
      news_title: "News, Congresses & Events",
      gallery_open_full: "Open Full Gallery →",
      back_home: "Back to Home",
      part_title: "Partnership Opportunities",
      part_btn: "Submit Partner Inquiry",
      part_1_t: "Distribution Network",
      part_1_d: "Nationwide and regional distributors ensuring continuous availability.",
      part_2_t: "Contract Manufacturing & Tech Transfer",
      part_2_d: "Joint formulation development and production under unified QC.",
      part_3_t: "Regional Markets & Export",
      part_3_d: "Regulatory dossier preparation and target export market growth.",
      cta_title: "Need scientific documentation or B2B collaboration?",
      cta_sub: "Connect with DDP via direct phone, WhatsApp, or online inquiry.",
      cta_partner: "Submit Partner Inquiry",
      cta_whatsapp: "Chat on WhatsApp",
      contact_phone: "Phone",
      contact_hours: "Working Hours",
      contact_address: "Head Office Address",
      contact_email: "Official Email",
      contact_wa: "Direct WhatsApp",
      contact_form_t: "Send a Message",
      footer_links: "Quick Links",
      footer_contact: "Contact Information",
      footer_safety: "Drug Safety",
      footer_safety_desc: "Report any suspected adverse drug reaction confidentially.",
      footer_about_note: "Specialty chemical and herbal pharmaceutical manufacturer, Avin Darou Group.",
      tab_overview: "Overview",
      tab_specs: "Specifications",
      tab_clinical: "Clinical Info",
      tab_safety: "Safety Info",
      tab_downloads: "Files",
      tab_inquiry: "Scientific Inquiry",
      lbl_generic: "Generic Name",
      lbl_active: "Active Ingredient",
      lbl_area: "Therapeutic Area",
      lbl_form: "Dosage Form",
      lbl_dose: "Dosage",
      lbl_class: "Drug Class",
      lbl_status: "Review Status",
      status_verified: "Documented in product record",
      status_needs_review: "Pending Scientific Review",
      view_details: "View Details",
      read_full: "Read Full Content →",
      adr_badge_label: "Pharmacovigilance & Drug Safety",
      adr_demo_notice: "Demo mode: Information is for interactive preview only and not sent to any server.",
      adr_step_of: (cur, tot) => `Step ${cur} of ${tot}`,
      adr_prev: "Previous Step",
      adr_next: "Next Step",
      adr_submit: "Preview Report",
      adr_reset: "Start New Report",
      adr_official_link: "Open Official ADR Portal ↗",
      adr_done_title: "Adverse Event Report Preview Ready",
      adr_done_sub: "Generated in demo mode only. Use the official portal link below to submit a real report.",
      tip_search: "Quick search across 38 products & active ingredients",
      tip_lang: "Switch interface back to Persian",
      tip_partner: "Submit distribution, CMO, or export inquiry",
      tip_menu: "Open navigation menu",
      tip_reset: "Clear all filters and show full portfolio",
      tip_close: "Close dialog",
      tip_wa_footer: "Chat directly on WhatsApp",
      clinical_heading: "Scientific Summary & Drug Class",
      clinical_disclaimer: "Provided for general and healthcare professional reference only. Follow physician evaluation and official prescribing info.",
      safety_heading: "Safety Information & Pharmacovigilance",
      safety_body: "Use this medication strictly as prescribed. Report any suspected adverse reaction via the official pharmacovigilance portal.",
      safety_btn: "Report Adverse Event for This Product",
      dl_live_t: "Official product page on DDP website",
      dl_live_d: "View complete product details on the official site",
      dl_open: "Open ↗",
      dl_leaflet_t: "Patient Leaflet / Scientific Monograph",
      dl_leaflet_d: "File not available",
      form_name: "Full Name",
      form_role: "Role / Profession",
      role_physician: "Physician",
      role_pharmacist: "Pharmacist",
      role_researcher: "Researcher",
      role_partner: "Business Partner / Distributor",
      form_email: "Email",
      form_phone: "Phone",
      form_product: "Product",
      form_message: "Message",
      form_submit: "Submit Request",
      modal_footer_adr: "Report Adverse Event",
      modal_footer_inquiry: "Request Scientific Info",
      part_modal_title: "B2B Partnership Inquiry",
      part_org: "Organization / Company",
      part_type: "Collaboration Type",
      part_msg: "Details",
      form_sent_demo: "Your request was recorded (preview mode).",
      products_unit: "products",
      sources_label: "Scientific References",
      open_live_source: "View on official website ↗",
      not_found_title: "Content Not Found",
      not_found_desc: "The requested address is invalid or this content does not exist.",
      showing_label: (shown, total) => `Showing ${shown} of ${total} products`
    }
  };

  let currentLang = "fa";
  let lastActiveProduct = null;
  let visibleLimit = PAGE_SIZE;
  let selectedBentoArea = "قلبی و عروقی";
  let activeScrollyIdx = 0;
  let revealObserver = null;
  let scrollyObserver = null;
  let counterObserver = null;
  let countersAnimated = false;
  let heroCanvasRaf = null;
  let adrWizardState = createInitialAdrState("");

  function toFaDigits(val) {
    return String(val ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  }

  function createInitialAdrState(preselect) {
    return {
      step: 1,
      submitted: false,
      error: "",
      data: {
        reporter_first: "",
        reporter_last: "",
        reporter_role: "پزشک",
        reporter_email: "",
        reporter_mobile: "",
        patient_age: "",
        patient_age_unit: "سال",
        patient_gender: "نامشخص",
        patient_pregnancy: "نامشخص / غیرمرتبط",
        patient_history: "",
        drug_name: preselect || "",
        drug_other: "",
        drug_batch: "",
        drug_start: "",
        drug_stop: "",
        drug_concurrent: "",
        adr_desc: "",
        adr_start: "",
        adr_outcome: "در حال بهبود",
        adr_treatment: ""
      }
    };
  }

  const els = {
    metaDesc: document.getElementById("metaDescriptionTag"),
    progressBar: document.getElementById("readingProgressBar"),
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
    filterReviewOnly: document.getElementById("filterReviewOnly"),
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
    modalJumpInquiry: document.getElementById("modalJumpInquiry")
  };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fa[key] || key;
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
    if (/^(https?:\/\/|assets\/img\/)/i.test(raw)) return raw;
    return fallback;
  }

  function norm(str) {
    const map = { "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9", "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
    return String(str ?? "")
      .replace(/[۰-۹٠-٩]/g, (d) => map[d] || d)
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/ة/g, "ه")
      .replace(/[\u0640\u064b-\u065f\u0670\u200c\/\-–—]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function splitMulti(val) {
    return String(val || "").split("|").map((s) => s.trim()).filter(Boolean);
  }

  function setMetaDescription(text) {
    if (els.metaDesc && text) els.metaDesc.setAttribute("content", text);
  }

  function fallbackSvg(label) {
    const safe = esc((label || "DDP").slice(0, 18));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="#F4F7FA"/><circle cx="160" cy="96" r="30" fill="#E6F0FF"/><path d="M148 96h24M160 84v24" stroke="#0052CC" stroke-width="3.5" stroke-linecap="round"/><text x="160" y="156" font-family="Vazirmatn,Inter,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#0A2540">${safe}</text></svg>`;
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

  function faContentTag() {
    return currentLang === "en" ? `<span class="badge-fa-content">FA Content</span>` : "";
  }

  function mgmtBadge(note) {
    return `<span class="badge-mgmt" title="${esc(note || MGMT_REVIEW_LABEL)}">
      <span class="w-1.5 h-1.5 rounded-full bg-[#C2410C] shrink-0"></span>
      ${esc(MGMT_REVIEW_LABEL)}
    </span>`;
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

  /* ============================================================
     1. Reading Progress Bar (rAF)
     ============================================================ */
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
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ============================================================
     2. Lightweight Hero Molecular Canvas (Optimized for Mobile/Iran)
     ============================================================ */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroMolecularCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (heroCanvasRaf) cancelAnimationFrame(heroCanvasRaf);

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, dpr = 1;
    let nodes = [];

    const seedNodes = () => {
      const count = width < 640 ? 24 : 44;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: i % 5 === 0 ? 2.6 : 1.7,
        teal: i % 3 === 0
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(300, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 95 : 132;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (advance) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.2;
            ctx.strokeStyle = a.teal ? `rgba(94, 234, 212, ${alpha.toFixed(3)})` : `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = a.teal ? "rgba(94, 234, 212, 0.55)" : "rgba(147, 197, 253, 0.55)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    drawFrame(false);
    window.addEventListener("resize", () => { resize(); drawFrame(false); }, { passive: true });

    if (prefersReduced) return;

    const loop = () => {
      if (!document.hidden) drawFrame(true);
      heroCanvasRaf = requestAnimationFrame(loop);
    };
    heroCanvasRaf = requestAnimationFrame(loop);
  }

  /* ============================================================
     3. Header, Mega Menus & Footer
     ============================================================ */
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
        closeMegaMenus();
        closeMobileMenu();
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
        closeMobileMenu();
        closeMegaMenus();
        if (href.startsWith("#/")) {
          setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 20);
        }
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
            <span class="truncate">${esc(area)}</span>
            <span class="font-latin text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#E6F0FF] text-[#0052CC] shrink-0">${esc(count)}</span>
          </button>`).join("")}
      </div>
      <div class="mt-3 pt-2.5 border-t border-[#E2E8F0]">
        <button type="button" class="text-xs font-bold text-[#0052CC] hover:underline" data-mega-all="1">${esc(t("mega_all_products"))}</button>
      </div>`;

    els.megaProductsPanel.querySelectorAll("[data-mega-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const area = btn.getAttribute("data-mega-area");
        closeMegaMenus();
        hideGalleryRouteView();
        if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
        els.filterArea.value = area;
        selectedBentoArea = area;
        visibleLimit = PAGE_SIZE;
        applyFilters();
        renderBentoAreas();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const allBtn = els.megaProductsPanel.querySelector("[data-mega-all]");
    if (allBtn) {
      allBtn.addEventListener("click", () => {
        closeMegaMenus();
        hideGalleryRouteView();
        if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
        els.filterArea.value = "";
        visibleLimit = PAGE_SIZE;
        applyFilters();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    els.megaCompanyPanel.innerHTML = `
      <div class="text-xs font-bold text-[#475569] mb-2 pb-2 border-b border-[#E2E8F0]">${esc(t("mega_company_title"))}</div>
      <div class="space-y-1">
        <a href="#/page/about" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_about"))}</a>
        <button type="button" class="w-full text-start px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]" data-open-history="1">${esc(t("about_timeline_t"))}</button>
        <a href="#quality-rd" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_quality"))}</a>
        <a href="#/page/gallery" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_gallery"))}</a>
      </div>`;

    const hBtn = els.megaCompanyPanel.querySelector("[data-open-history]");
    if (hBtn) hBtn.addEventListener("click", () => { closeMegaMenus(); openHistoryModal(); });
    bindAnchorLinks(els.megaCompanyPanel);
  }

  function renderHeaderAndFooter() {
    const groupText = currentLang === "fa"
      ? `زیرمجموعه ${META.parent_group_fa || "گروه دارویی اوین"}`
      : `Subsidiary of ${META.parent_group_en || "Avin Darou Group"}`;

    document.getElementById("topUtilityBar").innerHTML = `
      <div class="flex items-center gap-3 sm:gap-4 min-w-0">
        <span class="hidden sm:inline opacity-85 truncate">${esc(groupText)}</span>
        <a href="${esc(safeUrl(META.phone_href))}" class="font-latin hover:underline opacity-95 inline-flex items-center gap-1.5 whitespace-nowrap tooltip-start" data-tooltip="${esc(currentLang === "fa" ? "تماس مستقیم با دفتر مرکزی دارو درمان پارس" : "Call DDP Head Office")}">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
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

    const copyright = currentLang === "fa" ? META.copyright_fa : META.copyright_en;
    const waLabel = currentLang === "fa" ? "ارتباط در واتساپ: 09042804953" : "WhatsApp: 09042804953";

    document.getElementById("footerMount").innerHTML = `
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="assets/img/logo-ddp-white.png" alt="لوگوی سفید شرکت داروسازی دارو درمان پارس (DDP)" class="ddp-logo-footer" />
          <p class="text-xs leading-relaxed text-slate-300">${esc(t("footer_about_note"))}</p>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_links"))}</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="#products-archive" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_products"))}</a></li>
            <li><a href="#therapeutic-areas" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_areas"))}</a></li>
            <li><a href="#quality-rd" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_quality"))}</a></li>
            <li><a href="#/page/about" class="hover:text-white transition-colors">${esc(t("nav_about"))}</a></li>
            <li><a href="#/page/gallery" class="hover:text-white transition-colors">${esc(t("nav_gallery"))}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_contact"))}</h3>
          <ul class="space-y-3 text-sm break-words">
            <li>
              <a href="${esc(safeUrl(META.phone_href))}" class="hover:text-white transition-colors inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-[#0052CC]/25 border border-[#3B82F6]/40 text-blue-200 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </span>
                <span class="font-latin font-semibold">${esc(META.phone_display)}</span>
              </a>
            </li>
            <li>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors inline-flex items-center gap-2.5 text-emerald-300 font-semibold" data-tooltip="${esc(t("tip_wa_footer"))}">
                <span class="w-8 h-8 rounded-full bg-[#25D366] inline-flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M22.3 19.1c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" fill="#FFFFFF"/>
                  </svg>
                </span>
                <span>${esc(waLabel)}</span>
              </a>
            </li>
            <li>
              <a href="mailto:${esc(META.email || "")}" class="hover:text-white transition-colors inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-slate-200 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </span>
                <span class="font-latin text-xs">${esc(META.email)}</span>
              </a>
            </li>
            <li class="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed pt-0.5">
              <span class="w-8 h-8 rounded-full bg-[#0F766E]/30 border border-[#14B8A6]/40 text-teal-200 inline-flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </span>
              <span>${esc(META.address)}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_safety"))}</h3>
          <p class="text-xs text-slate-300 leading-relaxed mb-4">${esc(t("footer_safety_desc"))}</p>
          <a href="#/page/adr" class="btn-safety inline-flex items-center gap-2 px-4 py-2.5 text-xs tooltip-top tooltip-mobile-start" data-tooltip="${esc(t("top_adr_tooltip"))}">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
            <span>${esc(t("top_adr"))}</span>
          </a>
        </div>
      </div>
      <div class="pt-6 text-center sm:text-start text-xs text-slate-300">${esc(copyright)}</div>`;

    bindAnchorLinks(document.getElementById("footerMount"));
  }

  /* ============================================================
     4. Hero Trust, Quick Paths (Novartis) & Animated Counters
     ============================================================ */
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
      <button type="button" class="open-partner-modal quick-path-card group" style="--accent-color:#0F766E;">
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
      </button>`;

    bindAnchorLinks(document.getElementById("audiencePathsGrid"));
    document.getElementById("audiencePathsGrid").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", () => openPartnerModal()));

    const areaCount = getAreaCounts().length;
    const formSet = new Set();
    PRODUCTS.forEach((p) => {
      String(p.acf_fields.dosage_form || "").split("/").map((s) => s.trim()).filter((s) => s && s !== MISSING_LABEL).forEach((f) => formSet.add(f));
    });

    const stats = [
      { target: PRODUCTS.length, suffix: "", label: currentLang === "fa" ? "داروی تخصصی فعال" : "Active Specialty Medicines", color: "text-[#0A2540]" },
      { target: areaCount, suffix: "", label: currentLang === "fa" ? "حوزه درمانی متمایز" : "Therapeutic Areas", color: "text-[#0052CC]" },
      { target: 22, suffix: "+", label: currentLang === "fa" ? "سال سابقه فعالیت *" : "Years of Experience *", color: "text-[#0F766E]", tooltip: currentLang === "fa" ? "بر اساس تاریخچه ۱۳۸۱/۱۳۸۳ — نیازمند تطبیق با اسناد رسمی" : "Based on 1381/1383 archive — pending official verification" },
      { target: formSet.size, suffix: "", label: currentLang === "fa" ? "شکل دارویی متنوع" : "Dosage Forms", color: "text-[#0A2540]" }
    ];

    document.getElementById("animatedStatsGrid").innerHTML = stats.map((s) => `
      <div class="stat-tile ${s.tooltip ? "tooltip-top tooltip-center" : ""}" ${s.tooltip ? `data-tooltip="${esc(s.tooltip)}"` : ""}>
        <div class="stat-number text-3xl sm:text-4xl font-extrabold ${s.color}" dir="ltr" style="unicode-bidi:isolate" data-counter-target="${s.target}" data-counter-suffix="${esc(s.suffix)}">${esc(currentLang === "fa" ? toFaDigits(s.target) + s.suffix : s.target + s.suffix)}</div>
        <div class="text-xs sm:text-sm font-semibold text-[#475569] mt-1.5">${esc(s.label)}</div>
      </div>`).join("");

    initStatsCounters();
  }

  function initStatsCounters() {
    const section = document.getElementById("statsCounterSection");
    if (!section) return;
    const counters = Array.from(section.querySelectorAll("[data-counter-target]"));
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window) || countersAnimated) return;

    const format = (n, suf) => (currentLang === "fa" ? toFaDigits(n) + suf : String(n) + suf);
    counters.forEach((el) => { el.textContent = format(0, el.getAttribute("data-counter-suffix") || ""); });

    if (counterObserver) counterObserver.disconnect();
    counterObserver = new IntersectionObserver((entries, obs) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      countersAnimated = true;
      obs.disconnect();
      const duration = 1050;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        counters.forEach((el) => {
          const target = Number(el.getAttribute("data-counter-target")) || 0;
          const suf = el.getAttribute("data-counter-suffix") || "";
          el.textContent = format(Math.round(target * eased), suf);
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.3 });
    counterObserver.observe(section);
  }

  /* ============================================================
     5. Novartis-Inspired Bento Grid + Interactive Area Selector
     ============================================================ */
  function renderBentoAreas() {
    const countMap = new Map(getAreaCounts());
    const grid = document.getElementById("bentoAreasGrid");

    grid.innerHTML = BENTO_ORDER.map((item) => {
      const count = countMap.get(item.name) || 0;
      const vis = getTherapeuticVisual(item.name);
      const isSelected = selectedBentoArea === item.name;
      return `
        <button type="button" class="bento-tile ${item.span} ${isSelected ? "is-selected" : ""}" style="--area-color:${vis.color};--area-soft:${vis.soft};" data-bento-area="${esc(item.name)}" aria-pressed="${isSelected ? "true" : "false"}">
          <div class="flex items-start justify-between gap-2 w-full mb-3">
            <span class="bento-icon-wrap w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background-color:${vis.bg};color:${vis.color};">
              <svg class="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">${vis.svg}</svg>
            </span>
            <span class="bento-count text-xs font-extrabold px-2.5 py-0.5 rounded-full shrink-0" style="background-color:${vis.bg};color:${vis.color};">${esc(currentLang === "fa" ? toFaDigits(count) : count)}</span>
          </div>
          <div>
            <div class="bento-title font-extrabold text-sm text-[#0A2540] leading-snug">${esc(item.name)}</div>
            <div class="bento-sub text-[11px] text-[#475569] mt-0.5">${esc(currentLang === "fa" ? `${toFaDigits(count)} محصول` : `${count} products`)}</div>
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

  function renderBentoShowcasePanel(areaName) {
    const panel = document.getElementById("bentoShowcasePanel");
    const meta = BENTO_ORDER.find((x) => x.name === areaName) || BENTO_ORDER[0];
    const vis = getTherapeuticVisual(meta.name);
    const matching = PRODUCTS.filter((p) => splitMulti(p.acf_fields.therapeutic_area).includes(meta.name));
    const top3 = matching.slice(0, 3);

    panel.innerHTML = `
      <div class="bento-panel-animate">
        <div class="p-6 text-white" style="background: linear-gradient(135deg, #06182B 0%, ${vis.color} 150%);">
          <div class="flex items-center justify-between gap-3 mb-3">
            <span class="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" viewBox="0 0 32 32" fill="none">${vis.svg}</svg>
            </span>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25">${esc(currentLang === "fa" ? `${toFaDigits(matching.length)} داروی فعال` : `${matching.length} active drugs`)}</span>
          </div>
          <h3 class="text-xl font-extrabold">${esc(meta.name)}</h3>
          <p class="text-xs sm:text-sm text-slate-100/90 mt-2 leading-6">${esc(meta.desc)}</p>
        </div>

        <div class="p-5 space-y-3">
          <div class="text-xs font-bold text-[#475569]">${esc(currentLang === "fa" ? "داروهای شاخص این حوزه:" : "Flagship medicines in this area:")}</div>
          <div class="space-y-2.5">
            ${top3.map((p) => {
              const fb = fallbackSvg(p.name);
              const imgSrc = safeImgSrc(p.featured_image, fb);
              return `
                <button type="button" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0052CC] hover:bg-white transition-colors text-start" data-bento-product-id="${esc(p.id)}">
                  <img src="${esc(imgSrc)}" alt="${esc(p.name)}" class="w-12 h-12 rounded-lg object-contain bg-white border border-[#E2E8F0] p-1 shrink-0" data-fallback="${esc(fb)}" />
                  <div class="min-w-0 flex-1">
                    <div class="font-bold text-sm text-[#0A2540] truncate">${esc(p.name)}</div>
                    <div class="text-[11px] text-[#475569] truncate font-latin">${esc(p.acf_fields.active_ingredient)}</div>
                  </div>
                  <span class="font-latin text-[11px] font-bold text-[#0052CC] shrink-0">${esc(p.acf_fields.dosage === MISSING_LABEL ? "—" : p.acf_fields.dosage.split("|")[0].trim())}</span>
                </button>`;
            }).join("")}
          </div>

          <button type="button" id="bentoFilterArchiveBtn" class="btn-primary w-full py-2.5 text-sm mt-2">
            ${esc(currentLang === "fa" ? `مشاهده همه ${toFaDigits(matching.length)} محصول «${meta.name}» ←` : `Filter all ${matching.length} products in ${meta.name} →`)}
          </button>
        </div>
      </div>`;

    attachFallbacks(panel);
    panel.querySelectorAll("[data-bento-product-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = PRODUCTS.find((x) => x.id === Number(btn.getAttribute("data-bento-product-id")));
        if (prod) {
          history.pushState({ modal: "product", slug: prod.slug }, "", `#/products/${encodeURIComponent(prod.slug)}`);
          openProductModal(prod);
        }
      });
    });

    const fBtn = document.getElementById("bentoFilterArchiveBtn");
    if (fBtn) {
      fBtn.addEventListener("click", () => {
        els.filterArea.value = meta.name;
        visibleLimit = PAGE_SIZE;
        applyFilters();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  /* ============================================================
     6. Roche-Inspired Dark Scrollytelling (Sticky Split-Screen)
     ============================================================ */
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
        <div class="text-lg font-extrabold text-white">سامانه فارماکوویژیلنس و پایش ایمنی</div>
        <p class="text-xs text-red-100/85 mt-1.5 max-w-sm leading-relaxed">دریافت سریع و محرمانه گزارش عوارض دارویی برای پزشکان، داروسازان و بیماران در فرم ۴ مرحله‌ای</p>
      </div>`;
  }

  function renderScrollytelling() {
    const stage = document.getElementById("scrollyVisualStage");
    const stepsEl = document.getElementById("scrollyStepsList");
    const dotsEl = document.getElementById("scrollyProgressDots");

    stage.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <div class="scrolly-visual-layer ${idx === activeScrollyIdx ? "is-active" : ""}" data-scrolly-layer="${idx}">
        ${ph.image
          ? `<img src="${esc(ph.image)}" alt="${esc(ph.caption)}" class="w-full h-full object-cover ${esc(ph.imageClass)}" loading="${idx === 0 ? "eager" : "lazy"}" />
             <div class="absolute inset-0 bg-gradient-to-t from-[#06182B]/85 via-transparent to-[#06182B]/20"></div>`
          : pvStageSvg()}
        <div class="absolute top-3.5 start-3.5 flex items-center gap-2">
          <span class="font-latin text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#06182B]/80 border border-white/20 text-white backdrop-blur-sm">${esc(ph.code)}</span>
        </div>
      </div>`).join("");

    dotsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <button type="button" class="scrolly-dot-btn ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-jump="${idx}" aria-label="${esc(ph.title)}"></button>`).join("");

    stepsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <article class="scrolly-step ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-step="${idx}" tabindex="0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="text-xs font-bold px-3 py-1 rounded-full ${ph.isSafety ? "bg-red-500/20 text-red-200 border border-red-400/35" : "bg-[#14B8A6]/15 text-[#5EEAD4] border border-[#14B8A6]/35"}">${esc(ph.stepLabel)} · ${esc(ph.badge)}</span>
          <span class="font-latin text-[11px] text-slate-300 font-semibold">${esc(ph.code)}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white leading-snug">${esc(currentLang === "fa" ? ph.title : ph.title_en)}</h3>
        <p class="text-sm text-slate-200/90 mt-2.5 leading-7">${esc(ph.desc)}</p>
        <ul class="mt-4 space-y-2 text-xs sm:text-sm text-slate-200">
          ${ph.bullets.map((b) => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${ph.isSafety ? "bg-red-400" : "bg-[#14B8A6]"}"></span><span>${esc(b)}</span></li>`).join("")}
        </ul>
        <div class="mt-5">
          <button type="button" class="${ph.isSafety ? "btn-safety" : "btn-primary"} px-4 py-2 text-xs sm:text-sm" data-scrolly-action="${esc(ph.key)}">${esc(ph.ctaLabel)}</button>
        </div>
      </article>`).join("");

    updateScrollyCaption(activeScrollyIdx);

    dotsEl.querySelectorAll("[data-scrolly-jump]").forEach((btn) => {
      btn.addEventListener("click", () => setScrollyPhase(Number(btn.getAttribute("data-scrolly-jump"))));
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
        if (key === "pv") {
          history.pushState({ modal: "adr" }, "", "#/page/adr");
          openAdrWizard("");
        } else {
          openRdTopicReader(key);
        }
      });
    });

    initScrollyObserver();
  }

  function updateScrollyCaption(idx) {
    const ph = SCROLLY_PHASES[idx] || SCROLLY_PHASES[0];
    const bar = document.getElementById("scrollyCaptionBar");
    if (!bar) return;
    bar.innerHTML = `
      <span class="truncate">${esc(ph.caption)}</span>
      <span class="font-bold shrink-0 ${ph.isSafety ? "text-red-300" : "text-[#5EEAD4]"}">${esc(ph.stepLabel)}</span>`;
  }

  function setScrollyPhase(idx) {
    activeScrollyIdx = Math.max(0, Math.min(SCROLLY_PHASES.length - 1, idx));
    document.querySelectorAll("[data-scrolly-layer]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-layer")) === activeScrollyIdx);
    });
    document.querySelectorAll("[data-scrolly-step]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-step")) === activeScrollyIdx);
    });
    document.querySelectorAll("[data-scrolly-jump]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.getAttribute("data-scrolly-jump")) === activeScrollyIdx);
    });
    updateScrollyCaption(activeScrollyIdx);
  }

  let scrollyScrollHandler = null;
  function initScrollyObserver() {
    if (scrollyScrollHandler) window.removeEventListener("scroll", scrollyScrollHandler);
    const steps = Array.from(document.querySelectorAll("[data-scrolly-step]"));
    if (!steps.length) return;
    let ticking = false;
    const syncActive = () => {
      const targetY = window.innerHeight * 0.48;
      let bestIdx = 0;
      let bestDist = Infinity;
      steps.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      // If user scrolled to bottom of last step clearly into view, prefer phase 4 (PV)
      const lastRect = steps[steps.length - 1].getBoundingClientRect();
      if (lastRect.bottom <= window.innerHeight + 40 && lastRect.top < window.innerHeight * 0.72) {
        bestIdx = steps.length - 1;
      }
      setScrollyPhase(bestIdx);
      ticking = false;
    };
    scrollyScrollHandler = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncActive);
      }
    };
    window.addEventListener("scroll", scrollyScrollHandler, { passive: true });
    if ("IntersectionObserver" in window) {
      if (scrollyObserver) scrollyObserver.disconnect();
      scrollyObserver = new IntersectionObserver(() => syncActive(), { threshold: [0, 0.25, 0.5, 0.75, 1] });
      steps.forEach((el) => scrollyObserver.observe(el));
    }
  }

  function openRdTopicReader(key) {
    const topic = RD_TOPICS[key] || RD_TOPICS.formulation;
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background:${topic.soft};color:${topic.color};">${esc(topic.badge)}</span><span class="font-latin text-xs font-bold px-2 py-0.5 rounded-full bg-[#06182B] text-white">${esc(topic.code)}</span>`,
      title: currentLang === "fa" ? topic.title : topic.title_en,
      bodyHtml: `
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-xl border border-[#E2E8F0]" style="background:${topic.soft};">
          <div class="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0" style="color:${topic.color};">
            <svg class="w-9 h-9" viewBox="0 0 32 32" fill="none">${topic.icon}</svg>
          </div>
          <p class="text-sm leading-7 text-[#1E293B]">${esc(topic.desc)}</p>
        </div>
        <ul class="space-y-2">
          ${topic.standards.map((st) => `
            <li class="flex items-start gap-2.5 text-sm text-[#334155] p-3 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0]">
              <svg class="w-4 h-4 shrink-0 mt-0.5" style="color:${topic.color};" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
              <span>${esc(st)}</span>
            </li>`).join("")}
        </ul>
        ${topic.note ? `<div class="p-3.5 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-xs text-[#92400E] leading-relaxed">${esc(topic.note)}</div>` : ""}`,
      footerHtml: `<a href="#products-archive" class="text-xs font-semibold text-[#0052CC] hover:underline" data-jump-archive="1">${esc(t("featured_all"))}</a>`
    });
    const j = document.getElementById("readerFooter").querySelector("[data-jump-archive]");
    if (j) j.addEventListener("click", (e) => { e.preventDefault(); closeReaderModal(true); document.getElementById("products-archive").scrollIntoView({ behavior: "smooth" }); });
  }

  /* ============================================================
     7. Editorial Featured Products & 38-Product Archive
     ============================================================ */
  function renderEditorialFeatured() {
    const picked = FEATURED_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s || p.name.includes(s))).filter(Boolean);
    const list = picked.length >= 4 ? picked.slice(0, 4) : PRODUCTS.slice(0, 4);
    const hero = list[0];
    const rest = list.slice(1);
    const mount = document.getElementById("editorialFeaturedGrid");
    if (!hero) return;

    const hFb = fallbackSvg(hero.name);
    const heroHtml = `
      <article class="lg:col-span-6 ddp-card ddp-card-interactive overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#F4F7FA] to-white" data-product-id="${esc(hero.id)}" tabindex="0" role="button">
        <div class="p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1">
          <div>
            <span class="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full badge-blue mb-2">${esc(hero.acf_fields.therapeutic_area)}</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(hero.name)}</h3>
            <p class="text-sm text-[#475569] font-latin mt-1">${esc(hero.acf_fields.active_ingredient)}</p>
            <p class="text-sm text-[#334155] mt-3 leading-7 line-clamp-3">${esc(hero.summary || "")}</p>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span class="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#0A2540]">${esc(hero.acf_fields.dosage_form)} · <span class="font-latin inline-block">${esc(hero.acf_fields.dosage)}</span></span>
            <span class="text-xs font-bold text-[#0052CC]">${esc(t("view_details"))} ←</span>
          </div>
        </div>
        <div class="px-6 pb-6 pt-3 flex items-center justify-center bg-white border-t border-[#E2E8F0] h-56 sm:h-64">
          <img src="${esc(safeImgSrc(hero.featured_image, hFb))}" alt="تصویر داروی ${esc(hero.name)}" class="max-h-full max-w-full object-contain mix-blend-multiply" data-fallback="${esc(hFb)}" />
        </div>
      </article>`;

    const restHtml = `
      <div class="lg:col-span-6 grid gap-4">
        ${rest.map((p) => {
          const fb = fallbackSvg(p.name);
          return `
            <article class="ddp-card ddp-card-interactive p-4 flex items-center gap-4" data-product-id="${esc(p.id)}" tabindex="0" role="button">
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="تصویر داروی ${esc(p.name)}" class="max-h-full max-w-full object-contain" data-fallback="${esc(fb)}" />
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <span class="text-[11px] font-bold text-[#0052CC] block truncate">${esc(p.acf_fields.therapeutic_area)}</span>
                <h3 class="text-lg font-extrabold text-[#0A2540] truncate">${esc(p.name)}</h3>
                <p class="text-xs text-[#475569] font-latin truncate">${esc(p.acf_fields.active_ingredient)}</p>
                <div class="text-xs text-[#334155] pt-1">${esc(p.acf_fields.dosage_form)} · <span class="font-latin font-semibold">${esc(p.acf_fields.dosage)}</span></div>
              </div>
            </article>`;
        }).join("")}
      </div>`;

    mount.innerHTML = heroHtml + restHtml;
    attachFallbacks(mount);
    attachProductClicks(mount);
  }

  function populateSelect(selectEl, values, prevValue) {
    const sorted = Array.from(values).sort((a, b) => a.localeCompare(b, "fa"));
    selectEl.innerHTML = `<option value="">${esc(t("all_option"))}</option>` +
      sorted.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
    if (prevValue && sorted.includes(prevValue)) selectEl.value = prevValue;
  }

  function buildFilters() {
    const areas = new Set(), actives = new Set(), forms = new Set(), doses = new Set();
    PRODUCTS.forEach((p) => {
      const f = p.acf_fields;
      splitMulti(f.therapeutic_area).forEach((a) => areas.add(a));
      if (f.active_ingredient) actives.add(f.active_ingredient);
      if (f.dosage_form) forms.add(f.dosage_form);
      if (f.dosage) doses.add(f.dosage);
    });
    populateSelect(els.filterArea, areas, els.filterArea.value);
    populateSelect(els.filterActive, actives, els.filterActive.value);
    populateSelect(els.filterForm, forms, els.filterForm.value);
    populateSelect(els.filterDose, doses, els.filterDose.value);
  }

  function createProductCard(p) {
    const f = p.acf_fields;
    const activeCls = /^[A-Za-z]/.test(f.active_ingredient || "") ? "font-latin" : "";
    const fb = fallbackSvg(p.name);
    const doseDisplay = f.dosage === MISSING_LABEL
      ? `<span class="text-[#92400E] font-semibold">${esc(f.dosage)}</span>`
      : `<span class="font-latin">${esc(f.dosage)}</span>`;

    return `
      <article class="ddp-card ddp-card-interactive overflow-hidden flex flex-col" data-product-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}">
        <div class="product-thumb relative">
          <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="تصویر داروی ${esc(p.name)} (${esc(f.active_ingredient)}) — دارو درمان پارس" loading="lazy" data-fallback="${esc(fb)}" />
          ${p.needs_scientific_review ? `<div class="absolute top-2.5 end-2.5"><span class="badge-review"><span class="w-1.5 h-1.5 rounded-full bg-[#92400E]"></span>${esc(t("status_needs_review"))}</span></div>` : ""}
        </div>
        <div class="p-4 flex flex-col flex-1">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-[11px] font-semibold text-[#0052CC] truncate">${esc(f.therapeutic_area)}</span>
            ${faContentTag()}
          </div>
          <h3 class="font-bold text-base text-[#0A2540]">${esc(p.name)}</h3>
          <p class="text-xs text-[#475569] mt-0.5 truncate ${activeCls}">${esc(f.active_ingredient)}</p>
          <div class="mt-3 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-[11px]">
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(t("lbl_form"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${esc(f.dosage_form)}</span>
            </div>
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(t("lbl_dose"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${doseDisplay}</span>
            </div>
          </div>
          <div class="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-[#0052CC]">
            <span>${esc(t("view_details"))}</span>
            <svg class="w-3.5 h-3.5 rtl:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>
      </article>`;
  }

  function attachProductClicks(root) {
    root.querySelectorAll("[data-product-id]").forEach((card) => {
      const open = () => {
        const prod = PRODUCTS.find((x) => x.id === Number(card.getAttribute("data-product-id")));
        if (prod) {
          const targetHash = `#/products/${encodeURIComponent(prod.slug)}`;
          if (location.hash !== targetHash) history.pushState({ modal: "product", slug: prod.slug }, "", targetHash);
          openProductModal(prod);
        }
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  function applyFilters() {
    const qNorm = norm(els.search.value);
    const areaVal = els.filterArea.value;
    const activeVal = els.filterActive.value;
    const formVal = els.filterForm.value;
    const doseVal = els.filterDose.value;
    const reviewOnly = els.filterReviewOnly.checked;

    const filtered = PRODUCTS.filter((p) => {
      const f = p.acf_fields;
      if (reviewOnly && !p.needs_scientific_review) return false;
      if (areaVal && !splitMulti(f.therapeutic_area).includes(areaVal)) return false;
      if (activeVal && f.active_ingredient !== activeVal) return false;
      if (formVal && f.dosage_form !== formVal) return false;
      if (doseVal && f.dosage !== doseVal) return false;
      if (qNorm) {
        const hay = norm([p.name, p.slug, f.generic_name, f.active_ingredient, f.therapeutic_area, f.dosage_form, f.dosage, p.drug_class || "", p.summary || ""].join(" "));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

    const displayed = filtered.slice(0, visibleLimit);
    els.resultsCount.textContent = I18N[currentLang].showing_label(displayed.length, filtered.length);

    if (filtered.length === 0) {
      els.grid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      els.loadMoreWrap.classList.add("hidden");
    } else {
      els.emptyState.classList.add("hidden");
      els.grid.innerHTML = displayed.map(createProductCard).join("");
      attachFallbacks(els.grid);
      attachProductClicks(els.grid);
      const remaining = filtered.length - displayed.length;
      if (remaining > 0) {
        els.loadMoreBtn.textContent = I18N[currentLang].load_more(remaining);
        els.loadMoreWrap.classList.remove("hidden");
      } else {
        els.loadMoreWrap.classList.add("hidden");
      }
    }
  }

  /* ============================================================
     8. Editorial Medical Resources, Company Gateway, Event, Partnership, Contact
     ============================================================ */
  function renderMedicalResources() {
    const adr = STATIC.adr || {};
    const articleCards = ARTICLES.map((a) => {
      const fb = fallbackSvg(a.title);
      return `
        <a href="${esc(safeUrl(a.hash_route))}" class="ddp-card overflow-hidden flex flex-col group">
          <div class="media-cover relative">
            <img src="${esc(safeImgSrc(a.featured_image, fb))}" alt="${esc(a.featured_image_alt)}" data-fallback="${esc(fb)}" />
            <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#0F766E] text-white shadow-sm">${esc(currentLang === "fa" ? "عمومی / بیمار" : "Public Guide")}</span>
          </div>
          <div class="p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-xs mb-2">
              <span class="font-bold text-[#0F766E]">${esc(a.category)}</span>
              <span class="font-latin text-[#475569]">${esc(a.date)}</span>
            </div>
            <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(a.title)} ${faContentTag()}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-3 flex-1">${esc(a.summary)}</p>
            <span class="text-xs font-bold text-[#0F766E] mt-4">${esc(t("read_full"))}</span>
          </div>
        </a>`;
    }).join("");

    const dbCard = `
      <a href="#products-archive" class="nav-anchor ddp-card overflow-hidden flex flex-col group">
        <div class="editorial-resource-header resource-header-pro text-white">
          <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#0052CC] text-white shadow-sm">${esc(currentLang === "fa" ? "حرفه‌ای / کادر درمان" : "HCP Reference")}</span>
          <div class="w-16 h-16 rounded-2xl bg-white/12 border border-white/25 flex items-center justify-center mb-3 shadow-lg">
            <svg class="w-9 h-9 text-[#5EEAD4]" viewBox="0 0 36 36" fill="none"><ellipse cx="18" cy="9" rx="11" ry="4.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/><path d="M7 9v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V9" stroke="currentColor" stroke-width="2"/><path d="M7 18v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-9" stroke="currentColor" stroke-width="2"/></svg>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25">${esc(currentLang === "fa" ? `${toFaDigits(PRODUCTS.length)} پرونده تخصصی محصول` : `${PRODUCTS.length} Technical Records`)}</span>
        </div>
        <div class="p-5 flex flex-col flex-1">
          <div class="text-xs font-bold text-[#0052CC] mb-2">${esc(currentLang === "fa" ? "بانک اطلاعات دارو" : "Product Database")}</div>
          <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(currentLang === "fa" ? `مشخصات فنی ${toFaDigits(PRODUCTS.length)} محصول` : `${PRODUCTS.length} Product Specifications`)}</h3>
          <p class="text-xs text-[#475569] mt-2 leading-relaxed flex-1">${esc(currentLang === "fa" ? "مرجع پزشکان و داروسازان: نام ژنریک، ماده مؤثره، شکل دارویی، دوز و فرم درخواست اطلاعات علمی." : "Structured INN, active ingredient, dosage form, strength, and medical inquiry form.")}</p>
          <span class="text-xs font-bold text-[#0052CC] mt-4">${esc(t("featured_all"))}</span>
        </div>
      </a>`;

    const adrCard = `
      <a href="#/page/adr" class="ddp-card overflow-hidden flex flex-col group border-[#FECACA]">
        <div class="editorial-resource-header resource-header-safety text-white">
          <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#B91C1C] border border-white/30 text-white shadow-sm">${esc(currentLang === "fa" ? "عمومی و حرفه‌ای" : "Public & HCP")}</span>
          <div class="w-16 h-16 rounded-2xl bg-white/12 border border-white/25 flex items-center justify-center mb-3 shadow-lg">
            <svg class="w-9 h-9 text-white" viewBox="0 0 36 36" fill="none"><path d="M18 4l12 4.5v8.5c0 6.8-5 12-12 14.5C11 29 6 23.8 6 17V8.5L18 4z" fill="#FFFFFF" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 18.5h4l2-4.5 3 9 2-4.5h3" stroke="#FEE2E2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/30">${esc(currentLang === "fa" ? "فرم ۴ مرحله‌ای محرمانه" : "Confidential 4-Step Form")}</span>
        </div>
        <div class="p-5 flex flex-col flex-1 bg-[#FEF2F2]/35">
          <div class="text-xs font-bold text-[#B91C1C] mb-2">${esc(currentLang === "fa" ? "ایمنی دارو و فارماکوویژیلنس" : "Drug Safety / PV")}</div>
          <h3 class="font-bold text-[#B91C1C] leading-snug">${esc(adr.title || t("top_adr"))}</h3>
          <p class="text-xs text-[#7F1D1D] mt-2 leading-relaxed flex-1">${esc(adr.meta_description || t("footer_safety_desc"))}</p>
          <span class="text-xs font-bold text-[#B91C1C] mt-4">${esc(currentLang === "fa" ? "شروع گزارش عوارض ←" : "Start ADR Report →")}</span>
        </div>
      </a>`;

    const grid = document.getElementById("medicalResourcesGrid");
    grid.innerHTML = articleCards + dbCard + adrCard;
    attachFallbacks(grid);
    bindAnchorLinks(grid);
  }

  function renderNewsAndCompany() {
    const about = STATIC.about || {};
    document.getElementById("aboutSectionHeading").textContent = about.title || t("nav_about");

    const hBtn = document.getElementById("openHistoryModalBtn");
    if (hBtn) hBtn.onclick = openHistoryModal;

    const grid = document.getElementById("newsEventsGrid");
    grid.innerHTML = getPublicNewsEvents().map((ev) => {
      const fb = fallbackSvg(ev.title);
      const imgSrc = ev.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : safeImgSrc(ev.featured_image, fb);
      return `
        <a href="${esc(safeUrl(ev.hash_route))}" class="featured-event-card grid lg:grid-cols-12 items-stretch group">
          <div class="lg:col-span-6 relative bg-[#06182B] min-h-[240px] lg:min-h-[340px] overflow-hidden">
            <img src="${esc(imgSrc)}" alt="${esc(ev.featured_image_alt)}" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" data-fallback="${esc(fb)}" />
            <div class="absolute top-3 start-3">
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-[#06182B]/85 border border-white/25 text-white backdrop-blur-sm">${esc(currentLang === "fa" ? "رویداد شاخص" : "Featured Event")}</span>
            </div>
          </div>
          <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2.5 text-xs">
                <span class="font-bold px-2.5 py-0.5 rounded-full badge-blue">${esc(ev.category)}</span>
                ${ev.date ? `<span class="font-latin text-[#475569] font-semibold">${esc(ev.date)}</span>` : ""}
                ${faContentTag()}
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-[#0A2540] group-hover:text-[#0052CC] transition-colors leading-snug">${esc(ev.title)}</h3>
              <p class="text-sm text-[#475569] leading-7">${esc(ev.summary)}</p>
              <div class="flex flex-wrap gap-2 pt-1">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#E6F7F5] text-[#0F766E] border border-[#99F6E4]">${esc(currentLang === "fa" ? "بازدید بیش از ۴۵۰ پزشک متخصص" : "450+ Specialist Visitors")}</span>
                <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#F1F5F9] text-[#0A2540] border border-[#CBD5E1]">${esc(currentLang === "fa" ? "معرفی داروی کورِنو (فینرنون)" : "Koreno (Finerenone) Showcase")}</span>
              </div>
            </div>
            <div><span class="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">${esc(t("read_full"))}</span></div>
          </div>
        </a>`;
    }).join("");
    attachFallbacks(grid);
  }

  function renderPartnershipAndContact() {
    const partnerConfigs = [
      { idx: 1, type: "distribution", color: "#0052CC", soft: "#E6F0FF", svg: `<circle cx="9" cy="10" r="3" fill="#0052CC" fill-opacity="0.2" stroke="#0052CC" stroke-width="2"/><circle cx="23" cy="10" r="3" fill="#0F766E" fill-opacity="0.2" stroke="#0F766E" stroke-width="2"/><circle cx="16" cy="23" r="3.5" fill="#06182B" fill-opacity="0.16" stroke="#06182B" stroke-width="2"/><path d="M12 10h8M10.5 12.7l4 7.3M21.5 12.7l-4 7.3" stroke="#0052CC" stroke-width="1.9" stroke-linecap="round"/>` },
      { idx: 2, type: "cmo", color: "#0F766E", soft: "#E6F7F5", svg: `<rect x="6" y="13" width="20" height="12" rx="3" fill="#0F766E" fill-opacity="0.18" stroke="#0F766E" stroke-width="2"/><path d="M11 13V9a5 5 0 0110 0v4" stroke="#06182B" stroke-width="2"/><path d="M16 16.5v5M13.5 19h5" stroke="#0F766E" stroke-width="2.1" stroke-linecap="round"/>` },
      { idx: 3, type: "export", color: "#0A2540", soft: "#E8EEF5", svg: `<circle cx="16" cy="16" r="10.5" fill="#0A2540" fill-opacity="0.10" stroke="#0A2540" stroke-width="2"/><ellipse cx="16" cy="16" rx="5" ry="10.5" stroke="#0052CC" stroke-width="1.7"/><path d="M6 16h20M8 11h16M8 21h16" stroke="#0A2540" stroke-width="1.5"/>` }
    ];

    const partGrid = document.getElementById("partnershipGrid");
    partGrid.innerHTML = partnerConfigs.map((pc) => `
      <button type="button" class="partner-card group" style="--partner-color:${pc.color};--partner-soft:${pc.soft};" data-partner-type="${pc.type}">
        <div class="partner-card-header w-full">
          <div class="partner-icon-box"><svg class="w-7 h-7" viewBox="0 0 32 32" fill="none">${pc.svg}</svg></div>
          <span class="font-latin text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/90 border border-[#E2E8F0]" style="color:${pc.color};">0${pc.idx}</span>
        </div>
        <div class="p-6 flex flex-col flex-1 w-full">
          <h3 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(t(`part_${pc.idx}_t`))}</h3>
          <p class="text-sm text-[#475569] mt-2 leading-relaxed flex-1">${esc(t(`part_${pc.idx}_d`))}</p>
          <div class="mt-5 pt-3.5 border-t border-[#E2E8F0] w-full flex items-center justify-between text-xs font-bold" style="color:${pc.color};">
            <span>${esc(currentLang === "fa" ? "ثبت درخواست همکاری ←" : "Submit Partnership Inquiry →")}</span>
          </div>
        </div>
      </button>`).join("");
    partGrid.querySelectorAll("[data-partner-type]").forEach((btn) => btn.addEventListener("click", () => openPartnerModal(btn.getAttribute("data-partner-type"))));

    const c = STATIC.contact || {};
    document.getElementById("contactSectionHeading").textContent = c.title || t("nav_contact");
    document.getElementById("contactContentMount").innerHTML = `
      <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0052CC] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(t("contact_phone"))}</div><a href="${esc(safeUrl(c.phone_href))}" class="font-latin text-lg font-extrabold text-[#0A2540] hover:text-[#0052CC] block mt-0.5">${esc(c.phone_display)}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#25D366] text-white"><svg class="w-6 h-6" viewBox="0 0 32 32" fill="none"><path d="M22.3 19.1c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" fill="#FFFFFF"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(t("contact_wa"))}</div><a href="${esc(safeUrl(c.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="font-latin text-base font-bold text-[#0F766E] hover:underline block mt-0.5">${esc(c.whatsapp_display || "09042804953")}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(t("contact_email"))}</div><a href="mailto:${esc(c.email || "")}" class="font-latin text-sm font-bold text-[#0052CC] hover:underline block mt-0.5 break-all">${esc(c.email)}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0F766E] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(t("contact_hours"))}</div><div class="text-sm font-bold text-[#0A2540] mt-0.5">${esc(c.working_hours)}</div></div>
        </div>
        <div class="ddp-card p-5 sm:col-span-2 flex items-start gap-3.5 bg-[#F8FAFC]">
          <span class="contact-icon-circle bg-[#4338CA] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(t("contact_address"))}</div><div class="text-sm font-bold text-[#0A2540] mt-0.5 leading-relaxed">${esc(c.address)}</div></div>
        </div>
      </div>
      <div class="lg:col-span-6 ddp-card p-6 bg-[#F4F7FA]">
        <h3 class="font-bold text-[#0A2540] mb-4">${esc(t("contact_form_t"))}</h3>
        <form id="contactForm" class="space-y-3">
          <div class="grid sm:grid-cols-2 gap-3">
            <div><label for="contactName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_name"))}</label><input id="contactName" name="full_name" type="text" required maxlength="100" class="ddp-input w-full px-3 py-2" /></div>
            <div><label for="contactPhone" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_phone"))}</label><input id="contactPhone" name="phone" type="tel" maxlength="20" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          </div>
          <div><label for="contactEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_email"))}</label><input id="contactEmail" name="email" type="email" required maxlength="120" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          <div><label for="contactMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_message"))}</label><textarea id="contactMsg" name="message" rows="3" required maxlength="1000" class="ddp-input w-full px-3 py-2"></textarea></div>
          <div class="flex flex-wrap items-center justify-between gap-3"><button type="submit" class="btn-primary px-5 py-2.5 text-sm">${esc(t("form_submit"))}</button><span id="contactFeedback" class="text-xs font-semibold text-[#0F766E]" role="status"></span></div>
        </form>
      </div>`;

    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("contactFeedback").textContent = t("form_sent_demo");
      e.target.reset();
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
    document.getElementById("finalCtaMount").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", () => openPartnerModal()));
  }

  /* ============================================================
     9. Dedicated Gallery View + Modals (About, History, Articles, Product, ADR Wizard)
     ============================================================ */
  function showGalleryRouteView() {
    closeProductModal(false);
    closeReaderModal(false);
    const gallery = STATIC.gallery || {};
    setMetaDescription(gallery.meta_description || META.home_meta_description);

    els.frontMain.classList.add("hidden");
    els.galleryRouteView.classList.remove("hidden");
    els.galleryRouteMount.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <a href="#top" class="text-xs font-semibold text-[#0052CC] hover:underline inline-flex items-center gap-1 mb-2">← ${esc(t("back_home"))}</a>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0A2540]">${esc(gallery.title || t("nav_gallery"))}</h1>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${(gallery.items || []).map((im, idx) => {
          const fb = fallbackSvg(im.title);
          const tag = im.heading_level === "h2" ? "h2" : "h3";
          return `
            <article class="ddp-card overflow-hidden">
              <div class="media-cover"><img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}"${idx < 4 ? "" : ' loading="lazy"'} data-fallback="${esc(fb)}" /></div>
              <div class="p-4">
                <div class="text-xs font-semibold text-[#0052CC] mb-1">${esc(im.category)}</div>
                <${tag} class="font-bold text-sm text-[#0A2540] leading-snug">${esc(im.title)}</${tag}>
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
      els.frontMain.classList.remove("hidden");
      setMetaDescription(META.home_meta_description);
    }
  }

  function openReader(opts) {
    document.getElementById("readerMetaBadges").innerHTML = opts.badges || "";
    document.getElementById("readerTitle").textContent = opts.title || "";
    document.getElementById("readerBody").innerHTML = opts.bodyHtml || "";
    document.getElementById("readerFooter").innerHTML = opts.footerHtml || "";
    if (opts.metaDescription) setMetaDescription(opts.metaDescription);
    attachFallbacks(document.getElementById("readerBody"));
    els.readerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeReaderModal(updateHistory = true) {
    els.readerModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (updateHistory && location.hash.startsWith("#/")) {
      history.replaceState(null, "", "#top");
      setMetaDescription(META.home_meta_description);
    }
  }

  function openHistoryModal() {
    const about = STATIC.about || {};
    const items = about.timeline || [];
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${esc(t("about_timeline_t"))}</span>`,
      title: `${about.title || t("nav_about")} — ${t("about_timeline_t")}`,
      bodyHtml: `
        <div class="modal-timeline-spine">
          ${items.map((it) => `
            <div class="modal-tl-item p-4 rounded-xl border ${it.needs_management_review ? "border-[#FDBA74] bg-[#FFF7ED]" : "border-[#E2E8F0] bg-[#F8FAFC]"}">
              <span class="modal-tl-dot ${it.needs_management_review ? "is-review" : ""}"></span>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-white ${it.needs_management_review ? "bg-[#C2410C]" : "bg-[#0A2540]"}">${esc(it.year)}</span>
                <span class="text-sm font-bold text-[#0A2540]">${esc(TIMELINE_TITLES[it.year] || "")}</span>
                ${it.needs_management_review ? mgmtBadge(it.review_note) : ""}
              </div>
              <p class="text-xs sm:text-sm leading-7 text-[#334155]">${esc(it.text)}</p>
            </div>`).join("")}
        </div>`,
      footerHtml: `<a href="#/page/about" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(t("about_full_btn"))}</a>`
    });
  }

  function openAboutReader() {
    const a = STATIC.about || {};
    const fb = fallbackSvg("DDP");
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(t("nav_about"))}</span>${faContentTag()}`,
      title: a.title,
      metaDescription: a.meta_description,
      bodyHtml: `
        <div class="space-y-3">${(a.intro_paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#1E293B]">${esc(p)}</p>`).join("")}</div>
        <div class="grid sm:grid-cols-2 gap-3">${(a.images || []).slice(0, 2).map((im) => `<img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" class="rounded-xl border border-[#E2E8F0] w-full aspect-[16/10] object-cover" data-fallback="${esc(fb)}" />`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_policy_t"))}</h3><ul class="list-disc ps-5 space-y-1.5 text-sm text-[#334155]">${(a.policy?.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_mission_t"))}</h3>${(a.mission?.paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-3">${esc(t("about_depts_t"))}</h3>
          <div class="space-y-3">${(a.departments || []).map((d) => `
            <div class="p-4 rounded-xl border ${d.needs_management_review ? "border-[#FDBA74] bg-[#FFF7ED]" : "border-[#E2E8F0] bg-[#F4F7FA]"}">
              <div class="flex flex-wrap items-center gap-2 mb-1"><h4 class="font-bold text-sm text-[#0A2540]">${esc(d.name)}</h4>${d.needs_management_review ? mgmtBadge(d.review_note) : ""}</div>
              <p class="text-xs leading-7 text-[#334155] whitespace-pre-line">${esc(d.description)}</p>
            </div>`).join("")}
          </div>
        </div>`,
      footerHtml: `<a href="${esc(safeUrl(a.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>`
    });
  }

  function openContentRecord(rec, kindLabel) {
    const fb = fallbackSvg(rec.title);
    const featImg = rec.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : safeImgSrc(rec.featured_image, fb);
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(kindLabel)}</span>` +
        (rec.date ? `<span class="text-xs font-latin px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">${esc(rec.date)}</span>` : "") +
        faContentTag(),
      title: rec.title,
      metaDescription: rec.meta_description,
      bodyHtml: `
        ${rec.featured_image ? `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]"><img src="${esc(featImg)}" alt="${esc(rec.featured_image_alt)}" class="w-full max-h-96 object-contain mx-auto" data-fallback="${esc(fb)}" /></div>` : ""}
        ${(rec.paragraphs || []).map((p) => `<p class="text-sm leading-8 text-[#1E293B]">${esc(p)}</p>`).join("")}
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

  /* Interactive 4-Step Persian ADR Wizard */
  function openAdrWizard(preselectProduct) {
    if (typeof preselectProduct === "string" && preselectProduct) {
      adrWizardState = createInitialAdrState(preselectProduct);
    }
    const adr = STATIC.adr || {};
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-safety">${esc(t("adr_badge_label"))}</span>`,
      title: adr.title || t("top_adr"),
      metaDescription: adr.meta_description,
      bodyHtml: `<div id="adrWizardRoot" class="space-y-3.5"></div>`,
      footerHtml: `<a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-safety inline-flex items-center gap-1.5 px-4 py-2 text-xs">${esc(t("adr_official_link"))}</a>
        <span class="text-[11px] font-semibold text-[#92400E]">${esc(currentLang === "fa" ? "پیش‌نمایش تعاملی بدون ارسال اطلاعات" : "Interactive preview — no server submission")}</span>`
    });
    renderAdrWizardStep();
  }

  function renderAdrWizardStep() {
    const root = document.getElementById("adrWizardRoot");
    if (!root) return;
    const adr = STATIC.adr || {};
    const stepDefs = (adr.steps && adr.steps.length === 4) ? adr.steps : [
      { step: 1, title: "اطلاعات گزارشگر" },
      { step: 2, title: "اطلاعات بیمار" },
      { step: 3, title: "داروی مشکوک" },
      { step: 4, title: "شرح عارضه" }
    ];
    const shortTitles = currentLang === "fa"
      ? ["اطلاعات گزارشگر", "اطلاعات بیمار", "داروی مشکوک", "شرح عارضه"]
      : ["Reporter", "Patient", "Suspected Drug", "Reaction"];
    const s = adrWizardState.step;
    const d = adrWizardState.data;
    const pct = Math.round((s / 4) * 100);
    const pctText = currentLang === "fa" ? `${toFaDigits(pct)}٪` : `${pct}%`;

    const noticeHtml = `
      <div class="safety-bar p-3.5 flex items-start gap-3">
        <svg class="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
        <div class="text-xs leading-6 text-[#7F1D1D]"><strong class="block text-[#991B1B]">${esc(t("adr_demo_notice"))}</strong></div>
      </div>`;

    if (adrWizardState.submitted) {
      const drugLabel = d.drug_name === "__other__" ? (d.drug_other || "داروی خارج از سبد") : (d.drug_name || "انتخاب نشده");
      root.innerHTML = `
        ${noticeHtml}
        <div class="adr-wizard-pane rounded-xl border border-[#99F6E4] bg-[#E6F7F5]/65 p-5 space-y-4">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-full bg-[#0F766E] text-white inline-flex items-center justify-center shrink-0">✓</span>
            <div><h3 class="font-extrabold text-base text-[#0A2540]">${esc(t("adr_done_title"))}</h3><p class="text-xs text-[#334155] mt-0.5">${esc(t("adr_done_sub"))}</p></div>
          </div>
          <div class="grid sm:grid-cols-2 gap-3 text-xs bg-white rounded-xl border border-[#E2E8F0] p-4">
            <div><span class="text-[#475569] block">گزارشگر:</span><strong class="text-[#0A2540]">${esc(`${d.reporter_first} ${d.reporter_last}`.trim() || "—")} (${esc(d.reporter_role)})</strong></div>
            <div><span class="text-[#475569] block">تماس:</span><strong class="font-latin text-[#0A2540]">${esc(d.reporter_mobile || d.reporter_email || "—")}</strong></div>
            <div><span class="text-[#475569] block">بیمار:</span><strong class="text-[#0A2540]">${esc(d.patient_age ? `${d.patient_age} ${d.patient_age_unit}` : "—")} · ${esc(d.patient_gender)}</strong></div>
            <div><span class="text-[#475569] block">داروی مشکوک:</span><strong class="text-[#0A2540]">${esc(drugLabel)}</strong></div>
            <div class="sm:col-span-2"><span class="text-[#475569] block">شرح عارضه:</span><strong class="text-[#0A2540]">${esc(d.adr_desc || "—")}</strong></div>
          </div>
          <div class="flex flex-wrap gap-3">
            <button type="button" id="adrResetBtn" class="btn-outline px-4 py-2 text-xs">${esc(t("adr_reset"))}</button>
            <a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-safety px-4 py-2 text-xs">${esc(t("adr_official_link"))}</a>
          </div>
        </div>`;
      const rst = document.getElementById("adrResetBtn");
      if (rst) rst.addEventListener("click", () => { adrWizardState = createInitialAdrState(""); renderAdrWizardStep(); });
      return;
    }

    const chipsHtml = stepDefs.map((sd, idx) => {
      const n = idx + 1;
      const cls = n === s ? "is-active" : (n < s ? "is-done" : "");
      return `<button type="button" class="adr-step-chip ${cls}" data-adr-jump="${n}" title="${esc(sd.title)}"><span class="adr-step-num">${n < s ? "✓" : esc(currentLang === "fa" ? toFaDigits(n) : String(n))}</span><span class="truncate">${esc(shortTitles[idx] || sd.title)}</span></button>`;
    }).join("");

    let fieldsHtml = "";
    if (s === 1) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrFirst" class="block text-xs font-semibold text-[#334155] mb-1">نام گزارشگر <span class="text-[#B91C1C]">*</span></label><input id="adrFirst" name="reporter_first" type="text" maxlength="80" value="${esc(d.reporter_first)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: سارا" /></div>
        <div><label for="adrLast" class="block text-xs font-semibold text-[#334155] mb-1">نام خانوادگی <span class="text-[#B91C1C]">*</span></label><input id="adrLast" name="reporter_last" type="text" maxlength="80" value="${esc(d.reporter_last)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: احمدی" /></div>
        <div><label for="adrRole" class="block text-xs font-semibold text-[#334155] mb-1">سمت گزارشگر</label><select id="adrRole" name="reporter_role" class="ddp-select w-full px-3 py-2">${["پزشک", "داروساز", "پرستار / کادر درمان", "بیمار یا همراه بیمار", "سایر"].map((r) => `<option value="${esc(r)}" ${d.reporter_role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
        <div><label for="adrMobile" class="block text-xs font-semibold text-[#334155] mb-1">شماره تماس / موبایل <span class="text-[#B91C1C]">*</span></label><input id="adrMobile" name="reporter_mobile" type="tel" maxlength="20" value="${esc(d.reporter_mobile)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="09120000000" /></div>
        <div class="sm:col-span-2"><label for="adrEmail" class="block text-xs font-semibold text-[#334155] mb-1">نشانی ایمیل (اختیاری)</label><input id="adrEmail" name="reporter_email" type="email" maxlength="120" value="${esc(d.reporter_email)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="name@example.com" /></div>
      </div>`;
    } else if (s === 2) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrAge" class="block text-xs font-semibold text-[#334155] mb-1">سن بیمار <span class="text-[#B91C1C]">*</span></label><div class="flex gap-2"><input id="adrAge" name="patient_age" type="number" min="0" max="125" value="${esc(d.patient_age)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="45" /><select id="adrAgeUnit" name="patient_age_unit" class="ddp-select w-28 px-2 py-2" aria-label="واحد سن">${["سال", "ماه", "روز"].map((u) => `<option value="${esc(u)}" ${d.patient_age_unit === u ? "selected" : ""}>${esc(u)}</option>`).join("")}</select></div></div>
        <div><label for="adrGender" class="block text-xs font-semibold text-[#334155] mb-1">جنسیت</label><select id="adrGender" name="patient_gender" class="ddp-select w-full px-3 py-2">${["نامشخص", "زن", "مرد"].map((g) => `<option value="${esc(g)}" ${d.patient_gender === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrHistory" class="block text-xs font-semibold text-[#334155] mb-1">سابقه بیماری یا حساسیت دارویی (اختیاری)</label><textarea id="adrHistory" name="patient_history" rows="2" maxlength="500" class="ddp-input w-full px-3 py-2">${esc(d.patient_history)}</textarea></div>
      </div>`;
    } else if (s === 3) {
      const sortedNames = PRODUCTS.map((p) => p.name).sort((a, b) => a.localeCompare(b, "fa"));
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDrug" class="block text-xs font-semibold text-[#334155] mb-1">نام داروی مشکوک از سبد DDP <span class="text-[#B91C1C]">*</span></label><select id="adrDrug" name="drug_name" class="ddp-select w-full px-3 py-2"><option value="">— انتخاب محصول دارویی —</option>${sortedNames.map((nm) => `<option value="${esc(nm)}" ${d.drug_name === nm ? "selected" : ""}>${esc(nm)}</option>`).join("")}<option value="__other__" ${d.drug_name === "__other__" ? "selected" : ""}>سایر / داروی خارج از فهرست</option></select></div>
        <div id="adrDrugOtherWrap" class="${d.drug_name === "__other__" ? "" : "hidden"} sm:col-span-2"><label for="adrDrugOther" class="block text-xs font-semibold text-[#334155] mb-1">نام داروی دیگر</label><input id="adrDrugOther" name="drug_other" type="text" maxlength="100" value="${esc(d.drug_other)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrBatch" class="block text-xs font-semibold text-[#334155] mb-1">شماره سری ساخت (اختیاری)</label><input id="adrBatch" name="drug_batch" type="text" maxlength="40" value="${esc(d.drug_batch)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="1405-B01" /></div>
        <div><label for="adrConcurrent" class="block text-xs font-semibold text-[#334155] mb-1">داروهای همزمان (اختیاری)</label><input id="adrConcurrent" name="drug_concurrent" type="text" maxlength="180" value="${esc(d.drug_concurrent)}" class="ddp-input w-full px-3 py-2" /></div>
      </div>`;
    } else {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDesc" class="block text-xs font-semibold text-[#334155] mb-1">شرح کامل عارضه مشاهده‌شده <span class="text-[#B91C1C]">*</span></label><textarea id="adrDesc" name="adr_desc" rows="2" maxlength="1000" class="ddp-input w-full px-3 py-2">${esc(d.adr_desc)}</textarea></div>
        <div><label for="adrEventStart" class="block text-xs font-semibold text-[#334155] mb-1">تاریخ بروز عارضه</label><input id="adrEventStart" name="adr_start" type="text" maxlength="30" value="${esc(d.adr_start)}" class="ddp-input w-full px-3 py-2" placeholder="۱۴۰۵/۰۹/۱۲" /></div>
        <div><label for="adrOutcome" class="block text-xs font-semibold text-[#334155] mb-1">سرانجام عارضه</label><select id="adrOutcome" name="adr_outcome" class="ddp-select w-full px-3 py-2">${["در حال بهبود", "بهبودی کامل", "نیازمند مراجعه/بستری", "بدون تغییر", "نامشخص"].map((o) => `<option value="${esc(o)}" ${d.adr_outcome === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrTreat" class="block text-xs font-semibold text-[#334155] mb-1">اقدام درمانی انجام‌شده (اختیاری)</label><textarea id="adrTreat" name="adr_treatment" rows="2" maxlength="500" class="ddp-input w-full px-3 py-2">${esc(d.adr_treatment)}</textarea></div>
      </div>`;
    }

    root.innerHTML = `
      ${noticeHtml}
      <div class="space-y-2.5">
        <div class="flex items-center justify-between text-xs font-bold">
          <span class="text-[#B91C1C]">${esc(I18N[currentLang].adr_step_of(s, 4))} — ${esc(stepDefs[s - 1].title)}</span>
          <span class="text-[#475569]">${esc(pctText)}</span>
        </div>
        <div class="adr-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="adr-progress-fill" style="width:${pct}%;"></div></div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${chipsHtml}</div>
      </div>
      <form id="adrStepForm" class="adr-wizard-pane p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3">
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
      new FormData(form).forEach((v, k) => { adrWizardState.data[k] = String(v).trim(); });
    };

    const drugSelect = document.getElementById("adrDrug");
    if (drugSelect) drugSelect.addEventListener("change", () => document.getElementById("adrDrugOtherWrap")?.classList.toggle("hidden", drugSelect.value !== "__other__"));

    root.querySelectorAll("[data-adr-jump]").forEach((btn) => btn.addEventListener("click", () => {
      saveCurrentFields(); adrWizardState.error = ""; adrWizardState.step = Number(btn.getAttribute("data-adr-jump")); renderAdrWizardStep();
    }));

    document.getElementById("adrPrevBtn")?.addEventListener("click", () => {
      saveCurrentFields(); adrWizardState.error = ""; adrWizardState.step = Math.max(1, s - 1); renderAdrWizardStep();
    });

    document.getElementById("adrStepForm").addEventListener("submit", (e) => {
      e.preventDefault();
      saveCurrentFields();
      const dd = adrWizardState.data;
      if (s === 1 && (!dd.reporter_first || !dd.reporter_last || !dd.reporter_mobile)) { adrWizardState.error = "لطفاً نام، نام خانوادگی و شماره تماس گزارشگر را تکمیل کنید."; renderAdrWizardStep(); return; }
      if (s === 2 && !dd.patient_age) { adrWizardState.error = "لطفاً سن بیمار را وارد نمایید."; renderAdrWizardStep(); return; }
      if (s === 3 && (!dd.drug_name || (dd.drug_name === "__other__" && !dd.drug_other))) { adrWizardState.error = "لطفاً نام داروی مشکوک را انتخاب یا وارد نمایید."; renderAdrWizardStep(); return; }
      if (s === 4 && !dd.adr_desc) { adrWizardState.error = "لطفاً شرح عارضه مشاهده‌شده را وارد کنید."; renderAdrWizardStep(); return; }
      adrWizardState.error = "";
      if (s < 4) adrWizardState.step = s + 1; else adrWizardState.submitted = true;
      renderAdrWizardStep();
    });
  }

  /* Product Modal */
  function switchModalTab(tabKey) {
    els.productModal.querySelectorAll(".ddp-tab").forEach((btn) => btn.classList.toggle("active", btn.getAttribute("data-tab") === tabKey));
    els.productModal.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("hidden", panel.id !== `tab-${tabKey}`));
  }

  function openProductModal(p) {
    lastActiveProduct = p;
    const f = p.acf_fields;
    document.getElementById("modalProductName").textContent = p.name;
    document.getElementById("modalGenericSubtitle").textContent = `${f.generic_name !== MISSING_LABEL ? f.generic_name + " — " : ""}${f.active_ingredient}`;
    document.getElementById("modalCategoryBadge").textContent = f.therapeutic_area;

    const revBadge = document.getElementById("modalReviewBadge");
    const revNote = document.getElementById("modalReviewNote");
    if (p.needs_scientific_review) {
      revBadge.textContent = t("status_needs_review");
      revBadge.classList.remove("hidden");
      revNote.textContent = currentLang === "fa"
        ? `فیلدهای «${(p.missing_fields || []).join("، ")}» در متن فعلی سایت موجود نبودند و تا تأیید علمی با برچسب «${MISSING_LABEL}» مشخص شده‌اند.`
        : `Missing fields (${(p.missing_fields || []).join(", ")}) pending medical review.`;
      revNote.classList.remove("hidden");
    } else {
      revBadge.classList.add("hidden");
      revNote.classList.add("hidden");
    }

    const fb = fallbackSvg(p.name);
    const modalImg = document.getElementById("modalImage");
    modalImg.src = safeImgSrc(p.featured_image, fb);
    modalImg.alt = `تصویر داروی ${p.name}`;
    modalImg.onerror = () => { modalImg.onerror = null; modalImg.src = fb; };

    document.getElementById("modalSummary").textContent = p.summary || "";
    document.getElementById("modalQuickForm").textContent = f.dosage_form;
    document.getElementById("modalQuickDose").textContent = f.dosage;

    const specsRows = [
      [t("lbl_generic"), f.generic_name],
      [t("lbl_active"), f.active_ingredient],
      [t("lbl_area"), f.therapeutic_area],
      [t("lbl_class"), p.drug_class || "—"],
      [t("lbl_form"), f.dosage_form],
      [t("lbl_dose"), f.dosage],
      [t("lbl_status"), p.needs_scientific_review ? t("status_needs_review") : t("status_verified")]
    ];
    document.getElementById("modalSpecsTable").innerHTML = specsRows.map(([k, v]) => {
      const hl = v === MISSING_LABEL || v === t("status_needs_review");
      const isLatinVal = k === t("lbl_dose") || (k === t("lbl_active") && /^[A-Za-z]/.test(String(v)));
      return `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(k)}</th><td class="px-4 py-3 ${hl ? "text-[#92400E] font-bold bg-[#FFFBEB]/60" : "text-[#0F172A] font-medium"} ${isLatinVal && !hl ? "font-latin" : ""}">${esc(v)}</td></tr>`;
    }).join("");

    document.getElementById("modalClinicalText").textContent = p.summary || "";
    document.getElementById("modalLiveUrl").href = safeUrl(p.url);
    document.getElementById("modalLeafletStatus").textContent = t("dl_leaflet_d");
    document.getElementById("inquiryProductField").value = p.name;
    els.inquiryFeedback.textContent = "";

    setMetaDescription(`${p.name} (${f.active_ingredient}) — ${f.dosage_form} ${f.dosage} | دارو درمان پارس`);
    switchModalTab("overview");
    els.productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal(updateHistory = true) {
    els.productModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (updateHistory && location.hash.startsWith("#/products/")) {
      history.replaceState(null, "", "#products-archive");
      setMetaDescription(META.home_meta_description);
    }
  }

  function openPartnerModal(preselectType) {
    els.partnerFeedback.textContent = "";
    const typeSelect = document.getElementById("partType");
    if (typeSelect && typeof preselectType === "string" && ["distribution", "cmo", "export"].includes(preselectType)) {
      typeSelect.value = preselectType;
    }
    els.partnerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    const orgInput = document.getElementById("partOrg");
    if (orgInput) setTimeout(() => orgInput.focus(), 120);
  }

  function closePartnerModal() {
    els.partnerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* Hardened Hash Router */
  function handleHashRoute() {
    const raw = location.hash || "";
    if (!raw.startsWith("#/")) {
      hideGalleryRouteView();
      els.readerModal.classList.add("hidden");
      els.productModal.classList.add("hidden");
      document.body.style.overflow = "";
      return;
    }
    let decoded = "";
    try { decoded = decodeURIComponent(raw.slice(2)); }
    catch (_err) { hideGalleryRouteView(); openNotFound(raw); return; }

    const parts = decoded.split("/");
    const section = parts[0];
    const slug = parts.slice(1).join("/");

    if (section === "page" && slug === "gallery") { showGalleryRouteView(); return; }
    hideGalleryRouteView();

    if (section === "articles") {
      const rec = ARTICLES.find((a) => a.slug === slug);
      if (rec) openContentRecord(rec, rec.category || "مقاله پزشکی"); else openNotFound(raw);
    } else if (section === "news") {
      const rec = NEWS_EVENTS.find((n) => n.slug === slug);
      if (rec) openContentRecord(rec, rec.category || "اخبار و رویدادها"); else openNotFound(raw);
    } else if (section === "products") {
      const prod = PRODUCTS.find((p) => p.slug === slug || p.name === slug);
      if (prod) openProductModal(prod); else openNotFound(raw);
    } else if (section === "page" && slug === "about") {
      openAboutReader();
    } else if (section === "page" && slug === "adr") {
      openAdrWizard("");
    } else if (section === "page" && slug === "history") {
      openHistoryModal();
    } else if (section === "page" && slug === "contact") {
      closeReaderModal(false);
      document.getElementById("contact-us").scrollIntoView({ behavior: "smooth" });
    } else {
      openNotFound(raw);
    }
  }

  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    if (!targets.length) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    targets.forEach((el) => { if (!el.classList.contains("is-visible")) revealObserver.observe(el); });
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fa";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
    document.title = t("page_title");
    els.langToggle.textContent = currentLang === "fa" ? "EN" : "فارسی";
    els.langToggle.setAttribute("data-tooltip", t("tip_lang"));
    els.headerSearchBtn.setAttribute("data-tooltip", t("tip_search"));
    els.headerPartnerCta.setAttribute("data-tooltip", t("tip_partner"));
    els.mobileMenuBtn.setAttribute("data-tooltip", t("tip_menu"));
    els.resetBtn.setAttribute("data-tooltip", t("tip_reset"));
    els.closeProductModal.setAttribute("data-tooltip", t("tip_close"));
    els.closeReaderModal.setAttribute("data-tooltip", t("tip_close"));
    els.closePartnerModal.setAttribute("data-tooltip", t("tip_close"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] && typeof I18N[currentLang][key] === "string") el.textContent = I18N[currentLang][key];
    });
    els.search.placeholder = t("search_placeholder");

    renderHeaderAndFooter();
    renderMegaMenus();
    renderHeroAndQuickPaths();
    renderBentoAreas();
    renderScrollytelling();
    renderEditorialFeatured();
    buildFilters();
    applyFilters();
    renderMedicalResources();
    renderNewsAndCompany();
    renderPartnershipAndContact();
    initScrollReveal();

    if (!els.productModal.classList.contains("hidden") && lastActiveProduct) openProductModal(lastActiveProduct);
    if (!els.galleryRouteView.classList.contains("hidden")) showGalleryRouteView();
  }

  /* Event Wiring */
  const toggleMega = (btn, panel, otherBtn, otherPanel) => {
    const opening = panel.classList.contains("hidden");
    otherPanel.classList.add("hidden");
    otherBtn.setAttribute("aria-expanded", "false");
    panel.classList.toggle("hidden", !opening);
    btn.setAttribute("aria-expanded", String(opening));
  };

  els.megaProductsBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleMega(els.megaProductsBtn, els.megaProductsPanel, els.megaCompanyBtn, els.megaCompanyPanel); });
  els.megaCompanyBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleMega(els.megaCompanyBtn, els.megaCompanyPanel, els.megaProductsBtn, els.megaProductsPanel); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".mega-container")) closeMegaMenus(); });

  els.search.addEventListener("input", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterArea.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterActive.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterForm.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterDose.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.filterReviewOnly.addEventListener("change", () => { visibleLimit = PAGE_SIZE; applyFilters(); });
  els.loadMoreBtn.addEventListener("click", () => { visibleLimit += PAGE_SIZE; applyFilters(); });
  els.resetBtn.addEventListener("click", () => {
    els.search.value = "";
    els.filterArea.value = "";
    els.filterActive.value = "";
    els.filterForm.value = "";
    els.filterDose.value = "";
    els.filterReviewOnly.checked = false;
    visibleLimit = PAGE_SIZE;
    applyFilters();
  });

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
  els.headerPartnerCta.addEventListener("click", () => openPartnerModal());
  document.querySelectorAll(".open-partner-modal").forEach((btn) => btn.addEventListener("click", () => openPartnerModal()));

  els.closeProductModal.addEventListener("click", () => closeProductModal(true));
  els.closeReaderModal.addEventListener("click", () => closeReaderModal(true));
  els.closePartnerModal.addEventListener("click", closePartnerModal);

  els.productModal.addEventListener("click", (e) => { if (e.target === els.productModal) closeProductModal(true); });
  els.readerModal.addEventListener("click", (e) => { if (e.target === els.readerModal) closeReaderModal(true); });
  els.partnerModal.addEventListener("click", (e) => { if (e.target === els.partnerModal) closePartnerModal(); });

  els.productModal.querySelectorAll(".ddp-tab").forEach((btn) => btn.addEventListener("click", () => switchModalTab(btn.getAttribute("data-tab"))));
  els.modalJumpInquiry.addEventListener("click", () => switchModalTab("inquiry"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMegaMenus();
      if (!els.productModal.classList.contains("hidden")) closeProductModal(true);
      if (!els.readerModal.classList.contains("hidden")) closeReaderModal(true);
      if (!els.partnerModal.classList.contains("hidden")) closePartnerModal();
    }
  });

  els.scientificForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.inquiryFeedback.textContent = t("form_sent_demo");
    els.scientificForm.reset();
    if (lastActiveProduct) document.getElementById("inquiryProductField").value = lastActiveProduct.name;
  });

  els.partnerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.partnerFeedback.textContent = t("form_sent_demo");
    els.partnerForm.reset();
  });

  ["modalSafetyAdrLink", "modalFooterAdrLink"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const prodName = lastActiveProduct ? lastActiveProduct.name : "";
      closeProductModal(false);
      history.pushState({ modal: "adr" }, "", "#/page/adr");
      openAdrWizard(prodName);
    });
  });

  bindAnchorLinks(document);
  bindMobileMenuLinks();
  window.addEventListener("hashchange", handleHashRoute);

  setMetaDescription(META.home_meta_description || "");
  applyLanguage("fa");
  initReadingProgressBar();
  initHeroCanvas();
  handleHashRoute();
})();
