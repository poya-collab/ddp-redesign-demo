/* Darou Darman Pars (DDP) — Full Dynamic Demo Engine
 * Reads ALL data strictly from window.DDP_PRODUCTS (data.js)
 * and window.DDP_SITE_CONTENT (site_content.js).
 * No hardcoded business data in HTML — ready for WP_Query / ACF migration.
 */
(function () {
  "use strict";

  const PRODUCTS = Array.isArray(window.DDP_PRODUCTS) ? window.DDP_PRODUCTS : [];
  const SITE = window.DDP_SITE_CONTENT || {};
  const META = SITE.site_meta || {};
  const ARTICLES = Array.isArray(SITE.articles) ? SITE.articles : [];
  const NEWS_EVENTS = Array.isArray(SITE.news_events) ? SITE.news_events : [];
  const STATIC = SITE.static_pages || {};
  const AUDIT = SITE.audit_fixes_applied || {};
  const MISSING_LABEL = "نیازمند تأیید علمی";
  const MGMT_REVIEW_LABEL = "نیازمند بازبینی مدیریت";
  const FEATURED_SLUGS = ["ریگارو", "کورنو", "رسمیرا", "کیدیزول"];

  const I18N = {
    fa: {
      page_title: "شرکت داروسازی دارو درمان پارس (DDP) | دموی بازطراحی وب‌سایت",
      top_whatsapp: "واتساپ علمی",
      top_adr: "گزارش عوارض جانبی",
      nav_about: "درباره ما",
      nav_products: "محصولات",
      nav_areas: "حوزه‌های درمانی",
      nav_quality: "کیفیت و R&D",
      nav_resources: "منابع پزشکی",
      nav_news: "اخبار و گالری",
      nav_contact: "تماس با ما",
      nav_cta: "درخواست همکاری",
      hero_badge: "دموی بازطراحی متصل به دیتای واقعی ۱۰۷ صفحه فعال سایت DDP",
      hero_title: "تولید داروهای تخصصی شیمیایی و گیاهی با تکیه بر علم، کیفیت و شفافیت دارویی",
      hero_lead:
        "شرکت داروسازی دارو درمان پارس (DDP)، زیرمجموعه گروه دارویی اوین، سبدی متمرکز از داروهای قلبی-عروقی، ضد دیابت، گوارشی، مغز و اعصاب و بیماری‌های نادر را با رویکرد مستندسازی علمی و پایش ایمنی دارو عرضه می‌کند.",
      hero_cta_primary: "جست‌وجو در سبد ۳۸ محصول",
      hero_cta_secondary: "درخواست همکاری تجاری",
      path_hcp_title: "پزشک و داروساز",
      path_hcp_desc: "جست‌وجوی تخصصی بر اساس ماده مؤثره، شکل دارویی، دوز و دسترسی به مقالات علمی و فرم اطلاعات پزشکی.",
      path_patient_title: "بیمار و عموم",
      path_patient_desc: "مطالعه توصیه‌های پزشکی و ثبت محرمانه گزارش عوارض جانبی دارو (فارماکوویژیلنس).",
      path_partner_title: "شریک تجاری و پخش",
      path_partner_desc: "فرصت‌های توزیع سراسری، تولید قراردادی، صادرات و ثبت درخواست مستقیم همکاری B2B.",
      glance_title: "شاخص‌های کلیدی و شفافیت ممیزی",
      glance_note: "تمامی اعداد مستقیماً از data.js و site_content.js محاسبه می‌شوند.",
      stat_products: "محصول دارویی فعال",
      stat_products_sub: "استخراج‌شده از سایت اصلی",
      stat_areas: "حوزه درمانی متمایز",
      stat_areas_sub: "قلب، دیابت، گوارش، اعصاب و…",
      stat_forms: "شکل دارویی متنوع",
      stat_forms_sub: "قرص، کپسول، شربت، سوسپانسیون",
      stat_review: "محصول نیازمند تأیید علمی",
      stat_review_sub: "شفافیت کامل پیش از انتشار نهایی",
      featured_title: "محصولات منتخب",
      featured_all: "مشاهده همه ۳۸ محصول ←",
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
      about_full_btn: "نمای کامل «درباره ما» (#/page/about)",
      about_timeline_t: "تاریخچه و نقاط عطف",
      about_depts_t: "دپارتمان‌های تخصصی",
      about_policy_t: "خط مشی کیفیت",
      about_mission_t: "ماموریت سازمان",
      about_vision_t: "چشم‌انداز",
      rd_title: "کیفیت، کنترل فرآیند و تحقیق و توسعه",
      rd_desc: "تمرکز تیم‌های R&D و کنترل کیفیت DDP بر فرمولاسیون‌های پیشرفته (قرص‌های دولایه، پیوسته‌رهش، بازشونده در دهان و سوسپانسیون‌های اختصاصی) مطابق استانداردهای cGMP-PIC/S است.",
      rd_box1_t: "فرمولاسیون تخصصی",
      rd_box1_d: "توسعه ترکیبات دوگانه و اشکال دارویی مدرن برای افزایش پذیرش بیمار.",
      rd_box2_t: "کنترل کیفیت و مستندات",
      rd_box2_d: "یکپارچه‌سازی اطلاعات فنی، برگه راهنما و اصلاح متادیسکریپشن‌های سئو.",
      rd_step1: "قرص‌های روکش‌دار و دولایه",
      rd_step2: "قرص‌های پیوسته‌رهش و بازشونده در دهان",
      rd_step3: "سوسپانسیون‌های خوراکی و شربت‌های گیاهی",
      rd_step4: "پایش ایمنی پس از عرضه (PV)",
      res_title: "منابع پزشکی و ایمنی دارو",
      news_title: "اخبار، کنگره‌ها و رویدادها",
      gallery_open_full: "مشاهده گالری کامل (#/page/gallery) ←",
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
      contact_phone: "تلفن یکپارچه",
      contact_hours: "ساعت کاری",
      contact_address: "نشانی دفتر مرکزی",
      contact_email: "ایمیل رسمی",
      contact_wa: "واتساپ مستقیم",
      contact_form_t: "ارسال پیام (پیش‌نمایش دمو)",
      footer_links: "دسترسی سریع",
      footer_contact: "تماس یکپارچه",
      footer_safety: "ایمنی دارو",
      footer_safety_desc: "در صورت مشاهده هرگونه عارضه ناخواسته دارویی، موضوع را به‌صورت محرمانه ثبت نمایید.",
      footer_about_note: "این نسخه دمو تمام محتوا را از data.js و site_content.js می‌خواند و با تگ noindex از ایندکس شدن محافظت می‌شود.",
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
      read_full: "مطالعه متن کامل ←",
      clinical_heading: "خلاصه اطلاعات علمی و رده درمانی",
      clinical_disclaimer: "این بخش جهت نمایش ساختار قالب جدید محصول (single-product.php) آماده شده است. در فاز پیاده‌سازی وردپرس، اندیکاسیون‌ها، مکانیسم اثر و موارد منع مصرف به‌صورت فیلدهای اختصاصی ACF و پس از تأیید علمی بارگذاری می‌شوند.",
      safety_heading: "اطلاعات ایمنی و فارماکوویژیلنس",
      safety_body: "مصرف این دارو صرفاً مطابق دستور پزشک معالج توصیه می‌شود. در صورت بروز هرگونه عارضه جانبی ناخواسته، تداخل دارویی مشکوک یا مصرف بیش‌ازحد، بلافاصله با پزشک یا داروساز مشورت کنید و گزارش خود را از طریق سامانه رسمی گزارش عوارض جانبی ثبت نمایید.",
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
      form_message: "شرح درخواست",
      form_submit: "ثبت درخواست (پیش‌نمایش دمو)",
      modal_footer_adr: "گزارش عوارض جانبی این دارو",
      modal_footer_inquiry: "درخواست اطلاعات علمی",
      part_modal_title: "درخواست همکاری تجاری (B2B)",
      part_org: "نام سازمان / شرکت",
      part_type: "نوع همکاری",
      part_msg: "توضیحات",
      form_sent_demo: "درخواست شما در حالت پیش‌نمایش ثبت شد (بدون ارسال به سرور).",
      products_unit: "محصول",
      sources_label: "منابع علمی",
      open_live_source: "مشاهده منبع در سایت اصلی ↗",
      showing_label: (shown, total) => `نمایش ${shown} از ${total} محصول`,
      audit_link_btn: "گزارش ممیزی و ریدایرکت‌ها"
    },
    en: {
      page_title: "Darou Darman Pars (DDP) | Interactive Redesign Demo",
      top_whatsapp: "Scientific WhatsApp",
      top_adr: "Report Adverse Event",
      nav_about: "About",
      nav_products: "Products",
      nav_areas: "Therapeutic Areas",
      nav_quality: "Quality & R&D",
      nav_resources: "Resources",
      nav_news: "News & Gallery",
      nav_contact: "Contact",
      nav_cta: "Partner Inquiry",
      hero_badge: "Redesign Demo Wired to 107 Active Pages from DDP",
      hero_title: "Specialty Pharmaceutical & Herbal Formulations Built on Science, Quality & Transparency",
      hero_lead:
        "Darou Darman Pars (DDP), part of Avin Darou Group, delivers a focused portfolio across cardiovascular, diabetes, GI, CNS, and rare metabolic disorders with structured scientific documentation and active pharmacovigilance.",
      hero_cta_primary: "Explore 38 Products",
      hero_cta_secondary: "Partner Inquiry",
      path_hcp_title: "Physicians & Pharmacists",
      path_hcp_desc: "Search by active ingredient, dosage form, and strength with access to full scientific articles.",
      path_patient_title: "Patients & Public",
      path_patient_desc: "Read medical guidance and submit confidential adverse event reports (pharmacovigilance).",
      path_partner_title: "Business Partners",
      path_partner_desc: "Distribution networks, contract manufacturing, export readiness, and B2B inquiries.",
      glance_title: "Key Metrics & Audit Transparency",
      glance_note: "All metrics are calculated dynamically from data.js and site_content.js.",
      stat_products: "Active Products",
      stat_products_sub: "Extracted from live site",
      stat_areas: "Therapeutic Areas",
      stat_areas_sub: "CV, Diabetes, GI, CNS & more",
      stat_forms: "Dosage Forms",
      stat_forms_sub: "Tablets, Capsules, Syrups, Susp.",
      stat_review: "Pending Scientific Review",
      stat_review_sub: "Full pre-launch QA transparency",
      featured_title: "Featured Products",
      featured_all: "View all 38 products →",
      areas_title: "Therapeutic Areas",
      areas_subtitle: "Click any area to filter the product archive automatically.",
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
      about_full_btn: "Full About View (#/page/about)",
      about_timeline_t: "Timeline & Milestones",
      about_depts_t: "Departments",
      about_policy_t: "Quality Policy",
      about_mission_t: "Mission",
      about_vision_t: "Vision",
      rd_title: "Quality Assurance & R&D",
      rd_desc: "DDP's R&D and QA teams focus on differentiated formulations (bilayer, SR, ODT, oral suspensions) aligned with cGMP-PIC/S standards.",
      rd_box1_t: "Advanced Formulations",
      rd_box1_d: "Fixed-dose combinations and modern delivery forms supporting adherence.",
      rd_box2_t: "Quality & SEO Documentation",
      rd_box2_d: "Unified technical dossiers, leaflets, and remediated SEO meta descriptions.",
      rd_step1: "Film-Coated & Bilayer Tablets",
      rd_step2: "Sustained-Release & ODT Tablets",
      rd_step3: "Oral Suspensions & Herbal Syrups",
      rd_step4: "Post-Marketing Safety Monitoring",
      res_title: "Medical Resources & Safety",
      news_title: "News, Congresses & Events",
      gallery_open_full: "Open Full Gallery (#/page/gallery) →",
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
      contact_phone: "Unified Phone",
      contact_hours: "Working Hours",
      contact_address: "Head Office Address",
      contact_email: "Official Email",
      contact_wa: "Direct WhatsApp",
      contact_form_t: "Send Message (Demo Preview)",
      footer_links: "Quick Links",
      footer_contact: "Unified Contact",
      footer_safety: "Drug Safety",
      footer_safety_desc: "Report any suspected adverse drug reaction confidentially via the official PV portal.",
      footer_about_note: "This demo loads 100% of its data from data.js & site_content.js and is protected by noindex, nofollow.",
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
      read_full: "Read Full Content →",
      clinical_heading: "Scientific Summary & Drug Class",
      clinical_disclaimer: "This preview demonstrates the WordPress single-product.php layout. Indications, mechanism of action, and contraindications will bind to ACF fields after medical review.",
      safety_heading: "Safety Information & Pharmacovigilance",
      safety_body: "Use this medication strictly as prescribed by a qualified physician. Report any suspected adverse reaction via DDP's official pharmacovigilance portal.",
      safety_btn: "Report Adverse Event for This Product",
      dl_live_t: "Current live page on ddp-group.com",
      dl_live_d: "Open original product page and existing leaflet (if available)",
      dl_open: "Open ↗",
      dl_leaflet_t: "Patient Leaflet / Scientific Monograph (PDF)",
      dl_leaflet_d: "Ready to bind to an ACF File field in WordPress theme integration",
      form_name: "Full Name",
      form_role: "Role / Profession",
      role_physician: "Physician",
      role_pharmacist: "Pharmacist",
      role_researcher: "Researcher",
      role_partner: "Business Partner / Distributor",
      form_contact: "Email or Phone",
      form_product: "Product",
      form_message: "Message",
      form_submit: "Submit (Demo Preview)",
      modal_footer_adr: "Report Adverse Event",
      modal_footer_inquiry: "Request Scientific Info",
      part_modal_title: "B2B Partnership Inquiry",
      part_org: "Organization / Company",
      part_type: "Collaboration Type",
      part_msg: "Details",
      form_sent_demo: "Demo submission recorded locally (no backend request sent).",
      products_unit: "products",
      sources_label: "Scientific References",
      open_live_source: "View original page ↗",
      showing_label: (shown, total) => `Showing ${shown} of ${total} products`,
      audit_link_btn: "Audit Fixes & 301 Map"
    }
  };

  let currentLang = "fa";
  let lastActiveProduct = null;
  let lastActiveHashRoute = "";

  const els = {
    metaDesc: document.getElementById("metaDescriptionTag"),
    frontMain: document.getElementById("frontPageMain"),
    galleryRouteView: document.getElementById("galleryRouteView"),
    galleryRouteMount: document.getElementById("galleryRouteMount"),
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
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function splitMulti(val) {
    return String(val || "").split("|").map((s) => s.trim()).filter(Boolean);
  }

  function setMetaDescription(text) {
    if (els.metaDesc && text) {
      els.metaDesc.setAttribute("content", text);
    }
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

  function mgmtBadge(note) {
    return `<span class="badge-mgmt" title="${esc(note || MGMT_REVIEW_LABEL)}">
      <span class="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0"></span>
      ${esc(MGMT_REVIEW_LABEL)}
    </span>`;
  }

  /* 1. Render Header Utility & Footer strictly from site_content.js */
  function renderHeaderAndFooter() {
    document.getElementById("headerBrandName").textContent = currentLang === "fa" ? (META.short_name ? "دارو درمان پارس" : "") : "Darou Darman Pars";
    const groupText = currentLang === "fa"
      ? `زیرمجموعه ${META.parent_group_fa || "گروه دارویی اوین"} (${META.parent_group_en || "Avin Darou Group"})`
      : `Subsidiary of ${META.parent_group_en || "Avin Darou Group"}`;

    document.getElementById("topUtilityBar").innerHTML = `
      <div class="flex flex-wrap items-center gap-3 sm:gap-4 min-w-0">
        <span class="opacity-85 truncate">${esc(groupText)}</span>
        <a href="${esc(META.phone_href)}" class="font-latin hover:underline opacity-95 hidden sm:inline-flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          ${esc(META.phone_display)}
        </a>
      </div>
      <div class="flex items-center gap-3 sm:gap-4 shrink-0">
        <a href="${esc(META.whatsapp_href)}" target="_blank" rel="noopener noreferrer" class="hover:underline opacity-95">${esc(t("top_whatsapp"))}</a>
        <a href="${esc(META.adr_url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 font-semibold text-red-200 hover:text-white transition-colors">
          <span class="w-2 h-2 rounded-full bg-[#B91C1C] ring-2 ring-red-300/50"></span>
          <span>${esc(t("top_adr"))}</span>
        </a>
      </div>`;

    document.getElementById("modalSafetyAdrLink").href = META.adr_url || "#";
    document.getElementById("modalFooterAdrLink").href = META.adr_url || "#";

    const brandLabel = currentLang === "fa" ? "دارو درمان پارس" : "Darou Darman Pars";
    const copyright = currentLang === "fa" ? META.copyright_fa : META.copyright_en;

    document.getElementById("footerMount").innerHTML = `
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none" role="img" aria-label="لوگوی فوتر شرکت داروسازی دارو درمان پارس (DDP)">
                <circle cx="16" cy="8" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="8" cy="22" r="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="24" cy="22" r="3" stroke="#0D9488" stroke-width="2"/>
                <path d="M14.3 10.6L9.7 19.4M17.7 10.6L22.3 19.4M11 22H21" stroke="currentColor" stroke-width="1.8"/>
              </svg>
            </div>
            <div>
              <div class="font-bold text-white">${esc(brandLabel)}</div>
              <div class="font-latin text-[11px] text-slate-400">DAROU DARMAN PARS (DDP)</div>
            </div>
          </div>
          <p class="text-xs leading-relaxed text-slate-400">${esc(t("footer_about_note"))}</p>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_links"))}</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#products-archive" class="hover:text-white transition-colors">${esc(t("nav_products"))}</a></li>
            <li><a href="#about-ddp" class="hover:text-white transition-colors">${esc(t("nav_about"))}</a></li>
            <li><a href="#/page/gallery" class="hover:text-white transition-colors">${esc(t("nav_news"))}</a></li>
            <li><a href="#contact-us" class="hover:text-white transition-colors">${esc(t("nav_contact"))}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_contact"))}</h3>
          <ul class="space-y-2.5 text-sm break-words">
            <li><a href="${esc(META.phone_href)}" class="font-latin hover:text-white transition-colors">${esc(META.phone_display)}</a></li>
            <li><a href="${esc(META.whatsapp_href)}" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">${esc(t("contact_wa"))}</a></li>
            <li><a href="mailto:${esc(META.email)}" class="font-latin hover:text-white transition-colors">${esc(META.email)}</a></li>
            <li class="text-xs text-slate-400 leading-relaxed">${esc(META.address)}</li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-bold text-sm mb-4">${esc(t("footer_safety"))}</h3>
          <p class="text-xs text-slate-400 leading-relaxed mb-3">${esc(t("footer_safety_desc"))}</p>
          <a href="${esc(META.adr_url)}" target="_blank" rel="noopener noreferrer" class="btn-safety inline-flex items-center gap-2 px-4 py-2 text-xs">
            <span>${esc(t("top_adr"))}</span>
          </a>
        </div>
      </div>
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <span>${esc(copyright)}</span>
        <span class="font-latin">Redesign Prototype · noindex, nofollow</span>
      </div>`;
  }

  /* 2. Hero Badges, Audience Paths, Glance KPIs, Audit Bar */
  function renderHeroAndOverview() {
    const metaCount = AUDIT.missing_meta_descriptions_generated || 0;
    const redirCount = AUDIT.redirects_301_documented || 0;
    document.getElementById("heroAuditBadges").innerHTML = `
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#0D9488]"></span>${esc(currentLang === "fa" ? `متادیسکریپشن‌های اصلاح‌شده: ${metaCount} صفحه` : `${metaCount} Missing Meta Descriptions Generated`)}</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-blue-300"></span>${esc(currentLang === "fa" ? `نقشه ریدایرکت 301 آماده: ${redirCount} لینک 404` : `${redirCount} 301 Redirects Documented`)}</span>
      <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-red-400"></span>${esc(currentLang === "fa" ? "اصلاح H1 صفحه اصلی و گالری" : "Homepage & Gallery H1 Fixed")}</span>`;

    document.getElementById("audiencePathsGrid").innerHTML = `
      <a href="#products-archive" class="ddp-card p-6 flex items-start gap-4 group">
        <div class="w-11 h-11 rounded-lg bg-[#E6F0FF] text-[#0052CC] flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2m-3 7h3m-3 4h3"/></svg>
        </div>
        <div>
          <h2 class="font-bold text-[#0A2540] group-hover:text-[#0052CC]">${esc(t("path_hcp_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_hcp_desc"))}</p>
        </div>
      </a>
      <a href="#medical-resources" class="ddp-card p-6 flex items-start gap-4 group">
        <div class="w-11 h-11 rounded-lg bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
        </div>
        <div>
          <h2 class="font-bold text-[#0A2540] group-hover:text-[#B91C1C]">${esc(t("path_patient_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_patient_desc"))}</p>
        </div>
      </a>
      <button type="button" class="open-partner-modal ddp-card p-6 flex items-start gap-4 group text-start w-full">
        <div class="w-11 h-11 rounded-lg bg-[#E6F7F5] text-[#0D9488] flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
        </div>
        <div>
          <h2 class="font-bold text-[#0A2540] group-hover:text-[#0D9488]">${esc(t("path_partner_title"))}</h2>
          <p class="text-sm text-[#475569] mt-1 leading-relaxed">${esc(t("path_partner_desc"))}</p>
        </div>
      </button>`;

    const areaSet = new Set();
    const formSet = new Set();
    let reviewCount = 0;
    PRODUCTS.forEach((p) => {
      splitMulti(p.acf_fields.therapeutic_area).forEach((a) => areaSet.add(a));
      String(p.acf_fields.dosage_form || "").split("/").map((s) => s.trim()).filter((s) => s && s !== MISSING_LABEL).forEach((f) => formSet.add(f));
      if (p.needs_scientific_review) reviewCount += 1;
    });

    document.getElementById("glanceStatsGrid").innerHTML = `
      <div class="p-5 sm:p-6 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#0A2540]">${PRODUCTS.length}</div>
        <div class="text-sm font-semibold text-[#0F172A] mt-2">${esc(t("stat_products"))}</div>
        <div class="text-xs text-[#475569] mt-1">${esc(t("stat_products_sub"))}</div>
      </div>
      <div class="p-5 sm:p-6 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#0052CC]">${areaSet.size}</div>
        <div class="text-sm font-semibold text-[#0F172A] mt-2">${esc(t("stat_areas"))}</div>
        <div class="text-xs text-[#475569] mt-1">${esc(t("stat_areas_sub"))}</div>
      </div>
      <div class="p-5 sm:p-6 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#0D9488]">${formSet.size}</div>
        <div class="text-sm font-semibold text-[#0F172A] mt-2">${esc(t("stat_forms"))}</div>
        <div class="text-xs text-[#475569] mt-1">${esc(t("stat_forms_sub"))}</div>
      </div>
      <div class="p-5 sm:p-6 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
        <div class="font-latin text-3xl sm:text-4xl font-extrabold text-[#B45309]">${reviewCount}</div>
        <div class="text-sm font-semibold text-[#0F172A] mt-2">${esc(t("stat_review"))}</div>
        <div class="text-xs text-[#475569] mt-1">${esc(t("stat_review_sub"))}</div>
      </div>`;

    document.getElementById("auditTransparencyBar").innerHTML = `
      <div class="p-4 rounded-xl bg-[#E6F7F5] border border-[#99F6E4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div class="text-[#0F766E] leading-relaxed font-medium">
          ${esc(currentLang === "fa"
            ? `اصلاحات اعمال‌شده در نسخه دمو: ۱ تگ H1 در صفحه اصلی و گالری • تولید ${metaCount} متادیسکریپشن یکتا • اصلاح ${AUDIT.content_image_alts_fixed || 0} Alt تصویر • ${AUDIT.flagged_management_review_count || 0} مورد «نیازمند بازبینی مدیریت» • ${redirCount} ریدایرکت 301 در redirects_map.csv`
            : `Audit Fixes Applied: Single H1 on home & gallery • ${metaCount} unique meta descriptions • ${AUDIT.content_image_alts_fixed || 0} image alts fixed • ${AUDIT.flagged_management_review_count || 0} items flagged for management review • ${redirCount} 301 redirects mapped`)}
        </div>
        <a href="#/page/audit" class="btn-outline px-3 py-1.5 text-xs shrink-0 text-center">${esc(t("audit_link_btn"))}</a>
      </div>`;
  }

  /* 3. Products Archive & Filters */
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
    const prodAlt = `تصویر داروی ${p.name} (${f.active_ingredient}) — ${f.dosage_form} شرکت دارو درمان پارس`;
    const fb = fallbackSvg(p.name);
    const doseDisplay = f.dosage === MISSING_LABEL
      ? `<span class="text-[#B45309] font-semibold">${esc(f.dosage)}</span>`
      : esc(f.dosage);

    return `
      <article class="ddp-card ddp-card-interactive overflow-hidden flex flex-col" data-product-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
        <div class="product-thumb relative">
          <img src="${esc(p.featured_image || fb)}" alt="${esc(prodAlt)}" loading="lazy" data-fallback="${esc(fb)}" />
          ${p.needs_scientific_review ? `<div class="absolute top-2.5 end-2.5"><span class="badge-review"><span class="w-1.5 h-1.5 rounded-full bg-[#B45309]"></span>${esc(t("status_needs_review"))}</span></div>` : ""}
        </div>
        <div class="p-4 flex flex-col flex-1">
          <div class="text-[11px] font-semibold text-[#0052CC] mb-1 truncate">${esc(f.therapeutic_area)}</div>
          <h3 class="font-bold text-base text-[#0A2540]">${esc(p.name)}</h3>
          <p class="text-xs text-[#475569] mt-0.5 truncate ${activeCls}">${esc(f.active_ingredient)}</p>
          <div class="mt-3 pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-[11px]">
            <div class="min-w-0">
              <span class="block text-[#64748B]">${esc(t("lbl_form"))}</span>
              <span class="font-semibold text-[#0F172A] truncate block">${esc(f.dosage_form)}</span>
            </div>
            <div class="min-w-0">
              <span class="block text-[#64748B]">${esc(t("lbl_dose"))}</span>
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
          lastActiveHashRoute = `#/products/${encodeURIComponent(prod.slug)}`;
          openProductModal(prod);
          if (location.hash !== lastActiveHashRoute) history.replaceState(null, "", lastActiveHashRoute);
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

  function renderTherapeuticAreas() {
    const counts = new Map();
    PRODUCTS.forEach((p) => {
      splitMulti(p.acf_fields.therapeutic_area).forEach((area) => counts.set(area, (counts.get(area) || 0) + 1));
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    els.areasGrid.innerHTML = sorted
      .map(([area, count]) => `
        <button type="button" class="ddp-card ddp-card-interactive p-4 text-start group" data-select-area="${esc(area)}">
          <div class="font-latin text-2xl font-extrabold text-[#0052CC] group-hover:text-[#0A2540]">${count}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1 leading-snug">${esc(area)}</div>
          <div class="text-[11px] text-[#64748B] mt-1">${count} ${esc(t("products_unit"))}</div>
        </button>`).join("");
    els.areasGrid.querySelectorAll("[data-select-area]").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.filterArea.value = btn.getAttribute("data-select-area");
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
        const hay = [p.name, p.slug, f.generic_name, f.active_ingredient, f.therapeutic_area, f.dosage_form, f.dosage, p.drug_class || ""].join(" ").toLowerCase();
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
      attachFallbacks(els.grid);
      attachProductClicks(els.grid);
    }
  }

  /* 4. About DDP (from site_content.js — flagging 1402 & duplicate IT dept!) */
  function renderAboutSection() {
    const about = STATIC.about || {};
    document.getElementById("aboutSectionHeading").textContent = about.title || t("nav_about");

    const intro = (about.intro_paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#334155]">${esc(p)}</p>`).join("");
    const aboutImgs = (about.images || []).slice(0, 2).map((im) => {
      const fb = fallbackSvg("DDP");
      return `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA] aspect-[16/10]">
        <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" class="w-full h-full object-cover" data-fallback="${esc(fb)}" />
      </div>`;
    }).join("");

    const timelineHtml = (about.timeline || []).map((item) => `
      <div class="timeline-item pb-5">
        <span class="timeline-dot ${item.needs_management_review ? "timeline-dot-review" : ""}"></span>
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="font-bold text-sm text-[#0A2540]">${esc(item.year)}</span>
          ${item.needs_management_review ? mgmtBadge(item.review_note) : ""}
        </div>
        <p class="text-xs sm:text-sm leading-6 ${item.needs_management_review ? "text-[#9A3412] bg-[#FFF7ED] border border-[#FED7AA] p-2.5 rounded-lg" : "text-[#475569]"}">${esc(item.text)}</p>
      </div>`).join("");

    const deptsHtml = (about.departments || []).map((d) => `
      <div class="ddp-card p-5 ${d.needs_management_review ? "border-[#FDBA74] bg-[#FFF7ED]/50" : "bg-[#F4F7FA]"}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="font-bold text-sm text-[#0A2540]">${esc(d.name)}</h3>
          ${d.needs_management_review ? mgmtBadge(d.review_note) : ""}
        </div>
        <p class="text-xs leading-6 text-[#475569] line-clamp-3">${esc(d.description)}</p>
        ${d.needs_management_review ? `<p class="text-[11px] font-medium text-[#9A3412] mt-2">${esc(d.review_note)}</p>` : ""}
      </div>`).join("");

    const mount = document.getElementById("aboutContentMount");
    mount.innerHTML = `
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-6 space-y-4">
          ${intro}
          <div class="grid sm:grid-cols-2 gap-3 pt-2">${aboutImgs}</div>
        </div>
        <div class="lg:col-span-6">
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

  /* 5. Quality & R&D + Partnership */
  function renderQualityAndPartnership() {
    document.getElementById("qualityRdMount").innerHTML = `
      <div class="grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-6 space-y-4">
          <span class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full badge-teal font-latin">
            <span class="w-1.5 h-1.5 rounded-full bg-[#0D9488]"></span>QUALITY &amp; R&amp;D
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">${esc(t("rd_title"))}</h2>
          <p class="text-sm sm:text-base text-[#475569] leading-relaxed">${esc(t("rd_desc"))}</p>
          <div class="grid sm:grid-cols-2 gap-3 pt-2">
            <div class="p-4 rounded-lg bg-white border border-[#E2E8F0]">
              <div class="font-bold text-sm text-[#0D9488]">${esc(t("rd_box1_t"))}</div>
              <p class="text-xs text-[#475569] mt-1">${esc(t("rd_box1_d"))}</p>
            </div>
            <div class="p-4 rounded-lg bg-white border border-[#E2E8F0]">
              <div class="font-bold text-sm text-[#0D9488]">${esc(t("rd_box2_t"))}</div>
              <p class="text-xs text-[#475569] mt-1">${esc(t("rd_box2_d"))}</p>
            </div>
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="rounded-2xl bg-[#0A2540] text-white p-6 sm:p-8 space-y-4">
            <div class="font-latin text-xs font-semibold text-teal-300 tracking-wider">FORMULATION PIPELINE</div>
            <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-sm"><span>${esc(t("rd_step1"))}</span><span class="font-latin text-xs px-2 py-0.5 rounded bg-white/10 text-teal-200 shrink-0">Bilayer / FC</span></div>
            <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-sm"><span>${esc(t("rd_step2"))}</span><span class="font-latin text-xs px-2 py-0.5 rounded bg-white/10 text-teal-200 shrink-0">SR / ODT</span></div>
            <div class="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-sm"><span>${esc(t("rd_step3"))}</span><span class="font-latin text-xs px-2 py-0.5 rounded bg-white/10 text-teal-200 shrink-0">Susp / Herbal</span></div>
            <div class="flex items-center justify-between gap-3 text-sm"><span>${esc(t("rd_step4"))}</span><span class="font-latin text-xs px-2 py-0.5 rounded bg-[#B91C1C]/35 text-red-200 shrink-0">PV</span></div>
          </div>
        </div>
      </div>`;

    document.getElementById("partnershipGrid").innerHTML = [1, 2, 3].map((i) => `
      <div class="ddp-card p-6">
        <h3 class="font-bold text-[#0A2540]">${esc(t(`part_${i}_t`))}</h3>
        <p class="text-sm text-[#475569] mt-2 leading-relaxed">${esc(t(`part_${i}_d`))}</p>
      </div>`).join("");
  }

  /* 6. Medical Resources (Real Articles from site_content.js) */
  function renderMedicalResources() {
    const adr = STATIC.adr || {};
    const articleCards = ARTICLES.map((a) => {
      const fb = fallbackSvg(a.title);
      return `
        <a href="${esc(a.hash_route)}" class="ddp-card overflow-hidden flex flex-col group">
          <div class="media-cover">
            <img src="${esc(a.featured_image || fb)}" alt="${esc(a.featured_image_alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-5 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-[11px] mb-2">
              <span class="font-bold text-[#0052CC]">${esc(a.category)}</span>
              <span class="font-latin text-[#64748B]">${esc(a.date)}</span>
            </div>
            <h3 class="font-bold text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(a.title)}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-3 flex-1">${esc(a.summary)}</p>
            <span class="text-xs font-semibold text-[#0052CC] mt-4">${esc(t("read_full"))}</span>
          </div>
        </a>`;
    }).join("");

    const dbCard = `
      <a href="#products-archive" class="ddp-card p-6 flex flex-col justify-between group bg-[#F4F7FA]">
        <div>
          <span class="inline-block text-xs font-bold text-[#0D9488] mb-2">${esc(currentLang === "fa" ? "پایگاه داده دارو" : "Product Database")}</span>
          <h3 class="font-bold text-lg text-[#0A2540] group-hover:text-[#0D9488]">${esc(currentLang === "fa" ? `مشخصات فنی ${PRODUCTS.length} محصول` : `${PRODUCTS.length} Product Specifications`)}</h3>
          <p class="text-sm text-[#475569] mt-2 leading-relaxed">${esc(currentLang === "fa" ? "جست‌وجو و فیلتر بر اساس نام ژنریک، ماده مؤثره، شکل دارویی و دوز با دسترسی مستقیم به صفحه اصلی هر دارو." : "Filter by generic name, active ingredient, dosage form, and strength.")}</p>
        </div>
        <span class="text-xs font-semibold text-[#0D9488] mt-4">${esc(t("featured_all"))}</span>
      </a>`;

    const adrCard = `
      <a href="${esc(adr.hash_route || "#/page/adr")}" class="ddp-card p-6 border-[#FECACA] bg-[#FEF2F2]/60 flex flex-col justify-between group">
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
  }

  /* 7. News & Events (Real congress report + 3 portfolio events from site_content.js) */
  function renderNewsAndEvents() {
    const grid = document.getElementById("newsEventsGrid");
    grid.innerHTML = NEWS_EVENTS.map((ev) => {
      const fb = fallbackSvg(ev.title);
      return `
        <a href="${esc(ev.hash_route)}" class="ddp-card overflow-hidden flex flex-col group">
          <div class="media-cover relative">
            <img src="${esc(ev.featured_image || fb)}" alt="${esc(ev.featured_image_alt)}" loading="lazy" data-fallback="${esc(fb)}" />
            ${ev.needs_management_review ? `<div class="absolute top-2.5 end-2.5">${mgmtBadge(ev.review_note)}</div>` : ""}
          </div>
          <div class="p-4 flex flex-col flex-1">
            <div class="flex items-center justify-between gap-2 text-[11px] mb-1.5">
              <span class="font-semibold text-[#0052CC] truncate">${esc(ev.category)}</span>
              ${ev.date ? `<span class="font-latin text-[#64748B] shrink-0">${esc(ev.date)}</span>` : ""}
            </div>
            <h3 class="font-bold text-sm text-[#0A2540] group-hover:text-[#0052CC] leading-snug">${esc(ev.title)}</h3>
            <p class="text-xs text-[#475569] mt-2 leading-relaxed line-clamp-2 flex-1">${esc(ev.summary)}</p>
            <span class="text-xs font-semibold text-[#0052CC] mt-3">${esc(t("read_full"))}</span>
          </div>
        </a>`;
    }).join("");
    attachFallbacks(grid);
  }

  /* 8. Gallery Preview (H2/H3 on homepage — dedicated #/page/gallery uses single H1) */
  function renderGalleryPreview() {
    const gallery = STATIC.gallery || {};
    document.getElementById("gallerySectionHeading").textContent = gallery.title || "گالری تصاویر";
    const fix = gallery.heading_hierarchy_fix || {};
    if (fix.live_h1_count) {
      document.getElementById("galleryFixNote").textContent =
        currentLang === "fa"
          ? `اصلاح سئو: سایت فعلی ${fix.live_h1_count} تگ H1 داشت؛ در دمو به ساختار ۱ تگ H1 (در نمای #/page/gallery) و H2/H3 اصلاح شده است.`
          : `SEO Fix: Live site had ${fix.live_h1_count} H1 tags; demo uses 1 H1 (on #/page/gallery) with H2/H3 hierarchy.`;
    }
    const items = (gallery.items || []).slice(0, 4);
    const grid = document.getElementById("galleryPreviewGrid");
    grid.innerHTML = items.map((im) => {
      const fb = fallbackSvg(im.title);
      return `
        <a href="#/page/gallery" class="ddp-card overflow-hidden group">
          <div class="media-cover">
            <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-3">
            <h3 class="font-semibold text-xs text-[#0A2540] group-hover:text-[#0052CC] line-clamp-2">${esc(im.title)}</h3>
          </div>
        </a>`;
    }).join("");
    attachFallbacks(grid);
  }

  /* 9. Contact Section & Final CTA (from site_content.js) */
  function renderContactAndCta() {
    const c = STATIC.contact || {};
    document.getElementById("contactSectionHeading").textContent = c.title || t("nav_contact");
    document.getElementById("contactContentMount").innerHTML = `
      <div class="lg:col-span-6 grid sm:grid-cols-2 gap-4">
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#64748B]">${esc(t("contact_phone"))}</div>
          <a href="${esc(c.phone_href)}" class="font-latin text-lg font-extrabold text-[#0A2540] hover:text-[#0052CC] block mt-1">${esc(c.phone_display)}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#64748B]">${esc(t("contact_wa"))}</div>
          <a href="${esc(c.whatsapp_href)}" target="_blank" rel="noopener noreferrer" class="font-latin text-base font-bold text-[#0D9488] hover:underline block mt-1">${esc(c.whatsapp_display || "09042804953")}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#64748B]">${esc(t("contact_email"))}</div>
          <a href="mailto:${esc(c.email)}" class="font-latin text-sm font-bold text-[#0052CC] hover:underline block mt-1 break-all">${esc(c.email)}</a>
        </div>
        <div class="ddp-card p-5">
          <div class="text-xs font-semibold text-[#64748B]">${esc(t("contact_hours"))}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1">${esc(c.working_hours)}</div>
        </div>
        <div class="ddp-card p-5 sm:col-span-2">
          <div class="text-xs font-semibold text-[#64748B]">${esc(t("contact_address"))}</div>
          <div class="text-sm font-bold text-[#0A2540] mt-1 leading-relaxed">${esc(c.address)}</div>
        </div>
      </div>
      <div class="lg:col-span-6 ddp-card p-6 bg-[#F4F7FA]">
        <h3 class="font-bold text-[#0A2540] mb-4">${esc(t("contact_form_t"))}</h3>
        <form id="contactForm" class="space-y-3">
          <div class="grid sm:grid-cols-2 gap-3">
            <input type="text" required class="ddp-input w-full px-3 py-2" placeholder="${esc(t("form_name"))}" />
            <input type="text" required class="ddp-input w-full px-3 py-2 font-latin" placeholder="${esc(t("form_contact"))}" />
          </div>
          <textarea rows="3" required class="ddp-input w-full px-3 py-2" placeholder="${esc(t("form_message"))}"></textarea>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <button type="submit" class="btn-primary px-5 py-2.5 text-sm">${esc(t("form_submit"))}</button>
            <span id="contactFeedback" class="text-xs font-semibold text-[#0D9488]"></span>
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
        <p class="text-slate-300 mt-2 text-sm sm:text-base">${esc(t("cta_sub"))}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="open-partner-modal btn-primary px-6 py-3 text-sm">${esc(t("cta_partner"))}</button>
        <a href="${esc(META.whatsapp_href)}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-sm font-semibold transition-colors">${esc(t("cta_whatsapp"))}</a>
      </div>`;
    document.getElementById("finalCtaMount").querySelectorAll(".open-partner-modal").forEach((b) => b.addEventListener("click", openPartnerModal));
  }

  /* 10. Dedicated Gallery Route View (#/page/gallery — strictly 1 H1!) */
  function showGalleryRouteView() {
    closeProductModal(false);
    closeReaderModal(false);
    const gallery = STATIC.gallery || {};
    const fix = gallery.heading_hierarchy_fix || {};
    setMetaDescription(gallery.meta_description || META.home_meta_description);

    const itemsHtml = (gallery.items || []).map((im) => {
      const fb = fallbackSvg(im.title);
      const headingTag = im.heading_level === "h2" ? "h2" : "h3";
      return `
        <article class="ddp-card overflow-hidden">
          <div class="media-cover">
            <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" data-fallback="${esc(fb)}" />
          </div>
          <div class="p-4">
            <div class="text-[11px] font-semibold text-[#0052CC] mb-1">${esc(im.category)}</div>
            <${headingTag} class="font-bold text-sm text-[#0A2540] leading-snug">${esc(im.title)}</${headingTag}>
            ${im.event_slug ? `<a href="#/news/${encodeURIComponent(im.event_slug)}" class="text-xs font-semibold text-[#0D9488] hover:underline inline-block mt-2">${esc(t("read_full"))}</a>` : ""}
          </div>
        </article>`;
    }).join("");

    els.frontMain.classList.add("hidden");
    els.galleryRouteView.classList.remove("hidden");
    els.galleryRouteMount.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <a href="#top" class="text-xs font-semibold text-[#0052CC] hover:underline inline-flex items-center gap-1 mb-2">← ${esc(t("back_home"))}</a>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-[#0A2540]">${esc(gallery.title || "گالری تصاویر")}</h1>
          <p class="text-xs sm:text-sm text-[#0D9488] font-semibold mt-2">${esc(fix.demo_structure || "")}</p>
        </div>
        <span class="badge-teal px-3 py-1.5 rounded-full text-xs font-bold font-latin">H1: 4 → 1</span>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">${itemsHtml}</div>`;
    attachFallbacks(els.galleryRouteMount);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function hideGalleryRouteView() {
    els.galleryRouteView.classList.add("hidden");
    els.frontMain.classList.remove("hidden");
    setMetaDescription(META.home_meta_description);
  }

  /* 11. Reader Modal (WP: single.php for Articles, News/Events, About, ADR, Audit Summary) */
  function openReader(opts) {
    document.getElementById("readerMetaBadges").innerHTML = opts.badges || "";
    document.getElementById("readerTitle").textContent = opts.title || "";
    document.getElementById("readerSubtitle").textContent = opts.subtitle || "";
    document.getElementById("readerBody").innerHTML = opts.bodyHtml || "";
    document.getElementById("readerFooter").innerHTML = opts.footerHtml || "";
    if (opts.metaDescription) setMetaDescription(opts.metaDescription);
    attachFallbacks(document.getElementById("readerBody"));
    els.readerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeReaderModal(clearHash = true) {
    els.readerModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (clearHash && location.hash.startsWith("#/")) {
      history.replaceState(null, "", "#top");
      setMetaDescription(META.home_meta_description);
    }
  }

  function openContentRecord(rec, kindLabel) {
    const fb = fallbackSvg(rec.title);
    const paras = (rec.paragraphs || []).map((p) => `<p class="text-sm leading-8 text-[#1E293B]">${esc(p)}</p>`).join("");
    const imgs = (rec.images || []).map((im) => `
      <figure class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]">
        <img src="${esc(im.src)}" alt="${esc(im.alt)}" class="w-full h-auto max-h-96 object-contain" data-fallback="${esc(fb)}" />
        <figcaption class="px-3 py-2 text-[11px] text-[#64748B]">${esc(im.alt)}</figcaption>
      </figure>`).join("");
    const refs = (rec.references || []).length
      ? `<div class="p-4 rounded-xl bg-[#F4F7FA] border border-[#E2E8F0]">
           <h3 class="font-bold text-xs text-[#0A2540] mb-2">${esc(t("sources_label"))}</h3>
           <ul class="space-y-1 text-xs font-latin break-all">${rec.references.map((r) => `<li><a href="${esc(r)}" target="_blank" rel="noopener noreferrer" class="text-[#0052CC] hover:underline">${esc(r)}</a></li>`).join("")}</ul>
         </div>`
      : "";

    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">${esc(kindLabel)}</span>` +
        (rec.date ? `<span class="text-xs font-latin px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">${esc(rec.date)}</span>` : "") +
        (rec.needs_management_review ? mgmtBadge(rec.review_note) : ""),
      title: rec.title,
      subtitle: rec.decoded_url,
      metaDescription: rec.meta_description,
      bodyHtml: `
        ${rec.needs_management_review ? `<div class="p-3.5 rounded-lg bg-[#FFF7ED] border border-[#FDBA74] text-xs text-[#9A3412] leading-relaxed"><strong>${esc(MGMT_REVIEW_LABEL)}:</strong> ${esc(rec.review_note)}</div>` : ""}
        ${rec.featured_image ? `<div class="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F4F7FA]"><img src="${esc(rec.featured_image)}" alt="${esc(rec.featured_image_alt)}" class="w-full max-h-96 object-contain mx-auto" data-fallback="${esc(fb)}" /></div>` : ""}
        ${paras || `<p class="text-sm text-[#64748B]">${esc(rec.summary)}</p>`}
        ${imgs ? `<div class="grid sm:grid-cols-2 gap-4">${imgs}</div>` : ""}
        ${refs}`,
      footerHtml: `
        <a href="${esc(rec.source_url)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>
        <span class="font-latin text-[#64748B]">${esc(rec.hash_route)}</span>`
    });
  }

  function openAboutReader() {
    const a = STATIC.about || {};
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-blue">WP: page-about.php</span>`,
      title: a.title,
      subtitle: a.decoded_url,
      metaDescription: a.meta_description,
      bodyHtml: `
        <div class="space-y-3">${(a.intro_paragraphs || []).map((p) => `<p class="text-sm leading-7 text-[#1E293B]">${esc(p)}</p>`).join("")}</div>
        <div class="grid sm:grid-cols-2 gap-3">${(a.images || []).map((im) => `<img src="${esc(im.src)}" alt="${esc(im.alt)}" class="rounded-xl border border-[#E2E8F0] w-full aspect-[16/10] object-cover" />`).join("")}</div>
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
      footerHtml: `<a href="${esc(a.source_url)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#0052CC] hover:underline">${esc(t("open_live_source"))}</a>`
    });
  }

  function openAdrReader() {
    const adr = STATIC.adr || {};
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-safety">Pharmacovigilance</span>`,
      title: adr.title,
      subtitle: adr.decoded_url,
      metaDescription: adr.meta_description,
      bodyHtml: `
        <div class="safety-bar p-4 text-sm text-[#7F1D1D] leading-7">${esc(t("safety_body"))}</div>
        <div class="grid sm:grid-cols-2 gap-4">
          ${(adr.steps || []).map((s) => `
            <div class="p-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA]">
              <div class="font-latin text-xs font-bold text-[#B91C1C]">STEP ${s.step} / 4</div>
              <h3 class="font-bold text-sm text-[#0A2540] mt-1">${esc(s.title)}</h3>
              <p class="text-xs text-[#475569] mt-1 leading-relaxed">${esc(s.desc)}</p>
            </div>`).join("")}
        </div>`,
      footerHtml: `<a href="${esc(adr.source_url)}" target="_blank" rel="noopener noreferrer" class="btn-safety px-4 py-2 text-xs">${esc(t("top_adr"))}</a>`
    });
  }

  function openAuditReader() {
    const redirs = SITE.redirects_301 || [];
    const flagged = AUDIT.flagged_management_review_items || [];
    const metas = SITE.seo_meta_descriptions || [];
    openReader({
      badges: `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full badge-teal">SEO &amp; QA Summary</span>`,
      title: currentLang === "fa" ? "خلاصه اصلاحات فنی، متادیسکریپشن‌ها و ریدایرکت‌های ۳۰۱" : "Audit Fixes, Meta Descriptions & 301 Redirects",
      subtitle: "redirects_map.csv + site_content.json",
      bodyHtml: `
        <div class="space-y-2">
          <h3 class="font-bold text-sm text-[#0A2540]">${esc(currentLang === "fa" ? `موارد دارای برچسب «${MGMT_REVIEW_LABEL}» (${flagged.length})` : `Flagged for Management Review (${flagged.length})`)}</h3>
          <ul class="space-y-1.5 text-xs text-[#9A3412]">${flagged.map((f) => `<li class="p-2.5 rounded-lg bg-[#FFF7ED] border border-[#FED7AA]">${esc(f)}</li>`).join("")}</ul>
        </div>
        <div class="space-y-2">
          <h3 class="font-bold text-sm text-[#0A2540]">${esc(currentLang === "fa" ? `نقشه ریدایرکت ۳۰۱ برای ۵ لینک ۴۰۴ (redirects_map.csv)` : `301 Redirect Map for 5 404 URLs`)}</h3>
          <div class="overflow-x-auto border border-[#E2E8F0] rounded-xl">
            <table class="w-full text-xs">
              <thead class="bg-[#F4F7FA]"><tr><th class="p-2.5 text-start">404 قدیمی</th><th class="p-2.5 text-start">مقصد 301 جدید</th><th class="p-2.5 text-start">توضیح</th></tr></thead>
              <tbody class="divide-y divide-[#E2E8F0]">${redirs.map((r) => `<tr><td class="p-2.5 font-latin break-all text-[#B91C1C]">${esc(r.old_url_decoded)}</td><td class="p-2.5 font-latin break-all text-[#0D9488]">${esc(r.new_wp_url)}</td><td class="p-2.5">${esc(r.notes)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
        <div class="space-y-2">
          <h3 class="font-bold text-sm text-[#0A2540]">${esc(currentLang === "fa" ? `نمونه متادیسکریپشن‌های یکتای تولیدشده (${metas.length} صفحه)` : `Generated Unique Meta Descriptions (${metas.length} pages)`)}</h3>
          <div class="max-h-64 overflow-y-auto border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0]">
            ${metas.slice(0, 12).map((m) => `<div class="p-2.5 text-xs"><div class="font-latin text-[#0052CC] break-all">${esc(m.decoded_url)}</div><div class="text-[#334155] mt-0.5">${esc(m.generated_meta_description)}</div></div>`).join("")}
          </div>
        </div>`,
      footerHtml: `<span class="text-[#64748B]">${esc(currentLang === "fa" ? "کپی‌رایت فوتر: ۱۴۰۵" : "Footer copyright: 1405")}</span>`
    });
  }

  /* 12. Product Modal (WP: single-product.php) */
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
    modalImg.src = p.featured_image || fb;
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
      return `<tr><th class="w-36 sm:w-52 bg-[#F4F7FA] text-start px-4 py-3 font-semibold text-[#475569]">${esc(k)}</th><td class="px-4 py-3 ${hl ? "text-[#B45309] font-bold bg-[#FFFBEB]/60" : "text-[#0F172A] font-medium"}">${esc(v)}</td></tr>`;
    }).join("");

    document.getElementById("modalClinicalText").textContent = p.summary || "";
    document.getElementById("modalLiveUrl").href = p.url || "https://ddp-group.com/";
    document.getElementById("inquiryProductField").value = p.name;
    els.inquiryFeedback.textContent = "";

    setMetaDescription(`${p.name} (${f.active_ingredient}) — ${f.dosage_form} با دوز ${f.dosage} در حوزه ${f.therapeutic_area} | دارو درمان پارس`);
    switchModalTab("overview");
    els.productModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal(clearHash = true) {
    els.productModal.classList.add("hidden");
    document.body.style.overflow = "";
    if (clearHash && location.hash.startsWith("#/products/")) {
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

  /* 13. Hash-based Router (#/articles/..., #/news/..., #/products/..., #/page/...) */
  function handleHashRoute() {
    const raw = location.hash || "";
    if (!raw.startsWith("#/")) {
      hideGalleryRouteView();
      els.readerModal.classList.add("hidden");
      els.productModal.classList.add("hidden");
      document.body.style.overflow = "";
      return;
    }

    const decoded = decodeURIComponent(raw.slice(2));
    const parts = decoded.split("/");
    const section = parts[0];
    const slug = parts.slice(1).join("/");

    if (section === "page" && slug === "gallery") {
      showGalleryRouteView();
      return;
    }
    hideGalleryRouteView();

    if (section === "articles") {
      const rec = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];
      if (rec) openContentRecord(rec, rec.category || "مقاله پزشکی");
    } else if (section === "news") {
      const rec = NEWS_EVENTS.find((n) => n.slug === slug) || NEWS_EVENTS[0];
      if (rec) openContentRecord(rec, rec.category || "اخبار و رویدادها");
    } else if (section === "products") {
      const prod = PRODUCTS.find((p) => p.slug === slug || p.name === slug);
      if (prod) openProductModal(prod);
    } else if (section === "page" && slug === "about") {
      openAboutReader();
    } else if (section === "page" && slug === "adr") {
      openAdrReader();
    } else if (section === "page" && slug === "audit") {
      openAuditReader();
    } else if (section === "page" && slug === "contact") {
      closeReaderModal(false);
      document.getElementById("contact-us").scrollIntoView({ behavior: "smooth" });
    }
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

    renderHeaderAndFooter();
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

    if (!els.productModal.classList.contains("hidden") && lastActiveProduct) {
      openProductModal(lastActiveProduct);
    }
    if (!els.galleryRouteView.classList.contains("hidden")) {
      showGalleryRouteView();
    }
  }

  // Event bindings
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

  els.langToggle.addEventListener("click", () => applyLanguage(currentLang === "fa" ? "en" : "fa"));
  els.mobileMenuBtn.addEventListener("click", () => els.mobileMenu.classList.toggle("hidden"));
  els.mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => els.mobileMenu.classList.add("hidden")));
  els.headerSearchBtn.addEventListener("click", () => {
    hideGalleryRouteView();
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

  window.addEventListener("hashchange", handleHashRoute);

  // Initialize
  setMetaDescription(META.home_meta_description || "");
  applyLanguage("fa");
  handleHashRoute();
})();
