import type { Category } from "@/lib/types";

export const industry: Category = {
  slug: "industry-energy",
  icon: "Factory",
  accent: "#d9a441",
  title: { fa: "صنعت و انرژی", en: "Industry & Energy" },
  tagline: { fa: "از فولاد تا انرژی پاک", en: "From steel to clean energy" },
  description: {
    fa: "ایران با صنایع فولاد، خودرو، پتروشیمی و انرژی هسته‌ای صلح‌آمیز، یکی از پایگاه‌های صنعتی مهم منطقه است و به سمت انرژی‌های تجدیدپذیر گام برمی‌دارد.",
    en: "With steel, automotive, petrochemical and peaceful nuclear energy, Iran is a major regional industrial base now stepping toward renewables.",
  },
  headlineStat: { value: 10, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان در تولید فولاد", en: "in world steel production" } },
  achievements: [
    {
      slug: "steel-industry",
      categorySlug: "industry-energy",
      year: 2020,
      title: { fa: "صنعت فولاد", en: "Steel industry" },
      summary: { fa: "حضور ایران میان ده تولیدکننده بزرگ فولاد جهان.", en: "Iran among the world's top ten steel producers." },
      body: {
        fa: "با تولید سالانه بیش از سی میلیون تن فولاد خام، ایران به یکی از ده تولیدکننده بزرگ جهان تبدیل شده است. زنجیره کامل از استخراج سنگ‌آهن تا تولید ورق و مقاطع فولادی در داخل شکل گرفته و بخش بزرگی از محصولات به کشورهای منطقه و فراتر صادر می‌شود. این صنعت ستون فقرات ساخت‌وساز، خودروسازی و صنایع سنگین کشور است.",
        en: "Producing more than thirty million tonnes of crude steel a year, Iran has become one of the world's top ten producers. A complete chain from iron-ore mining to sheet and section production exists domestically, with much of the output exported across the region and beyond. This industry is the backbone of construction, automotive and heavy industry.",
      },
      stats: [
        { value: 30, suffix: { fa: " میلیون تن+", en: "M tonnes+" }, label: { fa: "تولید سالانه فولاد", en: "annual steel output" } },
        { value: 10, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان", en: "globally" } },
      ],
      tags: [{ fa: "فولاد", en: "Steel" }],
    },
    {
      slug: "petrochemical",
      categorySlug: "industry-energy",
      year: 2018,
      title: { fa: "صنعت پتروشیمی", en: "Petrochemical industry" },
      summary: { fa: "توسعه مجتمع‌های پتروشیمی و صادرات محصولات پلیمری.", en: "Expanding petrochemical complexes and polymer exports." },
      body: {
        fa: "ایران با ده‌ها مجتمع پتروشیمی و ظرفیت تولید بیش از نود میلیون تن در سال، به یکی از بازیگران بزرگ صنعت پتروشیمی خاورمیانه بدل شده است. تبدیل نفت و گاز به محصولات باارزش‌افزوده مانند پلیمرها، متانول و اوره، ارزآوری چشمگیری دارد و صنایع پایین‌دستی بسیاری را در داخل تغذیه می‌کند.",
        en: "With dozens of petrochemical complexes and a capacity exceeding ninety million tonnes a year, Iran has become a major Middle-East petrochemical player. Converting oil and gas into value-added products such as polymers, methanol and urea brings substantial revenue and feeds many downstream industries at home.",
      },
      stats: [
        { value: 90, suffix: { fa: " میلیون تن+", en: "M tonnes+" }, label: { fa: "ظرفیت پتروشیمی", en: "petrochemical capacity" } },
      ],
      tags: [{ fa: "پتروشیمی", en: "Petrochemicals" }],
    },
    {
      slug: "peaceful-nuclear",
      categorySlug: "industry-energy",
      year: 2011,
      title: { fa: "انرژی هسته‌ای صلح‌آمیز", en: "Peaceful nuclear energy" },
      summary: { fa: "راه‌اندازی نیروگاه بوشهر و چرخه سوخت هسته‌ای بومی.", en: "Bushehr power plant and an indigenous fuel cycle." },
      body: {
        fa: "نیروگاه اتمی بوشهر برق پاک را به شبکه سراسری تزریق می‌کند و ایران با تسلط بر چرخه سوخت هسته‌ای، دانش غنی‌سازی، تولید سوخت و کاربردهای پزشکی و کشاورزی پرتوی را در داخل توسعه داده است. این فناوری علاوه بر تولید برق، در تولید رادیودارو، اصلاح بذر و پرتودهی مواد غذایی کاربرد گسترده دارد.",
        en: "The Bushehr nuclear plant feeds clean electricity into the national grid, and by mastering the fuel cycle Iran has developed enrichment know-how, fuel production and radiation applications in medicine and agriculture at home. Beyond power, this technology is widely used in radiopharmaceutical production, seed improvement and food irradiation.",
      },
      stats: [
        { value: 1000, suffix: { fa: " مگاوات", en: " MW" }, label: { fa: "ظرفیت نیروگاه بوشهر", en: "Bushehr plant capacity" } },
      ],
      tags: [{ fa: "هسته‌ای", en: "Nuclear" }],
    },
    {
      slug: "automotive",
      categorySlug: "industry-energy",
      year: 2015,
      title: { fa: "صنعت خودرو", en: "Automotive industry" },
      summary: { fa: "بزرگ‌ترین صنعت خودروسازی منطقه با تولید انبوه.", en: "The region's largest automotive industry with mass production." },
      body: {
        fa: "صنعت خودروی ایران یکی از بزرگ‌ترین صنایع خودروسازی خاورمیانه است که سالانه بیش از یک میلیون خودرو تولید می‌کند و صدها هزار شغل مستقیم و غیرمستقیم ایجاد کرده است. حرکت به سمت پلتفرم‌های بومی، موتورهای کم‌مصرف و نخستین خودروهای برقی و هیبریدی، مسیر تازه‌ای برای این صنعت گشوده است.",
        en: "Iran's automotive industry is one of the largest in the Middle East, producing more than a million vehicles a year and creating hundreds of thousands of direct and indirect jobs. A move toward indigenous platforms, efficient engines and first electric and hybrid vehicles has opened a new path for the sector.",
      },
      stats: [
        { value: 1000000, suffix: { fa: "+ خودرو", en: "+ vehicles" }, label: { fa: "تولید سالانه", en: "annual production" } },
      ],
      tags: [{ fa: "خودرو", en: "Automotive" }],
    },
    {
      slug: "gas-reserves",
      categorySlug: "industry-energy",
      year: 2016,
      title: { fa: "توسعه میدان گازی پارس جنوبی", en: "South Pars gas-field development" },
      summary: { fa: "بهره‌برداری از بزرگ‌ترین میدان گازی مشترک جهان.", en: "Developing the world's largest shared gas field." },
      body: {
        fa: "میدان گازی پارس جنوبی، بزرگ‌ترین میدان گازی جهان، با ده‌ها فاز توسعه به یکی از منابع اصلی انرژی کشور و منطقه بدل شده است. گاز استخراجی، سوخت خانگی، نیروگاه‌ها و صنایع را تأمین می‌کند و ایران را در جمع کشورهای نخست جهان از نظر ذخایر و تولید گاز طبیعی قرار داده است.",
        en: "South Pars, the world's largest gas field, has been developed across dozens of phases to become a principal energy source for the country and region. The extracted gas fuels homes, power plants and industry, placing Iran among the world's leading nations in natural-gas reserves and production.",
      },
      stats: [
        { value: 2, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان در ذخایر گاز", en: "in world gas reserves" } },
      ],
      tags: [{ fa: "گاز", en: "Gas" }, { fa: "انرژی", en: "Energy" }],
    },
    {
      slug: "renewable-energy",
      categorySlug: "industry-energy",
      year: 2022,
      title: { fa: "انرژی‌های تجدیدپذیر", en: "Renewable energy" },
      summary: { fa: "توسعه نیروگاه‌های خورشیدی و بادی در سراسر کشور.", en: "Solar and wind power plants developed across the country." },
      body: {
        fa: "با برخورداری از یکی از بالاترین سطوح تابش خورشیدی جهان، ایران به توسعه نیروگاه‌های خورشیدی و بادی روی آورده و ظرفیت تجدیدپذیر خود را سال‌به‌سال افزایش می‌دهد. ساخت پنل‌ها و توربین‌های بومی، همراه با سیاست‌های حمایتی، مسیر گذار به انرژی پاک و کاهش وابستگی به سوخت فسیلی را هموار می‌کند.",
        en: "Blessed with one of the world's highest levels of solar irradiation, Iran has turned to developing solar and wind farms, raising its renewable capacity year on year. Domestic panel and turbine manufacturing, together with support policies, is smoothing the transition to clean energy and reducing fossil-fuel dependence.",
      },
      stats: [
        { value: 1000, suffix: { fa: " مگاوات+", en: " MW+" }, label: { fa: "ظرفیت تجدیدپذیر", en: "renewable capacity" } },
      ],
      tags: [{ fa: "تجدیدپذیر", en: "Renewables" }],
    },
    {
      slug: "mining",
      categorySlug: "industry-energy",
      year: 2019,
      title: { fa: "معدن و صنایع معدنی", en: "Mining & mineral industries" },
      summary: { fa: "ایران در جمع کشورهای غنی از منابع معدنی متنوع.", en: "Iran among nations rich in diverse mineral resources." },
      body: {
        fa: "با برخورداری از ذخایر غنی مس، سنگ‌آهن، روی، سرب و سنگ‌های تزئینی، بخش معدن یکی از ستون‌های اقتصاد غیرنفتی کشور است. توسعه معادن بزرگ مانند مس سرچشمه و گل‌گهر و صنایع فرآوری وابسته، زنجیره ارزش کاملی از استخراج تا فرآورده نهایی ایجاد کرده و صادرات قابل توجهی به همراه دارد.",
        en: "Endowed with rich reserves of copper, iron ore, zinc, lead and dimension stone, mining is a pillar of the non-oil economy. Developing large mines such as Sarcheshmeh copper and Gol-e-Gohar, along with associated processing industries, has built a full value chain from extraction to finished product with significant exports.",
      },
      stats: [
        { value: 68, suffix: { fa: " میلیارد تن ذخایر", en: "B tonnes reserves" }, label: { fa: "ذخایر معدنی شناخته‌شده", en: "identified mineral reserves" } },
      ],
      tags: [{ fa: "معدن", en: "Mining" }],
    },
    {
      slug: "defense-industry",
      categorySlug: "industry-energy",
      year: 2013,
      title: { fa: "صنایع پیشرفته و مهندسی", en: "Advanced engineering industries" },
      summary: { fa: "بومی‌سازی تجهیزات پیچیده مهندسی و صنعتی.", en: "Localising complex engineering and industrial equipment." },
      body: {
        fa: "صنایع مهندسی کشور امروز توان طراحی و ساخت توربین‌های گازی، کمپرسورها، تجهیزات دریایی و ماشین‌آلات سنگین را دارند. این خودکفایی در ساخت تجهیزات کلیدی، وابستگی به واردات را کاهش داده و توان صادرات خدمات فنی و مهندسی به کشورهای منطقه را فراهم کرده است.",
        en: "The country's engineering industries can now design and build gas turbines, compressors, marine equipment and heavy machinery. This self-reliance in key equipment has reduced import dependence and enabled the export of technical and engineering services to regional countries.",
      },
      stats: [
        { value: 80, suffix: { fa: "٪+ بومی‌سازی", en: "%+ localised" }, label: { fa: "بومی‌سازی تجهیزات کلیدی", en: "localisation of key equipment" } },
      ],
      tags: [{ fa: "مهندسی", en: "Engineering" }],
    },
  ],
};
