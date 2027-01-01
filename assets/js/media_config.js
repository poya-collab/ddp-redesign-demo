/* Darou Darman Pars (DDP) — Centralized Media Library & Motion Configuration (v4.0)
 * ===================================================================================
 * ARCHITECTURAL BLUEPRINT FOR WORDPRESS (ACF Options Page / Media Library):
 * Every image, video, poster, focal point, mobile crop, and motion toggle lives here
 * instead of being hardcoded inside PHP templates, CSS, or app.js.
 *
 * Future Asset Replacement Workflow:
 * 1. Upload official company photos/videos to the WordPress Media Library.
 * 2. Pick the corresponding slot in DDP Theme Settings (ACF Options / Page Fields).
 * 3. Layouts adapt automatically via focal points (object-position), aspect ratios,
 *    optional mobile crops, and video poster fallbacks — zero code edits required.
 *
 * Note: Conceptual/generated assets in this demo are temporary visual placeholders
 * until official corporate photography and video are supplied by DDP.
 */
window.DDP_MEDIA_CONFIG = {
  /* Global Motion & Animation Controls (maps to WP Admin > DDP Settings > Motion) */
  motion: {
    enabled: true,
    respectReducedMotion: true,
    heroKenBurns: true,         // Slow subtle zoom (1.0 -> 1.045) on active hero slide
    heroKenBurnsMs: 7000,
    scrollReveal: true,         // Staggered fade/lift reveals via IntersectionObserver
    scrollRevealDurationMs: 560,
    timelineProgress: true,     // Progressive center-spine draw on #/about timeline
    readingProgress: true,      // Thin top progress bar on articles/events/#about
    imageHoverZoom: true,       // Subtle GPU scale on editorial/product card media
    disableHeavyMotionOnMobile: true
  },

  /* Page Hero Media Slots (supports image, mobileImage, focalPoint, optional videoUrl & poster) */
  heroes: {
    about: {
      desktopImage: "assets/img/about-qc-brand.jpg",
      mobileImage: "",
      focalPoint: "28% 24%",
      videoUrl: "",
      poster: "assets/img/about-qc-brand.jpg",
      alt_fa: "کارشناس کنترل کیفیت در آزمایشگاه مدرن داروسازی دارو درمان پارس",
      alt_en: "Quality control specialist in a modern pharmaceutical laboratory"
    },
    products: {
      desktopImage: "assets/img/hero-products-directory.jpg",
      mobileImage: "",
      focalPoint: "30% 48%",
      videoUrl: "",
      poster: "assets/img/hero-products-directory.jpg",
      alt_fa: "چیدمان مفهومی فرآورده‌ها و ویال‌های دارویی در نورپردازی علمی",
      alt_en: "Conceptual studio arrangement of unbranded pharmaceutical vials and forms"
    },
    quality_rd: {
      desktopImage: "assets/img/hero-quality-rd.jpg",
      mobileImage: "",
      focalPoint: "26% 45%",
      videoUrl: "",
      poster: "assets/img/hero-quality-rd.jpg",
      alt_fa: "تجهیزات آنالیز دستگاهی و آزمایشگاه تحقیق و توسعه داروسازی",
      alt_en: "Analytical chromatography instrumentation in a pharmaceutical research laboratory"
    },
    news: {
      desktopImage: "assets/img/news-medical-research.jpg",
      mobileImage: "",
      focalPoint: "35% 30%",
      videoUrl: "",
      poster: "assets/img/news-medical-research.jpg",
      alt_fa: "گفت‌وگوی علمی متخصصان حوزه سلامت و داروسازی",
      alt_en: "Scientific discussion between healthcare and pharmaceutical professionals"
    },
    contact: {
      desktopImage: "assets/img/hero-contact-hq.jpg",
      mobileImage: "",
      focalPoint: "28% 50%",
      videoUrl: "",
      poster: "assets/img/hero-contact-hq.jpg",
      alt_fa: "فضای معماری مدرن و روشن دفتر مرکزی یک مجموعه داروسازی",
      alt_en: "Contemporary bright architectural atrium of a pharmaceutical headquarters"
    }
  },

  /* Quality & R&D Page Process Imagery */
  quality_rd_blocks: {
    formulation: {
      desktopImage: "assets/img/rd-glassware.jpg",
      focalPoint: "50% 45%",
      alt_fa: "تجهیزات شیشه‌ای و محیط پژوهش فرمولاسیون دارویی",
      alt_en: "Pharmaceutical formulation laboratory glassware and research bench"
    },
    qc: {
      desktopImage: "assets/img/placeholder-lab-qc.jpg",
      focalPoint: "50% 45%",
      alt_fa: "آزمون‌های کنترل کیفیت و تجهیزات آنالیز دستگاهی",
      alt_en: "Quality control laboratory instrumentation and analytical testing"
    },
    stability: {
      desktopImage: "assets/img/placeholder-stability-study.jpg",
      focalPoint: "50% 45%",
      alt_fa: "شرایط کنترل‌شده برای مطالعات پایداری فرآورده‌های دارویی",
      alt_en: "Controlled environment for pharmaceutical stability studies"
    }
  },

  /* News & Journal Media Slots (Zero reuse with About Departments) */
  journal: {
    congress_event: "assets/img/congress-cardio-25.jpg",
    diabetes_article: "assets/img/article-diabetes-ckd.jpg",
    scientific_note: "assets/img/journal-science-editorial.jpg"
  },

  /* Subtle Visual Theme Accents per Therapeutic Area (11 areas — no fake medical imagery) */
  areaThemes: {
    "قلبی و عروقی": { accent: "#0052CC", tint: "#EEF4FF", gradient: "linear-gradient(135deg, #0A2540 0%, #0052CC 100%)" },
    "سیستم گوارشی": { accent: "#0F766E", tint: "#ECFDF5", gradient: "linear-gradient(135deg, #0A2540 0%, #0F766E 100%)" },
    "ضد دیابت": { accent: "#0369A1", tint: "#F0F9FF", gradient: "linear-gradient(135deg, #0A2540 0%, #0369A1 100%)" },
    "مغز و اعصاب": { accent: "#1D4ED8", tint: "#EFF6FF", gradient: "linear-gradient(135deg, #0A2540 0%, #1D4ED8 100%)" },
    "بیماری‌های نادر و متابولیک": { accent: "#0D9488", tint: "#F0FDFA", gradient: "linear-gradient(135deg, #072A38 0%, #0D9488 100%)" },
    "بیماری‌های عفونی": { accent: "#0F766E", tint: "#ECFDF5", gradient: "linear-gradient(135deg, #06283D 0%, #0F766E 100%)" },
    "سیستم تنفسی و آلرژی": { accent: "#0284C7", tint: "#F0F9FF", gradient: "linear-gradient(135deg, #0A2540 0%, #0284C7 100%)" },
    "ضد درد و التهاب": { accent: "#1E40AF", tint: "#EEF2FF", gradient: "linear-gradient(135deg, #0A2540 0%, #1E40AF 100%)" },
    "داروهای گیاهی": { accent: "#047857", tint: "#ECFDF5", gradient: "linear-gradient(135deg, #062C22 0%, #047857 100%)" },
    "جایگزین مخدر": { accent: "#334155", tint: "#F1F5F9", gradient: "linear-gradient(135deg, #0A2540 0%, #334155 100%)" },
    "سلامت مردان": { accent: "#0052CC", tint: "#EEF4FF", gradient: "linear-gradient(135deg, #0A2540 0%, #0369A1 100%)" }
  }
};
