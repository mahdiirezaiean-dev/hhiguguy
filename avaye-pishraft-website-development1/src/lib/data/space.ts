import type { Category } from "@/lib/types";

export const space: Category = {
  slug: "space-aerospace",
  icon: "Rocket",
  accent: "#3e8e9c",
  title: { fa: "فضا و هوافضا", en: "Space & Aerospace" },
  tagline: { fa: "از مدار زمین تا آسمان", en: "From Earth orbit to the sky" },
  description: {
    fa: "ایران با پرتاب ماهواره‌های بومی و ساخت ماهواره‌بر به جمع معدود کشورهای دارای فناوری فضایی مستقل پیوسته و در هوانوردی نیز به توانمندی‌های چشمگیری دست یافته است.",
    en: "With home-built satellites and launch vehicles, Iran has joined the small club of nations with independent space technology, alongside notable strides in aviation.",
  },
  headlineStat: { value: 9, label: { fa: "کشور دارای فناوری پرتاب مداری", en: "nations with orbital-launch capability" }, suffix: { fa: "مین", en: "th" } },
  achievements: [
    {
      slug: "omid-satellite",
      categorySlug: "space-aerospace",
      year: 2009,
      title: { fa: "ماهواره امید؛ ورود به باشگاه فضایی", en: "Omid satellite: entering the space club" },
      summary: { fa: "نخستین ماهواره بومی ایران با ماهواره‌بر داخلی به مدار رسید.", en: "Iran's first indigenous satellite reached orbit on a domestic launcher." },
      body: {
        fa: "در بهمن ۱۳۸۷ ماهواره تحقیقاتی امید با ماهواره‌بر سفیر از خاک ایران به مدار زمین پرتاب شد و کشور را به نهمین دولت دارای توان پرتاب مداری مستقل تبدیل کرد. این دستاورد که تمام مراحل طراحی، ساخت و پرتاب آن داخلی بود، سرآغاز برنامه فضایی ملی و پرتاب‌های بعدی شد و توان کشور در فناوری‌های سامانه پرتاب، مخابرات فضایی و کنترل مدار را به نمایش گذاشت.",
        en: "In February 2009 the research satellite Omid was launched into Earth orbit aboard the Safir vehicle from Iranian soil, making the country the ninth state with independent orbital-launch capability. Fully designed, built and launched at home, it marked the start of the national space programme and later launches, showcasing capabilities in launch systems, space telecommunications and orbit control.",
      },
      stats: [
        { value: 2009, label: { fa: "سال ورود به باشگاه فضایی", en: "year joining the space club" } },
        { value: 9, prefix: { fa: "کشور ", en: "" }, label: { fa: "دارای پرتاب مداری مستقل", en: "th with orbital launch" } },
      ],
      tags: [{ fa: "ماهواره", en: "Satellite" }, { fa: "پرتاب مداری", en: "Orbital launch" }],
    },
    {
      slug: "khayyam-remote-sensing",
      categorySlug: "space-aerospace",
      year: 2022,
      title: { fa: "سنجش از دور و تصویربرداری فضایی", en: "Remote sensing & space imaging" },
      summary: { fa: "بهره‌گیری از ماهواره‌های تصویربرداری برای مدیریت منابع و کشاورزی.", en: "Imaging satellites for resource management and agriculture." },
      body: {
        fa: "استقرار ماهواره‌های سنجش از دور، داده‌های تصویری ارزشمندی برای مدیریت منابع آب، پایش کشاورزی، مقابله با بلایای طبیعی و برنامه‌ریزی شهری فراهم کرده است. این تصاویر با قدرت تفکیک بالا به سازمان‌های اجرایی امکان می‌دهد تغییرات پوشش گیاهی، خشک‌سالی و توسعه شهری را به‌صورت پیوسته رصد کنند و تصمیم‌های دقیق‌تری بگیرند.",
        en: "Deploying remote-sensing satellites has provided valuable imagery for water-resource management, agricultural monitoring, disaster response and urban planning. These high-resolution images let agencies continuously track vegetation change, drought and urban growth, enabling more precise decisions.",
      },
      stats: [
        { value: 1, suffix: { fa: " متر تفکیک", en: " m resolution" }, label: { fa: "قدرت تفکیک تصویربرداری", en: "imaging resolution" } },
      ],
      tags: [{ fa: "سنجش از دور", en: "Remote sensing" }],
    },
    {
      slug: "space-launch-vehicles",
      categorySlug: "space-aerospace",
      year: 2016,
      title: { fa: "خانواده ماهواره‌برها", en: "Family of launch vehicles" },
      summary: { fa: "توسعه نسل‌های پیاپی ماهواره‌بر با ظرفیت و ارتفاع بیشتر.", en: "Successive launch vehicles with greater capacity and altitude." },
      body: {
        fa: "پس از سفیر، خانواده‌ای از ماهواره‌برها مانند سیمرغ، ذوالجناح و قاصد توسعه یافت که هر نسل توان حمل محموله سنگین‌تر به مدارهای بالاتر را دارد. استفاده از پیشرانه‌های ترکیبی سوخت مایع و جامد و سامانه‌های کنترل پیشرفته، ظرفیت پرتاب کشور را گام‌به‌گام افزایش داده و مسیر رسیدن به مدارهای عملیاتی را هموار کرده است.",
        en: "After Safir, a family of launchers such as Simorgh, Zuljanah and Qased was developed, each generation carrying heavier payloads to higher orbits. Hybrid liquid- and solid-fuel propulsion and advanced control systems have steadily raised the country's launch capacity, paving the way to operational orbits.",
      },
      stats: [
        { value: 500, suffix: { fa: " کیلومتر مدار", en: " km orbit" }, label: { fa: "ارتفاع مدار هدف", en: "target orbit altitude" } },
      ],
      tags: [{ fa: "ماهواره‌بر", en: "Launch vehicle" }],
    },
    {
      slug: "aviation-industry",
      categorySlug: "space-aerospace",
      year: 2013,
      title: { fa: "صنعت هوانوردی و تعمیرات", en: "Aviation & overhaul industry" },
      summary: { fa: "بومی‌سازی تعمیرات اساسی هواپیما و ساخت قطعات هوایی.", en: "Localised aircraft overhaul and aerospace-parts manufacturing." },
      body: {
        fa: "شرکت‌های هوایی کشور توان تعمیرات اساسی موتور و بدنه هواپیماهای مسافری و ساخت هزاران قطعه یدکی هوایی را کسب کرده‌اند. این توانمندی، ناوگان هوایی را با وجود محدودیت‌ها فعال نگه داشته و مهارت نیروی متخصص در مهندسی هوافضا را ارتقا داده است. طراحی هواپیماهای سبک و پهپادهای غیرنظامی نیز بخشی از این مسیر است.",
        en: "National aviation firms have gained the capacity for major engine and airframe overhaul of passenger aircraft and the manufacture of thousands of spare parts. Despite constraints, this capability has kept the fleet operational and advanced the skills of aerospace engineers. Designing light aircraft and civilian drones is part of the same path.",
      },
      stats: [
        { value: 3000, suffix: { fa: "+ قطعه", en: "+ parts" }, label: { fa: "قطعات هوایی بومی", en: "indigenous aerospace parts" } },
      ],
      tags: [{ fa: "هوانوردی", en: "Aviation" }],
    },
    {
      slug: "bio-space-capsule",
      categorySlug: "space-aerospace",
      year: 2010,
      title: { fa: "کاوشگرها و کپسول زیستی", en: "Sounding rockets & bio-capsules" },
      summary: { fa: "پرتاب موجودات زنده به فضا با کاوشگرهای زیستی.", en: "Launching living organisms with biological sounding rockets." },
      body: {
        fa: "برنامه کاوشگرهای زیستی کاوش، موجوداتی مانند موش، لاک‌پشت و میمون را به فضای زیرمداری فرستاد و سالم بازگرداند. این آزمایش‌ها داده‌های ارزشمندی درباره اثر بی‌وزنی و پرتوهای فضایی بر بدن زنده فراهم کرد و گامی مقدماتی در مسیر برنامه‌های سرنشین‌دار و زیست‌فناوری فضایی به شمار می‌رود.",
        en: "The Kavoshgar bio-capsule programme sent organisms such as mice, a tortoise and a monkey into sub-orbital space and returned them safely. These experiments yielded valuable data on the effects of weightlessness and space radiation on living bodies, an early step toward crewed programmes and space biotechnology.",
      },
      stats: [
        { value: 120, suffix: { fa: " کیلومتر", en: " km" }, label: { fa: "ارتفاع پرواز زیرمداری", en: "sub-orbital flight altitude" } },
      ],
      tags: [{ fa: "زیست‌فضا", en: "Space biology" }],
    },
    {
      slug: "communication-satellite",
      categorySlug: "space-aerospace",
      year: 2015,
      title: { fa: "ماهواره‌های مخابراتی و ناوبری", en: "Communication & navigation satellites" },
      summary: { fa: "طراحی ماهواره‌های مخابراتی برای ارتباطات پایدار.", en: "Designing communication satellites for resilient connectivity." },
      body: {
        fa: "پروژه‌های ماهواره‌های مخابراتی با هدف تأمین ارتباطات پایدار، اینترنت مناطق دورافتاده و خدمات ناوبری تعریف شده‌اند. طراحی محموله‌های مخابراتی، آنتن‌های پیشرفته و سامانه‌های کنترل حرارتی و توان، دانش فنی ارزشمندی را در کشور نهادینه کرده و زمینه‌ساز منظومه‌های ماهواره‌ای آینده است.",
        en: "Communication-satellite projects aim to provide resilient connectivity, internet for remote regions and navigation services. Designing communication payloads, advanced antennas and thermal and power-control systems has embedded valuable know-how and set the stage for future satellite constellations.",
      },
      stats: [
        { value: 36000, suffix: { fa: " کیلومتر", en: " km" }, label: { fa: "هدف مدار زمین‌آهنگ", en: "geostationary orbit target" } },
      ],
      tags: [{ fa: "مخابرات فضایی", en: "Space comms" }],
    },
    {
      slug: "space-research-institute",
      categorySlug: "space-aerospace",
      year: 2008,
      title: { fa: "پژوهشگاه و زیرساخت فضایی", en: "Space research & infrastructure" },
      summary: { fa: "ساخت پایگاه‌های پرتاب، ایستگاه‌های ردیابی و پژوهشگاه فضایی.", en: "Launch bases, tracking stations and a space research institute." },
      body: {
        fa: "توسعه پایگاه‌های فضایی، ایستگاه‌های ردیابی و کنترل، و پژوهشگاه فضایی، بدنه‌ای علمی و صنعتی برای برنامه فضایی کشور فراهم کرده است. این زیرساخت‌ها امکان طراحی، آزمون و مدیریت مأموریت‌های مداری را در داخل فراهم می‌کنند و صدها مهندس و پژوهشگر را در این حوزه پرورش داده‌اند.",
        en: "Building launch bases, tracking-and-control stations and a space research institute has created a scientific and industrial backbone for the national space programme. This infrastructure enables in-country design, testing and management of orbital missions and has trained hundreds of engineers and researchers.",
      },
      stats: [
        { value: 2, label: { fa: "پایگاه اصلی فضایی", en: "main space bases" } },
      ],
      tags: [{ fa: "زیرساخت", en: "Infrastructure" }],
    },
    {
      slug: "student-satellites",
      categorySlug: "space-aerospace",
      year: 2017,
      title: { fa: "ماهواره‌های دانشگاهی و مکعبی", en: "University & cube satellites" },
      summary: { fa: "ساخت ماهواره‌های کوچک آموزشی و پژوهشی توسط دانشگاه‌ها.", en: "Small educational and research satellites built by universities." },
      body: {
        fa: "دانشگاه‌های کشور با ساخت ماهواره‌های کوچک و مکعبی، نسلی از مهندسان جوان فضایی را تربیت کرده‌اند. این ماهواره‌ها برای آزمون فناوری‌های نو، تصویربرداری و آزمایش‌های علمی طراحی می‌شوند و پلی میان آموزش دانشگاهی و صنعت فضایی کشور به شمار می‌روند.",
        en: "By building small and cube satellites, national universities have trained a generation of young space engineers. These satellites are designed to test new technologies, capture imagery and run scientific experiments, bridging university education and the national space industry.",
      },
      stats: [
        { value: 10, suffix: { fa: "+ ماهواره", en: "+ satellites" }, label: { fa: "ماهواره دانشگاهی", en: "university satellites" } },
      ],
      tags: [{ fa: "آموزش فضایی", en: "Space education" }],
    },
  ],
};
