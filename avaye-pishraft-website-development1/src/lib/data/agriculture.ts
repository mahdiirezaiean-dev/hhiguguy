import type { Category } from "@/lib/types";

export const agriculture: Category = {
  slug: "agriculture-food",
  icon: "Wheat",
  accent: "#8fae4a",
  title: { fa: "کشاورزی و امنیت غذایی", en: "Agriculture & Food Security" },
  tagline: { fa: "از بذر تا سفره", en: "From seed to table" },
  description: {
    fa: "ایران با خودکفایی در تولید گندم، توسعه آبیاری نوین و اصلاح بذر، امنیت غذایی خود را در شرایط اقلیم خشک تقویت کرده است.",
    en: "Through wheat self-sufficiency, modern irrigation and seed improvement, Iran has strengthened food security in an arid climate.",
  },
  headlineStat: { value: 14, suffix: { fa: " میلیون تن گندم", en: "M tonnes wheat" }, label: { fa: "تولید سالانه گندم", en: "annual wheat output" } },
  achievements: [
    {
      slug: "wheat-self-sufficiency",
      categorySlug: "agriculture-food",
      year: 2016,
      title: { fa: "خودکفایی در گندم", en: "Wheat self-sufficiency" },
      summary: { fa: "دستیابی به خودکفایی در تولید گندم به‌عنوان محصول راهبردی.", en: "Achieving self-sufficiency in the strategic wheat crop." },
      body: {
        fa: "با اصلاح بذر، توسعه کشت و حمایت از کشاورزان، ایران در تولید گندم به خودکفایی رسید و در سال‌های پربارش بیش از چهارده میلیون تن گندم برداشت کرد. این دستاورد، امنیت غذایی کشور را در برابر نوسانات بازار جهانی و تحریم‌ها تقویت کرد و نان، غذای اصلی مردم، را از منابع داخلی تأمین کرد.",
        en: "Through seed improvement, expanded cultivation and farmer support, Iran reached self-sufficiency in wheat, harvesting more than fourteen million tonnes in high-rainfall years. This strengthened food security against global-market swings and sanctions, supplying bread — the staple food — from domestic sources.",
      },
      stats: [
        { value: 14, suffix: { fa: " میلیون تن", en: "M tonnes" }, label: { fa: "تولید گندم", en: "wheat output" } },
      ],
      tags: [{ fa: "گندم", en: "Wheat" }, { fa: "امنیت غذایی", en: "Food security" }],
    },
    {
      slug: "modern-irrigation",
      categorySlug: "agriculture-food",
      year: 2018,
      title: { fa: "آبیاری نوین و مدیریت آب", en: "Modern irrigation & water management" },
      summary: { fa: "گسترش آبیاری تحت فشار برای صرفه‌جویی در مصرف آب.", en: "Expanding pressurised irrigation to save water." },
      body: {
        fa: "در کشوری با اقلیم خشک، توسعه سامانه‌های آبیاری قطره‌ای و بارانی در میلیون‌ها هکتار، بهره‌وری مصرف آب را به‌شدت افزایش داده است. کشت گلخانه‌ای و کشاورزی دقیق نیز با مصرف کمتر آب، محصول بیشتری تولید می‌کنند و مسیر سازگاری کشاورزی با کم‌آبی را نشان می‌دهند.",
        en: "In an arid country, expanding drip and sprinkler irrigation across millions of hectares has sharply raised water-use efficiency. Greenhouse cultivation and precision agriculture also produce more with less water, charting a path for farming to adapt to water scarcity.",
      },
      stats: [
        { value: 2, suffix: { fa: " میلیون هکتار+", en: "M ha+" }, label: { fa: "آبیاری نوین", en: "modern irrigation" } },
      ],
      tags: [{ fa: "آبیاری", en: "Irrigation" }],
    },
    {
      slug: "greenhouse",
      categorySlug: "agriculture-food",
      year: 2020,
      title: { fa: "توسعه کشت گلخانه‌ای", en: "Greenhouse farming expansion" },
      summary: { fa: "افزایش تولید محصولات در واحد سطح با گلخانه‌های نوین.", en: "Higher yields per area with modern greenhouses." },
      body: {
        fa: "گسترش گلخانه‌های مدرن، تولید سبزیجات و صیفی‌جات را در تمام فصول ممکن کرده و بهره‌وری آب و زمین را چند برابر افزایش داده است. یک هکتار گلخانه می‌تواند به‌اندازه ده‌ها هکتار کشت باز محصول بدهد و با مصرف بسیار کمتر آب، مسیری پایدار برای کشاورزی در مناطق کم‌آب فراهم می‌کند.",
        en: "Expanding modern greenhouses has enabled year-round production of vegetables and raised water and land productivity many times over. A single hectare of greenhouse can yield as much as dozens of hectares of open cultivation while using far less water, offering a sustainable path for farming in water-scarce regions.",
      },
      stats: [
        { value: 10, suffix: { fa: "× بهره‌وری", en: "× yield" }, label: { fa: "بهره‌وری نسبت به کشت باز", en: "yield vs open field" } },
      ],
      tags: [{ fa: "گلخانه", en: "Greenhouse" }],
    },
    {
      slug: "seed-improvement",
      categorySlug: "agriculture-food",
      year: 2014,
      title: { fa: "اصلاح بذر و بیوتکنولوژی کشاورزی", en: "Seed improvement & agri-biotech" },
      summary: { fa: "تولید ارقام پرمحصول و مقاوم به خشکی و شوری.", en: "High-yield, drought- and salt-tolerant varieties." },
      body: {
        fa: "مؤسسات تحقیقاتی کشور ده‌ها رقم اصلاح‌شده گندم، جو، برنج و پنبه را با ویژگی‌هایی مانند مقاومت به خشکی، شوری و آفات معرفی کرده‌اند. بهره‌گیری از پرتودهی هسته‌ای برای جهش‌زایی و روش‌های نوین اصلاح نباتات، عملکرد محصولات را افزایش داده و کشاورزی را با شرایط اقلیمی سخت سازگار کرده است.",
        en: "National research institutes have introduced dozens of improved varieties of wheat, barley, rice and cotton with traits such as drought, salinity and pest resistance. Using nuclear irradiation for mutation breeding and modern plant-breeding methods has raised yields and adapted farming to harsh climatic conditions.",
      },
      stats: [
        { value: 100, suffix: { fa: "+ رقم اصلاح‌شده", en: "+ improved varieties" }, label: { fa: "ارقام بومی", en: "indigenous varieties" } },
      ],
      tags: [{ fa: "بذر", en: "Seed" }, { fa: "بیوتکنولوژی", en: "Biotech" }],
    },
    {
      slug: "saffron",
      categorySlug: "agriculture-food",
      year: 2017,
      title: { fa: "زعفران؛ طلای سرخ", en: "Saffron: the red gold" },
      summary: { fa: "ایران تأمین‌کننده بخش اعظم زعفران جهان.", en: "Iran supplies the bulk of the world's saffron." },
      body: {
        fa: "ایران با تولید بیش از نود درصد زعفران جهان، بلامنازع بزرگ‌ترین تولیدکننده این محصول گران‌بها است. زعفران ایرانی به‌عنوان مرغوب‌ترین نوع جهان شناخته می‌شود و به ده‌ها کشور صادر می‌گردد. فرآوری، بسته‌بندی و برندسازی نوین، ارزش‌افزوده این محصول سنتی را افزایش داده است.",
        en: "Producing more than ninety percent of the world's saffron, Iran is by far the largest producer of this precious crop. Iranian saffron is recognised as the world's finest and is exported to dozens of countries. Modern processing, packaging and branding have raised the added value of this traditional product.",
      },
      stats: [
        { value: 90, suffix: { fa: "٪+", en: "%+" }, label: { fa: "سهم از تولید جهانی زعفران", en: "of global saffron output" } },
      ],
      tags: [{ fa: "زعفران", en: "Saffron" }, { fa: "صادرات", en: "Export" }],
    },
    {
      slug: "aquaculture",
      categorySlug: "agriculture-food",
      year: 2019,
      title: { fa: "شیلات و آبزی‌پروری", en: "Fisheries & aquaculture" },
      summary: { fa: "رشد پرورش ماهی و میگو و تولید خاویار پرورشی.", en: "Growth in fish and shrimp farming and farmed caviar." },
      body: {
        fa: "توسعه آبزی‌پروری در قفس‌های دریایی و مزارع پرورش ماهی، تولید پروتئین آبزی را به بیش از یک میلیون تن در سال رسانده است. پرورش تاس‌ماهی و تولید خاویار پرورشی، ایران را به یکی از تولیدکنندگان مهم خاویار جهان بدل کرده و منبع درآمد ارزی و اشتغال ساحلی فراهم آورده است.",
        en: "Developing aquaculture in sea cages and fish farms has raised aquatic-protein output to more than a million tonnes a year. Sturgeon breeding and farmed-caviar production have made Iran a significant global caviar producer and a source of foreign-currency revenue and coastal employment.",
      },
      stats: [
        { value: 1, suffix: { fa: " میلیون تن+", en: "M tonnes+" }, label: { fa: "تولید آبزیان", en: "aquatic production" } },
      ],
      tags: [{ fa: "شیلات", en: "Fisheries" }],
    },
    {
      slug: "date-production",
      categorySlug: "agriculture-food",
      year: 2015,
      title: { fa: "تولید خرما و باغبانی", en: "Date & horticulture production" },
      summary: { fa: "ایران در جمع تولیدکنندگان بزرگ خرما، پسته و انار.", en: "Iran among top producers of dates, pistachios and pomegranates." },
      body: {
        fa: "ایران یکی از بزرگ‌ترین تولیدکنندگان خرما، پسته، انار و کشمش جهان است. باغبانی متنوع در اقلیم‌های گوناگون کشور، از نخلستان‌های جنوب تا باغ‌های پسته کویری، محصولات باکیفیتی برای بازار داخلی و صادرات فراهم می‌کند و بخش مهمی از صادرات غیرنفتی را تشکیل می‌دهد.",
        en: "Iran is among the world's largest producers of dates, pistachios, pomegranates and raisins. Diverse horticulture across the country's varied climates — from southern palm groves to desert pistachio orchards — supplies quality produce for the domestic market and export, forming a significant part of non-oil exports.",
      },
      stats: [
        { value: 3, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان در تولید خرما", en: "in world date production" } },
      ],
      tags: [{ fa: "باغبانی", en: "Horticulture" }],
    },
    {
      slug: "food-industry",
      categorySlug: "agriculture-food",
      year: 2021,
      title: { fa: "صنایع تبدیلی غذایی", en: "Food-processing industries" },
      summary: { fa: "توسعه صنایع فرآوری و بسته‌بندی مواد غذایی.", en: "Developing food-processing and packaging industries." },
      body: {
        fa: "گسترش صنایع تبدیلی و بسته‌بندی، ضایعات محصولات کشاورزی را کاهش داده و ارزش‌افزوده تولیدات را افزایش داده است. تولید لبنیات، کنسرو، آبمیوه و فرآورده‌های گوشتی با استانداردهای بهداشتی، بازار داخلی را تأمین و بخشی را به کشورهای همسایه صادر می‌کند و اشتغال گسترده‌ای ایجاد می‌نماید.",
        en: "Expanding processing and packaging industries has cut agricultural waste and raised the added value of production. Producing dairy, canned goods, juice and meat products to hygiene standards supplies the domestic market and exports part to neighbouring countries, creating widespread employment.",
      },
      stats: [
        { value: 6, suffix: { fa: " میلیارد دلار صادرات", en: "B$ exports" }, label: { fa: "صادرات محصولات غذایی", en: "food exports" } },
      ],
      tags: [{ fa: "صنایع غذایی", en: "Food industry" }],
    },
  ],
};
