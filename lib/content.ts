export type Locale = "en" | "fa";

export const content = {
  en: {
    nav: {
      work: "Work",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Frontend Developer",
      name: "Helia Hasankhani",
      tagline:
        "I build interfaces at the edge of web and 3D — Next.js, Three.js and GSAP on the front end, Flutter on mobile.",
      ctaPrimary: "View projects",
      ctaSecondary: "Download resume",
      viewportLabel: "live viewport",
    },
    profile: {
      eyebrow: "Profile",
      title: "Spec sheet",
      body: "Frontend developer with 8 years of experience across responsive web and cross-platform mobile — from freelance products to a 3-year run at a digital-twin startup. I build interfaces in Next.js with Three.js and GSAP for motion and 3D, and ship mobile apps with Flutter/Dart, on a solid CSS/Sass/Bootstrap foundation. My background in AI-focused image processing research shapes how I approach product work.",
      facts: [
        { k: "Role", v: "Frontend Developer" },
        { k: "Experience", v: "8 years" },
        { k: "Based in", v: "Qom, Iran" },
        { k: "Core stack", v: "Next.js · Three.js · GSAP · Flutter" },
      ],
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Technical skills",
      groups: [
        {
          label: "Web",
          items: [
            "JavaScript",
            "TypeScript",
            "Next.js",
            "React",
            "Three.js",
            "GSAP",
            "HTML",
            "CSS",
            "Sass",
            "Bootstrap",
            "WordPress",
            "REST APIs",
          ],
        },
        { label: "Mobile", items: ["Flutter", "Dart", "Android (Java)"] },
        {
          label: "Data & Tooling",
          items: ["Jotai", "Chart.js", "Tweakpane", "PostgreSQL", "Git / GitHub", "ESLint"],
        },
        {
          label: "Also",
          items: ["Python (Django)", "Java", "C/C++", "MATLAB", "Stripe & Zarinpal integration"],
        },
      ],
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects",
      items: [
        {
          tag: "Flagship · Startup",
          title: "Spatium — Digital Twin Platform",
          period: "2023 – 2026",
          description:
            "Frontend for a platform that generates and scales digital twins of physical spaces — 3D scene rendering, spatial geometry, and data dashboards.",
          stack: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Tweakpane", "Chart.js", "Jotai"],
          link: { label: "spatium.digital", href: "https://spatium.digital" },
        },
        {
          tag: "Freelance",
          title: "Meditation App",
          period: "2019 – 2023",
          description:
            "iOS & Android meditation app for English-speaking Muslims, with Stripe subscriptions and push notifications.",
          stack: ["Flutter", "PostgreSQL", "REST API", "Stripe"],
        
          link: undefined,
        },
        {
          tag: "Freelance",
          title: "Order App",
          period: "2019 – 2023",
          description: "Digitized a company's manual carpet-order process into a mobile ordering system.",
          stack: ["Flutter", "REST API"],
        
          link: undefined,
        },
        {
          tag: "Freelance",
          title: "Shopping App",
          period: "2019 – 2023",
          description: "Android e-commerce app with secure checkout via the Zarinpal payment gateway.",
          stack: ["Android", "Java", "Zarinpal"],
        
          link: undefined,
        },
        {
          tag: "Freelance · Web",
          title: "Restaurant Website",
          period: "2019 – 2023",
          description: "Marketing site built with Next.js and Tailwind CSS.",
          stack: ["Next.js", "Tailwind CSS"],
          link: { label: "Live site", href: "https://resturant-neon.vercel.app/" },
        },
        {
          tag: "Freelance · Mobile",
          title: "Football Prediction, Face Detector & Konum",
          period: "2019 – 2023",
          description:
            "Independent Flutter apps covering data-driven UI, on-device detection, and location features.",
          stack: ["Flutter"],
        
          link: undefined,
        },
      ],
    },
    experience: {
      eyebrow: "Timeline",
      title: "Experience",
      items: [
        {
          period: "May 2023 – Feb 2026",
          role: "Frontend Developer",
          org: "Spatium — digital-twin startup",
          note: "Role ended when the company's operations were disrupted by the Iran war.",
          bullets: [
            "Built and maintained core frontend features of Spatium's Next.js/React/TypeScript platform for generating and viewing digital twins",
            "Developed interactive 3D scene rendering and camera/object interaction with Three.js, using Tweakpane for real-time debug and tuning controls",
            "Implemented spatial geometry features — polygon clipping and boolean operations — with martinez-polygon-clipping",
            "Built data dashboards with Chart.js and managed application state with Jotai",
            "Designed interface animations and micro-interactions with GSAP",
          ],
        },
        {
          period: "2019 – 2023",
          role: "Freelance Frontend & Mobile Developer",
          org: "Independent — multiple clients",
          note: "",
          bullets: [
            "Shipped Flutter apps end-to-end: meditation, ordering, shopping and utility apps",
            "Built and animated Next.js sites, including a personal portfolio (Next.js + Three.js)",
            "Delivered responsive WordPress sites for pharmaceutical and corporate clients",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let's work together",
      body: "Open to frontend and mobile roles, and freelance projects that need real 3D or motion work.",
      email: "helia.hasankhani@gmail.com",
      github: "github.com/HeliaHasankhani",
      linkedin: "LinkedIn",
      resumeEn: "Resume (EN)",
      resumeFa: "Resume (FA)",
    },
    footer: {
      built: "Designed & built with Next.js, Three.js and GSAP.",
    },
  },
  fa: {
    nav: {
      work: "نمونه‌کارها",
      skills: "مهارت‌ها",
      experience: "سوابق",
      contact: "تماس",
    },
    hero: {
      eyebrow: "برنامه‌نویس فرانت‌اند",
      name: "هلیا حسن‌خانی",
      tagline:
        "رابط‌هایی در مرز وب و سه‌بعدی می‌سازم — Next.js، Three.js و GSAP برای فرانت‌اند، Flutter برای موبایل.",
      ctaPrimary: "مشاهده نمونه‌کارها",
      ctaSecondary: "دانلود رزومه",
      viewportLabel: "نمای زنده",
    },
    profile: {
      eyebrow: "معرفی",
      title: "برگه مشخصات",
      body: "برنامه‌نویس فرانت‌اند با ۸ سال سابقه در وب واکنش‌گرا و اپلیکیشن‌های موبایل چندسکویی؛ از پروژه‌های فریلنس تا سه سال فعالیت در یک استارتاپ. رابط‌های کاربری را با Next.js می‌سازم و برای انیمیشن و سه‌بعدی از Three.js و GSAP استفاده می‌کنم، و اپلیکیشن موبایل را با Flutter و Dart توسعه می‌دهم؛ همه بر پایه‌ای قوی از CSS، Sass و Bootstrap. سابقه‌ی پژوهشی در پردازش تصویر مبتنی بر هوش مصنوعی، به شکلی که به کارم نگاه می‌کنم شکل داده است.",
      facts: [
        { k: "نقش", v: "برنامه‌نویس فرانت‌اند" },
        { k: "سابقه", v: "۸ سال" },
        { k: "محل", v: "تهران ، ایران" },
        { k: "استک اصلی", v: "Next.js · Three.js · GSAP · Flutter" },
      ],
    },
    skills: {
      eyebrow: "توانمندی‌ها",
      title: "مهارت‌های فنی",
      groups: [
        {
          label: "وب",
          items: [
            "JavaScript",
            "TypeScript",
            "Next.js",
            "React",
            "Three.js",
            "GSAP",
            "HTML",
            "CSS",
            "Sass",
            "Bootstrap",
            "WordPress",
            "REST APIs",
          ],
        },
        { label: "موبایل", items: ["Flutter", "Dart", "اندروید (Java)"] },
        {
          label: "داده و ابزارها",
          items: ["Jotai", "Chart.js", "Tweakpane", "PostgreSQL", "Git / GitHub", "ESLint"],
        },
        {
          label: "سایر",
          items: ["Python (Django)", "Java", "C/C++", "MATLAB", "اتصال Stripe و زرین‌پال"],
        },
      ],
    },
    projects: {
      eyebrow: "نمونه‌کارهای منتخب",
      title: "پروژه‌ها",
      items: [
        {
          tag: "پروژه اصلی · استارتاپ",
          title: " Spatium - Digital Twin Platform",
          period: "۲۰۲۳ – ۲۰۲۶",
          description:
            "فرانت‌اند پلتفرمی برای ساخت و مقیاس‌پذیری دوقلوهای دیجیتال از فضاهای فیزیکی — رندر سه‌بعدی، هندسه فضایی و داشبورد داده.",
          stack: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Tweakpane", "Chart.js", "Jotai"],
          link: { label: "spatium.digital", href: "https://spatium.digital" },
        },
        {
          tag: "فریلنس",
          title: "اپلیکیشن مدیتیشن",
          period: "۲۰۱۹ – ۲۰۲۳",
          description: "اپلیکیشن مدیتیشن iOS و اندروید برای مسلمانان انگلیسی‌زبان، با اشتراک Stripe و پوش نوتیفیکیشن.",
          stack: ["Flutter", "PostgreSQL", "REST API", "Stripe"],
        
          link: undefined,
        },
        {
          tag: "فریلنس",
          title: "اپلیکیشن ثبت سفارش",
          period: "۲۰۱۹ – ۲۰۲۳",
          description: "دیجیتالی‌سازی فرایند دستی ثبت سفارش فرش یک شرکت در قالب اپلیکیشن موبایل.",
          stack: ["Flutter", "REST API"],
        
          link: undefined,
        },
        {
          tag: "فریلنس",
          title: "اپلیکیشن فروشگاهی",
          period: "۲۰۱۹ – ۲۰۲۳",
          description: "اپلیکیشن فروشگاهی اندروید با پرداخت امن از طریق درگاه زرین‌پال.",
          stack: ["Android", "Java", "زرین‌پال"],
        
          link: undefined,
        },
        {
          tag: "فریلنس · وب",
          title: "وب‌سایت رستوران",
          period: "۲۰۱۹ – ۲۰۲۳",
          description: "سایت معرفی ساخته‌شده با Next.js و Tailwind CSS.",
          stack: ["Next.js", "Tailwind CSS"],
          link: { label: "مشاهده سایت", href: "https://resturant-neon.vercel.app/" },
        },
        {
          tag: "فریلنس · موبایل",
          title: "پیش‌بینی فوتبال، تشخیص چهره و کونوم",
          period: "۲۰۱۹ – ۲۰۲۳",
          description: "اپلیکیشن‌های مستقل Flutter با رابط کاربری داده‌محور، تشخیص روی دستگاه و امکانات مکان‌یابی.",
          stack: ["Flutter"],
        
          link: undefined,
        },
      ],
    },
    experience: {
      eyebrow: "جدول زمانی",
      title: "سوابق کاری",
      items: [
        {
          period: "می ۲۰۲۳ – فوریه ۲۰۲۶",
          role: "برنامه‌نویس فرانت‌اند",
          org: "Spatium - Digital Twin Platform",
          note: "همکاری به دلیل اختلال در فعالیت شرکت بر اثر جنگ ایران پایان یافت.",
          bullets: [
            "توسعه و نگهداری بخش‌های اصلی فرانت‌اند پلتفرم وب اسپاتیوم با Next.js، React و TypeScript",
            "رندر تعاملی صحنه‌های سه‌بعدی و تعامل دوربین/اشیاء با Three.js، همراه با Tweakpane",
            "پیاده‌سازی ویژگی‌های هندسی فضایی با کتابخانه‌ی martinez-polygon-clipping",
            "ساخت داشبوردهای داده با Chart.js و مدیریت state با Jotai",
            "طراحی انیمیشن‌ها و ریزتعامل‌های رابط کاربری با GSAP",
          ],
        },
        {
          period: "۲۰۱۹ – ۲۰۲۳",
          role: "برنامه‌نویس فریلنس فرانت‌اند و موبایل",
          org: "فریلنس — چند کارفرما",
          note: "",
          bullets: [
            "ساخت کامل اپلیکیشن‌های Flutter: مدیتیشن، ثبت سفارش، فروشگاهی و کاربردی",
            "ساخت و انیمیشن‌سازی سایت‌های Next.js، از جمله پورتفولیوی شخصی (Next.js + Three.js)",
            "طراحی وب‌سایت‌های واکنش‌گرا با وردپرس برای مشتریان دارویی و شرکتی",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "در تماس باشید",
      title: "بیایید همکاری کنیم",
      body: "برای نقش‌های فرانت‌اند و موبایل، و پروژه‌های فریلنسی که به کار سه‌بعدی یا انیمیشن واقعی نیاز دارند، در دسترسم.",
      email: "helia.hasankhani@gmail.com",
      github: "github.com/HeliaHasankhani",
      linkedin: "لینکدین",
      resumeEn: "رزومه (انگلیسی)",
      resumeFa: "رزومه (فارسی)",
    },
    footer: {
      built: "طراحی و ساخت با Next.js، Three.js و GSAP.",
    },
  },
} as const;
