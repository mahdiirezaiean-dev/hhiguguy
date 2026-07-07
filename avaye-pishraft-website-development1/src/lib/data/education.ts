import type { Category } from "@/lib/types";

export const education: Category = {
  slug: "education-university",
  icon: "GraduationCap",
  accent: "#7d6bb0",
  title: { fa: "آموزش و دانشگاه", en: "Education & Universities" },
  tagline: { fa: "از کلاس تا آزمایشگاه", en: "From classroom to laboratory" },
  description: {
    fa: "گسترش چشمگیر آموزش عالی، افزایش باسوادی و حضور دانشگاه‌های ایرانی در رتبه‌بندی‌های جهانی، سرمایه انسانی کشور را متحول کرده است.",
    en: "Dramatic expansion of higher education, rising literacy and Iranian universities in global rankings have transformed the country's human capital.",
  },
  headlineStat: { value: 4, suffix: { fa: " میلیون دانشجو", en: "M students" }, label: { fa: "دانشجویان آموزش عالی", en: "higher-education students" } },
  achievements: [
    {
      slug: "literacy-movement",
      categorySlug: "education-university",
      year: 1990,
      title: { fa: "جهش باسوادی", en: "Literacy leap" },
      summary: { fa: "افزایش نرخ باسوادی از حدود ۵۰٪ به بیش از ۹۵٪.", en: "Literacy rising from about 50% to over 95%." },
      body: {
        fa: "نهضت سوادآموزی و گسترش مدارس در دورافتاده‌ترین روستاها، نرخ باسوادی کشور را از حدود پنجاه درصد پیش از انقلاب به بیش از نود و پنج درصد در نسل جوان رسانده است. این جهش، به‌ویژه در باسوادی زنان و دختران روستایی چشمگیر بوده و زیربنای همه پیشرفت‌های علمی بعدی را فراهم کرده است.",
        en: "A literacy campaign and school expansion into the remotest villages raised the national literacy rate from about fifty percent before the revolution to more than ninety-five percent among the young. This leap has been especially striking for the literacy of women and rural girls, laying the foundation for all later scientific progress.",
      },
      stats: [
        { value: 95, suffix: { fa: "٪+", en: "%+" }, label: { fa: "نرخ باسوادی جوانان", en: "youth literacy" } },
      ],
      tags: [{ fa: "باسوادی", en: "Literacy" }],
    },
    {
      slug: "women-in-university",
      categorySlug: "education-university",
      year: 2005,
      title: { fa: "حضور زنان در دانشگاه", en: "Women in higher education" },
      summary: { fa: "زنان بخش بزرگی از دانشجویان دانشگاه‌ها را تشکیل می‌دهند.", en: "Women make up a large share of university students." },
      body: {
        fa: "امروز نزدیک به نیمی از دانشجویان دانشگاه‌های کشور و در بسیاری از رشته‌های علوم پایه، پزشکی و مهندسی، بیش از نیمی از آنان را زنان تشکیل می‌دهند. حضور گسترده زنان در دانشگاه و بازار کار تخصصی، از دگرگونی عمیق اجتماعی و افزایش سرمایه انسانی کشور حکایت دارد.",
        en: "Today women make up nearly half of the country's university students, and in many fields of basic science, medicine and engineering more than half. Their broad presence in universities and the skilled labour market reflects a profound social transformation and a rise in national human capital.",
      },
      stats: [
        { value: 50, suffix: { fa: "٪", en: "%" }, label: { fa: "سهم زنان از دانشجویان", en: "women's share of students" } },
      ],
      tags: [{ fa: "زنان", en: "Women" }],
    },
    {
      slug: "universities-ranking",
      categorySlug: "education-university",
      year: 2020,
      title: { fa: "دانشگاه‌ها در رتبه‌بندی جهانی", en: "Universities in global rankings" },
      summary: { fa: "حضور ده‌ها دانشگاه ایرانی در رتبه‌بندی‌های معتبر جهان.", en: "Dozens of Iranian universities in respected global rankings." },
      body: {
        fa: "ده‌ها دانشگاه ایرانی در رتبه‌بندی‌های معتبر جهانی مانند تایمز و کیواس حضور دارند و برخی در حوزه‌های مهندسی و علوم پایه در جمع دانشگاه‌های برتر جهان قرار می‌گیرند. دانشگاه‌های صنعتی شریف، تهران و امیرکبیر به قطب‌های پرورش استعداد بدل شده‌اند که فارغ‌التحصیلانشان در برترین مراکز جهان می‌درخشند.",
        en: "Dozens of Iranian universities appear in respected global rankings such as Times and QS, with some placing among the world's best in engineering and basic sciences. Sharif, Tehran and Amirkabir universities have become talent hubs whose graduates shine at the world's leading institutions.",
      },
      stats: [
        { value: 40, suffix: { fa: "+ دانشگاه", en: "+ universities" }, label: { fa: "در رتبه‌بندی جهانی", en: "in global rankings" } },
      ],
      tags: [{ fa: "رتبه‌بندی", en: "Rankings" }],
    },
    {
      slug: "science-olympiads",
      categorySlug: "education-university",
      year: 2015,
      title: { fa: "المپیادهای علمی جهانی", en: "International science olympiads" },
      summary: { fa: "کسب مدال‌های متعدد در المپیادهای ریاضی، فیزیک و شیمی.", en: "Numerous medals in math, physics and chemistry olympiads." },
      body: {
        fa: "دانش‌آموزان ایرانی هر سال در المپیادهای جهانی ریاضی، فیزیک، شیمی، زیست‌شناسی و کامپیوتر مدال‌های طلا، نقره و برنز بسیاری کسب می‌کنند و ایران را به‌طور مداوم در جمع کشورهای برتر این رقابت‌ها قرار می‌دهند. این موفقیت‌ها گواه کیفیت آموزش استعدادهای درخشان و پشتوانه علمی کشور است.",
        en: "Each year Iranian students win many gold, silver and bronze medals in the international math, physics, chemistry, biology and informatics olympiads, consistently placing Iran among the top countries in these competitions. These successes attest to the quality of gifted-student education and the country's scientific depth.",
      },
      stats: [
        { value: 500, suffix: { fa: "+ مدال", en: "+ medals" }, label: { fa: "مدال المپیاد جهانی", en: "world olympiad medals" } },
      ],
      tags: [{ fa: "المپیاد", en: "Olympiad" }],
    },
    {
      slug: "technical-education",
      categorySlug: "education-university",
      year: 2012,
      title: { fa: "آموزش فنی و مهارتی", en: "Technical & vocational training" },
      summary: { fa: "تربیت میلیون‌ها نیروی ماهر برای صنعت و خدمات.", en: "Training millions of skilled workers for industry and services." },
      body: {
        fa: "شبکه گسترده آموزشکده‌های فنی‌وحرفه‌ای و مراکز مهارت‌آموزی، سالانه صدها هزار نیروی ماهر برای صنعت، کشاورزی و خدمات تربیت می‌کند. این آموزش‌ها که با نیاز بازار کار هماهنگ شده‌اند، پل میان نظام آموزشی و اقتصاد کشورند و در موفقیت ایران در مسابقات جهانی مهارت نیز نمود یافته‌اند.",
        en: "A wide network of technical-vocational colleges and skills centres trains hundreds of thousands of skilled workers each year for industry, agriculture and services. Aligned with labour-market needs, this training bridges the education system and the economy, reflected in Iran's success at the WorldSkills competitions.",
      },
      stats: [
        { value: 500000, suffix: { fa: "+ نفر سالانه", en: "+ /year" }, label: { fa: "مهارت‌آموختگان", en: "trained annually" } },
      ],
      tags: [{ fa: "مهارت", en: "Skills" }],
    },
    {
      slug: "distance-education",
      categorySlug: "education-university",
      year: 2021,
      title: { fa: "آموزش دیجیتال و از راه دور", en: "Digital & distance education" },
      summary: { fa: "توسعه سکوهای آموزش مجازی برای میلیون‌ها دانش‌آموز.", en: "Virtual-learning platforms for millions of students." },
      body: {
        fa: "در دوران همه‌گیری کرونا، سکوهای بومی آموزش مجازی به‌سرعت توسعه یافتند و به میلیون‌ها دانش‌آموز و دانشجو خدمات دادند. شبکه آموزش، محتوای دیجیتال و کلاس‌های آنلاین، تداوم آموزش را در بحران تضمین کرد و زیرساختی پایدار برای آموزش ترکیبی در آینده فراهم آورد.",
        en: "During the COVID pandemic, indigenous virtual-learning platforms were rapidly developed and served millions of school and university students. Educational networks, digital content and online classes ensured continuity of learning during the crisis and built lasting infrastructure for future blended learning.",
      },
      stats: [
        { value: 14, suffix: { fa: " میلیون کاربر+", en: "M users+" }, label: { fa: "کاربران آموزش مجازی", en: "virtual-learning users" } },
      ],
      tags: [{ fa: "آموزش مجازی", en: "E-learning" }],
    },
    {
      slug: "research-parks",
      categorySlug: "education-university",
      year: 2018,
      title: { fa: "پارک‌های علم و فناوری", en: "Science & technology parks" },
      summary: { fa: "ایجاد پارک‌ها و مراکز رشد برای تجاری‌سازی دانش.", en: "Parks and incubators to commercialise knowledge." },
      body: {
        fa: "ده‌ها پارک علم و فناوری و صدها مرکز رشد، پلی میان دانشگاه و صنعت ساخته‌اند و به هزاران شرکت نوپا برای تبدیل ایده به محصول کمک کرده‌اند. این اکوسیستم، فارغ‌التحصیلان را به کارآفرین بدل می‌کند و از فرار مغزها می‌کاهد؛ پیوندی که موتور اقتصاد دانش‌بنیان کشور است.",
        en: "Dozens of science-and-technology parks and hundreds of incubators have bridged university and industry, helping thousands of startups turn ideas into products. This ecosystem transforms graduates into entrepreneurs and reduces brain drain — a linkage that powers the knowledge-based economy.",
      },
      stats: [
        { value: 50, suffix: { fa: "+ پارک علم", en: "+ science parks" }, label: { fa: "پارک‌های فناوری", en: "technology parks" } },
      ],
      tags: [{ fa: "پارک علم", en: "Science park" }],
    },
    {
      slug: "school-expansion",
      categorySlug: "education-university",
      year: 2000,
      title: { fa: "گسترش مدارس و آموزش همگانی", en: "School expansion & universal education" },
      summary: { fa: "دسترسی همگانی به آموزش ابتدایی در سراسر کشور.", en: "Universal access to primary education nationwide." },
      body: {
        fa: "با ساخت ده‌ها هزار مدرسه در شهرها و روستاها، آموزش ابتدایی به دسترسی همگانی نزدیک شده و نرخ ثبت‌نام کودکان به بالاترین سطح تاریخ کشور رسیده است. مدارس عشایری و سیار نیز آموزش را به دورافتاده‌ترین جوامع رسانده‌اند و شکاف آموزشی میان شهر و روستا را کاهش داده‌اند.",
        en: "By building tens of thousands of schools in towns and villages, primary education has approached universal access and enrolment has reached the highest level in the country's history. Nomadic and mobile schools have brought education to the remotest communities, narrowing the urban-rural education gap.",
      },
      stats: [
        { value: 99, suffix: { fa: "٪", en: "%" }, label: { fa: "پوشش آموزش ابتدایی", en: "primary-education coverage" } },
      ],
      tags: [{ fa: "مدرسه", en: "Schools" }],
    },
  ],
};
