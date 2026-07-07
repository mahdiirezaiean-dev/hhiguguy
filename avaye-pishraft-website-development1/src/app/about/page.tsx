"use client";

import { useApp } from "@/components/providers";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { ui } from "@/lib/i18n";
import { categories, allAchievements, timeline } from "@/lib/data";

const CONTENT = {
  intro: {
    fa: "«آوای پیشرفت» یک پروژه مستقل و مستند است که با هدف روایت دقیق، منصفانه و بصری دستاوردهای علمی، صنعتی، فرهنگی و اجتماعی ایران در دهه‌های اخیر ساخته شده است. باور ما این است که پیشرفت واقعی را باید با آمار، واقعیت و روایت روشن نشان داد، نه با شعار.",
    en: "\"Avaye Pishraft\" is an independent, documentary project built to narrate — precisely, fairly and visually — Iran's scientific, industrial, cultural and social achievements of recent decades. We believe real progress should be shown through data, facts and clear storytelling, not slogans.",
  },
  mission_title: { fa: "ماموریت ما", en: "Our mission" },
  mission: {
    fa: "گردآوری و ارائه دستاوردهای ایران در قالبی مدرن، خوانا و قابل اعتماد؛ به‌گونه‌ای که هم برای مخاطب داخلی الهام‌بخش باشد و هم برای مخاطب بین‌المللی روشنگر. تمرکز ما بر شفافیت آماری، طراحی باکیفیت و دسترسی چندزبانه است.",
    en: "To gather and present Iran's achievements in a modern, readable and trustworthy form — inspiring for domestic audiences and illuminating for international ones. Our focus is statistical transparency, high-quality design and multilingual access.",
  },
  method_title: { fa: "رویکرد ما", en: "Our approach" },
  values: [
    { icon: "BarChart3", title: { fa: "مبتنی بر آمار", en: "Data-driven" }, desc: { fa: "هر ادعا با ارقام و شاخص‌های مشخص همراه است.", en: "Every claim is paired with specific figures and indicators." } },
    { icon: "Globe", title: { fa: "چندزبانه", en: "Multilingual" }, desc: { fa: "محتوا به فارسی و انگلیسی، با ساختار آماده برای زبان‌های بیشتر.", en: "Content in Persian and English, structured for more languages." } },
    { icon: "Sparkles", title: { fa: "طراحی روایی", en: "Narrative design" }, desc: { fa: "تجربه‌ای بصری که کاربر را در سفری از پیشرفت همراه می‌کند.", en: "A visual experience guiding users on a journey of progress." } },
    { icon: "Award", title: { fa: "بی‌طرفی و دقت", en: "Accuracy & fairness" }, desc: { fa: "روایت واقع‌گرایانه، به‌دور از اغراق و کلی‌گویی.", en: "A realistic account, free of exaggeration and vague generalities." } },
  ],
};

export default function AboutPage() {
  const { t } = useApp();
  const stats = [
    { value: categories.length, label: { fa: "دسته‌بندی", en: "domains" } },
    { value: allAchievements.length, label: { fa: "دستاورد مستند", en: "documented achievements" } },
    { value: timeline.length, label: { fa: "نقطه عطف تاریخی", en: "historical milestones" } },
    { value: 2, label: { fa: "زبان فعال", en: "active languages" } },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <Reveal>
        <span className="inline-block text-sm font-bold uppercase tracking-widest text-accent mb-3">{t(ui.nav_about)}</span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight">{t(ui.about_title)}</h1>
        <p className="mt-6 text-lg md:text-xl text-fg-soft leading-relaxed">{t(CONTENT.intro)}</p>
      </Reveal>

      <Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-14 py-10 border-y">
          {stats.map((s, i) => (
            <Counter key={i} stat={s} />
          ))}
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border bg-card p-7 h-full">
            <h2 className="text-2xl font-black mb-3">{t(CONTENT.mission_title)}</h2>
            <p className="text-fg-soft leading-relaxed">{t(CONTENT.mission)}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-3xl border bg-card p-7 h-full">
            <h2 className="text-2xl font-black mb-3">{t(CONTENT.method_title)}</h2>
            <p className="text-fg-soft leading-relaxed">{t(CONTENT.intro)}</p>
          </div>
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 mt-8">
        {CONTENT.values.map((v, i) => (
          <Reveal key={i} delay={(i % 2) * 80}>
            <div className="flex gap-4 rounded-2xl border bg-card p-6">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-accent/10 text-accent">
                <Icon name={v.icon} className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-black">{t(v.title)}</h3>
                <p className="mt-1 text-sm text-fg-soft leading-relaxed">{t(v.desc)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
