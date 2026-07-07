import type { Category } from "@/lib/types";

export const infrastructure: Category = {
  slug: "infrastructure",
  icon: "Building2",
  accent: "#6a8caf",
  title: { fa: "زیرساخت و عمران", en: "Infrastructure & Construction" },
  tagline: { fa: "از سد تا مترو", en: "From dams to metro" },
  description: {
    fa: "شبکه گسترده راه، سد، نیروگاه، مترو و پل، چهره کشور را دگرگون کرده و بستر توسعه اقتصادی و اجتماعی را فراهم آورده است.",
    en: "A vast network of roads, dams, power plants, metros and bridges has transformed the country and provided the foundation for economic and social development.",
  },
  headlineStat: { value: 2500, suffix: { fa: " کیلومتر آزادراه", en: " km freeway" }, label: { fa: "شبکه آزادراهی کشور", en: "national freeway network" } },
  achievements: [
    {
      slug: "metro-networks",
      categorySlug: "infrastructure",
      year: 2019,
      title: { fa: "شبکه مترو کلان‌شهرها", en: "Metro networks in major cities" },
      summary: { fa: "توسعه متروی تهران و کلان‌شهرها با میلیون‌ها مسافر روزانه.", en: "Tehran and other metros carrying millions of riders daily." },
      body: {
        fa: "متروی تهران با صدها کیلومتر خط و ده‌ها ایستگاه، روزانه میلیون‌ها مسافر را جابه‌جا می‌کند و آلودگی هوا و ترافیک را کاهش داده است. کلان‌شهرهایی چون مشهد، اصفهان، شیراز، تبریز و اهواز نیز شبکه مترو دارند. ساخت واگن و تجهیزات ریلی در داخل، بخش مهمی از این توسعه را بومی کرده است.",
        en: "With hundreds of kilometres of line and dozens of stations, the Tehran Metro carries millions of riders daily and has cut air pollution and traffic. Major cities such as Mashhad, Isfahan, Shiraz, Tabriz and Ahvaz also have metro networks. Domestic manufacturing of rolling stock and rail equipment has localised much of this development.",
      },
      stats: [
        { value: 7, label: { fa: "کلان‌شهر دارای مترو", en: "cities with metro" } },
        { value: 3, suffix: { fa: " میلیون مسافر+", en: "M riders+" }, label: { fa: "مسافر روزانه تهران", en: "daily Tehran riders" } },
      ],
      tags: [{ fa: "مترو", en: "Metro" }, { fa: "حمل‌ونقل", en: "Transit" }],
    },
    {
      slug: "dams-water",
      categorySlug: "infrastructure",
      year: 2010,
      title: { fa: "سدها و مدیریت منابع آب", en: "Dams & water-resource management" },
      summary: { fa: "ساخت صدها سد بزرگ برای برق، آب شرب و کشاورزی.", en: "Hundreds of large dams for power, drinking water and farming." },
      body: {
        fa: "ایران با ساخت بیش از دهها سد بزرگ، از جمله سد کارون‌۳ و سد گتوند، توان مهار آب، تولید برق‌آبی و تأمین آب شرب و کشاورزی را به‌شدت افزایش داده است. صنعت سدسازی کشور به چنان بلوغی رسیده که خدمات مهندسی خود را به کشورهای دیگر نیز صادر می‌کند.",
        en: "By building dozens of large dams, including Karun-3 and Gotvand, Iran has greatly increased its capacity to store water, generate hydropower and supply drinking and irrigation water. The dam-building industry has matured enough to export its engineering services to other countries.",
      },
      stats: [
        { value: 200, suffix: { fa: "+ سد بزرگ", en: "+ large dams" }, label: { fa: "سدهای احداث‌شده", en: "constructed dams" } },
      ],
      tags: [{ fa: "سد", en: "Dams" }, { fa: "آب", en: "Water" }],
    },
    {
      slug: "roads-freeways",
      categorySlug: "infrastructure",
      year: 2018,
      title: { fa: "شبکه راه و آزادراه", en: "Roads & freeway network" },
      summary: { fa: "گسترش هزاران کیلومتر آزادراه و بزرگراه.", en: "Thousands of kilometres of freeways and highways." },
      body: {
        fa: "شبکه راه‌های کشور با هزاران کیلومتر آزادراه، بزرگراه و راه اصلی، شهرها و استان‌ها را به هم پیوند داده و تجارت و گردشگری را رونق بخشیده است. پروژه‌های بزرگ راهسازی در مناطق کوهستانی، همراه با ساخت تونل‌ها و پل‌های عظیم، از توان بالای مهندسی عمران کشور حکایت دارد.",
        en: "With thousands of kilometres of freeways, highways and main roads, the national road network links cities and provinces, boosting trade and tourism. Major road projects in mountainous regions, together with vast tunnels and bridges, reflect the country's strong civil-engineering capacity.",
      },
      stats: [
        { value: 2500, suffix: { fa: " کیلومتر آزادراه", en: " km freeway" }, label: { fa: "آزادراه", en: "freeways" } },
      ],
      tags: [{ fa: "راه", en: "Roads" }],
    },
    {
      slug: "power-grid",
      categorySlug: "infrastructure",
      year: 2020,
      title: { fa: "شبکه سراسری برق", en: "National power grid" },
      summary: { fa: "برق‌رسانی به بیش از ۹۹٪ روستاها و شهرها.", en: "Electricity to more than 99% of villages and cities." },
      body: {
        fa: "شبکه برق کشور با ظرفیت تولید بیش از هشتاد هزار مگاوات، به بیش از نود و نه درصد جمعیت شهری و روستایی برق‌رسانی می‌کند. اتصال شبکه به کشورهای همسایه و صادرات و مبادله برق، ایران را به یکی از قطب‌های انرژی منطقه بدل کرده است. ساخت نیروگاه‌ها و تجهیزات انتقال نیز عمدتاً بومی است.",
        en: "With a generation capacity exceeding eighty thousand megawatts, the national grid supplies electricity to more than ninety-nine percent of the urban and rural population. Connecting to neighbouring grids and exchanging power has made Iran a regional energy hub. Building power plants and transmission equipment is largely indigenous.",
      },
      stats: [
        { value: 99, suffix: { fa: "٪+", en: "%+" }, label: { fa: "پوشش برق‌رسانی", en: "electrification coverage" } },
        { value: 85000, suffix: { fa: " مگاوات", en: " MW" }, label: { fa: "ظرفیت تولید برق", en: "generation capacity" } },
      ],
      tags: [{ fa: "برق", en: "Power" }],
    },
    {
      slug: "railways",
      categorySlug: "infrastructure",
      year: 2017,
      title: { fa: "توسعه راه‌آهن و راه‌آهن سریع‌السیر", en: "Railways & high-speed rail" },
      summary: { fa: "گسترش شبکه ریلی و اتصال به کریدورهای بین‌المللی.", en: "Expanding rail and linking to international corridors." },
      body: {
        fa: "شبکه ریلی کشور با احداث خطوط جدید و اتصال به کریدور شمال-جنوب و شرق-غرب، نقش ایران را در ترانزیت بین‌المللی کالا تقویت کرده است. پروژه‌های برقی‌سازی و راه‌آهن سریع‌السیر میان کلان‌شهرها، همراه با تولید داخلی لکوموتیو و واگن، آینده حمل‌ونقل ریلی را متحول می‌کند.",
        en: "By building new lines and connecting to the north-south and east-west corridors, the rail network has strengthened Iran's role in international freight transit. Electrification and high-speed-rail projects between major cities, along with domestic locomotive and wagon production, are transforming the future of rail transport.",
      },
      stats: [
        { value: 14000, suffix: { fa: " کیلومتر ریل", en: " km rail" }, label: { fa: "شبکه ریلی", en: "rail network" } },
      ],
      tags: [{ fa: "راه‌آهن", en: "Rail" }],
    },
    {
      slug: "bridges-tunnels",
      categorySlug: "infrastructure",
      year: 2016,
      title: { fa: "پل‌ها و تونل‌های بزرگ", en: "Major bridges & tunnels" },
      summary: { fa: "ساخت پل‌ها و تونل‌های شاخص در مسیرهای دشوار.", en: "Landmark bridges and tunnels through difficult terrain." },
      body: {
        fa: "پروژه‌هایی مانند پل طبیعت تهران، تونل‌های البرز و پل‌های کابلی بزرگ، نمونه‌هایی از توان مهندسی عمران کشورند. این سازه‌ها علاوه بر کارکرد ترابری، به نمادهای شهری و معماری بدل شده‌اند و عبور از موانع طبیعی سخت مانند رشته‌کوه‌های البرز و زاگرس را ممکن ساخته‌اند.",
        en: "Projects such as Tehran's Tabiat (Nature) Bridge, the Alborz tunnels and large cable-stayed bridges exemplify the country's civil-engineering capacity. Beyond transport, these structures have become urban and architectural landmarks and have made it possible to cross tough natural barriers like the Alborz and Zagros ranges.",
      },
      stats: [
        { value: 270, suffix: { fa: " متر عرض پل طبیعت", en: " m Tabiat span" }, label: { fa: "پل طبیعت تهران", en: "Tabiat Bridge" } },
      ],
      tags: [{ fa: "پل", en: "Bridges" }],
    },
    {
      slug: "housing",
      categorySlug: "infrastructure",
      year: 2014,
      title: { fa: "توسعه مسکن و شهرسازی", en: "Housing & urban development" },
      summary: { fa: "ساخت میلیون‌ها واحد مسکونی و شهرهای جدید.", en: "Building millions of housing units and new towns." },
      body: {
        fa: "برنامه‌های ملی مسکن با ساخت میلیون‌ها واحد مسکونی، دسترسی خانوارها به سرپناه را بهبود بخشیده‌اند. توسعه شهرهای جدید در اطراف کلان‌شهرها برای مدیریت رشد جمعیت شهری، همراه با نوسازی بافت‌های فرسوده، چهره شهرها را دگرگون کرده است.",
        en: "National housing programmes have improved households' access to shelter by building millions of units. Developing new towns around major cities to manage urban population growth, along with renovating worn-out neighbourhoods, has transformed the face of cities.",
      },
      stats: [
        { value: 4, suffix: { fa: " میلیون واحد+", en: "M units+" }, label: { fa: "واحدهای مسکونی ساخته‌شده", en: "housing units built" } },
      ],
      tags: [{ fa: "مسکن", en: "Housing" }],
    },
    {
      slug: "ports",
      categorySlug: "infrastructure",
      year: 2021,
      title: { fa: "بنادر و ترانزیت دریایی", en: "Ports & maritime transit" },
      summary: { fa: "توسعه بنادر بزرگ و افزایش ظرفیت ترانزیت کالا.", en: "Expanding major ports and boosting transit capacity." },
      body: {
        fa: "توسعه بنادر بزرگ مانند شهید رجایی، چابهار و امام خمینی، ظرفیت جابه‌جایی کانتینر و کالا را به‌شدت افزایش داده است. بندر چابهار به‌عنوان تنها بندر اقیانوسی کشور، نقشی راهبردی در کریدور ترانزیتی شمال-جنوب و اتصال آسیای میانه به آب‌های آزاد ایفا می‌کند.",
        en: "Developing major ports such as Shahid Rajaee, Chabahar and Imam Khomeini has sharply increased container and cargo throughput. As the country's only oceanic port, Chabahar plays a strategic role in the north-south transit corridor, connecting Central Asia to open waters.",
      },
      stats: [
        { value: 7, suffix: { fa: " میلیون TEU+", en: "M TEU+" }, label: { fa: "ظرفیت کانتینری بنادر", en: "port container capacity" } },
      ],
      tags: [{ fa: "بندر", en: "Ports" }],
    },
  ],
};
