import type { Category } from "@/lib/types";

export const culture: Category = {
  slug: "culture-arts-sport",
  icon: "Palette",
  accent: "#c96a8a",
  title: { fa: "فرهنگ، هنر و ورزش", en: "Culture, Arts & Sport" },
  tagline: { fa: "از سینما تا میدان", en: "From cinema to the arena" },
  description: {
    fa: "سینمای جهانی ایران، میراث فرهنگی ثبت‌شده در یونسکو و افتخارات ورزشی، چهره‌ای درخشان از هویت و آفرینش ایرانی به جهان نشان داده‌اند.",
    en: "Iran's world-class cinema, UNESCO-listed heritage and sporting glories have shown the world a brilliant face of Iranian identity and creativity.",
  },
  headlineStat: { value: 27, label: { fa: "میراث جهانی ثبت‌شده در یونسکو", en: "UNESCO World Heritage sites" } },
  achievements: [
    {
      slug: "iranian-cinema",
      categorySlug: "culture-arts-sport",
      year: 2012,
      title: { fa: "سینمای جهانی ایران", en: "Iran's world cinema" },
      summary: { fa: "کسب اسکار و جوایز بزرگ جشنواره‌های جهانی.", en: "Academy Awards and top festival prizes." },
      body: {
        fa: "سینمای ایران با کارگردانانی چون عباس کیارستمی، اصغر فرهادی و مجید مجیدی به یکی از محترم‌ترین سینماهای جهان بدل شده است. کسب دو جایزه اسکار بهترین فیلم غیرانگلیسی‌زبان، نخل طلای کن و ده‌ها جایزه از جشنواره‌های برلین و ونیز، جایگاه هنر هفتم ایران را در قله‌های سینمای جهان تثبیت کرده است.",
        en: "Iranian cinema, with directors such as Abbas Kiarostami, Asghar Farhadi and Majid Majidi, has become one of the world's most respected. Two Academy Awards for Best International Film, the Cannes Palme d'Or and dozens of prizes from the Berlin and Venice festivals have secured Iran's place at the summit of world cinema.",
      },
      stats: [
        { value: 2, label: { fa: "جایزه اسکار", en: "Academy Awards" } },
        { value: 300, suffix: { fa: "+ جایزه جهانی", en: "+ world awards" }, label: { fa: "افتخارات سینمایی", en: "cinema honours" } },
      ],
      tags: [{ fa: "سینما", en: "Cinema" }],
    },
    {
      slug: "unesco-heritage",
      categorySlug: "culture-arts-sport",
      year: 2019,
      title: { fa: "میراث جهانی یونسکو", en: "UNESCO World Heritage" },
      summary: { fa: "ثبت ده‌ها اثر تاریخی و طبیعی در فهرست میراث جهانی.", en: "Dozens of cultural and natural sites inscribed globally." },
      body: {
        fa: "ایران با بیش از بیست و هفت اثر ثبت‌شده در فهرست میراث جهانی یونسکو، از تخت جمشید و میدان نقش‌جهان تا باغ‌های ایرانی و کویر لوت، در جمع کشورهای نخست جهان از نظر تعداد آثار جهانی قرار دارد. این میراث غنی، پشتوانه هویت فرهنگی و منبعی ارزشمند برای گردشگری کشور است.",
        en: "With more than twenty-seven sites on the UNESCO World Heritage list — from Persepolis and Naqsh-e Jahan Square to the Persian gardens and the Lut Desert — Iran ranks among the world's leading countries by number of world sites. This rich heritage underpins cultural identity and is a precious resource for tourism.",
      },
      stats: [
        { value: 27, label: { fa: "اثر جهانی", en: "World Heritage sites" } },
      ],
      tags: [{ fa: "میراث", en: "Heritage" }],
    },
    {
      slug: "wrestling-glory",
      categorySlug: "culture-arts-sport",
      year: 2016,
      title: { fa: "افتخارات کشتی و وزنه‌برداری", en: "Wrestling & weightlifting glory" },
      summary: { fa: "قهرمانی‌های پیاپی در المپیک و جهان.", en: "Repeated Olympic and world championships." },
      body: {
        fa: "کشتی، ورزش ملی ایران، ده‌ها مدال المپیک و جهانی به ارمغان آورده و پهلوانانی جهانی پرورده است. وزنه‌برداری ایران نیز با رکوردهای جهانی و مدال‌های المپیک درخشیده است. این افتخارات، فرهنگ پهلوانی و جوانمردی ایرانی را که ریشه در ورزش باستانی دارد، به جهان معرفی کرده است.",
        en: "Wrestling, Iran's national sport, has brought dozens of Olympic and world medals and produced world champions. Iranian weightlifting has also shone with world records and Olympic medals. These honours have introduced the world to the Iranian culture of pahlavani chivalry rooted in the ancient sport.",
      },
      stats: [
        { value: 40, suffix: { fa: "+ مدال المپیک", en: "+ Olympic medals" }, label: { fa: "مدال‌های المپیک", en: "Olympic medals" } },
      ],
      tags: [{ fa: "کشتی", en: "Wrestling" }],
    },
    {
      slug: "persian-literature",
      categorySlug: "culture-arts-sport",
      year: 2010,
      title: { fa: "زبان و ادبیات فارسی", en: "Persian language & literature" },
      summary: { fa: "پاسداری و گسترش میراث ادبی هزارساله.", en: "Preserving and spreading a millennium of literary heritage." },
      body: {
        fa: "زبان فارسی با گنجینه‌ای از شاعران بزرگ چون فردوسی، حافظ، سعدی و مولانا، یکی از کهن‌ترین زبان‌های زنده ادبی جهان است. برگزاری بزرگداشت‌ها، ثبت جهانی مفاخر ادبی و گسترش کرسی‌های زبان فارسی در دانشگاه‌های جهان، این میراث را زنده و پویا نگه داشته و پل فرهنگی میان ملت‌ها است.",
        en: "With a treasury of great poets such as Ferdowsi, Hafez, Saadi and Rumi, Persian is one of the world's oldest living literary languages. Commemorations, global recognition of literary figures and expanding Persian-language chairs at world universities keep this heritage alive and dynamic — a cultural bridge between nations.",
      },
      stats: [
        { value: 1000, suffix: { fa: " سال+ ادبیات", en: " yrs+ literature" }, label: { fa: "پیشینه ادبی زنده", en: "living literary tradition" } },
      ],
      tags: [{ fa: "ادبیات", en: "Literature" }],
    },
    {
      slug: "handicrafts",
      categorySlug: "culture-arts-sport",
      year: 2017,
      title: { fa: "صنایع‌دستی و فرش ایرانی", en: "Handicrafts & Persian carpet" },
      summary: { fa: "ایران یکی از قطب‌های صنایع‌دستی جهان.", en: "Iran a world hub of handicrafts." },
      body: {
        fa: "فرش دست‌باف ایرانی به‌عنوان نماد هنر و ظرافت شرقی در سراسر جهان شناخته می‌شود و ایران با ده‌ها شهر ثبت‌شده جهانی صنایع‌دستی، از خاتم و میناکاری تا سفال و قلم‌زنی، یکی از غنی‌ترین کشورهای جهان در این حوزه است. این هنرها، اشتغال گسترده و صادرات فرهنگی ارزشمندی به همراه دارند.",
        en: "The Iranian hand-woven carpet is recognised worldwide as a symbol of Eastern art and refinement, and with dozens of cities designated world crafts hubs — from khatam inlay and enamelwork to pottery and engraving — Iran is among the world's richest countries in this field. These arts bring wide employment and valuable cultural exports.",
      },
      stats: [
        { value: 14, label: { fa: "شهر جهانی صنایع‌دستی", en: "world craft cities" } },
      ],
      tags: [{ fa: "صنایع‌دستی", en: "Handicrafts" }],
    },
    {
      slug: "volleyball-rise",
      categorySlug: "culture-arts-sport",
      year: 2014,
      title: { fa: "خیزش والیبال و ورزش‌های تیمی", en: "Rise of volleyball & team sports" },
      summary: { fa: "حضور در جمع تیم‌های برتر جهان در والیبال.", en: "Among the world's top volleyball teams." },
      body: {
        fa: "تیم ملی والیبال ایران در دهه اخیر به یکی از قدرت‌های آسیا و جهان بدل شد، به لیگ ملت‌ها راه یافت و برابر بزرگان جهان به پیروزی رسید. موفقیت در والیبال، بسکتبال و فوتسال، همراه با حضور مداوم فوتبال ایران در جام جهانی، نشان‌دهنده رشد ورزش تیمی و زیرساخت ورزشی کشور است.",
        en: "In the past decade Iran's national volleyball team became a power in Asia and the world, reaching the Nations League and defeating global giants. Success in volleyball, basketball and futsal, along with football's regular World Cup appearances, reflects the growth of team sport and the country's sporting infrastructure.",
      },
      stats: [
        { value: 6, suffix: { fa: " حضور جام جهانی فوتبال", en: " World Cup appearances" }, label: { fa: "فوتبال در جام جهانی", en: "football World Cups" } },
      ],
      tags: [{ fa: "والیبال", en: "Volleyball" }],
    },
    {
      slug: "music-arts",
      categorySlug: "culture-arts-sport",
      year: 2011,
      title: { fa: "موسیقی و هنرهای نمایشی", en: "Music & performing arts" },
      summary: { fa: "درخشش موسیقی اصیل ایرانی در صحنه‌های جهانی.", en: "Classical Iranian music shining on world stages." },
      body: {
        fa: "موسیقی اصیل ایرانی و ردیف موسیقی دستگاهی، که در فهرست میراث ناملموس یونسکو ثبت شده، هنرمندانی جهانی پرورده و بر صحنه‌های بزرگ جهان به اجرا درآمده است. تئاتر، خوشنویسی و نگارگری ایرانی نیز به‌عنوان هنرهای اصیل، هویت فرهنگی کشور را بازتاب می‌دهند و جوایز بین‌المللی کسب کرده‌اند.",
        en: "Classical Iranian music and the radif of dastgah music, inscribed on UNESCO's intangible-heritage list, have produced world-renowned artists and been performed on the world's great stages. Iranian theatre, calligraphy and miniature painting also reflect the country's cultural identity as authentic arts and have won international awards.",
      },
      stats: [
        { value: 4, suffix: { fa: "+ میراث ناملموس", en: "+ intangible heritage" }, label: { fa: "هنرهای ثبت‌شده یونسکو", en: "UNESCO-listed arts" } },
      ],
      tags: [{ fa: "موسیقی", en: "Music" }],
    },
    {
      slug: "para-sport",
      categorySlug: "culture-arts-sport",
      year: 2021,
      title: { fa: "افتخارات پارالمپیک", en: "Paralympic honours" },
      summary: { fa: "درخشش ورزشکاران پاراآسیایی و پارالمپیک ایران.", en: "Iranian para-athletes shining at the Paralympics." },
      body: {
        fa: "کاروان پارالمپیک ایران به‌طور مداوم در جمع کشورهای برتر جهان قرار می‌گیرد و ورزشکاران توان‌یاب ایرانی در رشته‌هایی چون تیراندازی، دو و میدانی، وزنه‌برداری و والیبال نشسته ده‌ها مدال طلا کسب کرده‌اند. این افتخارات، فرهنگ توانمندسازی و امید را به جامعه منتقل می‌کند.",
        en: "Iran's Paralympic team consistently ranks among the world's best, and Iranian para-athletes have won dozens of gold medals in disciplines such as shooting, athletics, powerlifting and sitting volleyball. These honours convey a culture of empowerment and hope to society.",
      },
      stats: [
        { value: 100, suffix: { fa: "+ مدال پارالمپیک", en: "+ Paralympic medals" }, label: { fa: "مدال‌های پارالمپیک", en: "Paralympic medals" } },
      ],
      tags: [{ fa: "پارالمپیک", en: "Paralympics" }],
    },
  ],
};
