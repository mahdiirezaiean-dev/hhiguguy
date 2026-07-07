import type { Category } from "@/lib/types";

export const health: Category = {
  slug: "health-medicine",
  icon: "HeartPulse",
  accent: "#e07a7a",
  title: { fa: "سلامت و پزشکی", en: "Health & Medicine" },
  tagline: { fa: "از واکسن تا پیوند", en: "From vaccines to transplants" },
  description: {
    fa: "نظام سلامت ایران با گسترش شبکه بهداشت، تولید دارو و واکسن، و پیشرفت در جراحی‌های پیچیده، شاخص‌های سلامت را طی چند دهه دگرگون کرده است.",
    en: "Iran's health system has transformed key indicators over decades through an expanded primary-care network, domestic drug and vaccine production, and advances in complex surgery.",
  },
  headlineStat: { value: 97, suffix: { fa: "٪", en: "%" }, label: { fa: "پوشش واکسیناسیون کودکان", en: "child vaccination coverage" } },
  achievements: [
    {
      slug: "primary-health-network",
      categorySlug: "health-medicine",
      year: 1984,
      title: { fa: "شبکه بهداشت و خانه‌های بهداشت", en: "Primary-care network & health houses" },
      summary: { fa: "دسترسی روستاییان به خدمات بهداشتی از طریق ده‌ها هزار خانه بهداشت.", en: "Rural access to health care through tens of thousands of health houses." },
      body: {
        fa: "شبکه گسترده خانه‌های بهداشت با بهره‌گیری از بهورزان بومی، خدمات پیشگیری، واکسیناسیون و مراقبت مادر و کودک را به دورافتاده‌ترین روستاها رساند. این الگو که سازمان جهانی بهداشت آن را ستوده است، مرگ‌ومیر کودکان و مادران را به‌شدت کاهش داد و امید به زندگی را طی چند دهه بیش از بیست سال افزایش داد.",
        en: "A vast network of health houses staffed by local community workers brought prevention, vaccination and maternal-and-child care to the most remote villages. Praised by the World Health Organization, this model sharply reduced child and maternal mortality and raised life expectancy by more than twenty years over a few decades.",
      },
      stats: [
        { value: 17000, suffix: { fa: "+ خانه بهداشت", en: "+ health houses" }, label: { fa: "پوشش روستایی", en: "rural coverage" } },
        { value: 20, suffix: { fa: " سال+", en: " yrs+" }, label: { fa: "افزایش امید به زندگی", en: "rise in life expectancy" } },
      ],
      tags: [{ fa: "بهداشت", en: "Public health" }],
    },
    {
      slug: "covid-vaccine",
      categorySlug: "health-medicine",
      year: 2021,
      title: { fa: "واکسن‌های بومی کرونا", en: "Home-grown COVID vaccines" },
      summary: { fa: "تولید چند واکسن داخلی کرونا و تأمین بخش بزرگی از نیاز کشور.", en: "Several domestic COVID vaccines meeting much of national demand." },
      body: {
        fa: "در بحران همه‌گیری کرونا، مؤسسات پژوهشی کشور چند واکسن بومی را از مرحله تحقیق تا تولید انبوه رساندند و ده‌ها میلیون دُز از آن‌ها در برنامه واکسیناسیون ملی و صادرات به کار رفت. این دستاورد، توان زیست‌فناوری و تولید داروی کشور را در شرایط تحریم و کمبود جهانی به‌روشنی نشان داد.",
        en: "During the COVID-19 pandemic, national research institutes advanced several indigenous vaccines from research to mass production, deploying tens of millions of doses in the national vaccination programme and for export. This achievement clearly demonstrated the country's biotechnology and drug-production capacity amid sanctions and global shortages.",
      },
      stats: [
        { value: 4, label: { fa: "واکسن بومی", en: "domestic vaccines" } },
        { value: 50, suffix: { fa: " میلیون دُز+", en: "M+ doses" }, label: { fa: "دُز تولیدشده", en: "doses produced" } },
      ],
      tags: [{ fa: "واکسن", en: "Vaccine" }],
    },
    {
      slug: "pharmaceutical-self-sufficiency",
      categorySlug: "health-medicine",
      year: 2010,
      title: { fa: "خودکفایی دارویی", en: "Pharmaceutical self-sufficiency" },
      summary: { fa: "تأمین بیش از ۹۵٪ داروهای مورد نیاز کشور از تولید داخل.", en: "More than 95% of needed medicines produced domestically." },
      body: {
        fa: "صنعت داروسازی کشور امروز بخش عمده داروهای مورد نیاز مردم، از داروهای رایج تا داروهای زیستی و ضدسرطان پیشرفته را تولید می‌کند. ده‌ها کارخانه دارویی با استانداردهای بین‌المللی فعالیت می‌کنند و داروهای بیوتکنولوژیک بومی، هزینه درمان بیماران خاص را به‌شدت کاهش داده و به بیش از چهل کشور صادر می‌شود.",
        en: "The national pharmaceutical industry now produces most of the medicines people need, from common drugs to advanced biologics and anticancer agents. Dozens of factories operate to international standards, and indigenous biotech drugs have sharply cut treatment costs for patients with special conditions while being exported to more than forty countries.",
      },
      stats: [
        { value: 95, suffix: { fa: "٪+", en: "%+" }, label: { fa: "تأمین داخلی دارو", en: "domestic drug supply" } },
        { value: 40, suffix: { fa: "+ کشور", en: "+ countries" }, label: { fa: "مقصد صادرات دارو", en: "drug export markets" } },
      ],
      tags: [{ fa: "دارو", en: "Pharma" }],
    },
    {
      slug: "complex-transplants",
      categorySlug: "health-medicine",
      year: 2008,
      title: { fa: "پیوند اعضا و جراحی پیشرفته", en: "Organ transplants & advanced surgery" },
      summary: { fa: "انجام هزاران پیوند کبد، کلیه و قلب با نرخ موفقیت بالا.", en: "Thousands of liver, kidney and heart transplants with high success." },
      body: {
        fa: "مراکز پیوند کشور سالانه هزاران عمل پیوند کلیه، کبد، قلب و مغز استخوان با نرخ موفقیت قابل مقایسه با مراکز برتر جهان انجام می‌دهند. الگوی اهدای عضو و ثبت‌نام مردمی، ایران را به یکی از فعال‌ترین کشورهای منطقه در پیوند بدل کرده و جراحان ایرانی در جراحی‌های پیچیده قلب و مغز شهرت جهانی یافته‌اند.",
        en: "National transplant centres perform thousands of kidney, liver, heart and bone-marrow transplants each year with success rates comparable to leading world centres. A donor-registration model has made Iran one of the region's most active transplant nations, and Iranian surgeons have gained international renown in complex cardiac and neurosurgery.",
      },
      stats: [
        { value: 4000, suffix: { fa: "+ پیوند سالانه", en: "+ transplants/yr" }, label: { fa: "پیوند اعضا", en: "organ transplants" } },
      ],
      tags: [{ fa: "پیوند", en: "Transplant" }],
    },
    {
      slug: "medical-tourism",
      categorySlug: "health-medicine",
      year: 2017,
      title: { fa: "گردشگری سلامت", en: "Medical tourism" },
      summary: { fa: "پذیرش صدها هزار بیمار خارجی برای درمان باکیفیت و کم‌هزینه.", en: "Hundreds of thousands of foreign patients for quality, affordable care." },
      body: {
        fa: "کیفیت بالای خدمات درمانی همراه با هزینه‌های رقابتی، ایران را به مقصدی جذاب برای گردشگری سلامت تبدیل کرده است. بیماران از کشورهای همسایه و فراتر برای جراحی‌های تخصصی، ناباروری، چشم‌پزشکی و زیبایی به مراکز مجهز کشور مراجعه می‌کنند و این حوزه به منبع درآمد ارزی و اعتبار پزشکی بدل شده است.",
        en: "High-quality care combined with competitive costs has made Iran an attractive medical-tourism destination. Patients from neighbouring countries and beyond visit well-equipped centres for specialised surgery, fertility treatment, ophthalmology and aesthetics, turning the field into a source of foreign-currency revenue and medical prestige.",
      },
      stats: [
        { value: 500000, suffix: { fa: "+ بیمار خارجی", en: "+ foreign patients" }, label: { fa: "گردشگر سلامت سالانه", en: "medical tourists/yr" } },
      ],
      tags: [{ fa: "گردشگری سلامت", en: "Health tourism" }],
    },
    {
      slug: "infertility-treatment",
      categorySlug: "health-medicine",
      year: 2005,
      title: { fa: "درمان ناباروری", en: "Infertility treatment" },
      summary: { fa: "پیشرفت در روش‌های کمک‌باروری و درمان ناباروری.", en: "Advances in assisted-reproduction and fertility treatment." },
      body: {
        fa: "مراکز تخصصی ناباروری کشور در روش‌های لقاح آزمایشگاهی، اهدای جنین و درمان‌های نوین باروری به جایگاه پیشرو در منطقه رسیده‌اند. نرخ موفقیت این درمان‌ها همگام با استانداردهای جهانی است و هزاران خانواده هر سال از این خدمات بهره می‌برند؛ دستاوردی که با پژوهش‌های سلول‌های بنیادی نیز پیوند خورده است.",
        en: "Specialist fertility centres have become regional leaders in in-vitro fertilisation, embryo donation and modern reproductive treatments. Success rates match global standards, and thousands of families benefit each year — an achievement intertwined with the country's stem-cell research.",
      },
      stats: [
        { value: 1, label: { fa: "پیشرو منطقه در ناباروری", en: "regional leader in fertility care" } },
      ],
      tags: [{ fa: "باروری", en: "Fertility" }],
    },
    {
      slug: "medical-equipment",
      categorySlug: "health-medicine",
      year: 2019,
      title: { fa: "تجهیزات پزشکی بومی", en: "Domestic medical equipment" },
      summary: { fa: "ساخت ونتیلاتور، دیالیز و تجهیزات تشخیصی در داخل.", en: "Home-built ventilators, dialysis and diagnostic devices." },
      body: {
        fa: "شرکت‌های دانش‌بنیان کشور طیف گسترده‌ای از تجهیزات پزشکی، از دستگاه‌های تنفس مصنوعی و دیالیز تا سونوگرافی و تجهیزات آزمایشگاهی را تولید می‌کنند. در بحران کرونا، تولید انبوه ونتیلاتور بومی جان بیماران بسیاری را نجات داد و وابستگی به واردات را در بخش مهمی از تجهیزات درمانی کاهش داد.",
        en: "Knowledge-based firms produce a broad range of medical equipment, from ventilators and dialysis machines to ultrasound and laboratory devices. During the COVID crisis, mass production of indigenous ventilators saved many lives and cut import dependence across a significant share of medical equipment.",
      },
      stats: [
        { value: 60, suffix: { fa: "٪+", en: "%+" }, label: { fa: "تولید داخلی تجهیزات", en: "domestic equipment share" } },
      ],
      tags: [{ fa: "تجهیزات", en: "Devices" }],
    },
    {
      slug: "radiopharmaceuticals",
      categorySlug: "health-medicine",
      year: 2012,
      title: { fa: "رادیوداروها و پزشکی هسته‌ای", en: "Radiopharmaceuticals & nuclear medicine" },
      summary: { fa: "تولید رادیوداروها برای تشخیص و درمان سرطان.", en: "Producing radiopharmaceuticals for cancer diagnosis and therapy." },
      body: {
        fa: "با بهره‌گیری از راکتور تحقیقاتی و شتاب‌دهنده‌ها، ایران ده‌ها نوع رادیودارو برای تصویربرداری تشخیصی و درمان سرطان تولید می‌کند. این داروها که پیش‌تر وارداتی و پرهزینه بودند، اکنون در بیش از صدها مرکز پزشکی هسته‌ای کشور در دسترس بیماران قرار دارند و بخشی نیز صادر می‌شود.",
        en: "Using a research reactor and accelerators, Iran produces dozens of radiopharmaceuticals for diagnostic imaging and cancer therapy. Once costly imports, these are now available to patients at hundreds of nuclear-medicine centres nationwide, with some exported as well.",
      },
      stats: [
        { value: 40, suffix: { fa: "+ رادیودارو", en: "+ radiopharmaceuticals" }, label: { fa: "تنوع رادیوداروها", en: "range of radiopharmaceuticals" } },
      ],
      tags: [{ fa: "پزشکی هسته‌ای", en: "Nuclear medicine" }],
    },
  ],
};
