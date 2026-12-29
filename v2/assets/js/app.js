/* Darou Darman Pars (DDP) — Redesign v2
 * Scientific Premium Interactive Experience (Contrast Banding + Bento + Scrollytelling)
 * Updated after full technical, UX, accessibility, and content audit.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const STATIC = SITE.static_pages || {};
  const MISSING_RAW = "نیازمند تأیید علمی";
  const MISSING_PUBLIC = "در حال تکمیل";
  const FEATURED_SLUGS = ["ریگارو", "کورنو", "رسمیرا", "کیدیزول"];
  const PAGE_SIZE = 12;

  /* Drugs requiring explicit caution banner referencing official prescribing monograph */
  const HIGH_ALERT_SLUGS = new Set([
    "متادون", "بوپرنورفین", "فلریتم", "کاردلا", "اپینکسا", "تاکسوکین", "زایولید", "ریلوکا"
  ]);

  /* Curated showcase products per therapeutic area (P1-8) */
  const AREA_FLAGSHIPS = {
    "قلبی و عروقی": ["کورنو", "انترسکور", "اپینکسا"],
    "سیستم گوارشی": ["کیدیزول", "هلیپراز", "امسیس"],
    "ضد دیابت": ["داکسلا", "گلایسنمین", "لیجاردین"],
    "مغز و اعصاب": ["ریگارو", "بریلپتو", "لایرولیکس"],
    "بیماری‌های نادر و متابولیک": ["بایولا", "رسمیرا", "سنتیدا"]
  };

  /* 4×4 Zero-Orphan Asymmetric Bento Span Layout for all 11 Real Therapeutic Areas */
  const BENTO_ORDER = [
    { name: "قلبی و عروقی", span: "sm:col-span-2", desc: "سبد متمرکز کنترل نارسایی قلبی، فشار خون، آنژین و پیشگیری از ترومبوز با تمرکز بر پیامدهای قلبی-کلیوی." },
    { name: "سیستم گوارشی", span: "sm:col-span-2", desc: "درمان‌های تخصصی ریفلاکس اطفال و بزرگسالان، کنترل تهوع و مدیریت اختلالات عملکردی و متابولیک کبد و گوارش." },
    { name: "ضد دیابت", span: "sm:col-span-2", desc: "نسل جدید مهارکننده‌های SGLT2 و DPP-4 و ترکیبات ثابت دوگانه برای کنترل هدفمند قند خون." },
    { name: "مغز و اعصاب", span: "sm:col-span-1", desc: "فرمولاسیون‌های پیشرفته کنترل میگرن حاد، صرع، درد نوروپاتیک و اختلالات عصبی." },
    { name: "بیماری‌های نادر و متابولیک", span: "sm:col-span-1", desc: "داروهای تخصصی متابولیک، کلیوی، کبدی و بیماری‌های نادر با تمرکز بر تأمین مستمر." },
    { name: "بیماری‌های عفونی", span: "sm:col-span-1", desc: "آنتی‌بیوتیک‌های هدفمند خوراکی برای عفونت‌های باکتریایی مقاوم و تنفسی." },
    { name: "سیستم تنفسی و آلرژی", span: "sm:col-span-1", desc: "آنتی‌هیستامین‌های نسل دوم غیرخواب‌آور در اشکال قرص و شربت برای کودکان و بزرگسالان." },
    { name: "ضد درد و التهاب", span: "sm:col-span-1", desc: "داروهای تسکین درد و کنترل التهاب حاد و مزمن با تجویز پزشک معالج." },
    { name: "داروهای گیاهی", span: "sm:col-span-1", desc: "فرآورده‌های گیاهی با تکیه بر عصاره‌های طبیعی برای سرفه و گوارش." },
    { name: "جایگزین مخدر", span: "sm:col-span-2", desc: "داروهای تحت نظارت ویژه درمان نگهدارنده و ترک اعتیاد مطابق پروتکل‌های رسمی درمانی." },
    { name: "سلامت مردان", span: "sm:col-span-2", desc: "فرآورده تخصصی تحت نسخه پزشک در حوزه سلامت جنسی مردان." }
  ];

  const TIMELINE_TITLES = {
    "۱۳۸۳": "آغاز فعالیت در بازار دارویی ایران",
    "۱۳۸۴": "اخذ نخستین مجوز تولید قراردادی در کشور",
    "۱۳۸۷": "تأسیس و تجهیز آزمایشگاه کنترل کیفیت",
    "۱۳۸۹": "راه‌اندازی آزمایشگاه تحقیق و توسعه",
    "۱۳۹۰": "ورود به حوزه تولید داروهای گیاهی",
    "۱۳۹۸": "طراحی و احداث سایت تولیدی بهارستان",
    "۱۳۹۹": "همکاری استراتژیک با نانو داروپژوهان پردیس",
    "حالا": "توسعه سبد مکمل‌های دارویی و همکاری‌های جدید"
  };

  /* Roche-Inspired Scrollytelling 4 Phases (P0-6 & P0-7 & UX Writing cleaned) */
  const SCROLLY_PHASES = [
    {
      key: "formulation",
      stepLabel: "مرحله ۱ از ۴",
      code: "فرمولاسیون تخصصی",
      title: "فرمولاسیون تخصصی و توسعه دارویی",
      desc: "طراحی ترکیبات ثابت دوگانه، قرص‌های دولایه، پیوسته‌رهش و بازشونده در دهان با هدف افزایش زیست‌فراهمی و بهبود پذیرش درمان توسط بیماران.",
      bullets: [
        "جداسازی فیزیکی دو ماده مؤثره ناسازگار در قرص‌های دولایه",
        "بهینه‌سازی رهایش دارو در فرم‌های پیوسته‌رهش و بازشونده در دهان",
        "سوسپانسیون‌های اختصاصی اطفال و عصاره‌های گیاهی"
      ],
      image: "assets/img/rd-scientific-art.jpg",
      imageClass: "ddp-placeholder-rd",
      imgW: 1100,
      imgH: 619,
      caption: "تحقیق و توسعه فرمولاسیون دارویی",
      badge: "پژوهش و فرمولاسیون",
      isSafety: false,
      ctaLabel: "مطالعه جزئیات فرمولاسیون ←"
    },
    {
      key: "qc_gmp",
      stepLabel: "مرحله ۲ از ۴",
      code: "کنترل کیفیت · GMP",
      title: "کنترل کیفیت و اصول تولید مطلوب (GMP)",
      desc: "پایش مستمر از مرحله تأمین مواد اولیه دارویی تا آزادسازی محصول نهایی در محیط‌های کنترل‌شده همراه با مستندسازی شفاف و قابل ردیابی.",
      bullets: [
        "انجام آزمون‌های آنالیز دستگاهی مطابق ضوابط کنترل کیفیت و فارماکوپه",
        "جلوگیری از آلودگی متقاطع و پایش سیستم‌های تهویه و نظافت",
        "ثبت و نگهداری مستندات ردیابی هر سری ساخت در واحد تضمین کیفیت"
      ],
      image: "assets/img/placeholder-lab-qc.jpg",
      imageClass: "ddp-placeholder-qc",
      imgW: 1200,
      imgH: 675,
      caption: "آزمایشگاه کنترل کیفیت و آنالیز دستگاهی",
      badge: "کنترل کیفیت و GMP",
      isSafety: false,
      ctaLabel: "آشنایی با GMP"
    },
    {
      key: "stability",
      stepLabel: "مرحله ۳ از ۴",
      code: "پایداری و بسته‌بندی",
      title: "مطالعات پایداری و حفاظت بسته‌بندی",
      desc: "ارزیابی رفتار فیزیکوشیمیایی و میکروبی دارو در شرایط کنترل‌شده دما و رطوبت روی سری‌های منتخب و دوره‌ای برای تضمین کیفیت تا پایان تاریخ مصرف.",
      bullets: [
        "آزمون‌های دوره‌ای پایداری درون چمبرهای دما و رطوبت استاندارد",
        "انتخاب بسته‌بندی محافظ در برابر نور و رطوبت (بلیستر و ویال)",
        "بررسی یکنواختی دوز و ویژگی‌های فیزیکی در طول عمر قفسه‌ای"
      ],
      image: "assets/img/placeholder-stability-study.jpg",
      imageClass: "ddp-placeholder-stability",
      imgW: 1200,
      imgH: 675,
      caption: "پایش پایداری دارو در شرایط کنترل‌شده دما و رطوبت",
      badge: "مطالعات پایداری",
      isSafety: false,
      ctaLabel: "آشنایی با مطالعات پایداری ←"
    },
    {
      key: "pv",
      stepLabel: "مرحله ۴ از ۴",
      code: "فارماکوویژیلنس",
      title: "فارماکوویژیلنس و پایش ایمنی پس از عرضه",
      desc: "تعهد دارو درمان پارس با عرضه محصول پایان نمی‌یابد؛ راهنمای ثبت گزارش عوارض جانبی (ADR) و مسیرهای رسمی گزارش‌دهی برای پزشکان، داروسازان و بیماران در دسترس است.",
      bullets: [
        "راهنمای ۴ مرحله‌ای تکمیل اطلاعات ضروری گزارش عارضه دارویی",
        "معرفی مسیر رسمی مرکز ملی ثبت عوارض (سازمان غذا و دارو — فرم زرد)",
        "همکاری در ارزیابی ایمنی و به‌روزرسانی راهنمای مصرف بیماران"
      ],
      image: "",
      imageClass: "",
      caption: "پایش ایمنی دارو و راهنمای گزارش عوارض جانبی",
      badge: "ایمنی دارو",
      isSafety: true,
      ctaLabel: "مشاهده راهنمای گزارش عوارض ←"
    }
  ];

  const RD_TOPICS = {
    formulation: {
      badge: "فرمولاسیون و پژوهش",
      code: "فرمولاسیون",
      color: "#0F766E",
      soft: "#E6F7F5",
      title: "فرمولاسیون تخصصی و توسعه دارویی",
      desc: "تیم تحقیق و توسعه دارو درمان پارس با تمرکز بر اشکال دارویی نوین و ترکیبات ثابت دوگانه، به دنبال افزایش زیست‌فراهمی، پایداری فیزیکوشیمیایی و بهبود پذیرش درمان توسط بیماران در بیماری‌های مزمن است.",
      standards: [
        "طراحی فرمولاسیون قرص‌های ترکیبی با دوز ثابت جهت کاهش بار دارویی بیمار",
        "بهینه‌سازی رهایش دارو در اشکال روکش‌دار، پیوسته‌رهش و بازشونده در دهان",
        "مطالعات پیش‌فرمولاسیون، سازگاری مواد جانبی و ارزیابی پایداری",
        "همکاری با شرکت‌های دانش‌بنیان جهت انتقال فناوری و بومی‌سازی فرآورده‌های تخصصی"
      ],
      icon: `<circle cx="16" cy="10" r="4" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/><path d="M12 14l-5 10a2 2 0 001.8 3h14.4a2 2 0 001.8-3l-5-10" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10.5 21h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
    },
    qc_gmp: {
      badge: "اصول تولید مطلوب",
      code: "GMP",
      color: "#0052CC",
      soft: "#E6F0FF",
      title: "آشنایی با استانداردهای GMP (تولید مطلوب دارویی)",
      desc: "تولید مطلوب دارویی (Good Manufacturing Practice) مجموعه‌ای از اصول و الزامات علمی است که تضمین می‌کند هر دارو به‌صورت یکنواخت، ایمن، خالص و مطابق با استانداردهای کیفیت تعریف‌شده تولید، آزمایش و بسته‌بندی می‌شود.",
      standards: [
        "کنترل دقیق محیط تولید، تهویه، نظافت و جلوگیری از آلودگی متقاطع میان داروها",
        "استفاده از مواد اولیه دارویی تأییدشده و تجهیزات کالیبره‌شده و صحه‌گذاری‌شده",
        "ثبت دقیق تمام مراحل ساخت و کنترل کیفیت برای ردیابی کامل هر سری ساخت",
        "آموزش مستمر تیم‌های فنی و تضمین کیفیت برای پیشگیری از خطا پیش از بروز آن"
      ],
      icon: `<circle cx="16" cy="16" r="10" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/><path d="M11.5 16.5l3 3 6-6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    stability: {
      badge: "کنترل و تضمین کیفیت",
      code: "مطالعات پایداری",
      color: "#0E7490",
      soft: "#ECFEFF",
      title: "مطالعات پایداری و کنترل کیفیت محصول",
      desc: "سری‌های منتخب و دوره‌ای ساخت در شرایط استاندارد دما و رطوبت پایش می‌شوند تا اثربخشی، ایمنی و ویژگی‌های فیزیکوشیمیایی دارو از زمان تولید تا پایان تاریخ مصرف پایدار بماند.",
      standards: [
        "ارزیابی پایداری تسریع‌شده و بلندمدت در چمبرهای کالیبره‌شده",
        "بررسی نفوذپذیری و مقاومت بسته‌بندی در برابر نور و رطوبت",
        "مستندسازی کامل پرونده‌های آنالیز و نتایج آزمون‌ها پیش از عرضه"
      ],
      icon: `<path d="M16 4l10 4v7.5c0 6-4.2 10.6-10 12.5-5.8-1.9-10-6.5-10-12.5V8l10-4z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 16l2.8 2.8L20.5 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  };

  /* 100% Unified Persian UI Text (UX Writing table applied) */
  const T = {
    page_title: "شرکت داروسازی دارو درمان پارس (DDP)",
    top_adr: "گزارش عوارض جانبی",
    top_adr_tooltip: "راهنمای ثبت گزارش عوارض دارویی برای پزشکان و بیماران",
    kicker_areas: "حوزه‌های درمانی تخصصی",
    kicker_quality: "کیفیت و پژوهش",
    kicker_featured: "محصولات شاخص",
    kicker_archive: "سبد تخصصی دارویی",
    kicker_resources: "منابع علمی و ایمنی",
    kicker_about: "آشنایی با شرکت",
    kicker_news: "اخبار و رویدادها",
    kicker_part: "فرصت‌های همکاری تجاری",
    kicker_contact: "راه‌های ارتباطی",
    hero_chip_1: "پژوهش و توسعه دارویی",
    hero_chip_2: "تضمین کیفیت و ایمنی دارو",
    nav_products: "محصولات",
    nav_company: "شرکت ما",
    nav_about: "درباره ما",
    nav_areas: "حوزه‌های درمانی",
    nav_quality: "کیفیت و پژوهش",
    nav_resources: "منابع پزشکی",
    nav_news: "اخبار و رویدادها",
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
    path_patient_title: "بیمار و عموم",
    path_patient_desc: "مطالعه راهنمای عمومی و دسترسی به مسیر گزارش عوارض جانبی دارو.",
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
    res_title: "منابع برای بیماران و کادر درمان",
    res_legend_public: "عمومی / بیمار",
    res_legend_pro: "حرفه‌ای / کادر درمان",
    about_compact_lead: "دارو درمان پارس با بیش از دو دهه سابقه در تولید داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین فعالیت می‌کند.",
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
    cta_sub: "تیم‌های علمی و توسعه کسب‌وکار دارو درمان پارس از طریق تماس مستقیم یا واتساپ پاسخگو هستند.",
    cta_partner: "درخواست همکاری",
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
    footer_safety_desc: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را از طریق مسیرهای رسمی گزارش کنید.",
    footer_about_note: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین.",
    tab_overview: "نمای کلی",
    tab_specs: "مشخصات فنی",
    tab_clinical: "اطلاعات بالینی",
    tab_safety: "اطلاعات ایمنی",
    tab_inquiry: "درخواست اطلاعات علمی",
    lbl_generic: "نام ژنریک",
    lbl_active: "ماده مؤثره",
    lbl_area: "حوزه درمانی",
    lbl_form: "شکل دارویی",
    lbl_dose: "دوز",
    lbl_class: "دسته دارویی",
    view_details: "مشاهده جزئیات",
    read_full: "مطالعه متن کامل ←",
    adr_badge_label: "فارماکوویژیلنس و ایمنی دارو",
    adr_demo_notice: "این نسخه آزمایشی است و هیچ اطلاعاتی به سرور ارسال نمی‌شود. برای ثبت واقعی عارضه دارویی، از مسیرهای رسمی زیر استفاده کنید.",
    adr_step_of: (cur, tot) => `مرحله ${toFaDigits(cur)} از ${toFaDigits(tot)}`,
    adr_prev: "مرحله قبلی",
    adr_next: "مرحله بعد",
    adr_submit: "مشاهده پیش‌نمایش (ارسال نمی‌شود)",
    adr_reset: "پاک کردن فرم و شروع دوباره",
    adr_official_link: "صفحه گزارش عوارض DDP ↗",
    adr_national_short: "فرم زرد سازمان غذا و دارو ↗",
    adr_done_title: "گزارش ارسال نشده است. برای ثبت رسمی، از مسیرهای زیر اقدام کنید.",
    adr_done_sub: "این خلاصه فقط برای پیش‌نمایش اطلاعاتی است که وارد کرده‌اید و به دارو درمان پارس یا سازمان غذا و دارو مخابره نشده است.",
    tip_search: "جست‌وجوی سریع در ۳۸ محصول و مواد مؤثره",
    tip_wa_footer: "ارسال پیام مستقیم در واتساپ",
    clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
    clinical_disclaimer: "اطلاعات این صفحه صرفاً برای آگاهی عمومی و کادر درمان ارائه شده است. تصمیم درمانی باید بر اساس ارزیابی پزشک معالج و منابع رسمی تجویز اتخاذ شود.",
    safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
    safety_body: "اطلاعات اختصاصی هشدارها، منع مصرف و تداخلات هر دارو باید از بروشور رسمی محصول یا پزشک و داروساز استعلام شود. در این نسخه نمایشی، متن تخصصی اختصاصی تک‌تک داروها هنوز بارگذاری نشده است. در صورت بروز هرگونه عارضه ناخواسته دارویی، فوراً با پزشک معالج مشورت کنید و گزارش خود را از طریق مسیرهای رسمی ثبت کنید.",
    safety_btn: "راهنمای گزارش عوارض این محصول",
    dl_live_short: "صفحه رسمی محصول ↗",
    dl_leaflet_d: "برگه راهنما هنوز منتشر نشده؛ برای دریافت آن درخواست دهید.",
    dl_request_btn: "درخواست برگه راهنما ←",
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
  };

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

  function toFaDigits(val) {
    return String(val ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  }

  function createInitialAdrState(preselect) {
    return {
      step: 1,
      maxStep: 1,
      submitted: false,
      error: "",
      dirty: false,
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
        drug_dose: "",
        drug_route: "خوراکی",
        drug_indication: "",
        drug_batch: "",
        drug_start: "",
        drug_stop: "",
        drug_concurrent: "",
        adr_desc: "",
        adr_start: "",
        adr_seriousness: "غیرجدی",
        adr_outcome: "در حال بهبود",
        adr_treatment: "",
        adr_consent: false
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
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileMenu: document.getElementById("mobileMenu"),
    headerSearchBtn: document.getElementById("headerSearchBtn"),
    headerPartnerCta: document.getElementById("headerPartnerCta"),
    productModal: document.getElementById("productModal"),
    productTabList: document.getElementById("productTabList"),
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

  /* Tightened image allowlist: only local assets/img/ or ddp-group.com */
  function safeImgSrc(u, fallback) {
    const raw = String(u || "").trim();
    if (/^assets\/img\/[a-zA-Z0-9._-]+$/i.test(raw)) return raw;
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "https:" && /(^|\.)ddp-group\.com$/i.test(parsed.hostname)) {
        return parsed.href;
      }
    } catch (_e) { /* invalid url */ }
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

  /* P1-7: Format strengths cleanly with <bdi dir="ltr"> and Persian qualifiers outside */
  function formatDosePart(part) {
    const s = String(part || "").trim();
    if (!s || s === MISSING_RAW) return null;
    const m = s.match(/^([0-9./+\sA-Za-z-]+?)\s*\(([^)]+)\)\s*$/);
    if (m) {
      return { ltr: m[1].trim(), faLabel: m[2].trim() };
    }
    return { ltr: s, faLabel: "" };
  }

  function renderDoseChips(rawDose, maxCount = 6) {
    const parts = splitMulti(rawDose).map(formatDosePart).filter(Boolean);
    if (!parts.length) return `<span class="text-xs font-medium text-[#475569]">${esc(MISSING_PUBLIC)}</span>`;
    return parts.slice(0, maxCount).map((d) =>
      `<span class="inline-flex items-center gap-1"><bdi class="ddp-dose-chip" dir="ltr">${esc(d.ltr)}</bdi>${d.faLabel ? `<span class="text-[11px] font-medium text-[#475569]">(${esc(d.faLabel)})</span>` : ""}</span>`
    ).join("");
  }

  function renderDoseInline(rawDose) {
    const parts = splitMulti(rawDose).map(formatDosePart).filter(Boolean);
    if (!parts.length) return `<span class="text-[#475569]">${esc(MISSING_PUBLIC)}</span>`;
    const first = parts[0];
    const extra = parts.length > 1 ? ` <bdi class="text-[10px] font-semibold text-[#475569] ms-0.5" dir="ltr">+${parts.length - 1}</bdi>` : "";
    return `<bdi class="font-latin font-bold" dir="ltr">${esc(first.ltr)}</bdi>${first.faLabel ? ` <span class="text-[11px] font-medium text-[#475569]">(${esc(first.faLabel)})</span>` : ""}${extra}`;
  }

  function formatWorkingHours(raw) {
    return toFaDigits(String(raw || "شنبه تا چهارشنبه ساعت ۸ تا ۱۷").replace(/\s*الی\s*/g, " تا "));
  }

  function setMetaDescription(text) {
    if (els.metaDesc && text) els.metaDesc.setAttribute("content", text);
  }

  function setPageTitle(subTitle) {
    document.title = subTitle ? `${subTitle} | ${T.page_title}` : T.page_title;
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

  /* ============================================================
     Accessible Modal Focus Trap, inert Background & Restore (P1-2)
     ============================================================ */
  function getActiveModal() {
    if (!els.partnerModal.classList.contains("hidden")) return els.partnerModal;
    if (!els.readerModal.classList.contains("hidden")) return els.readerModal;
    if (!els.productModal.classList.contains("hidden")) return els.productModal;
    return null;
  }

  function setBackgroundInert(inert) {
    [els.header, els.frontMain, els.galleryRouteView, els.footer].forEach((node) => {
      if (!node) return;
      if (inert) {
        node.setAttribute("inert", "");
        node.setAttribute("aria-hidden", "true");
      } else {
        node.removeAttribute("inert");
        node.removeAttribute("aria-hidden");
      }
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

  function closeAllModals() {
    const wasAdrOpen = !els.readerModal.classList.contains("hidden") && Boolean(document.getElementById("adrWizardRoot"));
    if (wasAdrOpen) clearAdrPiiIfDoneOrDiscard(false);
    els.productModal.classList.add("hidden");
    els.readerModal.classList.add("hidden");
    els.partnerModal.classList.add("hidden");
    closeMegaMenus();
    closeMobileMenu();
    syncBodyLockAndRestore();
  }

  function clearAdrPiiIfDoneOrDiscard(askConfirm) {
    if (adrWizardState.submitted || !adrWizardState.dirty) {
      adrWizardState = createInitialAdrState("");
      return true;
    }
    if (askConfirm && !window.confirm("اطلاعات واردشده در فرم پیش‌نمایش پاک می‌شود. آیا مایل به بستن هستید؟")) {
      return false;
    }
    adrWizardState = createInitialAdrState("");
    return true;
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
     2. Lightweight Hero Molecular Canvas (P1-5 optimized)
     ============================================================ */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroMolecularCanvas");
    const heroSection = document.getElementById("top");
    if (!canvas || !heroSection) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (heroCanvasRaf) cancelAnimationFrame(heroCanvasRaf);
    if (heroCanvasObserver) heroCanvasObserver.disconnect();

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, dpr = 1;
    let lastResizeWidth = 0;
    let nodes = [];

    const seedNodes = () => {
      const count = width < 640 ? 18 : 42;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: i % 5 === 0 ? 2.5 : 1.7,
        teal: i % 3 === 0
      }));
    };

    const resize = (forceSeed) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const nextW = Math.max(300, Math.round(rect.width));
      const nextH = Math.max(300, Math.round(rect.height));
      if (!forceSeed && Math.abs(nextW - lastResizeWidth) < 2) return;
      width = nextW;
      height = nextH;
      lastResizeWidth = nextW;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 90 : 132;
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
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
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
        ctx.fillStyle = a.teal ? "rgba(94, 234, 212, 0.52)" : "rgba(147, 197, 253, 0.52)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize(true);
    drawFrame(false);

    window.addEventListener("resize", () => {
      const prevW = lastResizeWidth;
      resize(false);
      if (Math.abs(lastResizeWidth - prevW) >= 2) drawFrame(false);
    }, { passive: true });

    // Static decorative frame on narrow mobile or reduced-motion to save battery/CPU
    if (prefersReduced || window.innerWidth < 640) return;

    const startLoop = () => {
      if (heroCanvasRaf) return;
      const loop = () => {
        if (!heroInView || document.hidden) {
          heroCanvasRaf = null;
          return;
        }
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

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && heroInView) startLoop();
    });

    startLoop();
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
      <div class="text-xs font-bold text-[#475569] mb-3 pb-2 border-b border-[#E2E8F0]">${esc(T.mega_products_title)}</div>
      <div class="grid grid-cols-2 gap-1.5">
        ${areaCounts.map(([area, count]) => `
          <button type="button" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-start text-xs font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC] transition-colors" data-mega-area="${esc(area)}">
            <span class="truncate">${esc(area)}</span>
            <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#E6F0FF] text-[#0052CC] shrink-0">${esc(toFaDigits(count))}</span>
          </button>`).join("")}
      </div>
      <div class="mt-3 pt-2.5 border-t border-[#E2E8F0]">
        <button type="button" class="text-xs font-bold text-[#0052CC] hover:underline" data-mega-all="1">${esc(T.mega_all_products)}</button>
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
      <div class="text-xs font-bold text-[#475569] mb-2 pb-2 border-b border-[#E2E8F0]">${esc(T.mega_company_title)}</div>
      <div class="space-y-1">
        <a href="#/page/about" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(T.nav_about)}</a>
        <a href="#/page/history" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(T.about_timeline_t)}</a>
        <a href="#quality-rd" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(T.nav_quality)}</a>
        <a href="#/page/gallery" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(T.nav_gallery)}</a>
      </div>`;
    bindAnchorLinks(els.megaCompanyPanel);
  }

  function renderHeaderAndFooter() {
    const waDigits = String(META.whatsapp_href || "").replace(/\D/g, "").replace(/^98/, "0") || "09042804953";

    document.getElementById("topUtilityBar").innerHTML = `
      <div class="flex items-center gap-3 sm:gap-4 min-w-0">
        <span class="hidden sm:inline opacity-85 truncate">زیرمجموعه ${esc(META.parent_group_fa || "گروه دارویی اوین")}</span>
        <a href="${esc(safeUrl(META.phone_href))}" class="font-latin hover:underline opacity-95 inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span>${esc(META.phone_display)}</span>
        </a>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <a href="#/page/adr" class="adr-top-btn" data-tooltip="${esc(T.top_adr_tooltip)}" aria-label="${esc(T.top_adr)}">
          <span class="adr-pulse-dot" aria-hidden="true"></span>
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
          <span>${esc(T.top_adr)}</span>
        </a>
      </div>`;

    document.getElementById("footerMount").innerHTML = `
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="assets/img/logo-ddp-white.png" alt="لوگوی سفید شرکت داروسازی دارو درمان پارس (DDP)" width="161" height="160" class="ddp-logo-footer" />
          <p class="text-xs leading-relaxed text-slate-300">${esc(T.footer_about_note)}</p>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(T.footer_links)}</h3>
          <ul class="space-y-2.5 text-sm">
            <li><a href="#products-archive" class="nav-anchor hover:text-white transition-colors">${esc(T.nav_products)}</a></li>
            <li><a href="#therapeutic-areas" class="nav-anchor hover:text-white transition-colors">${esc(T.nav_areas)}</a></li>
            <li><a href="#quality-rd" class="nav-anchor hover:text-white transition-colors">${esc(T.nav_quality)}</a></li>
            <li><a href="#/page/about" class="hover:text-white transition-colors">${esc(T.nav_about)}</a></li>
            <li><a href="#/page/gallery" class="hover:text-white transition-colors">${esc(T.nav_gallery)}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(T.footer_contact)}</h3>
          <ul class="space-y-3 text-sm break-words">
            <li>
              <a href="${esc(safeUrl(META.phone_href))}" class="hover:text-white transition-colors inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-[#0052CC]/25 border border-[#3B82F6]/40 text-blue-200 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </span>
                <span class="font-latin font-semibold">${esc(META.phone_display)}</span>
              </a>
            </li>
            <li>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors inline-flex items-center gap-2.5 text-emerald-300 font-semibold" data-tooltip="${esc(T.tip_wa_footer)}">
                <span class="w-8 h-8 rounded-full bg-[#25D366] inline-flex items-center justify-center shrink-0 shadow-sm">
                  <svg class="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <path d="M22.3 19.1c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" fill="#FFFFFF"/>
                  </svg>
                </span>
                <span>ارتباط در واتساپ: <bdi class="font-latin" dir="ltr">${esc(waDigits)}</bdi></span>
              </a>
            </li>
            <li>
              <a href="mailto:${esc(META.email || "")}" class="hover:text-white transition-colors inline-flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-full bg-white/10 border border-white/20 text-slate-200 inline-flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </span>
                <span class="font-latin text-xs">${esc(META.email)}</span>
              </a>
            </li>
            <li class="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed pt-0.5">
              <span class="w-8 h-8 rounded-full bg-[#0F766E]/30 border border-[#14B8A6]/40 text-teal-200 inline-flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </span>
              <span>${esc(META.address)}</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(T.footer_safety)}</h3>
          <p class="text-xs text-slate-300 leading-relaxed mb-4">${esc(T.footer_safety_desc)}</p>
          <a href="#/page/adr" class="btn-safety inline-flex items-center gap-2 px-4 py-2.5 text-xs">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
            <span>${esc(T.top_adr)}</span>
          </a>
        </div>
      </div>
      <div class="pt-6 text-center sm:text-start text-xs text-slate-300">${esc(META.copyright_fa)}</div>`;

    bindAnchorLinks(document.getElementById("footerMount"));
  }

  /* ============================================================
     4. Hero Trust, Quick Paths & Animated Counters (P1-14 honest label)
     ============================================================ */
  function renderHeroAndQuickPaths() {
    document.getElementById("heroTrustPoints").innerHTML = `
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#14B8A6]"></span>${esc(T.hero_trust_1)}</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-red-400"></span>${esc(T.hero_trust_2)}</span>`;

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
          <h3 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(T.path_hcp_title)}</h3>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(T.path_hcp_desc)}</p>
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
          <h3 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#B91C1C] transition-colors">${esc(T.path_patient_title)}</h3>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(T.path_patient_desc)}</p>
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
          <h3 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0F766E] transition-colors">${esc(T.path_partner_title)}</h3>
          <p class="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">${esc(T.path_partner_desc)}</p>
        </div>
      </a>`;

    bindAnchorLinks(document.getElementById("audiencePathsGrid"));

    const areaCount = getAreaCounts().length;
    const formSet = new Set();
    PRODUCTS.forEach((p) => {
      String(p.acf_fields.dosage_form || "").split("/").map((s) => s.trim()).filter((s) => s && s !== MISSING_RAW).forEach((f) => formSet.add(f));
    });

    const stats = [
      { target: PRODUCTS.length, suffix: "", label: "داروی تخصصی فعال", color: "text-[#0A2540]" },
      { target: areaCount, suffix: "", label: "حوزه درمانی متمایز", color: "text-[#0052CC]" },
      { textOnly: "بیش از ۲ دهه", label: "سابقه فعالیت در بازار دارویی ایران", color: "text-[#0F766E]" },
      { target: formSet.size, suffix: "", label: "شکل دارویی متنوع", color: "text-[#0A2540]" }
    ];

    document.getElementById("animatedStatsGrid").innerHTML = stats.map((s) => `
      <div class="stat-tile">
        ${s.textOnly
          ? `<div class="stat-number text-2xl sm:text-3xl font-extrabold ${s.color}">${esc(s.textOnly)}</div>`
          : `<div class="stat-number text-3xl sm:text-4xl font-extrabold ${s.color}" dir="ltr" style="unicode-bidi:isolate" data-counter-target="${s.target}" data-counter-suffix="${esc(s.suffix)}">${esc(toFaDigits(s.target) + s.suffix)}</div>`}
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

    const format = (n, suf) => toFaDigits(n) + suf;
    counters.forEach((el) => { el.textContent = format(0, el.getAttribute("data-counter-suffix") || ""); });

    if (counterObserver) counterObserver.disconnect();
    counterObserver = new IntersectionObserver((entries, obs) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      countersAnimated = true;
      obs.disconnect();
      const duration = 900;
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
     5. Novartis-Inspired Bento Grid + Curated Flagships (P1-8)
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
            <span class="bento-count text-xs font-extrabold px-2.5 py-0.5 rounded-full shrink-0" style="background-color:${vis.bg};color:${vis.color};">${esc(toFaDigits(count))}</span>
          </div>
          <div>
            <div class="bento-title font-extrabold text-sm text-[#0A2540] leading-snug">${esc(item.name)}</div>
            <div class="bento-sub text-[11px] text-[#475569] mt-0.5">${esc(`${toFaDigits(count)} محصول`)}</div>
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

    panel.innerHTML = `
      <div class="bento-panel-animate">
        <div class="p-6 text-white" style="background: linear-gradient(135deg, #06182B 0%, ${vis.color} 150%);">
          <div class="flex items-center justify-between gap-3 mb-3">
            <span class="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" viewBox="0 0 32 32" fill="none" aria-hidden="true">${vis.svg}</svg>
            </span>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25">${esc(`${toFaDigits(matching.length)} داروی فعال`)}</span>
          </div>
          <h3 class="text-xl font-extrabold">${esc(meta.name)}</h3>
          <p class="text-xs sm:text-sm text-slate-100/90 mt-2 leading-6">${esc(meta.desc)}</p>
        </div>

        <div class="p-5 space-y-3">
          <div class="text-xs font-bold text-[#475569]">نمونه محصولات این حوزه:</div>
          <div class="space-y-2.5">
            ${samples.map((p) => {
              const fb = fallbackSvg(p.name);
              const imgSrc = safeImgSrc(p.featured_image, fb);
              return `
                <a href="#/products/${encodeURIComponent(p.slug)}" class="w-full flex items-center gap-3 p-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0052CC] hover:bg-white transition-colors text-start">
                  <img src="${esc(imgSrc)}" alt="${esc(p.name)}" width="48" height="48" class="w-12 h-12 rounded-lg object-contain bg-white border border-[#E2E8F0] p-1 shrink-0" data-fallback="${esc(fb)}" />
                  <div class="min-w-0 flex-1">
                    <div class="font-bold text-sm text-[#0A2540] truncate">${esc(p.name)}</div>
                    <div class="text-[11px] text-[#475569] truncate font-latin">${esc(p.acf_fields.active_ingredient)}</div>
                  </div>
                  <span class="text-[11px] shrink-0">${renderDoseInline(p.acf_fields.dosage)}</span>
                </a>`;
            }).join("")}
          </div>

          <button type="button" id="bentoFilterArchiveBtn" class="btn-primary w-full py-2.5 text-sm mt-2">
            ${esc(`مشاهده ${toFaDigits(matching.length)} محصول «${meta.name}» ←`)}
          </button>
        </div>
      </div>`;

    attachFallbacks(panel);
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
     6. Roche-Inspired Dark Scrollytelling (P1-3 & P1-4 fixed)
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
        <div class="text-lg font-extrabold text-white">فارماکوویژیلنس و پایش ایمنی</div>
        <p class="text-xs text-red-100/85 mt-1.5 max-w-sm leading-relaxed">راهنمای گزارش عوارض دارویی و دسترسی به مسیرهای رسمی سازمان غذا و دارو</p>
      </div>`;
  }

  function renderScrollytelling() {
    const stage = document.getElementById("scrollyVisualStage");
    const stepsEl = document.getElementById("scrollyStepsList");
    const dotsEl = document.getElementById("scrollyProgressDots");

    stage.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <div class="scrolly-visual-layer ${idx === activeScrollyIdx ? "is-active" : ""}" data-scrolly-layer="${idx}">
        ${ph.image
          ? `<img src="${esc(ph.image)}" alt="${esc(ph.caption)}" width="${ph.imgW}" height="${ph.imgH}" class="w-full h-full object-cover ${esc(ph.imageClass)}" loading="${idx === 0 ? "eager" : "lazy"}" />
             <div class="absolute inset-0 bg-gradient-to-t from-[#06182B]/85 via-transparent to-[#06182B]/20"></div>`
          : pvStageSvg()}
        <div class="absolute top-3.5 start-3.5 flex items-center gap-2">
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#06182B]/80 border border-white/20 text-white backdrop-blur-sm">${esc(ph.code)}</span>
        </div>
      </div>`).join("");

    dotsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <button type="button" class="scrolly-dot-btn ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-jump="${idx}" aria-label="${esc(`پرش به ${ph.title}`)}"></button>`).join("");

    stepsEl.innerHTML = SCROLLY_PHASES.map((ph, idx) => `
      <article class="scrolly-step ${idx === activeScrollyIdx ? "is-active" : ""} ${ph.isSafety ? "is-safety" : ""}" data-scrolly-step="${idx}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span class="text-xs font-bold px-3 py-1 rounded-full ${ph.isSafety ? "bg-red-500/20 text-red-200 border border-red-400/35" : "bg-[#14B8A6]/15 text-[#5EEAD4] border border-[#14B8A6]/35"}">${esc(ph.stepLabel)} · ${esc(ph.badge)}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-extrabold text-white leading-snug">${esc(ph.title)}</h3>
        <p class="text-sm text-slate-200/90 mt-2.5 leading-7">${esc(ph.desc)}</p>
        <ul class="mt-4 space-y-2 text-xs sm:text-sm text-slate-200">
          ${ph.bullets.map((b) => `<li class="flex items-start gap-2"><span class="w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${ph.isSafety ? "bg-red-400" : "bg-[#14B8A6]"}"></span><span>${esc(b)}</span></li>`).join("")}
        </ul>
        <div class="mt-5">
          <button type="button" class="${ph.isSafety ? "btn-safety" : "btn-primary"} px-4 py-2 text-xs sm:text-sm" data-scrolly-action="${esc(ph.key)}">${esc(ph.ctaLabel)}</button>
        </div>
      </article>`).join("");

    updateScrollyCaption(activeScrollyIdx);

    /* P1-3: Clicking a progress dot smoothly scrolls to that step card */
    dotsEl.querySelectorAll("[data-scrolly-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-scrolly-jump"));
        setScrollyPhase(idx);
        const stepCard = stepsEl.querySelector(`[data-scrolly-step="${idx}"]`);
        if (stepCard) stepCard.scrollIntoView({ behavior: "smooth", block: "center" });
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
    const nextIdx = Math.max(0, Math.min(SCROLLY_PHASES.length - 1, idx));
    if (nextIdx === activeScrollyIdx) return;
    activeScrollyIdx = nextIdx;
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

  /* P1-4: Guarded scroll listener only runs while #quality-rd intersects viewport */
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
      let bestIdx = 0;
      let bestDist = Infinity;
      steps.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      const lastRect = steps[steps.length - 1].getBoundingClientRect();
      if (lastRect.bottom <= window.innerHeight + 40 && lastRect.top < window.innerHeight * 0.72) {
        bestIdx = steps.length - 1;
      }
      setScrollyPhase(bestIdx);
    };

    scrollyScrollHandler = () => {
      if (!scrollyInView || ticking) return;
      ticking = true;
      requestAnimationFrame(syncActive);
    };
    window.addEventListener("scroll", scrollyScrollHandler, { passive: true });

    if ("IntersectionObserver" in window) {
      scrollySectionObserver = new IntersectionObserver((entries) => {
        scrollyInView = entries.some((e) => e.isIntersecting);
        if (scrollyInView) syncActive();
      }, { threshold: 0.02, rootMargin: "120px 0px" });
      scrollySectionObserver.observe(section);
    } else {
      scrollyInView = true;
    }
  }

  function openRdTopicReader(key) {
    const topic = RD_TOPICS[key] || RD_TOPICS.formulation;
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background:${topic.soft};color:${topic.color};">${esc(topic.badge)}</span><span class="text-xs font-bold px-2 py-0.5 rounded-full bg-[#06182B] text-white">${esc(topic.code)}</span>`,
      title: topic.title,
      bodyHtml: `
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-xl border border-[#E2E8F0]" style="background:${topic.soft};">
          <div class="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0" style="color:${topic.color};">
            <svg class="w-9 h-9" viewBox="0 0 32 32" fill="none" aria-hidden="true">${topic.icon}</svg>
          </div>
          <p class="text-sm leading-7 text-[#1E293B]">${esc(topic.desc)}</p>
        </div>
        <ul class="space-y-2">
          ${topic.standards.map((st) => `
            <li class="flex items-start gap-2.5 text-sm text-[#334155] p-3 rounded-lg bg-[#F4F7FA] border border-[#E2E8F0]">
              <svg class="w-4 h-4 shrink-0 mt-0.5" style="color:${topic.color};" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
              <span>${esc(st)}</span>
            </li>`).join("")}
        </ul>`,
      footerHtml: `<a href="#products-archive" class="text-xs font-semibold text-[#0052CC] hover:underline" data-jump-archive="1">${esc(T.featured_all)}</a>`
    });
    const j = document.getElementById("readerFooter").querySelector("[data-jump-archive]");
    if (j) j.addEventListener("click", (e) => { e.preventDefault(); closeReaderModal(true); document.getElementById("products-archive").scrollIntoView({ behavior: "smooth" }); });
  }

  /* ============================================================
     7. Editorial Featured Products & 38-Product Archive (Semantic <a> cards)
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
      <a href="#/products/${encodeURIComponent(hero.slug)}" class="lg:col-span-6 ddp-card ddp-card-interactive overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#F4F7FA] to-white">
        <div class="p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1">
          <div>
            <span class="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full badge-blue mb-2">${esc(hero.acf_fields.therapeutic_area)}</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(hero.name)}</h3>
            <p class="text-sm text-[#475569] font-latin mt-1">${esc(hero.acf_fields.active_ingredient)}</p>
            <p class="text-sm text-[#334155] mt-3 leading-7 line-clamp-3">${esc(hero.summary || "")}</p>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span class="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#0A2540] inline-flex items-center gap-1.5">${esc(hero.acf_fields.dosage_form)} · ${renderDoseInline(hero.acf_fields.dosage)}</span>
            <span class="text-xs font-bold text-[#0052CC]">${esc(T.view_details)} ←</span>
          </div>
        </div>
        <div class="px-6 pb-6 pt-3 flex items-center justify-center bg-white border-t border-[#E2E8F0] h-56 sm:h-64">
          <img src="${esc(safeImgSrc(hero.featured_image, hFb))}" alt="تصویر داروی ${esc(hero.name)}" width="320" height="240" class="max-h-full max-w-full object-contain mix-blend-multiply" data-fallback="${esc(hFb)}" />
        </div>
      </a>`;

    const restHtml = `
      <div class="lg:col-span-6 grid gap-4">
        ${rest.map((p) => {
          const fb = fallbackSvg(p.name);
          return `
            <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-card ddp-card-interactive p-4 flex items-center gap-4">
              <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0] p-2 flex items-center justify-center shrink-0">
                <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="تصویر داروی ${esc(p.name)}" width="112" height="112" class="max-h-full max-w-full object-contain" data-fallback="${esc(fb)}" />
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <span class="text-[11px] font-bold text-[#0052CC] block truncate">${esc(p.acf_fields.therapeutic_area)}</span>
                <h3 class="text-lg font-extrabold text-[#0A2540] truncate">${esc(p.name)}</h3>
                <p class="text-xs text-[#475569] font-latin truncate">${esc(p.acf_fields.active_ingredient)}</p>
                <div class="text-xs text-[#334155] pt-1">${esc(p.acf_fields.dosage_form)} · ${renderDoseInline(p.acf_fields.dosage)}</div>
              </div>
            </a>`;
        }).join("")}
      </div>`;

    mount.innerHTML = heroHtml + restHtml;
    attachFallbacks(mount);
  }

  function populateSelect(selectEl, values, prevValue) {
    const sorted = Array.from(values).sort((a, b) => a.localeCompare(b, "fa"));
    selectEl.innerHTML = `<option value="">${esc(T.all_option)}</option>` +
      sorted.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
    if (prevValue && sorted.includes(prevValue)) selectEl.value = prevValue;
  }

  function buildFilters() {
    const areas = new Set(), actives = new Set(), forms = new Set(), doses = new Set();
    PRODUCTS.forEach((p) => {
      const f = p.acf_fields;
      splitMulti(f.therapeutic_area).forEach((a) => areas.add(a));
      if (f.active_ingredient && f.active_ingredient !== MISSING_RAW) actives.add(f.active_ingredient);
      if (f.dosage_form && f.dosage_form !== MISSING_RAW) forms.add(f.dosage_form);
      if (f.dosage && f.dosage !== MISSING_RAW) {
        splitMulti(f.dosage).forEach((d) => doses.add(d));
      }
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

    return `
      <a href="#/products/${encodeURIComponent(p.slug)}" class="ddp-card ddp-card-interactive overflow-hidden flex flex-col">
        <div class="product-thumb relative">
          <img src="${esc(safeImgSrc(p.featured_image, fb))}" alt="تصویر داروی ${esc(p.name)} (${esc(f.active_ingredient)}) — دارو درمان پارس" width="320" height="240" loading="lazy" data-fallback="${esc(fb)}" />
        </div>
        <div class="p-4 flex flex-col flex-1">
          <span class="text-[11px] font-semibold text-[#0052CC] truncate mb-1">${esc(f.therapeutic_area)}</span>
          <h3 class="font-bold text-base text-[#0A2540]">${esc(p.name)}</h3>
          <p class="text-xs text-[#475569] mt-0.5 truncate ${activeCls}">${esc(f.active_ingredient)}</p>
          <div class="mt-3 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-[11px]">
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(T.lbl_form)}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${esc(f.dosage_form)}</span>
            </div>
            <div class="min-w-0">
              <span class="block text-[#475569]">${esc(T.lbl_dose)}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${renderDoseInline(f.dosage)}</span>
            </div>
          </div>
          <div class="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-[#0052CC]">
            <span>${esc(T.view_details)}</span>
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
        const hay = norm([p.name, p.slug, f.generic_name, f.active_ingredient, f.therapeutic_area, f.dosage_form, f.dosage, p.drug_class || "", p.summary || ""].join(" "));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

    const displayed = filtered.slice(0, visibleLimit);
    els.resultsCount.textContent = T.showing_label(displayed.length, filtered.length);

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
        els.loadMoreBtn.textContent = T.load_more(remaining);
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
            <img src="${esc(safeImgSrc(a.featured_image, fb))}" alt="${esc(a.featured_image_alt)}" width="480" height="300" loading="lazy" data-fallback="${esc(fb)}" />
            <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#0F766E] text-white shadow-sm">عمومی / بیمار</span>
          </div>
          <div class="p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-xs mb-2">
              <span class="font-bold text-[#0F766E]">${esc(a.category)}</span>
              <span class="font-latin text-[#475569]">${esc(a.date)}</span>
            </div>
            <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(a.title)}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-3 flex-1">${esc(a.summary)}</p>
            <span class="text-xs font-bold text-[#0F766E] mt-4">${esc(T.read_full)}</span>
          </div>
        </a>`;
    }).join("");

    const dbCard = `
      <a href="#products-archive" class="nav-anchor ddp-card overflow-hidden flex flex-col group">
        <div class="editorial-resource-header resource-header-pro text-white">
          <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#0052CC] text-white shadow-sm">حرفه‌ای / کادر درمان</span>
          <div class="w-16 h-16 rounded-2xl bg-white/12 border border-white/25 flex items-center justify-center mb-3 shadow-lg">
            <svg class="w-9 h-9 text-[#5EEAD4]" viewBox="0 0 36 36" fill="none" aria-hidden="true"><ellipse cx="18" cy="9" rx="11" ry="4.5" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2"/><path d="M7 9v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V9" stroke="currentColor" stroke-width="2"/><path d="M7 18v9c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-9" stroke="currentColor" stroke-width="2"/></svg>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/25">${esc(`${toFaDigits(PRODUCTS.length)} پرونده تخصصی محصول`)}</span>
        </div>
        <div class="p-5 flex flex-col flex-1">
          <div class="text-xs font-bold text-[#0052CC] mb-2">بانک اطلاعات دارو</div>
          <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(`مشخصات فنی ${toFaDigits(PRODUCTS.length)} محصول`)}</h3>
          <p class="text-xs text-[#475569] mt-2 leading-relaxed flex-1">مرجع پزشکان و داروسازان: نام ژنریک، ماده مؤثره، شکل دارویی، دوز و فرم درخواست اطلاعات علمی.</p>
          <span class="text-xs font-bold text-[#0052CC] mt-4">${esc(T.featured_all)}</span>
        </div>
      </a>`;

    const adrCard = `
      <a href="#/page/adr" class="ddp-card overflow-hidden flex flex-col group border-[#FECACA]">
        <div class="editorial-resource-header resource-header-safety text-white">
          <span class="absolute top-3 start-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#B91C1C] border border-white/30 text-white shadow-sm">عمومی و حرفه‌ای</span>
          <div class="w-16 h-16 rounded-2xl bg-white/12 border border-white/25 flex items-center justify-center mb-3 shadow-lg">
            <svg class="w-9 h-9 text-white" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 4l12 4.5v8.5c0 6.8-5 12-12 14.5C11 29 6 23.8 6 17V8.5L18 4z" fill="#FFFFFF" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 18.5h4l2-4.5 3 9 2-4.5h3" stroke="#FEE2E2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/30">راهنمای ۴ مرحله‌ای</span>
        </div>
        <div class="p-5 flex flex-col flex-1 bg-[#FEF2F2]/35">
          <div class="text-xs font-bold text-[#B91C1C] mb-2">ایمنی دارو و فارماکوویژیلنس</div>
          <h3 class="font-bold text-[#B91C1C] leading-snug">${esc(adr.title || T.top_adr)}</h3>
          <p class="text-xs text-[#7F1D1D] mt-2 leading-relaxed flex-1">${esc(adr.meta_description || T.footer_safety_desc)}</p>
          <span class="text-xs font-bold text-[#B91C1C] mt-4">مشاهده راهنمای گزارش عوارض ←</span>
        </div>
      </a>`;

    const grid = document.getElementById("medicalResourcesGrid");
    grid.innerHTML = articleCards + dbCard + adrCard;
    attachFallbacks(grid);
    bindAnchorLinks(grid);
  }

  function renderNewsAndCompany() {
    const about = STATIC.about || {};
    document.getElementById("aboutSectionHeading").textContent = about.title || T.nav_about;
    const hBtn = document.getElementById("openHistoryModalBtn");
    if (hBtn) hBtn.onclick = () => { history.pushState({ modal: "history" }, "", "#/page/history"); openHistoryModal(); };

    const grid = document.getElementById("newsEventsGrid");
    grid.innerHTML = getPublicNewsEvents().map((ev) => {
      const fb = fallbackSvg(ev.title);
      const imgSrc = ev.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : safeImgSrc(ev.featured_image, fb);
      return `
        <a href="${esc(safeUrl(ev.hash_route))}" class="featured-event-card grid lg:grid-cols-12 items-stretch group">
          <div class="lg:col-span-6 relative bg-[#06182B] min-h-[240px] lg:min-h-[340px] overflow-hidden">
            <img src="${esc(imgSrc)}" alt="${esc(ev.featured_image_alt)}" width="864" height="608" loading="lazy" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" data-fallback="${esc(fb)}" />
            <div class="absolute top-3 start-3">
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-[#06182B]/85 border border-white/25 text-white backdrop-blur-sm">رویداد شاخص</span>
            </div>
          </div>
          <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2.5 text-xs">
                <span class="font-bold px-2.5 py-0.5 rounded-full badge-blue">${esc(ev.category)}</span>
                ${ev.date ? `<span class="font-latin text-[#475569] font-semibold">${esc(ev.date)}</span>` : ""}
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-[#0A2540] group-hover:text-[#0052CC] transition-colors leading-snug">${esc(ev.title)}</h3>
              <p class="text-sm text-[#475569] leading-7">${esc(ev.summary)}</p>
              <div class="flex flex-wrap gap-2 pt-1">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#F1F5F9] text-[#0A2540] border border-[#CBD5E1]">معرفی داروی کورِنو (فینرنون)</span>
              </div>
            </div>
            <div><span class="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">${esc(T.read_full)}</span></div>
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
          <div class="partner-icon-box"><svg class="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">${pc.svg}</svg></div>
          <span class="font-latin text-xs font-extrabold px-2.5 py-1 rounded-full bg-white/90 border border-[#E2E8F0]" style="color:${pc.color};">0${pc.idx}</span>
        </div>
        <div class="p-6 flex flex-col flex-1 w-full">
          <h3 class="font-extrabold text-base text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(T[`part_${pc.idx}_t`])}</h3>
          <p class="text-sm text-[#475569] mt-2 leading-relaxed flex-1">${esc(T[`part_${pc.idx}_d`])}</p>
          <div class="mt-5 pt-3.5 border-t border-[#E2E8F0] w-full flex items-center justify-between text-xs font-bold" style="color:${pc.color};">
            <span>انتخاب این مسیر ←</span>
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
    const hoursFa = formatWorkingHours(c.working_hours);
    document.getElementById("contactSectionHeading").textContent = c.title || T.nav_contact;
    document.getElementById("contactContentMount").innerHTML = `
      <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0052CC] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(T.contact_phone)}</div><a href="${esc(safeUrl(c.phone_href))}" class="font-latin text-lg font-extrabold text-[#0A2540] hover:text-[#0052CC] block mt-0.5">${esc(c.phone_display)}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#25D366] text-white"><svg class="w-6 h-6" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M22.3 19.1c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" fill="#FFFFFF"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(T.contact_wa)}</div><a href="${esc(safeUrl(c.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="font-latin text-base font-bold text-[#0F766E] hover:underline block mt-0.5">${esc(c.whatsapp_display || "09042804953")}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0A2540] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(T.contact_email)}</div><a href="mailto:${esc(c.email || "")}" class="font-latin text-sm font-bold text-[#0052CC] hover:underline block mt-0.5 break-all">${esc(c.email)}</a></div>
        </div>
        <div class="ddp-card p-5 flex items-start gap-3.5">
          <span class="contact-icon-circle bg-[#0F766E] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(T.contact_hours)}</div><div class="text-sm font-bold text-[#0A2540] mt-0.5">${esc(hoursFa)}</div></div>
        </div>
        <div class="ddp-card p-5 sm:col-span-2 flex items-start gap-3.5 bg-[#F8FAFC]">
          <span class="contact-icon-circle bg-[#4338CA] text-white"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg></span>
          <div class="min-w-0"><div class="text-xs font-semibold text-[#475569]">${esc(T.contact_address)}</div><div class="text-sm font-bold text-[#0A2540] mt-0.5 leading-relaxed">${esc(c.address)}</div></div>
        </div>
      </div>
      <div class="lg:col-span-6 ddp-card p-6 bg-[#F4F7FA]">
        <h3 class="font-bold text-[#0A2540] mb-3">${esc(T.contact_form_t)}</h3>
        <div class="mb-4 p-3 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-xs text-[#92400E] leading-relaxed">${esc(T.form_demo_banner)}</div>
        <form id="contactForm" class="space-y-3">
          <div class="grid sm:grid-cols-2 gap-3">
            <div><label for="contactName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(T.form_name)}</label><input id="contactName" name="full_name" type="text" required maxlength="100" class="ddp-input w-full px-3 py-2" /></div>
            <div><label for="contactPhone" class="block text-xs font-semibold text-[#475569] mb-1">${esc(T.form_phone)}</label><input id="contactPhone" name="phone" type="tel" maxlength="20" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          </div>
          <div><label for="contactEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(T.form_email)}</label><input id="contactEmail" name="email" type="email" required maxlength="120" class="ddp-input w-full px-3 py-2 font-latin" /></div>
          <div><label for="contactMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(T.form_message)}</label><textarea id="contactMsg" name="message" rows="3" required maxlength="1000" class="ddp-input w-full px-3 py-2"></textarea></div>
          <div class="flex flex-wrap items-center gap-3"><button type="submit" class="btn-primary px-5 py-2.5 text-sm">${esc(T.form_submit_demo)}</button></div>
          <div id="contactFeedback" class="hidden form-demo-warning" role="status"></div>
        </form>
      </div>`;

    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("contactFeedback");
      fb.textContent = T.form_not_sent_demo;
      fb.classList.remove("hidden");
    });

    document.getElementById("finalCtaMount").innerHTML = `
      <div class="max-w-2xl">
        <h2 class="text-2xl sm:text-3xl font-extrabold">${esc(T.cta_title)}</h2>
        <p class="text-slate-300 mt-2 text-sm sm:text-base">${esc(T.cta_sub)}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="open-partner-modal btn-primary px-6 py-3 text-sm">${esc(T.cta_partner)}</button>
        <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-sm font-semibold transition-colors">${esc(T.cta_whatsapp)}</a>
      </div>`;
    document.getElementById("finalCtaMount").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", () => {
      history.pushState({ modal: "partner" }, "", "#/page/partner");
      openPartnerModal();
    }));
  }

  /* ============================================================
     9. Dedicated Gallery View + Modals (No duplicate hidden H1!)
     ============================================================ */
  function showGalleryRouteView() {
    closeAllModals();
    const gallery = STATIC.gallery || {};
    setMetaDescription(gallery.meta_description || META.home_meta_description);
    setPageTitle(gallery.title || T.nav_gallery);

    els.frontMain.classList.add("hidden");
    els.galleryRouteView.classList.remove("hidden");
    els.galleryRouteMount.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <a href="#top" class="text-xs font-semibold text-[#0052CC] hover:underline inline-flex items-center gap-1 mb-2">← ${esc(T.back_home)}</a>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0A2540]">${esc(gallery.title || T.nav_gallery)}</h1>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${(gallery.items || []).map((im, idx) => {
          const fb = fallbackSvg(im.title);
          const tag = im.heading_level === "h2" ? "h2" : "h3";
          return `
            <article class="ddp-card overflow-hidden">
              <div class="media-cover"><img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" width="480" height="300"${idx < 4 ? "" : ' loading="lazy"'} data-fallback="${esc(fb)}" /></div>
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
      els.galleryRouteMount.innerHTML = "";
      els.frontMain.classList.remove("hidden");
      setMetaDescription(META.home_meta_description);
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
      setMetaDescription(META.home_meta_description);
    }
  }

  function openHistoryModal() {
    const about = STATIC.about || {};
    const items = about.timeline || [];
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-teal">${esc(T.about_timeline_t)}</span>`,
      title: `${about.title || T.nav_about} — ${T.about_timeline_t}`,
      bodyHtml: `
        <div class="modal-timeline-spine">
          ${items.map((it) => `
            <div class="modal-tl-item p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <span class="modal-tl-dot"></span>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-white bg-[#0A2540]">${esc(it.year)}</span>
                <span class="text-sm font-bold text-[#0A2540]">${esc(TIMELINE_TITLES[it.year] || "")}</span>
              </div>
              <p class="text-xs sm:text-sm leading-7 text-[#334155]">${esc(it.text)}</p>
            </div>`).join("")}
        </div>`,
      footerHtml: `<a href="#/page/about" class="text-xs font-bold text-[#0052CC] hover:underline">${esc(T.about_full_btn)}</a>`
    });
  }

  /* Deduplicate identical departments in public About modal (P0-7) */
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
    const uniqueDepts = getUniqueDepartments(a.departments);
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(T.nav_about)}</span>`,
      title: a.title,
      metaDescription: a.meta_description,
      bodyHtml: `
        <div class="space-y-3">${(a.intro_paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#1E293B]">${esc(p)}</p>`).join("")}</div>
        <div class="grid sm:grid-cols-2 gap-3">${(a.images || []).slice(0, 2).map((im) => `<img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" width="480" height="300" class="rounded-xl border border-[#E2E8F0] w-full aspect-[16/10] object-cover" data-fallback="${esc(fb)}" />`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(T.about_policy_t)}</h3><ul class="list-disc ps-5 space-y-1.5 text-sm text-[#334155]">${(a.policy?.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(T.about_mission_t)}</h3>${(a.mission?.paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-3">${esc(T.about_depts_t)}</h3>
          <div class="space-y-3">${uniqueDepts.map((d) => `
            <div class="p-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA]">
              <h4 class="font-bold text-sm text-[#0A2540] mb-1">${esc(d.name)}</h4>
              <p class="text-xs leading-7 text-[#334155] whitespace-pre-line">${esc(d.description)}</p>
            </div>`).join("")}
          </div>
        </div>`,
      footerHtml: `<a href="${esc(safeUrl(a.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(T.open_live_source)}</a>`
    });
  }

  function openContentRecord(rec, kindLabel) {
    const fb = fallbackSvg(rec.title);
    const featImg = rec.slug === "کنگره-قلب-عروق" ? "assets/img/congress-cardio-25.jpg" : safeImgSrc(rec.featured_image, fb);
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(kindLabel)}</span>` +
        (rec.date ? `<span class="text-xs font-latin px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">${esc(rec.date)}</span>` : ""),
      title: rec.title,
      metaDescription: rec.meta_description,
      bodyHtml: `
        ${rec.featured_image ? `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]"><img src="${esc(featImg)}" alt="${esc(rec.featured_image_alt)}" width="864" height="608" class="w-full max-h-96 object-contain mx-auto" data-fallback="${esc(fb)}" /></div>` : ""}
        ${(rec.paragraphs || []).map((p) => `<p class="text-sm leading-8 text-[#1E293B]">${esc(p)}</p>`).join("")}
        ${(rec.references || []).length ? `<div class="p-4 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]"><h3 class="font-bold text-xs text-[#0A2540] mb-2">${esc(T.sources_label)}</h3><ul class="space-y-1 text-xs font-latin break-all">${rec.references.map((r) => `<li><a href="${esc(safeUrl(r))}" target="_blank" rel="noopener noreferrer" class="text-[#0052CC] hover:underline">${esc(r)}</a></li>`).join("")}</ul></div>` : ""}`,
      footerHtml: `<a href="${esc(safeUrl(rec.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(T.open_live_source)}</a>`
    });
  }

  function openNotFound(pathLabel) {
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-safety">404</span>`,
      title: T.not_found_title,
      bodyHtml: `<div class="p-6 text-center space-y-3"><p class="text-sm text-[#475569]">${esc(T.not_found_desc)}</p>${pathLabel ? `<p class="font-latin text-xs text-[#475569] break-all">${esc(pathLabel)}</p>` : ""}</div>`,
      footerHtml: `<a href="#top" class="btn-primary px-4 py-2 text-xs">${esc(T.back_home)}</a>`
    });
  }

  /* ============================================================
     10. Hardened 4-Step ADR Wizard (P0-2, P0-3, P0-4, P1-13)
     ============================================================ */
  function openAdrWizard(preselectProduct) {
    adrWizardState = createInitialAdrState(typeof preselectProduct === "string" ? preselectProduct : "");
    const adr = STATIC.adr || {};
    openReader({
      badges: `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full badge-safety">${esc(T.adr_badge_label)}</span>`,
      title: adr.title || T.top_adr,
      metaDescription: adr.meta_description,
      bodyHtml: `<div id="adrWizardRoot" class="space-y-3.5"></div>`,
      footerHtml: `<div class="flex flex-wrap items-center gap-2">
        <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="btn-safety inline-flex items-center gap-1.5 px-3.5 py-2 text-xs">${esc(T.adr_national_short)}</a>
        <a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 text-xs">${esc(T.adr_official_link)}</a>
      </div>
      <span class="text-[11px] font-semibold text-[#92400E]">پیش‌نمایش بدون ارسال اطلاعات · تلفن ملی گزارش: ۱۹۰ (داخلی ۳)</span>`
    });
    renderAdrWizardStep();
  }

  function validateAdrAllSteps(d) {
    if (!d.reporter_first || !d.reporter_last || !d.reporter_mobile) {
      return { step: 1, msg: "نام، نام خانوادگی و شماره تماس گزارشگر را وارد کنید." };
    }
    if (!d.patient_age || Number(d.patient_age) < 0 || Number(d.patient_age) > 125) {
      return { step: 2, msg: "سن معتبر بیمار (۰ تا ۱۲۵) را وارد کنید." };
    }
    if (!d.drug_name || (d.drug_name === "__other__" && !d.drug_other)) {
      return { step: 3, msg: "نام داروی مشکوک را انتخاب یا وارد کنید." };
    }
    if (!d.adr_desc) {
      return { step: 4, msg: "شرح عارضه مشاهده‌شده را وارد کنید." };
    }
    if (!d.adr_consent) {
      return { step: 4, msg: "برای نمایش خلاصه پیش‌نمایش، گزینه تأیید مطالعه اطلاعیه محرمانگی را علامت بزنید." };
    }
    return null;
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
    const shortTitles = ["اطلاعات گزارشگر", "اطلاعات بیمار", "داروی مشکوک", "شرح عارضه"];
    const s = adrWizardState.step;
    const d = adrWizardState.data;
    const pct = Math.round((s / 4) * 100);

    const noticeHtml = `
      <div class="safety-bar p-3.5 space-y-1.5">
        <div class="flex items-start gap-2.5 text-xs leading-6 text-[#7F1D1D]">
          <svg class="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
          <div><strong class="block text-[#991B1B]">${esc(T.adr_demo_notice)}</strong>
          مرکز ملی ثبت و بررسی عوارض ناخواسته دارو (فرم زرد سازمان غذا و دارو): <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="underline font-bold">adr.ttac.ir</a> · تلفن سراسری وزارت بهداشت: <bdi dir="ltr" class="font-bold">190</bdi> (داخلی ۳، کد ۲)</div>
        </div>
      </div>`;

    if (adrWizardState.submitted) {
      const drugLabel = d.drug_name === "__other__" ? (d.drug_other || "داروی خارج از سبد") : d.drug_name;
      root.innerHTML = `
        <div class="adr-wizard-pane rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-5 space-y-4">
          <div class="flex items-start gap-3">
            <span class="w-10 h-10 rounded-full bg-[#B91C1C] text-white inline-flex items-center justify-center shrink-0 font-bold">!</span>
            <div>
              <h3 class="font-extrabold text-base text-[#991B1B]">${esc(T.adr_done_title)}</h3>
              <p class="text-xs text-[#7F1D1D] mt-1 leading-6">${esc(T.adr_done_sub)}</p>
            </div>
          </div>
          <div class="grid sm:grid-cols-2 gap-3 text-xs bg-white rounded-xl border border-[#E2E8F0] p-4">
            <div><span class="text-[#475569] block">گزارشگر:</span><strong class="text-[#0A2540]">${esc(`${d.reporter_first} ${d.reporter_last}`.trim())} (${esc(d.reporter_role)})</strong></div>
            <div><span class="text-[#475569] block">تماس:</span><strong class="font-latin text-[#0A2540]">${esc(d.reporter_mobile)}</strong></div>
            <div><span class="text-[#475569] block">بیمار:</span><strong class="text-[#0A2540]">${esc(`${d.patient_age} ${d.patient_age_unit}`)} · ${esc(d.patient_gender)} · ${esc(d.patient_pregnancy)}</strong></div>
            <div><span class="text-[#475569] block">داروی مشکوک:</span><strong class="text-[#0A2540]">${esc(drugLabel)}${d.drug_dose ? ` (${esc(d.drug_dose)})` : ""}</strong></div>
            <div><span class="text-[#475569] block">شدت / جدی‌بودن:</span><strong class="text-[#0A2540]">${esc(d.adr_seriousness)}</strong></div>
            <div><span class="text-[#475569] block">سرانجام عارضه:</span><strong class="text-[#0A2540]">${esc(d.adr_outcome)}</strong></div>
            <div class="sm:col-span-2"><span class="text-[#475569] block">شرح عارضه:</span><strong class="text-[#0A2540]">${esc(d.adr_desc)}</strong></div>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <a href="https://adr.ttac.ir" target="_blank" rel="noopener noreferrer" class="btn-safety px-4 py-2 text-xs">${esc(T.adr_national_short)}</a>
            <a href="${esc(safeUrl(adr.source_url || META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-outline px-4 py-2 text-xs">${esc(T.adr_official_link)}</a>
            <button type="button" id="adrResetBtn" class="btn-outline px-4 py-2 text-xs">${esc(T.adr_reset)}</button>
          </div>
        </div>`;
      document.getElementById("adrResetBtn")?.addEventListener("click", () => {
        adrWizardState = createInitialAdrState("");
        renderAdrWizardStep();
      });
      return;
    }

    /* P0-2: Lock forward jumping beyond maxStep */
    const chipsHtml = stepDefs.map((sd, idx) => {
      const n = idx + 1;
      const cls = n === s ? "is-active" : (n < s ? "is-done" : "");
      const locked = n > adrWizardState.maxStep;
      return `<button type="button" class="adr-step-chip ${cls}" data-adr-jump="${n}" ${locked ? 'disabled aria-disabled="true"' : ""} title="${esc(sd.title)}"><span class="adr-step-num">${n < s ? "✓" : esc(toFaDigits(n))}</span><span class="truncate">${esc(shortTitles[idx] || sd.title)}</span></button>`;
    }).join("");

    let fieldsHtml = "";
    if (s === 1) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrFirst" class="block text-xs font-semibold text-[#334155] mb-1">نام <span class="text-[#B91C1C]">*</span></label><input id="adrFirst" name="reporter_first" type="text" maxlength="80" value="${esc(d.reporter_first)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: سارا" /></div>
        <div><label for="adrLast" class="block text-xs font-semibold text-[#334155] mb-1">نام خانوادگی <span class="text-[#B91C1C]">*</span></label><input id="adrLast" name="reporter_last" type="text" maxlength="80" value="${esc(d.reporter_last)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: احمدی" /></div>
        <div><label for="adrRole" class="block text-xs font-semibold text-[#334155] mb-1">سمت گزارشگر</label><select id="adrRole" name="reporter_role" class="ddp-select w-full px-3 py-2">${["پزشک", "داروساز", "پرستار / کادر درمان", "بیمار یا همراه بیمار", "سایر"].map((r) => `<option value="${esc(r)}" ${d.reporter_role === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
        <div><label for="adrMobile" class="block text-xs font-semibold text-[#334155] mb-1">شماره تماس / موبایل <span class="text-[#B91C1C]">*</span></label><input id="adrMobile" name="reporter_mobile" type="tel" maxlength="20" value="${esc(d.reporter_mobile)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="09120000000" /></div>
        <div class="sm:col-span-2"><label for="adrEmail" class="block text-xs font-semibold text-[#334155] mb-1">نشانی ایمیل (اختیاری)</label><input id="adrEmail" name="reporter_email" type="email" maxlength="120" value="${esc(d.reporter_email)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="name@example.com" /></div>
      </div>`;
    } else if (s === 2) {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div><label for="adrAge" class="block text-xs font-semibold text-[#334155] mb-1">سن بیمار <span class="text-[#B91C1C]">*</span></label><div class="flex gap-2"><input id="adrAge" name="patient_age" type="number" min="0" max="125" value="${esc(d.patient_age)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="45" /><select id="adrAgeUnit" name="patient_age_unit" class="ddp-select w-28 px-2 py-2" aria-label="واحد سن">${["سال", "ماه", "روز"].map((u) => `<option value="${esc(u)}" ${d.patient_age_unit === u ? "selected" : ""}>${esc(u)}</option>`).join("")}</select></div></div>
        <div><label for="adrGender" class="block text-xs font-semibold text-[#334155] mb-1">جنسیت</label><select id="adrGender" name="patient_gender" class="ddp-select w-full px-3 py-2">${["نامشخص", "زن", "مرد"].map((g) => `<option value="${esc(g)}" ${d.patient_gender === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrPregnancy" class="block text-xs font-semibold text-[#334155] mb-1">وضعیت بارداری یا شیردهی</label><select id="adrPregnancy" name="patient_pregnancy" class="ddp-select w-full px-3 py-2">${["نامشخص / غیرمرتبط", "باردار", "شیرده", "هیچ‌کدام"].map((o) => `<option value="${esc(o)}" ${d.patient_pregnancy === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrHistory" class="block text-xs font-semibold text-[#334155] mb-1">سابقه بیماری یا حساسیت دارویی (اختیاری)</label><textarea id="adrHistory" name="patient_history" rows="2" maxlength="500" class="ddp-input w-full px-3 py-2">${esc(d.patient_history)}</textarea></div>
      </div>`;
    } else if (s === 3) {
      const sortedNames = PRODUCTS.map((p) => p.name).sort((a, b) => a.localeCompare(b, "fa"));
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDrug" class="block text-xs font-semibold text-[#334155] mb-1">نام داروی مشکوک از سبد DDP <span class="text-[#B91C1C]">*</span></label><select id="adrDrug" name="drug_name" class="ddp-select w-full px-3 py-2"><option value="">— انتخاب محصول دارویی —</option>${sortedNames.map((nm) => `<option value="${esc(nm)}" ${d.drug_name === nm ? "selected" : ""}>${esc(nm)}</option>`).join("")}<option value="__other__" ${d.drug_name === "__other__" ? "selected" : ""}>سایر / داروی خارج از فهرست</option></select></div>
        <div id="adrDrugOtherWrap" class="${d.drug_name === "__other__" ? "" : "hidden"} sm:col-span-2"><label for="adrDrugOther" class="block text-xs font-semibold text-[#334155] mb-1">نام داروی دیگر</label><input id="adrDrugOther" name="drug_other" type="text" maxlength="100" value="${esc(d.drug_other)}" class="ddp-input w-full px-3 py-2" /></div>
        <div><label for="adrDose" class="block text-xs font-semibold text-[#334155] mb-1">دوز مصرفی</label><input id="adrDose" name="drug_dose" type="text" maxlength="60" value="${esc(d.drug_dose)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: روزی یک عدد ۵۰ mg" /></div>
        <div><label for="adrRoute" class="block text-xs font-semibold text-[#334155] mb-1">راه مصرف</label><select id="adrRoute" name="drug_route" class="ddp-select w-full px-3 py-2">${["خوراکی", "زیرزبانی", "تزریقی", "موضعی", "استنشاقی", "سایر"].map((r) => `<option value="${esc(r)}" ${d.drug_route === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
        <div class="sm:col-span-2"><label for="adrIndication" class="block text-xs font-semibold text-[#334155] mb-1">علت تجویز دارو</label><input id="adrIndication" name="drug_indication" type="text" maxlength="120" value="${esc(d.drug_indication)}" class="ddp-input w-full px-3 py-2" placeholder="مثال: کنترل فشار خون" /></div>
        <div><label for="adrDrugStart" class="block text-xs font-semibold text-[#334155] mb-1">تاریخ شروع مصرف</label><input id="adrDrugStart" name="drug_start" type="text" maxlength="30" value="${esc(d.drug_start)}" class="ddp-input w-full px-3 py-2" placeholder="۱۴۰۵/۰۸/۰۱" /></div>
        <div><label for="adrDrugStop" class="block text-xs font-semibold text-[#334155] mb-1">تاریخ قطع یا وضعیت مصرف</label><input id="adrDrugStop" name="drug_stop" type="text" maxlength="40" value="${esc(d.drug_stop)}" class="ddp-input w-full px-3 py-2" placeholder="در حال مصرف / تاریخ قطع" /></div>
        <div><label for="adrBatch" class="block text-xs font-semibold text-[#334155] mb-1">شماره سری ساخت (اختیاری)</label><input id="adrBatch" name="drug_batch" type="text" maxlength="40" value="${esc(d.drug_batch)}" class="ddp-input w-full px-3 py-2 font-latin" placeholder="1405-B01" /></div>
        <div><label for="adrConcurrent" class="block text-xs font-semibold text-[#334155] mb-1">داروهای همزمان (اختیاری)</label><input id="adrConcurrent" name="drug_concurrent" type="text" maxlength="180" value="${esc(d.drug_concurrent)}" class="ddp-input w-full px-3 py-2" /></div>
      </div>`;
    } else {
      fieldsHtml = `<div class="grid sm:grid-cols-2 gap-3">
        <div class="sm:col-span-2"><label for="adrDesc" class="block text-xs font-semibold text-[#334155] mb-1">شرح کامل عارضه مشاهده‌شده <span class="text-[#B91C1C]">*</span></label><textarea id="adrDesc" name="adr_desc" rows="2" maxlength="1000" class="ddp-input w-full px-3 py-2">${esc(d.adr_desc)}</textarea></div>
        <div><label for="adrEventStart" class="block text-xs font-semibold text-[#334155] mb-1">تاریخ بروز عارضه</label><input id="adrEventStart" name="adr_start" type="text" maxlength="30" value="${esc(d.adr_start)}" class="ddp-input w-full px-3 py-2" placeholder="۱۴۰۵/۰۹/۱۲" /></div>
        <div><label for="adrSeriousness" class="block text-xs font-semibold text-[#334155] mb-1">جدی‌بودن عارضه</label><select id="adrSeriousness" name="adr_seriousness" class="ddp-select w-full px-3 py-2">${["غیرجدی", "جدی — بستری یا طولانی‌شدن بستری", "جدی — تهدیدکننده حیات", "جدی — ناتوانی یا آسیب ماندگار", "جدی — فوت", "جدی — ناهنجاری مادرزادی", "جدی — سایر موارد با اهمیت پزشکی"].map((o) => `<option value="${esc(o)}" ${d.adr_seriousness === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div><label for="adrOutcome" class="block text-xs font-semibold text-[#334155] mb-1">سرانجام عارضه</label><select id="adrOutcome" name="adr_outcome" class="ddp-select w-full px-3 py-2">${["در حال بهبود", "بهبودی کامل", "بهبود با عارضه ماندگار", "نیازمند مراجعه یا بستری", "بدون تغییر", "فوت", "نامشخص"].map((o) => `<option value="${esc(o)}" ${d.adr_outcome === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>
        <div><label for="adrTreat" class="block text-xs font-semibold text-[#334155] mb-1">اقدام درمانی انجام‌شده (اختیاری)</label><input id="adrTreat" name="adr_treatment" type="text" maxlength="300" value="${esc(d.adr_treatment)}" class="ddp-input w-full px-3 py-2" /></div>
        <label class="sm:col-span-2 flex items-start gap-2.5 p-3 rounded-lg border border-[#CBD5E1] bg-white text-xs text-[#334155] cursor-pointer leading-6">
          <input id="adrConsent" name="adr_consent" type="checkbox" class="mt-1 accent-[#B91C1C]" ${d.adr_consent ? "checked" : ""} />
          <span>می‌دانم این فرم در نسخه دمو <strong>هیچ اطلاعاتی ارسال نمی‌کند</strong> و در سامانه نهایی با رعایت محرمانگی و ضوابط حریم خصوصی ثبت خواهد شد. <span class="text-[#B91C1C]">*</span></span>
        </label>
      </div>`;
    }

    root.innerHTML = `
      ${noticeHtml}
      <div class="space-y-2.5">
        <div class="flex items-center justify-between text-xs font-bold">
          <span class="text-[#B91C1C]">${esc(T.adr_step_of(s, 4))} — ${esc(stepDefs[s - 1].title)}</span>
          <span class="text-[#475569]">${esc(`${toFaDigits(pct)}٪`)}</span>
        </div>
        <div class="adr-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="adr-progress-fill" style="width:${pct}%;"></div></div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${chipsHtml}</div>
      </div>
      <form id="adrStepForm" class="adr-wizard-pane p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3" novalidate>
        ${fieldsHtml}
        ${adrWizardState.error ? `<div class="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert">${esc(adrWizardState.error)}</div>` : ""}
        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E2E8F0]">
          <button type="button" id="adrPrevBtn" class="btn-outline px-4 py-2 text-xs ${s === 1 ? "invisible pointer-events-none" : ""}">${esc(T.adr_prev)}</button>
          <button type="submit" id="adrNextBtn" class="${s === 4 ? "btn-safety" : "btn-primary"} px-5 py-2 text-xs sm:text-sm">${esc(s === 4 ? T.adr_submit : T.adr_next)}</button>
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

    const drugSelect = document.getElementById("adrDrug");
    if (drugSelect) drugSelect.addEventListener("change", () => document.getElementById("adrDrugOtherWrap")?.classList.toggle("hidden", drugSelect.value !== "__other__"));

    root.querySelectorAll("[data-adr-jump]").forEach((btn) => btn.addEventListener("click", () => {
      const target = Number(btn.getAttribute("data-adr-jump"));
      if (target > adrWizardState.maxStep) return;
      saveCurrentFields();
      adrWizardState.error = "";
      adrWizardState.step = target;
      renderAdrWizardStep();
    }));

    document.getElementById("adrPrevBtn")?.addEventListener("click", () => {
      saveCurrentFields();
      adrWizardState.error = "";
      adrWizardState.step = Math.max(1, s - 1);
      renderAdrWizardStep();
    });

    document.getElementById("adrStepForm").addEventListener("submit", (e) => {
      e.preventDefault();
      saveCurrentFields();
      const dd = adrWizardState.data;
      if (s === 1 && (!dd.reporter_first || !dd.reporter_last || !dd.reporter_mobile)) {
        adrWizardState.error = "نام، نام خانوادگی و شماره تماس گزارشگر را وارد کنید.";
        renderAdrWizardStep(); return;
      }
      if (s === 2 && (!dd.patient_age || Number(dd.patient_age) < 0 || Number(dd.patient_age) > 125)) {
        adrWizardState.error = "سن معتبر بیمار را وارد کنید.";
        renderAdrWizardStep(); return;
      }
      if (s === 3 && (!dd.drug_name || (dd.drug_name === "__other__" && !dd.drug_other))) {
        adrWizardState.error = "نام داروی مشکوک را انتخاب یا وارد کنید.";
        renderAdrWizardStep(); return;
      }
      if (s === 4) {
        const fail = validateAdrAllSteps(dd);
        if (fail) {
          adrWizardState.step = fail.step;
          adrWizardState.error = fail.msg;
          renderAdrWizardStep();
          return;
        }
        adrWizardState.error = "";
        adrWizardState.submitted = true;
        renderAdrWizardStep();
        return;
      }
      adrWizardState.error = "";
      adrWizardState.step = s + 1;
      adrWizardState.maxStep = Math.max(adrWizardState.maxStep, adrWizardState.step);
      renderAdrWizardStep();
    });
  }

  /* ============================================================
     11. Product Modal with Complete ARIA Tabs + Partner Modal
     ============================================================ */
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
    document.getElementById("modalProductName").textContent = p.name;
    document.getElementById("modalGenericSubtitle").textContent = `${f.generic_name !== MISSING_RAW ? f.generic_name + " — " : ""}${f.active_ingredient}`;
    document.getElementById("modalCategoryBadge").textContent = f.therapeutic_area;

    const fb = fallbackSvg(p.name);
    const modalImg = document.getElementById("modalImage");
    modalImg.src = safeImgSrc(p.featured_image, fb);
    modalImg.alt = `تصویر داروی ${p.name}`;
    modalImg.onerror = () => { modalImg.onerror = null; modalImg.src = fb; };

    document.getElementById("modalSummary").textContent = p.summary || "";
    document.getElementById("modalQuickForm").textContent = f.dosage_form === MISSING_RAW ? MISSING_PUBLIC : f.dosage_form;
    document.getElementById("modalQuickDose").innerHTML = renderDoseChips(f.dosage);

    const specsRows = [
      [T.lbl_generic, f.generic_name === MISSING_RAW ? MISSING_PUBLIC : f.generic_name],
      [T.lbl_active, f.active_ingredient === MISSING_RAW ? MISSING_PUBLIC : f.active_ingredient],
      [T.lbl_area, f.therapeutic_area],
      [T.lbl_class, p.drug_class || "—"],
      [T.lbl_form, f.dosage_form === MISSING_RAW ? MISSING_PUBLIC : f.dosage_form]
    ];
    const doseHtml = renderDoseChips(f.dosage);
    document.getElementById("modalSpecsTable").innerHTML =
      specsRows.map(([k, v]) => {
        const isLatinVal = k === T.lbl_active && /^[A-Za-z]/.test(String(v));
        return `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(k)}</th><td class="px-4 py-3 text-[#0F172A] font-medium ${isLatinVal ? "font-latin" : ""}">${esc(v)}</td></tr>`;
      }).join("") +
      `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(T.lbl_dose)}</th><td class="px-4 py-3"><div class="flex flex-wrap gap-1.5">${doseHtml}</div></td></tr>`;

    document.getElementById("modalClinicalText").textContent = p.summary || "";
    const highAlertBox = document.getElementById("modalSafetyHighAlert");
    if (HIGH_ALERT_SLUGS.has(p.slug)) {
      highAlertBox.textContent = "توجه: این فرآورده نیازمند پایش دقیق پزشک و استناد به بروشور رسمی تجویز، منع مصرف و تداخلات دارویی است.";
      highAlertBox.classList.remove("hidden");
    } else {
      highAlertBox.classList.add("hidden");
    }

    document.getElementById("modalLiveUrl").href = safeUrl(p.url);
    document.getElementById("inquiryProductField").value = p.name;
    els.inquiryFeedback.textContent = "";
    els.inquiryFeedback.classList.add("hidden");

    setMetaDescription(`${p.name} (${f.active_ingredient}) — ${f.dosage_form} | دارو درمان پارس`);
    setPageTitle(p.name);
    switchModalTab("overview");
    els.productModal.classList.remove("hidden");
    onModalOpen(els.productModal);
  }

  function closeProductModal(updateHistory = true) {
    els.productModal.classList.add("hidden");
    syncBodyLockAndRestore();
    if (updateHistory && location.hash.startsWith("#/products/")) {
      history.replaceState(null, "", "#products-archive");
      setMetaDescription(META.home_meta_description);
    }
  }

  function openPartnerModal(preselectType) {
    els.partnerFeedback.textContent = "";
    els.partnerFeedback.classList.add("hidden");
    const typeSelect = document.getElementById("partType");
    if (typeSelect && typeof preselectType === "string" && ["distribution", "cmo", "export"].includes(preselectType)) {
      typeSelect.value = preselectType;
    }
    setPageTitle(T.part_modal_title);
    els.partnerModal.classList.remove("hidden");
    onModalOpen(els.partnerModal);
  }

  function closePartnerModal(updateHistory = true) {
    els.partnerModal.classList.add("hidden");
    syncBodyLockAndRestore();
    if (updateHistory && location.hash === "#/page/partner") {
      history.replaceState(null, "", "#partnership");
    }
  }

  /* Hardened Hash Router — Closes ALL open modals first (P1-1 & P1-12) */
  function handleHashRoute() {
    const raw = location.hash || "";
    closeAllModals();
    if (!raw.startsWith("#/")) {
      hideGalleryRouteView();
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
    } else if (section === "page" && slug === "partner") {
      openPartnerModal(history.state?.type);
    } else if (section === "page" && slug === "contact") {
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

  function initStaticContent() {
    document.title = T.page_title;
    els.headerSearchBtn.setAttribute("data-tooltip", T.tip_search);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (T[key] && typeof T[key] === "string") el.textContent = T[key];
    });
    els.search.placeholder = T.search_placeholder;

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
  }

  /* ============================================================
     12. Event Wiring (Focus Trap, Escape, Arrow Keys on Tabs)
     ============================================================ */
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
  els.loadMoreBtn.addEventListener("click", () => { visibleLimit += PAGE_SIZE; applyFilters(); });
  els.resetBtn.addEventListener("click", () => {
    els.search.value = "";
    els.filterArea.value = "";
    els.filterActive.value = "";
    els.filterForm.value = "";
    els.filterDose.value = "";
    visibleLimit = PAGE_SIZE;
    applyFilters();
  });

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
  els.headerPartnerCta.addEventListener("click", () => {
    history.pushState({ modal: "partner" }, "", "#/page/partner");
    openPartnerModal();
  });
  document.querySelectorAll(".open-partner-modal").forEach((btn) => btn.addEventListener("click", () => {
    history.pushState({ modal: "partner" }, "", "#/page/partner");
    openPartnerModal();
  }));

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
      // RTL: ArrowLeft moves forward, ArrowRight moves backward
      let target = -1;
      if (e.key === "ArrowLeft") target = (idx + 1) % tabBtns.length;
      else if (e.key === "ArrowRight") target = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = tabBtns.length - 1;
      if (target >= 0) {
        e.preventDefault();
        switchModalTab(tabBtns[target].getAttribute("data-tab"), true);
      }
    });
  });

  els.modalJumpInquiry.addEventListener("click", () => switchModalTab("inquiry", true));
  els.modalRequestLeafletBtn?.addEventListener("click", () => {
    switchModalTab("inquiry", true);
    const msg = document.getElementById("inqMsg");
    if (msg && !msg.value && lastActiveProduct) {
      msg.value = `لطفاً برگه راهنمای رسمی داروی «${lastActiveProduct.name}» را ارسال کنید.`;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMegaMenus();
      closeMobileMenu();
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
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  els.scientificForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.inquiryFeedback.textContent = T.form_not_sent_demo;
    els.inquiryFeedback.classList.remove("hidden");
  });

  els.partnerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.partnerFeedback.textContent = T.form_not_sent_demo;
    els.partnerFeedback.classList.remove("hidden");
  });

  ["modalSafetyAdrLink", "modalFooterAdrLink"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const prodName = lastActiveProduct ? lastActiveProduct.name : "";
      history.pushState({ modal: "adr", preselect: prodName }, "", "#/page/adr");
      closeProductModal(false);
      openAdrWizard(prodName);
    });
  });

  bindAnchorLinks(document);
  bindMobileMenuLinks();
  window.addEventListener("hashchange", handleHashRoute);

  setMetaDescription(META.home_meta_description || "");
  initStaticContent();
  initReadingProgressBar();
  initHeroCanvas();
  handleHashRoute();
})();
