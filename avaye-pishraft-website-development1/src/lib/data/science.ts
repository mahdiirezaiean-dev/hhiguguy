import type { Category } from "@/lib/types";

export const science: Category = {
  slug: "science-technology",
  icon: "FlaskConical",
  accent: "#3e9e82",
  title: { fa: "علم و فناوری", en: "Science & Technology" },
  tagline: { fa: "از نانو تا هوش مصنوعی", en: "From nano to artificial intelligence" },
  description: {
    fa: "ایران در دو دهه اخیر به یکی از پرشتاب‌ترین کشورهای جهان در رشد تولید علم بدل شده است؛ رشدی که در نانوفناوری، فناوری‌های کوانتومی، ابررایانه و علوم پایه خود را نشان می‌دهد.",
    en: "Over two decades Iran has become one of the fastest-growing nations in scientific output, with strength spanning nanotechnology, quantum technologies, supercomputing and the basic sciences.",
  },
  headlineStat: { value: 4, decimals: 0, prefix: { fa: "رتبه ", en: "Rank " }, suffix: { fa: " جهان در نانو", en: " globally in nano" }, label: { fa: "جایگاه علمی در نانوفناوری", en: "Global standing in nanotechnology" } },
  achievements: [
    {
      slug: "nanotechnology-leadership",
      categorySlug: "science-technology",
      year: 2005,
      title: { fa: "پیشتازی در نانوفناوری", en: "Leadership in nanotechnology" },
      summary: { fa: "حضور ایران میان چند کشور نخست جهان در تولید مقالات و محصولات نانو.", en: "Iran among the world's top nations in nano publications and products." },
      body: {
        fa: "ستاد ویژه توسعه فناوری نانو از اوایل دهه ۱۳۸۰ نقشه‌ای بلندمدت برای این حوزه ترسیم کرد. امروز ایران به‌طور مداوم میان چهار کشور نخست جهان از نظر شمار مقالات علمی نانو قرار می‌گیرد و صدها شرکت دانش‌بنیان محصولاتی از پوشش‌های ضدباکتری و فیلترهای آب گرفته تا مواد ساختمانی نانویی و داروهای هدفمند را به بازار داخلی و صادراتی رسانده‌اند. شبکه آزمایشگاهی گسترده، استانداردسازی ملی و آموزش نیروی متخصص، این جایگاه را پایدار کرده است.",
        en: "Since the early 2000s a dedicated national nanotechnology initiative charted a long-term roadmap for the field. Iran now consistently ranks among the world's top four countries by nano publications, while hundreds of knowledge-based firms have brought products to market and export — from antibacterial coatings and water filters to nano construction materials and targeted drugs. A wide laboratory network, national standardisation and specialist training have made this standing durable.",
      },
      stats: [
        { value: 20000, suffix: { fa: "+", en: "+" }, label: { fa: "مقاله نانو در سال‌های اخیر", en: "Nano papers in recent years" } },
        { value: 350, suffix: { fa: "+", en: "+" }, label: { fa: "شرکت فعال نانو", en: "Active nano companies" } },
      ],
      tags: [{ fa: "نانو", en: "Nano" }, { fa: "مواد پیشرفته", en: "Advanced materials" }],
    },
    {
      slug: "stem-cell-research",
      categorySlug: "science-technology",
      year: 2003,
      title: { fa: "پژوهش‌های سلول‌های بنیادی", en: "Stem-cell research" },
      summary: { fa: "ورود ایران به جمع معدود کشورهای دارای فناوری تولید و کاربرد سلول‌های بنیادی.", en: "Iran joins the few nations mastering stem-cell production and therapy." },
      body: {
        fa: "پژوهشگاه رویان و مراکز همکار، ایران را به یکی از کشورهای پیشرو منطقه در زیست‌فناوری سلول‌های بنیادی تبدیل کرده‌اند. تولید نخستین موجودات شبیه‌سازی‌شده کشور، درمان‌های سلولی برای بیماری‌های قلبی و پوستی، و بانک‌های ذخیره سلول از دستاوردهای شاخص این مسیرند. این پژوهش‌ها زمینه‌ساز پزشکی بازساختی و تولید داروهای زیستی شده و ده‌ها مقاله و ثبت اختراع بین‌المللی به همراه داشته است.",
        en: "The Royan Institute and partner centres have made Iran a regional leader in stem-cell biotechnology. The country's first cloned animals, cell therapies for cardiac and skin conditions, and cell banks are landmark results of this path. Such research underpins regenerative medicine and biologic-drug production, and has produced dozens of papers and international patents.",
      },
      stats: [
        { value: 3, label: { fa: "کشور پیشرو منطقه", en: "leading nation in region" } },
        { value: 100, suffix: { fa: "+", en: "+" }, label: { fa: "پروژه پژوهشی سلولی", en: "cell research projects" } },
      ],
      tags: [{ fa: "زیست‌فناوری", en: "Biotech" }, { fa: "پزشکی بازساختی", en: "Regenerative medicine" }],
    },
    {
      slug: "supercomputing",
      categorySlug: "science-technology",
      year: 2021,
      title: { fa: "ابررایانه‌های ملی", en: "National supercomputers" },
      summary: { fa: "طراحی و ساخت ابررایانه‌های پرقدرت برای پژوهش و هوش مصنوعی.", en: "Home-built high-performance computers for research and AI." },
      body: {
        fa: "با محدودیت‌های وارداتی، مراکز دانشگاهی کشور به سمت طراحی ابررایانه‌های بومی حرکت کردند. ابررایانه‌هایی با توان پردازشی چند صد ترافلاپس برای شبیه‌سازی‌های آب‌وهوایی، داروسازی محاسباتی و آموزش مدل‌های هوش مصنوعی به بهره‌برداری رسیده‌اند. این زیرساخت، خودکفایی در محاسبات سنگین علمی را ممکن کرده و پایه‌ای برای توسعه مدل‌های زبانی و بینایی ماشین بومی است.",
        en: "Facing import limits, national research centres moved to design indigenous supercomputers. Machines delivering several hundred teraflops now serve climate simulation, computational pharmacology and AI model training. This infrastructure enables self-reliance in heavy scientific computing and forms a base for home-grown language and machine-vision models.",
      },
      stats: [
        { value: 100, suffix: { fa: " ترافلاپس+", en: " TFLOPS+" }, label: { fa: "توان پردازشی", en: "Processing power" } },
      ],
      tags: [{ fa: "ابررایانه", en: "Supercomputing" }, { fa: "هوش مصنوعی", en: "AI" }],
    },
    {
      slug: "science-growth",
      categorySlug: "science-technology",
      year: 2018,
      title: { fa: "جهش تولید علم", en: "Surge in scientific output" },
      summary: { fa: "رشد چشمگیر تعداد مقالات علمی و ارتقای جایگاه جهانی.", en: "Dramatic growth in publications and global ranking." },
      body: {
        fa: "بر پایه پایگاه‌های استنادی بین‌المللی، ایران در سال‌های اخیر به جمع پانزده کشور نخست جهان در تولید علم راه یافته و در برخی حوزه‌ها مانند شیمی، مهندسی و پزشکی جایگاه بالاتری دارد. این رشد حاصل گسترش دانشگاه‌ها، افزایش دانشجویان تحصیلات تکمیلی و سیاست حمایت از پژوهش است. سهم مقالات پراستناد و همکاری‌های بین‌المللی نیز روندی صعودی داشته است.",
        en: "According to international citation databases, Iran has entered the world's top fifteen in scientific output in recent years, ranking higher still in fields such as chemistry, engineering and medicine. This growth stems from university expansion, more graduate students and research-support policy. The share of highly cited papers and international collaborations has also risen steadily.",
      },
      stats: [
        { value: 15, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان در تولید علم", en: "in world scientific output" } },
        { value: 70000, suffix: { fa: "+", en: "+" }, label: { fa: "مقاله سالانه", en: "papers per year" } },
      ],
      tags: [{ fa: "پژوهش", en: "Research" }],
    },
    {
      slug: "quantum-technology",
      categorySlug: "science-technology",
      year: 2022,
      title: { fa: "گام‌های فناوری کوانتومی", en: "Steps in quantum technology" },
      summary: { fa: "ورود به پژوهش‌های محاسبات و ارتباطات کوانتومی.", en: "Entry into quantum computing and communication research." },
      body: {
        fa: "آزمایشگاه‌های دانشگاهی کشور در سال‌های اخیر نخستین پردازنده‌های کوانتومی آزمایشی چند کیوبیتی و سامانه‌های توزیع کلید کوانتومی را رونمایی کرده‌اند. هرچند این حوزه در آغاز راه است، اما تربیت پژوهشگران، ساخت تجهیزات آزمایشگاهی بومی و پیوستن به مرزهای دانش، ایران را در نقشه جهانی فناوری کوانتومی قرار داده است.",
        en: "In recent years national university labs have unveiled the country's first experimental multi-qubit quantum processors and quantum-key-distribution systems. Though the field is nascent, training researchers, building indigenous lab equipment and reaching the frontier of knowledge have placed Iran on the global quantum-technology map.",
      },
      stats: [
        { value: 1, label: { fa: "نخستین پردازنده کوانتومی بومی", en: "first indigenous quantum processor" } },
      ],
      tags: [{ fa: "کوانتوم", en: "Quantum" }],
    },
    {
      slug: "knowledge-based-economy",
      categorySlug: "science-technology",
      year: 2019,
      title: { fa: "اقتصاد دانش‌بنیان", en: "Knowledge-based economy" },
      summary: { fa: "رشد شرکت‌های دانش‌بنیان و استارتاپ‌ها در سراسر کشور.", en: "Growth of knowledge-based firms and startups nationwide." },
      body: {
        fa: "شمار شرکت‌های دانش‌بنیان کشور از چند صد به بیش از ده هزار شرکت رسیده و اکوسیستم استارتاپی پرجنبی در حوزه‌های فین‌تک، سلامت دیجیتال، لجستیک و بازی‌سازی شکل گرفته است. این شرکت‌ها صدها هزار شغل تخصصی ایجاد کرده و بخشی از نیاز کشور به محصولات فناورانه را داخلی‌سازی کرده‌اند؛ از تجهیزات پزشکی تا نرم‌افزارهای صنعتی.",
        en: "The number of knowledge-based companies has grown from a few hundred to more than ten thousand, alongside a lively startup ecosystem in fintech, digital health, logistics and gaming. These firms have created hundreds of thousands of skilled jobs and localised part of the country's need for technological products — from medical devices to industrial software.",
      },
      stats: [
        { value: 10000, suffix: { fa: "+", en: "+" }, label: { fa: "شرکت دانش‌بنیان", en: "knowledge-based firms" } },
        { value: 300000, suffix: { fa: "+", en: "+" }, label: { fa: "اشتغال تخصصی", en: "specialist jobs" } },
      ],
      tags: [{ fa: "استارتاپ", en: "Startups" }, { fa: "اقتصاد", en: "Economy" }],
    },
    {
      slug: "national-internet-infrastructure",
      categorySlug: "science-technology",
      year: 2016,
      title: { fa: "زیرساخت ارتباطات و داده", en: "Communications & data infrastructure" },
      summary: { fa: "گسترش فیبر نوری، مراکز داده و شبکه ملی اطلاعات.", en: "Expansion of fibre, data centres and national information network." },
      body: {
        fa: "توسعه شبکه فیبر نوری بین‌شهری و درون‌شهری، ساخت مراکز داده بزرگ و افزایش پهنای باند بین‌الملل، دسترسی به اینترنت پرسرعت را به میلیون‌ها خانوار رسانده است. سکوهای بومی پیام‌رسان، خدمات ابری و درگاه‌های پرداخت الکترونیک نیز رشد چشمگیری داشته‌اند و اقتصاد دیجیتال کشور را تقویت کرده‌اند.",
        en: "Expanding intercity and urban fibre networks, building large data centres and increasing international bandwidth have brought high-speed internet to millions of households. Home-grown messaging platforms, cloud services and electronic payment gateways have also grown markedly, strengthening the digital economy.",
      },
      stats: [
        { value: 130000, suffix: { fa: " کیلومتر فیبر", en: " km fibre" }, label: { fa: "شبکه فیبر نوری", en: "fibre network" } },
      ],
      tags: [{ fa: "ارتباطات", en: "Telecom" }, { fa: "داده", en: "Data" }],
    },
    {
      slug: "laser-photonics",
      categorySlug: "science-technology",
      year: 2014,
      title: { fa: "لیزر و فوتونیک", en: "Laser & photonics" },
      summary: { fa: "ساخت انواع لیزرهای صنعتی، پزشکی و پژوهشی در داخل.", en: "Domestic production of industrial, medical and research lasers." },
      body: {
        fa: "پژوهشگاه‌های تخصصی لیزر کشور طیف گسترده‌ای از سامانه‌های لیزری را طراحی و تولید کرده‌اند؛ از لیزرهای پزشکی برای جراحی و زیبایی تا لیزرهای برش صنعتی و سامانه‌های اندازه‌گیری دقیق. بومی‌سازی این فناوری، وابستگی به واردات را کاهش داده و پایه‌ای برای صنایع فوتونیک، سنجش از دور و فناوری‌های دفاعی فراهم کرده است.",
        en: "Specialist national laser institutes have designed and produced a broad range of laser systems — from medical lasers for surgery and aesthetics to industrial cutting lasers and precision-measurement systems. Localising this technology has cut import dependence and laid a base for photonics, remote sensing and defence technologies.",
      },
      stats: [
        { value: 40, suffix: { fa: "+ نوع لیزر", en: "+ laser types" }, label: { fa: "تنوع محصولات لیزری", en: "range of laser products" } },
      ],
      tags: [{ fa: "لیزر", en: "Laser" }, { fa: "فوتونیک", en: "Photonics" }],
    },
  ],
};
