/* Darou Darman Pars (DDP) — Interactive Pharmaceutical Showcase
 * Hardened URL validation, normalized search, safe pushState routing,
 * accessible forms, mega menu, pagination, and honest EN preview toggle.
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

  const I18N = {
    fa: {
      page_title: "شرکت داروسازی دارو درمان پارس (DDP)",
      top_adr: "گزارش عوارض جانبی",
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
      hero_title: "تولید داروهای تخصصی شیمیایی و گیاهی با تکیه بر علم، کیفیت و شفافیت دارویی",
      hero_lead:
        "شرکت داروسازی دارو درمان پارس (DDP)، زیرمجموعه گروه دارویی اوین، سبدی متمرکز از داروهای قلبی-عروقی، ضد دیابت، گوارشی، مغز و اعصاب و بیماری‌های نادر را با رویکرد مستندسازی علمی و پایش ایمنی دارو عرضه می‌کند.",
      hero_cta_primary: "جست‌وجو در سبد ۳۸ محصول",
      hero_cta_secondary: "درخواست همکاری تجاری",
      hero_trust_1: "تنوع ۱۰ حوزه درمانی تخصصی",
      hero_trust_2: "دسترسی مستقیم به سامانه فارماکوویژیلنس",
      path_hcp_title: "پزشک و داروساز",
      path_hcp_desc: "جست‌وجوی تخصصی بر اساس ماده مؤثره، شکل دارویی، دوز و دسترسی به مقالات علمی و فرم اطلاعات پزشکی.",
      path_patient_title: "بیمار و عموم",
      path_patient_desc: "مطالعه توصیه‌های پزشکی و ثبت محرمانه گزارش عوارض جانبی دارو (فارماکوویژیلنس).",
      path_partner_title: "شریک تجاری و پخش",
      path_partner_desc: "فرصت‌های توزیع سراسری، تولید قراردادی، صادرات و ثبت درخواست مستقیم همکاری B2B.",
      stat_products: "محصول دارویی فعال",
      stat_areas: "حوزه درمانی متمایز",
      stat_forms: "شکل دارویی متنوع",
      stat_events: "رویداد و مقاله علمی",
      featured_title: "محصولات منتخب",
      featured_all: "مشاهده همه ۳۸ محصول ←",
      areas_title: "حوزه‌های درمانی",
      areas_subtitle: "روی هر حوزه کلیک کنید تا آرشیو محصولات به‌صورت خودکار فیلتر شود.",
      archive_title: "سبد محصولات دارویی DDP",
      archive_subtitle: "جست‌وجوی زنده بر اساس نام برند، نام ژنریک، ماده مؤثره یا دوز (با پشتیبانی از ارقام فارسی و انگلیسی).",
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
      load_more: (rem) => `مشاهده محصولات بیشتر (${rem} مورد باقی‌مانده)`,
      empty_title: "محصولی با این ترکیب فیلتر پیدا نشد.",
      empty_sub: "فیلترها یا عبارت جست‌وجو را تغییر دهید.",
      about_full_btn: "مشاهده صفحه کامل «درباره ما»",
      about_timeline_t: "تاریخچه و نقاط عطف",
      about_depts_t: "دپارتمان‌های تخصصی",
      about_policy_t: "خط‌مشی کیفیت",
      about_mission_t: "مأموریت سازمان",
      about_vision_t: "چشم‌انداز",
      rd_title: "کیفیت، کنترل فرآیند و تحقیق و توسعه",
      rd_desc: "تمرکز تیم‌های R&D و کنترل کیفیت DDP بر فرمولاسیون‌های پیشرفته (قرص‌های دولایه، پیوسته‌رهش، بازشونده در دهان و سوسپانسیون‌های اختصاصی) مطابق با استانداردهای کیفیت و تضمین پایداری محصول است.",
      rd_box1_t: "فرمولاسیون تخصصی",
      rd_box1_d: "توسعه ترکیبات دوگانه و اشکال دارویی مدرن برای افزایش پذیرش بیمار.",
      rd_box2_t: "کنترل کیفیت و مستندسازی علمی",
      rd_box2_d: "پایش دقیق کیفیت مواد اولیه تا محصول نهایی و بررسی مستندات فنی پیش از عرضه.",
      rd_step1: "قرص‌های روکش‌دار و دولایه",
      rd_step2: "قرص‌های پیوسته‌رهش و بازشونده در دهان",
      rd_step3: "سوسپانسیون‌های خوراکی و شربت‌های گیاهی",
      rd_step4: "پایش ایمنی پس از عرضه (PV)",
      res_title: "منابع پزشکی و ایمنی دارو",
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
      cta_sub: "تیم‌های علمی و توسعه کسب‌وکار دارو درمان پارس از طریق تماس مستقیم، واتساپ یا فرم درخواست آنلاین پاسخگو هستند.",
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
      clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
      clinical_disclaimer: "اطلاعات این صفحه صرفاً برای آگاهی عمومی و کادر درمان ارائه شده است. تصمیم درمانی باید بر اساس ارزیابی پزشک معالج و منابع رسمی تجویز اتخاذ شود.",
      safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
      safety_body: "مصرف این دارو صرفاً مطابق دستور پزشک معالج توصیه می‌شود. در صورت بروز هرگونه عارضه جانبی ناخواسته، تداخل دارویی مشکوک یا مصرف بیش‌ازحد، بلافاصله با پزشک یا داروساز مشورت کنید و گزارش خود را از طریق سامانه رسمی گزارش عوارض جانبی ثبت نمایید.",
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
      showing_label: (shown, total) => `نمایش ${shown} از ${total} محصول`
    },
    en: {
      page_title: "Darou Darman Pars (DDP) — EN Preview",
      top_adr: "Report Adverse Event",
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
      hero_title: "Specialty Pharmaceutical & Herbal Formulations Built on Science, Quality & Transparency",
      hero_lead:
        "Darou Darman Pars (DDP), part of Avin Darou Group, offers a focused portfolio across cardiovascular, diabetes, GI, CNS, and rare metabolic care with active pharmacovigilance.",
      hero_cta_primary: "Explore 38 Products",
      hero_cta_secondary: "Partner Inquiry",
      hero_trust_1: "10 Specialized Therapeutic Areas",
      hero_trust_2: "Direct Pharmacovigilance Reporting",
      path_hcp_title: "Physicians & Pharmacists",
      path_hcp_desc: "Filter by active ingredient, dosage form, and strength with access to scientific resources.",
      path_patient_title: "Patients & Public",
      path_patient_desc: "Read medical guidance and submit confidential adverse event reports (pharmacovigilance).",
      path_partner_title: "Business Partners",
      path_partner_desc: "Distribution networks, contract manufacturing, export readiness, and B2B inquiries.",
      stat_products: "Active Products",
      stat_areas: "Therapeutic Areas",
      stat_forms: "Dosage Forms",
      stat_events: "Articles & Events",
      featured_title: "Featured Products",
      featured_all: "View all 38 products →",
      areas_title: "Therapeutic Areas",
      areas_subtitle: "Click any area to filter the product portfolio automatically.",
      archive_title: "DDP Product Portfolio",
      archive_subtitle: "Live search by brand, generic name, active ingredient, or strength (Persian & Latin digits supported).",
      search_label: "Search products",
      filter_review_only: "Pending scientific review only",
      filter_reset: "Reset filters",
      search_placeholder: "e.g. Rimegepant, Telmisartan, 500 mg, or Persian brand name...",
      filter_area: "Therapeutic Area",
      filter_active: "Active Ingredient",
      filter_form: "Dosage Form",
      filter_dose: "Dosage",
      all_option: "All",
      archive_rx_note: "For scientific and healthcare professional reference only.",
      load_more: (rem) => `Load more products (${rem} remaining)`,
      empty_title: "No products match the selected filters.",
      empty_sub: "Try clearing one or more filters or changing the search term.",
      about_full_btn: "Full About Page",
      about_timeline_t: "Timeline & Milestones",
      about_depts_t: "Departments",
      about_policy_t: "Quality Policy",
      about_mission_t: "Mission",
      about_vision_t: "Vision",
      rd_title: "Quality Assurance & R&D",
      rd_desc: "DDP's R&D and QA teams focus on differentiated formulations (bilayer, sustained-release, orally disintegrating tablets, and specialized oral suspensions) aligned with quality standards.",
      rd_box1_t: "Advanced Formulations",
      rd_box1_d: "Fixed-dose combinations and modern delivery forms designed to support adherence.",
      rd_box2_t: "Quality & Scientific Documentation",
      rd_box2_d: "Raw-material-to-finished-product monitoring and structured dossier review.",
      rd_step1: "Film-Coated & Bilayer Tablets",
      rd_step2: "Sustained-Release & ODT Tablets",
      rd_step3: "Oral Suspensions & Herbal Syrups",
      rd_step4: "Post-Marketing Safety Monitoring",
      res_title: "Medical Resources & Safety",
      news_title: "News, Congresses & Events",
      gallery_open_full: "Open Full Gallery →",
      back_home: "Back to Home",
      part_title: "Partnership Opportunities",
      part_btn: "Submit Partner Inquiry",
      part_1_t: "Distribution Network",
      part_1_d: "Nationwide and regional distributors ensuring continuous product availability.",
      part_2_t: "Contract Manufacturing & Tech Transfer",
      part_2_d: "Joint formulation development and production under unified quality control.",
      part_3_t: "Regional Markets & Export",
      part_3_d: "Regulatory dossier preparation and expansion into target export territories.",
      cta_title: "Need scientific documentation or B2B collaboration?",
      cta_sub: "Connect with DDP's medical information and business development teams via phone, WhatsApp, or online inquiry.",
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
      footer_safety_desc: "Report any suspected adverse drug reaction confidentially via the official PV portal.",
      footer_about_note: "Specialty chemical and herbal pharmaceutical manufacturer, subsidiary of Avin Darou Group.",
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
      clinical_heading: "Scientific Summary & Drug Class",
      clinical_disclaimer: "Provided for general and healthcare professional reference only. Clinical decisions should follow qualified physician evaluation and official prescribing information.",
      safety_heading: "Safety Information & Pharmacovigilance",
      safety_body: "Use this medication strictly as prescribed by a qualified physician. Report any suspected adverse reaction via DDP's official pharmacovigilance portal.",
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

  const els = {
    metaDesc: document.getElementById("metaDescriptionTag"),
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
    if (/^https?:\/\//i.test(raw)) return raw;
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

  /* Mega Menus */
  function closeMegaMenus() {
    els.megaProductsPanel.classList.add("hidden");
    els.megaCompanyPanel.classList.add("hidden");
    els.megaProductsBtn.setAttribute("aria-expanded", "false");
    els.megaCompanyBtn.setAttribute("aria-expanded", "false");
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
        closeMegaMenus();
        hideGalleryRouteView();
        if (location.hash.startsWith("#/")) history.pushState(null, "", "#products-archive");
        els.filterArea.value = btn.getAttribute("data-mega-area");
        visibleLimit = PAGE_SIZE;
        applyFilters();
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
        <a href="#about-ddp" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_about"))}</a>
        <a href="#about-timeline" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("about_timeline_t"))}</a>
        <a href="#quality-rd" class="nav-anchor block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_quality"))}</a>
        <a href="#/page/gallery" class="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#0052CC]">${esc(t("nav_gallery"))}</a>
      </div>`;

    bindAnchorLinks(els.megaCompanyPanel);
  }

  function bindAnchorLinks(root) {
    root.querySelectorAll("a.nav-anchor[href^='#']").forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href.startsWith("#/")) return;
        const targetId = href.slice(1);
        closeMegaMenus();
        els.mobileMenu.classList.add("hidden");
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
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

  /* Header (Official Navy Logo, NO Scientific WhatsApp) & Footer (Official White Logo + Green WhatsApp) */
  function renderHeaderAndFooter() {
    const groupText = currentLang === "fa"
      ? `زیرمجموعه ${META.parent_group_fa || "گروه دارویی اوین"}`
      : `Subsidiary of ${META.parent_group_en || "Avin Darou Group"}`;

    document.getElementById("topUtilityBar").innerHTML = `
      <div class="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
        <span class="opacity-90 truncate">${esc(groupText)}</span>
        <a href="${esc(safeUrl(META.phone_href))}" class="font-latin hover:underline opacity-95 inline-flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span>${esc(META.phone_display)}</span>
        </a>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        <a href="${esc(safeUrl(META.adr_url))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-semibold text-red-200 hover:text-white transition-colors">
          <span class="w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-red-300/40"></span>
          <span>${esc(t("top_adr"))}</span>
        </a>
      </div>`;

    document.getElementById("modalSafetyAdrLink").href = safeUrl(META.adr_url);
    document.getElementById("modalFooterAdrLink").href = safeUrl(META.adr_url);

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
          <ul class="space-y-2 text-sm">
            <li><a href="#products-archive" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_products"))}</a></li>
            <li><a href="#about-ddp" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_about"))}</a></li>
            <li><a href="#/page/gallery" class="hover:text-white transition-colors">${esc(t("nav_gallery"))}</a></li>
            <li><a href="#contact-us" class="nav-anchor hover:text-white transition-colors">${esc(t("nav_contact"))}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_contact"))}</h3>
          <ul class="space-y-3 text-sm break-words">
            <li>
              <a href="${esc(safeUrl(META.phone_href))}" class="font-latin hover:text-white transition-colors inline-flex items-center gap-2">
                <svg class="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>${esc(META.phone_display)}</span>
              </a>
            </li>
            <li>
              <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors inline-flex items-center gap-2 text-emerald-300 font-semibold">
                <svg class="w-5 h-5 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="15" fill="#25D366"/>
                  <path d="M22.3 19.1c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4z" fill="#FFFFFF"/>
                </svg>
                <span>${esc(waLabel)}</span>
              </a>
            </li>
            <li>
              <a href="mailto:${esc(META.email || "")}" class="font-latin hover:text-white transition-colors inline-flex items-center gap-2">
                <svg class="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span>${esc(META.email)}</span>
              </a>
            </li>
            <li class="text-xs text-slate-300 leading-relaxed">${esc(META.address)}</li>
          </ul>
        </div>
        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_safety"))}</h3>
          <p class="text-xs text-slate-300 leading-relaxed mb-3">${esc(t("footer_safety_desc"))}</p>
          <a href="${esc(safeUrl(META.adr_url))}" target="_blank" rel="noopener noreferrer" class="btn-safety inline-flex items-center gap-2 px-4 py-2 text-xs">
            <span>${esc(t("top_adr"))}</span>
          </a>
        </div>
      </div>
      <div class="pt-6 text-center sm:text-start text-xs text-slate-300">${esc(copyright)}</div>`;

    bindAnchorLinks(document.getElementById("footerMount"));
  }

  /* Hero Trust Points, Audience Paths, Full-width Dark Stats Strip */
  function renderHeroAndOverview() {
    document.getElementById("heroTrustPoints").innerHTML = `
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#14B8A6]"></span>${esc(t("hero_trust_1"))}</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-red-400"></span>${esc(t("hero_trust_2"))}</span>`;

    document.getElementById("audiencePathsGrid").innerHTML = `
      <a href="#products-archive" class="nav-anchor audience-card p-6 flex items-start gap-4 group" style="--accent-color:#0052CC;--accent-soft:rgba(0,82,204,0.10);">
        <div class="w-13 h-13 p-2.5 rounded-xl bg-[#E6F0FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
          <svg class="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="6" y="4" width="20" height="24" rx="4" fill="#0052CC" fill-opacity="0.16" stroke="#0052CC" stroke-width="2"/>
            <path d="M12 4.5h8v4h-8z" fill="#0A2540"/>
            <path d="M16 12v8M12 16h8" stroke="#0052CC" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="22.5" cy="22.5" r="3" fill="#0F766E"/>
          </svg>
        </div>
        <div>
          <h2 class="font-bold text-base text-[#0A2540] group-hover:text-[#0052CC] transition-colors">${esc(t("path_hcp_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1.5 leading-relaxed">${esc(t("path_hcp_desc"))}</p>
        </div>
      </a>
      <a href="#medical-resources" class="nav-anchor audience-card p-6 flex items-start gap-4 group" style="--accent-color:#B91C1C;--accent-soft:rgba(185,28,28,0.09);">
        <div class="w-13 h-13 p-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center shrink-0">
          <svg class="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 27S5 20 5 11.8C5 8.1 7.9 5 11.6 5c2 0 3.5 1 4.4 2.3C16.9 6 18.4 5 20.4 5 24.1 5 27 8.1 27 11.8 27 20 16 27 16 27z" fill="#B91C1C" fill-opacity="0.16" stroke="#B91C1C" stroke-width="2" stroke-linejoin="round"/>
            <path d="M8.5 16h4l2-4 3 8 2-4h4" stroke="#0A2540" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div>
          <h2 class="font-bold text-base text-[#0A2540] group-hover:text-[#B91C1C] transition-colors">${esc(t("path_patient_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1.5 leading-relaxed">${esc(t("path_patient_desc"))}</p>
        </div>
      </a>
      <button type="button" class="open-partner-modal audience-card p-6 flex items-start gap-4 group text-start w-full" style="--accent-color:#0F766E;--accent-soft:rgba(15,118,110,0.10);">
        <div class="w-13 h-13 p-2.5 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex items-center justify-center shrink-0">
          <svg class="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="11" fill="#0F766E" fill-opacity="0.16" stroke="#0F766E" stroke-width="2"/>
            <ellipse cx="16" cy="16" rx="5.5" ry="11" stroke="#0A2540" stroke-width="1.8"/>
            <path d="M5.5 16h21M7 11h18M7 21h18" stroke="#0F766E" stroke-width="1.6"/>
          </svg>
        </div>
        <div>
          <h2 class="font-bold text-base text-[#0A2540] group-hover:text-[#0F766E] transition-colors">${esc(t("path_partner_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1.5 leading-relaxed">${esc(t("path_partner_desc"))}</p>
        </div>
      </button>`;

    bindAnchorLinks(document.getElementById("audiencePathsGrid"));

    const areaCount = getAreaCounts().length;
    const formSet = new Set();
    PRODUCTS.forEach((p) => {
      String(p.acf_fields.dosage_form || "").split("/").map((s) => s.trim()).filter((s) => s && s !== MISSING_LABEL).forEach((f) => formSet.add(f));
    });
    const contentCount = ARTICLES.length + NEWS_EVENTS.length;

    document.getElementById("glanceStatsStrip").innerHTML = `
      <div class="py-4 px-4 sm:px-6 text-center">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-white">${esc(PRODUCTS.length)}</div>
        <div class="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">${esc(t("stat_products"))}</div>
      </div>
      <div class="py-4 px-4 sm:px-6 text-center">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#93C5FD]">${esc(areaCount)}</div>
        <div class="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">${esc(t("stat_areas"))}</div>
      </div>
      <div class="py-4 px-4 sm:px-6 text-center">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#5EEAD4]">${esc(formSet.size)}</div>
        <div class="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">${esc(t("stat_forms"))}</div>
      </div>
      <div class="py-4 px-4 sm:px-6 text-center">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-white">${esc(contentCount)}</div>
        <div class="text-xs sm:text-sm font-medium text-slate-200 mt-1.5">${esc(t("stat_events"))}</div>
      </div>`;
  }

  /* Products Archive & Filters (12 default + Load More) */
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
    const isLatinActive = /^[A-Za-z]/.test(f.active_ingredient || "");
    const activeCls = isLatinActive ? "font-latin" : "";
    const prodAlt = `تصویر داروی ${p.name} (${f.active_ingredient}) — ${f.dosage_form} شرکت دارو درمان پارس`;
    const fb = fallbackSvg(p.name);
    const imgSrc = safeImgSrc(p.featured_image, fb);
    const doseDisplay = f.dosage === MISSING_LABEL
      ? `<span class="text-[#92400E] font-semibold">${esc(f.dosage)}</span>`
      : `<span class="font-latin">${esc(f.dosage)}</span>`;

    return `
      <article class="ddp-card ddp-card-interactive overflow-hidden flex flex-col" data-product-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}">
        <div class="product-thumb relative">
          <img src="${esc(imgSrc)}" alt="${esc(prodAlt)}" loading="lazy" data-fallback="${esc(fb)}" />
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
        const id = Number(card.getAttribute("data-product-id"));
        const prod = PRODUCTS.find((x) => x.id === id);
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

  function renderFeatured() {
    const featured = FEATURED_SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s || p.name.includes(s))).filter(Boolean);
    const list = featured.length === 4 ? featured : PRODUCTS.slice(0, 4);
    els.featuredGrid.innerHTML = list.map(createProductCard).join("");
    attachFallbacks(els.featuredGrid);
    attachProductClicks(els.featuredGrid);
  }

  function getTherapeuticVisual(area) {
    const a = String(area || "");
    if (a.includes("قلب")) {
      return { color: "#B91C1C", soft: "rgba(185,28,28,0.10)", bg: "#FEF2F2", svg: `<path d="M16 26S6 19.6 6 12.2C6 8.8 8.7 6 12 6c1.9 0 3.2.9 4 2.1C16.8 6.9 18.1 6 20 6c3.3 0 6 2.8 6 6.2C26 19.6 16 26 16 26z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 15.5h3l1.7-3.5 2.6 7 1.7-3.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` };
    }
    if (a.includes("گوارش")) {
      return { color: "#0F766E", soft: "rgba(15,118,110,0.11)", bg: "#E6F7F5", svg: `<path d="M14 5v5c0 2.5-5 3.5-5 9.5C9 23.6 12 26 15.5 26c4.2 0 7.5-3.2 7.5-7.8 0-4.4-3-7.7-6-8.2V5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15.5" cy="18.5" r="2.2" fill="currentColor"/>` };
    }
    if (a.includes("دیابت")) {
      return { color: "#0052CC", soft: "rgba(0,82,204,0.11)", bg: "#E6F0FF", svg: `<path d="M16 5S8 13.8 8 19.2A8 8 0 0024 19.2C24 13.8 16 5 16 5z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 19.5h6M16 16.5v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    }
    if (a.includes("مغز") || a.includes("اعصاب")) {
      return { color: "#4338CA", soft: "rgba(67,56,202,0.11)", bg: "#EEF2FF", svg: `<path d="M16 7a5 5 0 00-5 5 4 4 0 00-3 3.9 4 4 0 002.6 3.7A4 4 0 0016 25M16 7a5 5 0 015 5 4 4 0 013 3.9 4 4 0 01-2.6 3.7A4 4 0 0116 25" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16 7v18M12 13h2M18 17h2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>` };
    }
    if (a.includes("نادر") || a.includes("متابولیک")) {
      return { color: "#0E7490", soft: "rgba(14,116,144,0.11)", bg: "#ECFEFF", svg: `<polygon points="16,5 25,10.2 25,21.8 16,27 7,21.8 7,10.2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="3.2" fill="currentColor"/><path d="M16 5v7.8M25 21.8l-6.2-3.8M7 21.8l6.2-3.8" stroke="currentColor" stroke-width="1.8"/>` };
    }
    if (a.includes("درد") || a.includes("التهاب")) {
      return { color: "#C2410C", soft: "rgba(194,65,12,0.11)", bg: "#FFF7ED", svg: `<path d="M18 4L8 18h7l-1 10 10-14h-7l1-10z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` };
    }
    if (a.includes("تنفس") || a.includes("آلرژی")) {
      return { color: "#0284C7", soft: "rgba(2,132,199,0.11)", bg: "#F0F9FF", svg: `<path d="M16 6v9M16 12c-3-1-8 1-9 7.5-.4 3.2 1.8 5.5 4.5 5.5 2.5 0 3.5-2 3.5-6M16 12c3-1 8 1 9 7.5.4 3.2-1.8 5.5-4.5 5.5-2.5 0-3.5-2-3.5-6" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    }
    if (a.includes("عفونی")) {
      return { color: "#7C3AED", soft: "rgba(124,58,237,0.11)", bg: "#F5F3FF", svg: `<path d="M16 5l9 3.6v7.1c0 5.4-3.7 9.4-9 11.3-5.3-1.9-9-5.9-9-11.3V8.6L16 5z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12.5 16l2.3 2.3 4.7-4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` };
    }
    if (a.includes("گیاهی")) {
      return { color: "#15803D", soft: "rgba(21,128,61,0.11)", bg: "#F0FDF4", svg: `<path d="M25 7C14 7 7 13.5 7 23c9.5 0 18-5.5 18-16z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 25c3.5-5 8-9 14-12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` };
    }
    if (a.includes("مخدر")) {
      return { color: "#334155", soft: "rgba(51,65,85,0.11)", bg: "#F1F5F9", svg: `<path d="M16 6v20M9 11h14M10 11l-3 7h6l-3-7zm12 0l-3 7h6l-3-7z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` };
    }
    return { color: "#0A2540", soft: "rgba(10,37,64,0.10)", bg: "#F1F5F9", svg: `<rect x="7" y="7" width="18" height="18" rx="4" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2"/><path d="M16 12v8M12 16h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>` };
  }

  function renderTherapeuticAreas() {
    const sorted = getAreaCounts();
    els.areasGrid.innerHTML = sorted
      .map(([area, count]) => {
        const vis = getTherapeuticVisual(area);
        return `
        <button type="button" class="area-card p-4 sm:p-5 text-start group flex flex-col justify-between" style="--area-color:${vis.color};--area-soft:${vis.soft};" data-select-area="${esc(area)}">
          <div class="flex items-center justify-between gap-2 mb-3">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background-color:${vis.bg};color:${vis.color};">
              <svg class="w-6 h-6" viewBox="0 0 32 32" fill="none" aria-hidden="true">${vis.svg}</svg>
            </div>
            <span class="font-latin text-lg font-extrabold px-2.5 py-0.5 rounded-full" style="background-color:${vis.bg};color:${vis.color};">${esc(count)}</span>
          </div>
          <div>
            <div class="text-sm font-bold text-[#0A2540] leading-snug">${esc(area)}</div>
            <div class="text-xs text-[#475569] mt-1">${esc(count)} ${esc(t("products_unit"))}</div>
          </div>
        </button>`;
      }).join("");
    els.areasGrid.querySelectorAll("[data-select-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.filterArea.value = btn.getAttribute("data-select-area");
        visibleLimit = PAGE_SIZE;
        applyFilters();
        document.getElementById("products-archive").scrollIntoView({ behavior: "smooth", block: "start" });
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

  /* About Section */
  function renderAboutSection() {
    const about = STATIC.about || {};
    document.getElementById("aboutSectionHeading").textContent = about.title || t("nav_about");

    const intro = (about.intro_paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("");
    const fb = fallbackSvg("DDP");
    const aboutImgs = (about.images || []).slice(0, 2).map((im) => `
      <div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA] aspect-[16/10]">
        <img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" loading="lazy" class="w-full h-full object-cover" data-fallback="${esc(fb)}" />
      </div>`).join("");

    const timelineHtml = (about.timeline || []).map((item) => `
      <div class="timeline-item pb-5">
        <span class="timeline-dot ${item.needs_management_review ? "timeline-dot-review" : ""}"></span>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="font-bold text-sm text-[#0A2540]">${esc(item.year)}</span>
          ${item.needs_management_review ? mgmtBadge(item.review_note) : ""}
        </div>
        <p class="text-xs sm:text-sm leading-6 ${item.needs_management_review ? "text-[#9A3412] bg-[#FFF7ED] border border-[#FED7AA] p-2.5 rounded-lg" : "text-[#475569]"}">${esc(item.text)}</p>
        ${item.needs_management_review && item.review_note ? `<p class="text-[11px] text-[#9A3412] mt-1 font-medium">${esc(item.review_note)}</p>` : ""}
      </div>`).join("");

    const deptsHtml = (about.departments || []).map((d) => `
      <div class="ddp-card p-5 ${d.needs_management_review ? "border-[#FDBA74] bg-[#FFF7ED]/50" : "bg-[#F4F7FA]"}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="font-bold text-sm text-[#0A2540]">${esc(d.name)}</h3>
          ${d.needs_management_review ? mgmtBadge(d.review_note) : ""}
        </div>
        <p class="text-xs leading-6 text-[#475569] line-clamp-3">${esc(d.description)}</p>
        ${d.needs_management_review && d.review_note ? `<p class="text-[11px] font-medium text-[#9A3412] mt-2">${esc(d.review_note)}</p>` : ""}
      </div>`).join("");

    const mount = document.getElementById("aboutContentMount");
    mount.innerHTML = `
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-6 space-y-4">
          <div class="flex items-center gap-2">${faContentTag()}</div>
          ${intro}
          <div class="grid sm:grid-cols-2 gap-3 pt-2">${aboutImgs}</div>
        </div>
        <div id="about-timeline" class="lg:col-span-6">
          <h3 class="font-bold text-base text-[#0A2540] mb-4">${esc(t("about_timeline_t"))}</h3>
          <div>${timelineHtml}</div>
        </div>
      </div>
      <div class="pt-4">
        <h3 class="font-bold text-base text-[#0A2540] mb-4">${esc(t("about_depts_t"))}</h3>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">${deptsHtml}</div>
      </div>`;
    attachFallbacks(mount);
  }

  function renderQualityAndPartnership() {
    document.getElementById("qualityRdMount").innerHTML = `
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-6 space-y-5">
          <span class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full badge-teal font-latin">
            <span class="w-1.5 h-1.5 rounded-full bg-[#0F766E]"></span>QUALITY &amp; R&amp;D
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(t("rd_title"))}</h2>
          <p class="text-sm sm:text-base text-[#475569] leading-relaxed">${esc(t("rd_desc"))}</p>
          <div class="grid sm:grid-cols-2 gap-3 pt-1">
            <div class="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
              <div class="font-bold text-sm text-[#0F766E]">${esc(t("rd_box1_t"))}</div>
              <p class="text-xs text-[#475569] mt-1.5 leading-relaxed">${esc(t("rd_box1_d"))}</p>
            </div>
            <div class="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
              <div class="font-bold text-sm text-[#0F766E]">${esc(t("rd_box2_t"))}</div>
              <p class="text-xs text-[#475569] mt-1.5 leading-relaxed">${esc(t("rd_box2_d"))}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            <span class="font-latin text-xs font-semibold px-3 py-1 rounded-full bg-[#0A2540] text-white">QA / QC</span>
            <span class="font-latin text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F0FF] text-[#0052CC]">GMP Standards</span>
            <span class="font-latin text-xs font-semibold px-3 py-1 rounded-full bg-[#E6F7F5] text-[#0F766E]">Formulation R&amp;D</span>
            <span class="font-latin text-xs font-semibold px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">Pharmacovigilance</span>
          </div>
        </div>
        <div class="lg:col-span-6 space-y-4">
          <div class="rd-art-frame">
            <img src="assets/img/rd-scientific-art.jpg" alt="تصویرسازی علمی آزمایشگاه تحقیق و توسعه و کنترل کیفیت دارو درمان پارس" class="w-full h-auto block object-cover aspect-[16/9]" />
          </div>
          <div class="rounded-xl bg-[#0A2540] text-white p-5 sm:p-6 grid sm:grid-cols-2 gap-3 text-xs">
            <div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-3 py-2.5 border border-white/10"><span>${esc(t("rd_step1"))}</span><span class="font-latin text-[#99F6E4] font-semibold shrink-0">FC / Bilayer</span></div>
            <div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-3 py-2.5 border border-white/10"><span>${esc(t("rd_step2"))}</span><span class="font-latin text-[#99F6E4] font-semibold shrink-0">SR / ODT</span></div>
            <div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-3 py-2.5 border border-white/10"><span>${esc(t("rd_step3"))}</span><span class="font-latin text-[#99F6E4] font-semibold shrink-0">Susp / Herbal</span></div>
            <div class="flex items-center justify-between gap-2 bg-white/5 rounded-lg px-3 py-2.5 border border-white/10"><span>${esc(t("rd_step4"))}</span><span class="font-latin text-red-200 font-semibold shrink-0">PV</span></div>
          </div>
        </div>
      </div>`;

    document.getElementById("partnershipGrid").innerHTML = [1, 2, 3].map((i) => {
      const colors = ["#0052CC", "#0F766E", "#0A2540"];
      const c = colors[i - 1];
      return `
      <div class="audience-card p-6" style="--accent-color:${c};--accent-soft:rgba(0,82,204,0.08);">
        <div class="font-latin text-xs font-extrabold mb-2" style="color:${c};">0${i}</div>
        <h3 class="font-bold text-[#0A2540]">${esc(t(`part_${i}_t`))}</h3>
        <p class="text-sm text-[#475569] mt-2 leading-relaxed">${esc(t(`part_${i}_d`))}</p>
      </div>`;
    }).join("");
  }

  function renderMedicalResources() {
    const adr = STATIC.adr || {};
    const articleCards = ARTICLES.map((a) => {
      const fb = fallbackSvg(a.title);
      return `
        <a href="${esc(safeUrl(a.hash_route))}" class="ddp-card overflow-hidden flex flex-col group">
          <div class="media-cover">
            <img src="${esc(safeImgSrc(a.featured_image, fb))}" alt="${esc(a.featured_image_alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-xs mb-2">
              <span class="font-bold text-[#0052CC]">${esc(a.category)}</span>
              <span class="font-latin text-[#475569]">${esc(a.date)}</span>
            </div>
            <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(a.title)} ${faContentTag()}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-3 flex-1">${esc(a.summary)}</p>
            <span class="text-xs font-semibold text-[#0052CC] mt-4">${esc(t("read_full"))}</span>
          </div>
        </a>`;
    }).join("");

    const dbCard = `
      <a href="#products-archive" class="nav-anchor ddp-card p-6 flex flex-col justify-between group bg-[#F4F7FA]">
        <div>
          <span class="inline-block text-xs font-bold text-[#0F766E] mb-2">${esc(currentLang === "fa" ? "بانک اطلاعات دارو" : "Product Database")}</span>
          <h3 class="font-bold text-lg text-[#0A2540] group-hover:text-[#0F766E]">${esc(currentLang === "fa" ? `مشخصات علمی ${PRODUCTS.length} محصول` : `${PRODUCTS.length} Product Specifications`)}</h3>
          <p class="text-sm text-[#475569] mt-2 leading-relaxed">${esc(currentLang === "fa" ? "جست‌وجو و فیلتر بر اساس نام ژنریک، ماده مؤثره، شکل دارویی و دوز." : "Filter by generic name, active ingredient, dosage form, and strength.")}</p>
        </div>
        <span class="text-xs font-semibold text-[#0F766E] mt-4">${esc(t("featured_all"))}</span>
      </a>`;

    const adrCard = `
      <a href="${esc(safeUrl(adr.hash_route || "#/page/adr"))}" class="ddp-card p-6 border-[#FECACA] bg-[#FEF2F2]/60 flex flex-col justify-between group">
        <div>
          <span class="inline-block text-xs font-bold text-[#B91C1C] mb-2">${esc(currentLang === "fa" ? "ایمنی دارو / PV" : "Drug Safety / PV")}</span>
          <h3 class="font-bold text-lg text-[#B91C1C]">${esc(adr.title || t("top_adr"))}</h3>
          <p class="text-sm text-[#7F1D1D] mt-2 leading-relaxed">${esc(adr.meta_description || t("footer_safety_desc"))}</p>
        </div>
        <span class="text-xs font-bold text-[#B91C1C] mt-4">${esc(t("read_full"))}</span>
      </a>`;

    const grid = document.getElementById("medicalResourcesGrid");
    grid.innerHTML = articleCards + dbCard + adrCard;
    attachFallbacks(grid);
    bindAnchorLinks(grid);
  }

  function renderNewsAndEvents() {
    const grid = document.getElementById("newsEventsGrid");
    grid.innerHTML = NEWS_EVENTS.map((ev) => {
      const fb = fallbackSvg(ev.title);
      return `
        <a href="${esc(safeUrl(ev.hash_route))}" class="ddp-card overflow-hidden flex flex-col group">
          <div class="media-cover relative">
            <img src="${esc(safeImgSrc(ev.featured_image, fb))}" alt="${esc(ev.featured_image_alt)}" loading="lazy" data-fallback="${esc(fb)}" />
            ${ev.needs_management_review ? `<div class="absolute top-2.5 end-2.5">${mgmtBadge(ev.review_note)}</div>` : ""}
          </div>
          <div class="p-4 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
              <span class="font-semibold text-[#0052CC] truncate">${esc(ev.category)}</span>
              ${ev.date ? `<span class="font-latin text-[#475569] shrink-0">${esc(ev.date)}</span>` : ""}
            </div>
            <h3 class="font-bold text-sm text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(ev.title)} ${faContentTag()}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-2 flex-1">${esc(ev.summary)}</p>
            <span class="text-xs font-semibold text-[#0052CC] mt-3">${esc(t("read_full"))}</span>
          </div>
        </a>`;
    }).join("");
    attachFallbacks(grid);
  }

  function renderGalleryPreview() {
    const gallery = STATIC.gallery || {};
    document.getElementById("gallerySectionHeading").textContent = gallery.title || t("nav_gallery");
    const items = (gallery.items || []).slice(0, 4);
    const grid = document.getElementById("galleryPreviewGrid");
    grid.innerHTML = items.map((im) => {
      const fb = fallbackSvg(im.title);
      return `
        <a href="#/page/gallery" class="ddp-card overflow-hidden group">
          <div class="media-cover">
            <img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-3">
            <h3 class="font-semibold text-xs text-[#0A2540] group-hover:text-[#0052CC] line-clamp-2">${esc(im.title)}</h3>
          </div>
        </a>`;
    }).join("");
    attachFallbacks(grid);
  }

  function renderContactAndCta() {
    const c = STATIC.contact || {};
    document.getElementById("contactSectionHeading").textContent = c.title || t("nav_contact");
    document.getElementById("contactContentMount").innerHTML = `
      <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_phone"))}</div>
          <a href="${esc(safeUrl(c.phone_href))}" class="font-latin text-lg font-extrabold text-[#0A2540] hover:text-[#0052CC] block mt-1">${esc(c.phone_display)}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_wa"))}</div>
          <a href="${esc(safeUrl(c.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="font-latin text-base font-bold text-[#0F766E] hover:underline block mt-1">${esc(c.whatsapp_display || "09042804953")}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_email"))}</div>
          <a href="mailto:${esc(c.email || "")}" class="font-latin text-sm font-bold text-[#0052CC] hover:underline block mt-1 break-all">${esc(c.email)}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_hours"))}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1">${esc(c.working_hours)}</div>
        </div>
        <div class="ddp-card p-5 sm:col-span-2">
          <div class="text-xs font-semibold text-[#475569]">${esc(t("contact_address"))}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1 leading-relaxed">${esc(c.address)}</div>
        </div>
      </div>
      <div class="lg:col-span-6 ddp-card p-6 bg-[#F4F7FA]">
        <h3 class="font-bold text-[#0A2540] mb-4">${esc(t("contact_form_t"))}</h3>
        <form id="contactForm" class="space-y-3">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label for="contactName" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_name"))}</label>
              <input id="contactName" name="full_name" type="text" required maxlength="100" class="ddp-input w-full px-3 py-2" />
            </div>
            <div>
              <label for="contactPhone" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_phone"))}</label>
              <input id="contactPhone" name="phone" type="tel" maxlength="20" class="ddp-input w-full px-3 py-2 font-latin" />
            </div>
          </div>
          <div>
            <label for="contactEmail" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_email"))}</label>
            <input id="contactEmail" name="email" type="email" required maxlength="120" class="ddp-input w-full px-3 py-2 font-latin" />
          </div>
          <div>
            <label for="contactMsg" class="block text-xs font-semibold text-[#475569] mb-1">${esc(t("form_message"))}</label>
            <textarea id="contactMsg" name="message" rows="3" required maxlength="1000" class="ddp-input w-full px-3 py-2"></textarea>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button type="submit" class="btn-primary px-5 py-2.5 text-sm">${esc(t("form_submit"))}</button>
            <span id="contactFeedback" class="text-xs font-semibold text-[#0F766E]" role="status"></span>
          </div>
        </form>
      </div>`;

    const cForm = document.getElementById("contactForm");
    cForm.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("contactFeedback").textContent = t("form_sent_demo");
      cForm.reset();
    });

    document.getElementById("finalCtaMount").innerHTML = `
      <div class="max-w-2xl">
        <h2 class="text-2xl sm:text-3xl font-extrabold">${esc(t("cta_title"))}</h2>
        <p class="text-slate-200 mt-2 text-sm sm:text-base">${esc(t("cta_sub"))}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="open-partner-modal btn-primary px-6 py-3 text-sm">${esc(t("cta_partner"))}</button>
        <a href="${esc(safeUrl(META.whatsapp_href))}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-sm font-semibold transition-colors">${esc(t("cta_whatsapp"))}</a>
      </div>`;
    document.getElementById("finalCtaMount").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", openPartnerModal));
  }

  /* Dedicated Gallery Route (#/page/gallery — strictly 1 H1 + H2/H3) */
  function showGalleryRouteView() {
    closeProductModal(false);
    closeReaderModal(false);
    const gallery = STATIC.gallery || {};
    setMetaDescription(gallery.meta_description || META.home_meta_description);

    const itemsHtml = (gallery.items || []).map((im) => {
      const fb = fallbackSvg(im.title);
      const headingTag = im.heading_level === "h2" ? "h2" : "h3";
      return `
        <article class="ddp-card overflow-hidden">
          <div class="media-cover">
            <img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-4">
            <div class="text-xs font-semibold text-[#0052CC] mb-1">${esc(im.category)}</div>
            <${headingTag} class="font-bold text-sm text-[#0A2540] leading-snug">${esc(im.title)}</${headingTag}>
            ${im.event_slug ? `<a href="#/news/${encodeURIComponent(im.event_slug)}" class="text-xs font-semibold text-[#0F766E] hover:underline inline-block mt-2">${esc(t("read_full"))}</a>` : ""}
          </div>
        </article>`;
    }).join("");

    els.frontMain.classList.add("hidden");
    els.galleryRouteView.classList.remove("hidden");
    els.galleryRouteMount.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <a href="#top" class="text-xs font-semibold text-[#0052CC] hover:underline inline-flex items-center gap-1 mb-2">← ${esc(t("back_home"))}</a>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0A2540]">${esc(gallery.title || t("nav_gallery"))}</h1>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">${itemsHtml}</div>`;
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

  /* Reader Modal */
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

  function openNotFound(pathLabel) {
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-safety">404</span>`,
      title: t("not_found_title"),
      bodyHtml: `<div class="p-6 text-center space-y-3"><p class="text-sm text-[#475569]">${esc(t("not_found_desc"))}</p>${pathLabel ? `<p class="font-latin text-xs text-[#475569] break-all">${esc(pathLabel)}</p>` : ""}</div>`,
      footerHtml: `<a href="#top" class="btn-primary px-4 py-2 text-xs">${esc(t("back_home"))}</a>`
    });
  }

  function openContentRecord(rec, kindLabel) {
    const fb = fallbackSvg(rec.title);
    const paras = (rec.paragraphs || []).map((p) => `<p class="text-sm leading-8 text-[#1E293B]">${esc(p)}</p>`).join("");
    const imgs = (rec.images || []).map((im) => `
      <figure class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]">
        <img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" class="w-full h-auto max-h-96 object-contain" data-fallback="${esc(fb)}" />
        <figcaption class="px-3 py-2 text-xs text-[#475569]">${esc(im.alt)}</figcaption>
      </figure>`).join("");
    const refs = (rec.references || []).length
      ? `<div class="p-4 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
           <h3 class="font-bold text-xs text-[#0A2540] mb-2">${esc(t("sources_label"))}</h3>
           <ul class="space-y-1 text-xs font-latin break-all">${rec.references.map((r) => `<li><a href="${esc(safeUrl(r))}" target="_blank" rel="noopener noreferrer" class="text-[#0052CC] hover:underline">${esc(r)}</a></li>`).join("")}</ul>
         </div>`
      : "";

    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(kindLabel)}</span>` +
        (rec.date ? `<span class="text-xs font-latin px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">${esc(rec.date)}</span>` : "") +
        (rec.needs_management_review ? mgmtBadge(rec.review_note) : "") + faContentTag(),
      title: rec.title,
      metaDescription: rec.meta_description,
      bodyHtml: `
        ${rec.needs_management_review ? `<div class="p-3.5 rounded-lg bg-[#FFF7ED] border border-[#FDBA74] text-xs text-[#9A3412] leading-relaxed"><strong>${esc(MGMT_REVIEW_LABEL)}:</strong> ${esc(rec.review_note)}</div>` : ""}
        ${rec.featured_image ? `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]"><img src="${esc(safeImgSrc(rec.featured_image, fb))}" alt="${esc(rec.featured_image_alt)}" class="w-full max-h-96 object-contain mx-auto" data-fallback="${esc(fb)}" /></div>` : ""}
        ${paras || `<p class="text-sm text-[#475569]">${esc(rec.summary)}</p>`}
        ${imgs ? `<div class="grid sm:grid-cols-2 gap-4">${imgs}</div>` : ""}
        ${refs}`,
      footerHtml: `<a href="${esc(safeUrl(rec.source_url))}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>`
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
        <div class="grid sm:grid-cols-2 gap-3">${(a.images || []).map((im) => `<img src="${esc(safeImgSrc(im.src, fb))}" alt="${esc(im.alt)}" class="rounded-xl border border-[#E2E8F0] w-full aspect-[16/10] object-cover" data-fallback="${esc(fb)}" />`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-3">${esc(t("about_policy_t"))}</h3>
          ${(a.policy?.intro || []).map((p) => `<p class="text-sm leading-7 text-[#475569] mb-2">${esc(p)}</p>`).join("")}
          <ul class="list-disc ps-5 space-y-1.5 text-sm text-[#334155]">${(a.policy?.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_mission_t"))}</h3>${(a.mission?.paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("")}</div>
        <div><h3 class="font-bold text-[#0A2540] mb-2">${esc(t("about_vision_t"))}</h3>${(a.vision?.paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("")}</div>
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

  function openAdrReader() {
    const adr = STATIC.adr || {};
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-safety">Pharmacovigilance</span>`,
      title: adr.title,
      metaDescription: adr.meta_description,
      bodyHtml: `
        <div class="safety-bar p-4 text-sm text-[#7F1D1D] leading-7">${esc(t("safety_body"))}</div>
        <div class="grid sm:grid-cols-2 gap-4">
          ${(adr.steps || []).map((s) => `
            <div class="p-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA]">
              <div class="font-latin text-xs font-bold text-[#B91C1C]">STEP ${esc(s.step)} / 4</div>
              <h3 class="font-bold text-sm text-[#0A2540] mt-1">${esc(s.title)}</h3>
              <p class="text-xs text-[#475569] mt-1 leading-relaxed">${esc(s.desc)}</p>
            </div>`).join("")}
        </div>`,
      footerHtml: `<a href="${esc(safeUrl(adr.source_url))}" target="_blank" rel="noopener noreferrer" class="btn-safety px-4 py-2 text-xs">${esc(t("top_adr"))}</a>`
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
        : `Missing fields (${(p.missing_fields || []).join(", ")}) are flagged pending medical team review.`;
      revNote.classList.remove("hidden");
    } else {
      revBadge.classList.add("hidden");
      revNote.classList.add("hidden");
    }

    const fb = fallbackSvg(p.name);
    const modalImg = document.getElementById("modalImage");
    modalImg.src = safeImgSrc(p.featured_image, fb);
    modalImg.alt = `تصویر داروی ${p.name} (${f.active_ingredient}) — دارو درمان پارس`;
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
      const isLatinVal = k === t("lbl_dose") || k === t("lbl_active") && /^[A-Za-z]/.test(String(v));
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

  function openPartnerModal() {
    els.partnerFeedback.textContent = "";
    els.partnerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closePartnerModal() {
    els.partnerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* Hardened Hash Router (try/catch on decodeURIComponent, NO soft-404 fallbacks) */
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
    try {
      decoded = decodeURIComponent(raw.slice(2));
    } catch (_err) {
      hideGalleryRouteView();
      openNotFound(raw);
      return;
    }

    const parts = decoded.split("/");
    const section = parts[0];
    const slug = parts.slice(1).join("/");

    if (section === "page" && slug === "gallery") {
      showGalleryRouteView();
      return;
    }
    hideGalleryRouteView();

    if (section === "articles") {
      const rec = ARTICLES.find((a) => a.slug === slug);
      if (rec) openContentRecord(rec, rec.category || "مقاله پزشکی");
      else openNotFound(raw);
    } else if (section === "news") {
      const rec = NEWS_EVENTS.find((n) => n.slug === slug);
      if (rec) openContentRecord(rec, rec.category || "اخبار و رویدادها");
      else openNotFound(raw);
    } else if (section === "products") {
      const prod = PRODUCTS.find((p) => p.slug === slug || p.name === slug);
      if (prod) openProductModal(prod);
      else openNotFound(raw);
    } else if (section === "page" && slug === "about") {
      openAboutReader();
    } else if (section === "page" && slug === "adr") {
      openAdrReader();
    } else if (section === "page" && slug === "contact") {
      closeReaderModal(false);
      document.getElementById("contact-us").scrollIntoView({ behavior: "smooth" });
    } else {
      openNotFound(raw);
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "fa";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
    document.title = t("page_title");
    els.langToggle.textContent = currentLang === "fa" ? "EN (Preview)" : "FA";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] && typeof I18N[currentLang][key] === "string") {
        el.textContent = I18N[currentLang][key];
      }
    });
    els.search.placeholder = t("search_placeholder");

    renderHeaderAndFooter();
    renderMegaMenus();
    renderHeroAndOverview();
    buildFilters();
    renderFeatured();
    renderTherapeuticAreas();
    applyFilters();
    renderAboutSection();
    renderQualityAndPartnership();
    renderMedicalResources();
    renderNewsAndEvents();
    renderGalleryPreview();
    renderContactAndCta();

    document.querySelectorAll("#frontPageMain .open-partner-modal").forEach((btn) => {
      btn.addEventListener("click", openPartnerModal);
    });

    if (!els.productModal.classList.contains("hidden") && lastActiveProduct) openProductModal(lastActiveProduct);
    if (!els.galleryRouteView.classList.contains("hidden")) showGalleryRouteView();
  }

  // Mega menu toggling
  function toggleMega(btn, panel, otherBtn, otherPanel) {
    const opening = panel.classList.contains("hidden");
    otherPanel.classList.add("hidden");
    otherBtn.setAttribute("aria-expanded", "false");
    panel.classList.toggle("hidden", !opening);
    btn.setAttribute("aria-expanded", String(opening));
  }

  els.megaProductsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMega(els.megaProductsBtn, els.megaProductsPanel, els.megaCompanyBtn, els.megaCompanyPanel);
  });
  els.megaCompanyBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMega(els.megaCompanyBtn, els.megaCompanyPanel, els.megaProductsBtn, els.megaProductsPanel);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mega-container")) closeMegaMenus();
  });

  // Compact mobile top bar on scroll
  window.addEventListener("scroll", () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 40);
  }, { passive: true });

  // Filters & Pagination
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
  els.headerPartnerCta.addEventListener("click", openPartnerModal);
  document.querySelectorAll(".open-partner-modal").forEach((btn) => btn.addEventListener("click", openPartnerModal));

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

  bindAnchorLinks(document);
  window.addEventListener("hashchange", handleHashRoute);

  setMetaDescription(META.home_meta_description || "");
  applyLanguage("fa");
  handleHashRoute();
})();
