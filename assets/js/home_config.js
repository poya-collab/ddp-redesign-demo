/* Darou Darman Pars (DDP) — Editable Homepage Configuration
 * Swap images, titles, links, statistics, and hero banner slides here
 * without modifying app.js. Directly maps to WordPress ACF Options fields.
 */
window.DDP_HOME_CONFIG = {
  /* Hero Banner Carousel (auto-plays sequentially; add/remove slides freely) */
  heroAutoplayMs: 6500,
  heroSlides: [
    {
      id: "brand-main",
      image: "assets/img/hero-pharma-team.jpg",
      imagePosition: "20% 20%",
      variant: "dark-navy",
      badge_fa: "",
      badge_en: "",
      title1_fa: "داروهای تخصصی شیمیایی و گیاهی",
      title2_fa: "با تکیه بر دانش، کیفیت و ایمنی بیمار",
      lead_fa: "دارو درمان پارس (زیرمجموعه گروه دارویی اوین)؛ همراه کادر درمان و بیماران در ۱۱ حوزه درمانی.",
      cta1_fa: "محصولات",
      cta1_href: "#/products",
      cta2_fa: "درباره ما",
      cta2_href: "#/about",
      title1_en: "Specialty Chemical & Herbal Medicines",
      title2_en: "Driven by Science, Quality & Patient Safety",
      lead_en: "Darou Darman Pars (Avin Darou Group) — supporting clinicians and patients across 11 therapeutic areas.",
      cta1_en: "Products",
      cta2_en: "About Us"
    },
    {
      id: "kidizol-feature",
      image: "assets/img/hero-kidizol-banner.jpg",
      imagePosition: "28% center",
      variant: "soft-teal",
      badge_fa: "معرفی محصول شاخص گوارشی",
      badge_en: "Featured GI Medicine",
      title1_fa: "کیدیزول® (امپرازول)",
      title2_fa: "سوسپانسیون خوراکی",
      title2_ltr: "20 mg / 10 mL",
      lead_fa: "فرمولاسیون تخصصی جهت درمان ریفلاکس معده به مری (GERD)، زخم معده و اثنی‌عشر و ازوفاژیت فرسایشی.",
      cta1_fa: "مشاهده مشخصات کیدیزول",
      cta1_href: "#/products/%DA%A9%DB%8C%D8%AF%DB%8C%D8%B2%D9%88%D9%84",
      cta2_fa: "سایر داروهای گوارشی",
      cta2_href: "#/products?area=%D8%B3%DB%8C%D8%B3%D8%AA%D9%85%20%DA%AF%D9%88%D8%A7%D8%B1%D8%B4%DB%8C",
      title1_en: "Kidizole® (Omeprazole)",
      title2_en: "Oral Suspension —",
      lead_en: "Specialized formulation for gastroesophageal reflux disease (GERD), gastric and duodenal ulcers, and erosive esophagitis.",
      cta1_en: "View Kidizole® Details",
      cta2_en: "All GI Medicines"
    }
  ],

  /* Editable Brand Introduction Block & Animated KPI Counters */
  aboutSection: {
    image: "assets/img/about-qc-brand.jpg",
    kicker_fa: "معرفی شرکت",
    kicker_en: "About DDP",
    title_fa: "تعهد به دسترسی پایدار به داروهای تخصصی",
    title_en: "Committed to Reliable Access to Specialty Medicines",
    body_fa: "شرکت داروسازی دارو درمان پارس (DDP) با بیش از ۲۰ سال فعالیت در صنعت داروی ایران، سبدی متشکل از ۳۸ داروی تخصصی شیمیایی و گیاهی را با تمرکز بر کنترل کیفیت و نیازهای بالینی عرضه می‌کند.",
    body_en: "With over 20 years of presence in Iran's pharmaceutical sector, Darou Darman Pars (DDP) provides 38 specialty chemical and herbal medicines focused on quality control and clinical needs.",
    cta_fa: "آشنایی بیشتر با DDP ←",
    cta_en: "Learn more about DDP →",
    cta_href: "#/about",
    /* Editable Counter Items: change target, prefix, suffix, color, or labels freely */
    stats: [
      { target: 38, prefix_fa: "", suffix_fa: "", prefix_en: "", suffix_en: "", label_fa: "داروی تخصصی", label_en: "Specialty Medicines", color: "#0A2540" },
      { target: 11, prefix_fa: "", suffix_fa: "", prefix_en: "", suffix_en: "", label_fa: "حوزه درمانی", label_en: "Therapeutic Areas", color: "#0052CC" },
      { target: 20, prefix_fa: "", suffix_fa: "+", prefix_en: "", suffix_en: "+", label_fa: "سال سابقه فعالیت", label_en: "Years of Experience", color: "#0F766E" }
    ]
  },

  /* Editable Quality & R&D Block */
  rdSection: {
    image: "assets/img/rd-glassware.jpg",
    kicker_fa: "کیفیت و پژوهش",
    kicker_en: "Quality & R&D",
    title_fa: "کیفیت، از فرمولاسیون تا پایش ایمنی پس از عرضه",
    title_en: "Quality from Formulation to Post-Market Safety",
    body_fa: "واحدهای کنترل کیفیت و پژوهش در دارو درمان پارس بر آزمون‌های آنالیز دستگاهی مطابق ضوابط، مطالعات پایداری و مستندسازی علمی فرآورده‌ها تمرکز دارند تا اثربخشی و ایمنی هر دارو به‌صورت پیوسته پایش شود.",
    body_en: "DDP's Quality Control and R&D teams focus on compliant instrumental analysis, stability studies, and scientific documentation to safeguard medicine efficacy and patient safety.",
    cta_fa: "مشاهده صفحه کیفیت و پژوهش ←",
    cta_en: "Explore Quality & R&D →",
    cta_href: "#/quality-rd"
  }
};
