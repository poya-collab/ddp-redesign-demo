/* Darou Darman Pars (DDP) — Interactive Redesign Demo Engine */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const MISSING_LABEL = "نیازمند تأیید علمی";
  const FEATURED_SLUGS = ["ریگارو", "کورنو", "رسمیرا", "کیدیزول"];

  const I18N = {
    fa: {
      page_title: "شرکت داروسازی دارو درمان پارس (DDP) | دموی بازطراحی وب‌سایت",
      top_group: "زیرمجموعه گروه دارویی اوین (Avin Darou Group)",
      top_whatsapp: "واتساپ علمی",
      top_adr: "گزارش عوارض جانبی",
      brand_name: "دارو درمان پارس",
      nav_about: "درباره ما",
      nav_products: "محصولات",
      nav_areas: "حوزه‌های درمانی",
      nav_quality: "کیفیت و R&D",
      nav_resources: "منابع پزشکی",
      nav_partnership: "همکاری تجاری",
      nav_news: "اخبار و تماس",
      nav_cta: "درخواست همکاری",
      hero_badge: "نسخه دموی بازطراحی — متصل به داده‌های زنده ۳۸ محصول واقعی",
      hero_title: "تولید داروهای تخصصی شیمیایی و گیاهی با تکیه بر علم، کیفیت و شفافیت دارویی",
      hero_lead:
        "شرکت داروسازی دارو درمان پارس (DDP)، زیرمجموعه گروه دارویی اوین، سبدی متمرکز از داروهای قلبی-عروقی، ضد دیابت، گوارشی، مغز و اعصاب و بیماری‌های نادر را با رویکرد مستندسازی علمی و پایش ایمنی دارو عرضه می‌کند.",
      hero_cta_primary: "جست‌وجو در سبد ۳۸ محصول",
      hero_cta_secondary: "درخواست همکاری تجاری",
      hero_point_1: "ساختار استاندارد ACF آماده انتقال به وردپرس",
      hero_point_2: "دسترسی مستقیم به سامانه فارماکوویژیلنس",
      path_hcp_title: "پزشک و داروساز",
      path_hcp_desc: "جست‌وجوی تخصصی بر اساس ماده مؤثره، شکل دارویی، دوز و دسترسی به منابع علمی و فرم اطلاعات پزشکی.",
      path_patient_title: "بیمار و عموم",
      path_patient_desc: "مطالعه بروشور و توصیه‌های دارویی، و ثبت محرمانه گزارش عوارض جانبی دارو (فارماکوویژیلنس).",
      path_partner_title: "شریک تجاری و پخش",
      path_partner_desc: "فرصت‌های توزیع سراسری، تولید قراردادی، صادرات و ثبت درخواست مستقیم همکاری B2B.",
      glance_title: "شاخص‌های کلیدی سبد دارویی DDP",
      glance_note: "تمامی اعداد این بخش به‌صورت پویا از فایل داده واقعی محصولات (products_ddp.json) محاسبه می‌شوند.",
      stat_products: "محصول دارویی فعال",
      stat_products_sub: "استخراج‌شده از سایت اصلی",
      stat_areas: "حوزه درمانی متمایز",
      stat_areas_sub: "قلب، دیابت، گوارش، اعصاب و…",
      stat_forms: "شکل دارویی متنوع",
      stat_forms_sub: "قرص، کپسول، شربت، سوسپانسیون",
      stat_review: "نیازمند تأیید علمی",
      stat_review_sub: "شفافیت کامل داده‌ها پیش از انتشار",
      featured_title: "محصولات منتخب",
      featured_all: "مشاهده همه ۳۸ محصول",
      areas_title: "حوزه‌های درمانی",
      areas_subtitle: "روی هر حوزه کلیک کنید تا آرشیو محصولات به‌صورت خودکار فیلتر شود.",
      archive_title: "آرشیو علمی محصولات DDP",
      archive_subtitle: "جست‌وجوی زنده بر اساس نام برند و نام ژنریک همراه با ۴ فیلتر ترکیبی — بدون قیمت، سبد خرید یا امتیازدهی فروشگاهی.",
      filter_review_only: "فقط نیازمند تأیید علمی",
      filter_reset: "پاک کردن فیلترها",
      search_placeholder: "جست‌وجو بر اساس نام برند، نام ژنریک یا ماده مؤثره (مثال: ریگارو، Rimegepant، تلمیسارتان)...",
      filter_area: "حوزه درمانی",
      filter_active: "ماده مؤثره",
      filter_form: "شکل دارویی",
      filter_dose: "دوز",
      all_option: "همه موارد",
      archive_rx_note: "اطلاعات این بخش صرفاً جهت اطلاع‌رسانی علمی و حرفه‌ای است.",
      empty_title: "محصولی با این ترکیب فیلتر پیدا نشد.",
      empty_sub: "فیلترها یا عبارت جست‌وجو را تغییر دهید.",
      why_title: "چرا دارو درمان پارس؟",
      why_sub: "تمرکز بر داروهای با ارزش درمانی بالا، ساختار شفاف داده دارویی و تکیه بر ظرفیت‌های صنعتی گروه دارویی اوین.",
      why_1_t: "پشتوانه گروه دارویی اوین",
      why_1_d: "هم‌افزایی شبکه علمی، زنجیره تأمین و استانداردهای تولیدی در چارچوب یک گروه دارویی معتبر.",
      why_2_t: "سبد درمانی هدفمند",
      why_2_d: "پوشش حوزه‌های کلیدی شامل قلب و عروق، دیابت، گوارش، مغز و اعصاب و بیماری‌های نادر.",
      why_3_t: "مستندسازی علمی شفاف",
      why_3_d: "نمایش دقیق نام ژنریک، ماده مؤثره، شکل دارویی و برچسب‌گذاری فیلدهای نیازمند بازبینی علمی.",
      why_4_t: "تعهد به ایمنی بیمار",
      why_4_d: "مسیر شفاف و دائمی ثبت گزارش عوارض جانبی (فارماکوویژیلنس) در تمام صفحات محصول.",
      rd_title: "کیفیت، کنترل فرآیند و تحقیق و توسعه",
      rd_desc: "تمرکز تیم‌های R&D و کنترل کیفیت DDP بر فرمولاسیون‌های پیشرفته (قرص‌های دولایه، پیوسته‌رهش، بازشونده در دهان و سوسپانسیون‌های اختصاصی) و پایش دقیق کیفیت مواد اولیه تا محصول نهایی است.",
      rd_box1_t: "فرمولاسیون تخصصی",
      rd_box1_d: "توسعه ترکیبات دوگانه و اشکال دارویی مدرن برای افزایش پذیرش بیمار.",
      rd_box2_t: "کنترل کیفیت و مستندات",
      rd_box2_d: "یکپارچه‌سازی اطلاعات فنی، برگه راهنما و کنترل انطباق پیش از عرضه.",
      rd_step1: "قرص‌های روکش‌دار و دولایه",
      rd_step2: "قرص‌های پیوسته‌رهش و بازشونده در دهان",
      rd_step3: "سوسپانسیون‌های خوراکی و شربت‌های گیاهی",
      rd_step4: "پایش ایمنی پس از عرضه (PV)",
      res_title: "منابع پزشکی و ایمنی دارو",
      res_1_tag: "محتوای آموزشی",
      res_1_t: "توصیه‌های پزشکی و مقالات علمی",
      res_1_d: "مطالب علمی مرتبط با دیابت، سلامت قلب، کلیه و مدیریت صحیح درمان دارویی.",
      res_2_tag: "پایگاه داده دارو",
      res_2_t: "مشخصات فنی و بروشور محصولات",
      res_2_d: "مشاهده فرم‌ها، دوزها، ماده مؤثره و لینک مستقیم صفحات فعلی هر دارو.",
      res_3_tag: "ایمنی دارو / PV",
      res_3_t: "گزارش عوارض جانبی (فارماکوویژیلنس)",
      res_3_d: "فرم رسمی و محرمانه ثبت عوارض ناخواسته دارویی ویژه پزشکان، داروسازان و بیماران.",
      part_title: "فرصت‌های همکاری تجاری",
      part_btn: "ثبت درخواست همکاری",
      part_1_t: "شبکه پخش و توزیع",
      part_1_d: "همکاری با شرکت‌های پخش سراسری و استانی برای دسترسی پایدار به سبد داروهای تخصصی DDP.",
      part_2_t: "تولید قراردادی و انتقال فناوری",
      part_2_d: "مشارکت در توسعه و تولید اشکال دارویی نوین با استانداردهای کنترل کیفیت یکپارچه.",
      part_3_t: "بازارهای منطقه‌ای و صادرات",
      part_3_d: "توسعه حضور بین‌المللی و آماده‌سازی پرونده‌های رگولاتوری جهت صادرات به بازارهای هدف.",
      news_title: "اخبار و رویدادهای علمی",
      news_1_tag: "رویداد علمی",
      news_1_t: "حضور شرکت دارو درمان پارس در بیست‌وپنجمین کنگره تازه‌های قلب و عروق",
      news_1_d: "ارائه تازه‌ترین دستاوردهای سبد قلبی-عروقی DDP و تعامل علمی با متخصصان قلب و عروق کشور.",
      news_2_tag: "مقاله پزشکی",
      news_2_t: "دیابت نوع ۲ و نارسایی کلیه: رابطه‌ای پنهان اما خطرناک",
      news_2_d: "مروری بر اهمیت تشخیص زودهنگام و راهکارهای نوین محافظت از کلیه و قلب در بیماران مبتلا به دیابت نوع ۲.",
      news_read: "مشاهده گزارش در سایت اصلی ←",
      cta_title: "نیاز به اطلاعات علمی یا مذاکره همکاری تجاری دارید؟",
      cta_sub: "تیم‌های علمی و توسعه کسب‌وکار دارو درمان پارس از طریق تماس مستقیم، واتساپ یا فرم درخواست آنلاین پاسخگو هستند.",
      cta_partner: "ارسال درخواست همکاری",
      cta_whatsapp: "گفت‌وگو در واتساپ",
      footer_about: "تولیدکننده داروهای تخصصی شیمیایی و گیاهی، زیرمجموعه گروه دارویی اوین. این صفحه دموی بازطراحی است و با تگ noindex از ایندکس موتورهای جست‌وجو محافظت می‌شود.",
      footer_links: "دسترسی سریع",
      footer_contact: "تماس یکپارچه",
      footer_wa: "واتساپ مستقیم",
      footer_safety: "ایمنی دارو",
      footer_safety_desc: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را به‌صورت محرمانه ثبت نمایید.",
      copyright: "© ۱۴۰۵ تمامی حقوق محفوظ است — شرکت داروسازی دارو درمان پارس (DDP)",
      tab_overview: "نمای کلی",
      tab_specs: "مشخصات فنی",
      tab_clinical: "اطلاعات بالینی",
      tab_safety: "اطلاعات ایمنی",
      tab_downloads: "دانلودها",
      tab_inquiry: "درخواست اطلاعات علمی",
      lbl_generic: "نام ژنریک",
      lbl_active: "ماده مؤثره",
      lbl_area: "حوزه درمانی",
      lbl_form: "شکل دارویی",
      lbl_dose: "دوز",
      lbl_class: "دسته دارویی",
      lbl_status: "وضعیت داده علمی",
      status_verified: "موجود در متن فعلی سایت",
      status_needs_review: "نیازمند تأیید علمی",
      view_details: "مشاهده جزئیات",
      clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
      clinical_disclaimer: "این بخش جهت نمایش ساختار قالب جدید محصول (single-product.php) آماده شده است. در فاز پیاده‌سازی وردپرس، اندیکاسیون‌ها، مکانیسم اثر و موارد منع مصرف به‌صورت فیلدهای اختصاصی ACF و پس از تأیید علمی واحد پزشکی بارگذاری می‌شوند.",
      safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
      safety_body: "مصرف این دارو صرفاً مطابق دستور پزشک معالج توصیه می‌شود. در صورت بروز هرگونه عارضه جانبی ناخواسته، تداخل دارویی مشکوک یا مصرف بیش‌ازحد، بلافاصله با پزشک یا داروساز مشورت کنید و گزارش خود را از طریق سامانه رسمی گزارش عوارض جانبی شرکت دارو درمان پارس ثبت نمایید.",
      safety_btn: "ثبت گزارش عوارض جانبی این محصول",
      dl_live_t: "صفحه فعلی محصول در ddp-group.com",
      dl_live_d: "مشاهده صفحه اصلی و فایل بروشور فعلی (در صورت وجود)",
      dl_open: "باز کردن ↗",
      dl_leaflet_t: "برگه راهنمای بیمار / مونوگراف علمی (PDF)",
      dl_leaflet_d: "آماده اتصال به فیلد پیوست ACF در مرحله پیاده‌سازی قالب وردپرس",
      form_name: "نام و نام خانوادگی",
      form_role: "سمت / حرفه",
      role_physician: "پزشک",
      role_pharmacist: "داروساز",
      role_researcher: "پژوهشگر",
      role_partner: "شریک تجاری / پخش",
      form_contact: "ایمیل یا شماره تماس",
      form_product: "محصول مورد نظر",
      form_message: "شرح درخواست علمی",
      form_submit: "ثبت درخواست (پیش‌نمایش دمو)",
      modal_footer_adr: "گزارش عوارض جانبی این دارو",
      modal_footer_inquiry: "درخواست اطلاعات علمی",
      part_modal_title: "درخواست همکاری تجاری (B2B)",
      part_org: "نام سازمان / شرکت",
      part_type: "نوع همکاری",
      part_msg: "توضیحات",
      form_sent_demo: "درخواست شما در حالت پیش‌نمایش ثبت شد (بدون ارسال به سرور).",
      products_unit: "محصول",
      showing_label: (shown, total) => `نمایش ${shown} از ${total} محصول`
    },
    en: {
      page_title: "Darou Darman Pars (DDP) | Redesign Interactive Demo",
      top_group: "Subsidiary of Avin Darou Group",
      top_whatsapp: "Scientific WhatsApp",
      top_adr: "Report Adverse Event",
      brand_name: "Darou Darman Pars",
      nav_about: "About DDP",
      nav_products: "Products",
      nav_areas: "Therapeutic Areas",
      nav_quality: "Quality & R&D",
      nav_resources: "Medical Resources",
      nav_partnership: "Partnerships",
      nav_news: "News & Contact",
      nav_cta: "Partner Inquiry",
      hero_badge: "Redesign Prototype — Connected to 38 Real DDP Products",
      hero_title: "Specialty Pharmaceutical & Herbal Formulations Built on Science, Quality & Transparency",
      hero_lead:
        "Darou Darman Pars (DDP), part of Avin Darou Group, delivers a focused portfolio across cardiovascular, diabetes, GI, CNS, and rare metabolic disorders with structured scientific documentation and active pharmacovigilance.",
      hero_cta_primary: "Explore 38 Products",
      hero_cta_secondary: "Partner Inquiry",
      hero_point_1: "WordPress ACF-ready structured schema",
      hero_point_2: "Direct pharmacovigilance reporting pathway",
      path_hcp_title: "Physicians & Pharmacists",
      path_hcp_desc: "Search by active ingredient, dosage form, and strength with direct access to scientific inquiry tools.",
      path_patient_title: "Patients & Public",
      path_patient_desc: "Access medical guidance and submit confidential adverse event reports (pharmacovigilance).",
      path_partner_title: "Business Partners",
      path_partner_desc: "Distribution networks, contract manufacturing, export readiness, and B2B inquiry submission.",
      glance_title: "DDP Portfolio at a Glance",
      glance_note: "All counters are dynamically computed from the real portfolio dataset (products_ddp.json).",
      stat_products: "Active Products",
      stat_products_sub: "Extracted from live site",
      stat_areas: "Therapeutic Areas",
      stat_areas_sub: "CV, Diabetes, GI, CNS & more",
      stat_forms: "Dosage Forms",
      stat_forms_sub: "Tablets, Capsules, Syrups, Susp.",
      stat_review: "Pending Scientific Review",
      stat_review_sub: "Transparent pre-launch QA flags",
      featured_title: "Featured Products",
      featured_all: "View all 38 products",
      areas_title: "Therapeutic Areas",
      areas_subtitle: "Click any therapeutic area to filter the product archive automatically.",
      archive_title: "Scientific Product Archive",
      archive_subtitle: "Live brand & generic search with 4 compound filters — no prices, cart, or e-commerce ratings.",
      filter_review_only: "Pending scientific review only",
      filter_reset: "Reset filters",
      search_placeholder: "Search by brand, generic name, or active ingredient (e.g., Rimegepant, Telmisartan)...",
      filter_area: "Therapeutic Area",
      filter_active: "Active Ingredient",
      filter_form: "Dosage Form",
      filter_dose: "Dosage",
      all_option: "All",
      archive_rx_note: "Content is intended for scientific and professional reference only.",
      empty_title: "No products match the selected filters.",
      empty_sub: "Try clearing one or more filters or changing the search term.",
      why_title: "Why Darou Darman Pars?",
      why_sub: "Focused high-value therapies, transparent product specifications, and industrial backing from Avin Darou Group.",
      why_1_t: "Avin Darou Group Backing",
      why_1_d: "Integrated scientific network, supply chain reliability, and unified manufacturing governance.",
      why_2_t: "Targeted Therapeutic Focus",
      why_2_d: "Strong presence across cardiovascular, diabetes, gastroenterology, CNS, and rare metabolic care.",
      why_3_t: "Transparent Scientific Data",
      why_3_d: "Clear generic, INN, dosage form, and strength fields with explicit flags where medical review is needed.",
      why_4_t: "Commitment to Patient Safety",
      why_4_d: "Dedicated pharmacovigilance reporting link accessible across every product detail view.",
      rd_title: "Quality Assurance & R&D",
      rd_desc: "DDP's R&D and QA teams focus on differentiated formulations (bilayer, sustained-release, orally disintegrating tablets, and specialized oral suspensions) supported by strict release controls.",
      rd_box1_t: "Advanced Formulations",
      rd_box1_d: "Fixed-dose combinations and modern delivery forms designed to support patient adherence.",
      rd_box2_t: "Quality & Documentation",
      rd_box2_d: "Structured technical dossiers, leaflets, and regulatory compliance checks.",
      rd_step1: "Film-Coated & Bilayer Tablets",
      rd_step2: "Sustained-Release & ODT Tablets",
      rd_step3: "Oral Suspensions & Herbal Syrups",
      rd_step4: "Post-Marketing Safety Monitoring",
      res_title: "Medical Resources & Safety",
      res_1_tag: "Education",
      res_1_t: "Medical Articles & Guidance",
      res_1_d: "Clinical insights covering diabetes, cardiovascular care, kidney protection, and safe medication use.",
      res_2_tag: "Product Database",
      res_2_t: "Specifications & Leaflets",
      res_2_d: "Explore dosage forms, strengths, active ingredients, and live product pages.",
      res_3_tag: "Drug Safety / PV",
      res_3_t: "Adverse Event Reporting",
      res_3_d: "Official confidential reporting channel for healthcare professionals, pharmacists, and patients.",
      part_title: "Partnership Opportunities",
      part_btn: "Submit Partner Inquiry",
      part_1_t: "Distribution Network",
      part_1_d: "Nationwide and regional pharmaceutical distributors ensuring continuous product availability.",
      part_2_t: "Contract Manufacturing & Tech Transfer",
      part_2_d: "Joint formulation development and production under unified quality control systems.",
      part_3_t: "Regional Markets & Export",
      part_3_d: "Regulatory dossier preparation and commercial expansion into target export territories.",
      news_title: "News & Scientific Events",
      news_1_tag: "Scientific Event",
      news_1_t: "DDP at the 25th Cardiovascular Updates Congress",
      news_1_d: "Presenting cardiovascular portfolio updates and scientific dialogue with cardiology specialists.",
      news_2_tag: "Medical Article",
      news_2_t: "Type 2 Diabetes & Kidney Disease: A Hidden Link",
      news_2_d: "Reviewing early detection and modern cardiorenal protection strategies in Type 2 diabetes.",
      news_read: "Read on live site →",
      cta_title: "Need scientific documentation or B2B collaboration?",
      cta_sub: "Connect with DDP's medical information and business development teams via phone, WhatsApp, or online inquiry.",
      cta_partner: "Submit Partner Inquiry",
      cta_whatsapp: "Chat on WhatsApp",
      footer_about: "Specialty chemical and herbal pharmaceutical manufacturer, subsidiary of Avin Darou Group. Protected prototype using noindex, nofollow.",
      footer_links: "Quick Links",
      footer_contact: "Unified Contact",
      footer_wa: "Direct WhatsApp",
      footer_safety: "Drug Safety",
      footer_safety_desc: "Report any suspected adverse drug reaction confidentially via the official PV form.",
      copyright: "© 2026–2027 Darou Darman Pars Pharmaceutical Co. (DDP). All rights reserved.",
      tab_overview: "Overview",
      tab_specs: "Specifications",
      tab_clinical: "Clinical Info",
      tab_safety: "Safety Info",
      tab_downloads: "Downloads",
      tab_inquiry: "Scientific Inquiry",
      lbl_generic: "Generic Name",
      lbl_active: "Active Ingredient",
      lbl_area: "Therapeutic Area",
      lbl_form: "Dosage Form",
      lbl_dose: "Dosage",
      lbl_class: "Drug Class",
      lbl_status: "Scientific Data Status",
      status_verified: "Extracted from live site text",
      status_needs_review: "Pending Scientific Review",
      view_details: "View Details",
      clinical_heading: "Scientific Summary & Drug Class",
      clinical_disclaimer: "This preview demonstrates the new WordPress single-product.php layout. Full indications, mechanism of action, and contraindications will be populated via structured ACF fields after medical review.",
      safety_heading: "Safety Information & Pharmacovigilance",
      safety_body: "Use this medication strictly as prescribed by a qualified physician. In the event of any suspected adverse reaction, drug interaction, or overdose, consult a physician or pharmacist immediately and report it via DDP's official pharmacovigilance portal.",
      safety_btn: "Report Adverse Event for This Product",
      dl_live_t: "Current live page on ddp-group.com",
      dl_live_d: "Open the original product page and existing leaflet (if available)",
      dl_open: "Open ↗",
      dl_leaflet_t: "Patient Leaflet / Scientific Monograph (PDF)",
      dl_leaflet_d: "Ready to bind to an ACF File field during WordPress theme integration",
      form_name: "Full Name",
      form_role: "Role / Profession",
      role_physician: "Physician",
      role_pharmacist: "Pharmacist",
      role_researcher: "Researcher",
      role_partner: "Business Partner / Distributor",
      form_contact: "Email or Phone",
      form_product: "Product",
      form_message: "Inquiry Details",
      form_submit: "Submit Inquiry (Demo Preview)",
      modal_footer_adr: "Report Adverse Event",
      modal_footer_inquiry: "Request Scientific Info",
      part_modal_title: "B2B Partnership Inquiry",
      part_org: "Organization / Company",
      part_type: "Collaboration Type",
      part_msg: "Message",
      form_sent_demo: "Demo inquiry recorded locally (no backend request sent).",
      products_unit: "products",
      showing_label: (shown, total) => `Showing ${shown} of ${total} products`
    }
  };

  let currentLang = "fa";
  let lastActiveProduct = null;

  const els = {
    search: document.getElementById("productSearch"),
    filterArea: document.getElementById("filterArea"),
    filterActive: document.getElementById("filterActive"),
    filterForm: document.getElementById("filterForm"),
    filterDose: document.getElementById("filterDose"),
    filterReviewOnly: document.getElementById("filterReviewOnly"),
    resetBtn: document.getElementById("resetFiltersBtn"),
    resultsCount: document.getElementById("resultsCount"),
    grid: document.getElementById("productsGrid"),
    featuredGrid: document.getElementById("featuredProductsGrid"),
    areasGrid: document.getElementById("therapeuticAreasGrid"),
    emptyState: document.getElementById("emptyState"),
    langToggle: document.getElementById("langToggle"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileMenu: document.getElementById("mobileMenu"),
    headerSearchBtn: document.getElementById("headerSearchBtn"),
    headerPartnerCta: document.getElementById("headerPartnerCta"),
    productModal: document.getElementById("productModal"),
    closeProductModal: document.getElementById("closeProductModal"),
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

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function splitMulti(val) {
    return String(val || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function fallbackSvgDataUri(name) {
    const safe = escapeHtml((name || "DDP").slice(0, 14));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#F4F7FA"/><circle cx="160" cy="108" r="34" fill="#E6F0FF"/><path d="M148 108h24M160 96v24" stroke="#0052CC" stroke-width="4" stroke-linecap="round"/><text x="160" y="168" font-family="Inter,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#0A2540">${safe}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function computeStats() {
    const areaSet = new Set();
    const formSet = new Set();
    let reviewCount = 0;

    PRODUCTS.forEach((p) => {
      splitMulti(p.acf_fields.therapeutic_area).forEach((a) => areaSet.add(a));
      String(p.acf_fields.dosage_form || "")
        .split("/")
        .map((s) => s.trim())
        .filter((s) => s && s !== MISSING_LABEL)
        .forEach((f) => formSet.add(f));
      if (p.needs_scientific_review) reviewCount += 1;
    });

    document.getElementById("statTotalProducts").textContent = PRODUCTS.length;
    document.getElementById("statTherapeuticAreas").textContent = areaSet.size;
    document.getElementById("statDosageForms").textContent = formSet.size;
    document.getElementById("statReviewCount").textContent = reviewCount;
  }

  function populateSelect(selectEl, values, prevValue) {
    const sorted = Array.from(values).sort((a, b) => a.localeCompare(b, "fa"));
    selectEl.innerHTML =
      `<option value="">${escapeHtml(t("all_option"))}</option>` +
      sorted.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
    if (prevValue && sorted.includes(prevValue)) {
      selectEl.value = prevValue;
    }
  }

  function buildFilters() {
    const areas = new Set();
    const actives = new Set();
    const forms = new Set();
    const doses = new Set();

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
    const isLatinActive = /^[A-Za-z]/.test(f.active_ingredient || "");
    const activeCls = isLatinActive ? "font-latin" : "";
    const reviewBadge = p.needs_scientific_review
      ? `<span class="badge-review" title="${escapeHtml((p.missing_fields || []).join("، "))}">
          <span class="w-1.5 h-1.5 rounded-full bg-[#B45309]"></span>
          ${escapeHtml(t("status_needs_review"))}
        </span>`
      : "";

    const safeImg = p.featured_image || fallbackSvgDataUri(p.name);
    const doseDisplay = f.dosage === MISSING_LABEL ? `<span class="text-[#B45309] font-semibold">${escapeHtml(f.dosage)}</span>` : escapeHtml(f.dosage);

    return `
      <article class="ddp-card ddp-card-interactive overflow-hidden flex flex-col" data-product-id="${p.id}" tabindex="0" role="button" aria-label="${escapeHtml(p.name)}">
        <div class="product-thumb relative">
          <img src="${escapeHtml(safeImg)}" alt="${escapeHtml(p.name)}" loading="lazy" data-fallback="${escapeHtml(fallbackSvgDataUri(p.name))}" />
          ${p.needs_scientific_review ? `<div class="absolute top-2.5 end-2.5">${reviewBadge}</div>` : ""}
        </div>
        <div class="p-4 flex flex-col flex-1">
          <div class="text-[11px] font-semibold text-[#0052CC] mb-1 truncate">${escapeHtml(f.therapeutic_area)}</div>
          <h3 class="font-bold text-base text-[#0A2540]">${escapeHtml(p.name)}</h3>
          <p class="text-xs text-[#475569] mt-0.5 truncate ${activeCls}">${escapeHtml(f.active_ingredient)}</p>
          <div class="mt-3 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <span class="block text-[#64748B]">${escapeHtml(t("lbl_form"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${escapeHtml(f.dosage_form)}</span>
            </div>
            <div>
              <span class="block text-[#64748B]">${escapeHtml(t("lbl_dose"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${doseDisplay}</span>
            </div>
          </div>
          <div class="mt-3 pt-2 flex items-center justify-between text-xs font-semibold text-[#0052CC]">
            <span>${escapeHtml(t("view_details"))}</span>
            <svg class="w-3.5 h-3.5 rtl:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>
      </article>
    `;
  }

  function attachImageFallbacks(root) {
    root.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        img.src = img.getAttribute("data-fallback");
      });
    });
  }

  function attachProductClicks(root) {
    root.querySelectorAll("[data-product-id]").forEach((card) => {
      const open = () => {
        const id = Number(card.getAttribute("data-product-id"));
        const prod = PRODUCTS.find((x) => x.id === id);
        if (prod) openProductModal(prod);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderFeatured() {
    const featured = FEATURED_SLUGS
      .map((s) => PRODUCTS.find((p) => p.slug === s || p.name.includes(s)))
      .filter(Boolean);
    const list = featured.length === 4 ? featured : PRODUCTS.slice(0, 4);
    els.featuredGrid.innerHTML = list.map(createProductCard).join("");
    attachImageFallbacks(els.featuredGrid);
    attachProductClicks(els.featuredGrid);
  }

  function renderTherapeuticAreas() {
    const counts = new Map();
    PRODUCTS.forEach((p) => {
      splitMulti(p.acf_fields.therapeutic_area).forEach((area) => {
        counts.set(area, (counts.get(area) || 0) + 1);
      });
    });

    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    els.areasGrid.innerHTML = sorted
      .map(
        ([area, count]) => `
        <button type="button" class="ddp-card ddp-card-interactive p-4 text-start group" data-select-area="${escapeHtml(area)}">
          <div class="font-latin text-2xl font-extrabold text-[#0052CC] group-hover:text-[#0A2540] transition-colors">${count}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1 leading-snug">${escapeHtml(area)}</div>
          <div class="text-[11px] text-[#64748B] mt-1">${count} ${escapeHtml(t("products_unit"))}</div>
        </button>`
      )
      .join("");

    els.areasGrid.querySelectorAll("[data-select-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const area = btn.getAttribute("data-select-area");
        els.filterArea.value = area;
        applyFilters();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function applyFilters() {
    const q = (els.search.value || "").trim().toLowerCase();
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
      if (q) {
        const hay = [
          p.name,
          p.slug,
          f.generic_name,
          f.active_ingredient,
          f.therapeutic_area,
          f.dosage_form,
          f.dosage,
          p.drug_class || ""
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    els.resultsCount.textContent = I18N[currentLang].showing_label(filtered.length, PRODUCTS.length);
    if (filtered.length === 0) {
      els.grid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
    } else {
      els.emptyState.classList.add("hidden");
      els.grid.innerHTML = filtered.map(createProductCard).join("");
      attachImageFallbacks(els.grid);
      attachProductClicks(els.grid);
    }
  }

  function switchModalTab(tabKey) {
    els.productModal.querySelectorAll(".ddp-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabKey);
    });
    els.productModal.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabKey}`);
    });
  }

  function openProductModal(p) {
    lastActiveProduct = p;
    const f = p.acf_fields;
    document.getElementById("modalProductName").textContent = p.name;
    document.getElementById("modalGenericSubtitle").textContent =
      `${f.generic_name !== MISSING_LABEL ? f.generic_name + " — " : ""}${f.active_ingredient}`;
    document.getElementById("modalCategoryBadge").textContent = f.therapeutic_area;

    const revBadge = document.getElementById("modalReviewBadge");
    const revNote = document.getElementById("modalReviewNote");
    if (p.needs_scientific_review) {
      revBadge.textContent = t("status_needs_review");
      revBadge.classList.remove("hidden");
      revNote.textContent =
        currentLang === "fa"
          ? `فیلدهای «${(p.missing_fields || []).join("، ")}» در متن فعلی سایت موجود نبودند و تا زمان تأیید علمی واحد پزشکی با برچسب «نیازمند تأیید علمی» نمایش داده می‌شوند.`
          : `Missing fields (${(p.missing_fields || []).join(", ")}) were not found in live source text and are flagged for medical team verification.`;
      revNote.classList.remove("hidden");
    } else {
      revBadge.classList.add("hidden");
      revNote.classList.add("hidden");
    }

    const modalImg = document.getElementById("modalImage");
    modalImg.src = p.featured_image || fallbackSvgDataUri(p.name);
    modalImg.alt = p.name;
    modalImg.setAttribute("data-fallback", fallbackSvgDataUri(p.name));
    modalImg.onerror = () => {
      modalImg.onerror = null;
      modalImg.src = fallbackSvgDataUri(p.name);
    };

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
    document.getElementById("modalSpecsTable").innerHTML = specsRows
      .map(([k, v]) => {
        const highlight = v === MISSING_LABEL || v === t("status_needs_review");
        return `
          <tr>
            <th class="w-40 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${escapeHtml(k)}</th>
            <td class="px-4 py-3 ${highlight ? "text-[#B45309] font-bold bg-[#FFFBEB]/60" : "text-[#0F172A] font-medium"}">${escapeHtml(v)}</td>
          </tr>`;
      })
      .join("");

    document.getElementById("modalClinicalText").textContent = p.summary || "";
    document.getElementById("modalLiveUrl").href = p.url || "https://ddp-group.com/";
    document.getElementById("inquiryProductField").value = p.name;
    els.inquiryFeedback.textContent = "";

    switchModalTab("overview");
    els.productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    els.productModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openPartnerModal() {
    els.partnerFeedback.textContent = "";
    els.partnerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closePartnerModal() {
    els.partnerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fa";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
    document.title = t("page_title");
    els.langToggle.textContent = currentLang === "fa" ? "EN" : "FA";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] && typeof I18N[currentLang][key] === "string") {
        el.textContent = I18N[currentLang][key];
      }
    });

    els.search.placeholder = t("search_placeholder");
    buildFilters();
    renderTherapeuticAreas();
    renderFeatured();
    applyFilters();

    if (!els.productModal.classList.contains("hidden") && lastActiveProduct) {
      openProductModal(lastActiveProduct);
    }
  }

  // Event Bindings
  els.search.addEventListener("input", applyFilters);
  els.filterArea.addEventListener("change", applyFilters);
  els.filterActive.addEventListener("change", applyFilters);
  els.filterForm.addEventListener("change", applyFilters);
  els.filterDose.addEventListener("change", applyFilters);
  els.filterReviewOnly.addEventListener("change", applyFilters);

  els.resetBtn.addEventListener("click", () => {
    els.search.value = "";
    els.filterArea.value = "";
    els.filterActive.value = "";
    els.filterForm.value = "";
    els.filterDose.value = "";
    els.filterReviewOnly.checked = false;
    applyFilters();
  });

  els.langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "fa" ? "en" : "fa");
  });

  els.mobileMenuBtn.addEventListener("click", () => {
    els.mobileMenu.classList.toggle("hidden");
  });

  els.mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => els.mobileMenu.classList.add("hidden"));
  });

  els.headerSearchBtn.addEventListener("click", () => {
    document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => els.search.focus(), 380);
  });

  els.headerPartnerCta.addEventListener("click", openPartnerModal);
  document.querySelectorAll(".open-partner-modal").forEach((btn) => btn.addEventListener("click", openPartnerModal));

  els.closeProductModal.addEventListener("click", closeProductModal);
  els.closePartnerModal.addEventListener("click", closePartnerModal);

  els.productModal.addEventListener("click", (e) => {
    if (e.target === els.productModal) closeProductModal();
  });
  els.partnerModal.addEventListener("click", (e) => {
    if (e.target === els.partnerModal) closePartnerModal();
  });

  els.productModal.querySelectorAll(".ddp-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchModalTab(btn.getAttribute("data-tab")));
  });

  els.modalJumpInquiry.addEventListener("click", () => switchModalTab("inquiry"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.productModal.classList.contains("hidden")) closeProductModal();
      if (!els.partnerModal.classList.contains("hidden")) closePartnerModal();
    }
  });

  els.scientificForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.inquiryFeedback.textContent = t("form_sent_demo");
    els.scientificForm.reset();
    if (lastActiveProduct) {
      document.getElementById("inquiryProductField").value = lastActiveProduct.name;
    }
  });

  els.partnerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    els.partnerFeedback.textContent = t("form_sent_demo");
    els.partnerForm.reset();
  });

  // Initialize
  computeStats();
  applyLanguage("fa");
})();
