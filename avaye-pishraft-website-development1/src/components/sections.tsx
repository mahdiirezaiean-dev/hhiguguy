"use client";

import Link from "next/link";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { Reveal } from "./reveal";
import { Counter } from "./counter";
import { CategoryCard } from "./cards";
import { ui } from "@/lib/i18n";
import { categories, heroStats, timeline } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker?: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="max-w-2xl mb-10 md:mb-14">
      {kicker ? (
        <span className="inline-block text-sm font-bold uppercase tracking-widest text-accent mb-3">{kicker}</span>
      ) : null}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">{title}</h2>
      {sub ? <p className="mt-4 text-base md:text-lg text-fg-soft leading-relaxed">{sub}</p> : null}
    </div>
  );
}

export function StatsBand() {
  const { t } = useApp();
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg-2/50 to-bg" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-sm font-bold uppercase tracking-widest text-accent mb-3">
              {t(ui.stats_title)}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">{t(ui.stats_sub)}</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {heroStats.map((stat, i) => (
            <Reveal key={i} delay={i * 80}>
              <Counter stat={stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CategoriesSection() {
  const { t } = useApp();
  return (
    <section id="categories" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading kicker={t(ui.explore)} title={t(ui.cats_title)} sub={t(ui.cats_sub)} />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 70}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TimelinePreview() {
  const { t, lang } = useApp();
  const preview = timeline.filter((_, i) => i % 2 === 0).slice(0, 6);
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="girih-bg absolute inset-0 -z-10 opacity-30" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading kicker={t(ui.nav_timeline)} title={t(ui.timeline_title)} sub={t(ui.timeline_sub)} />
        </Reveal>

        <div className="relative">
          {/* connecting thread */}
          <div className="hidden md:block absolute top-8 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden />
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">
            {preview.map((ev, i) => {
              const cat = categories.find((c) => c.slug === ev.categorySlug);
              return (
                <Reveal key={ev.year} delay={i * 70}>
                  <div className="relative flex flex-col items-center text-center md:pt-16">
                    <span
                      className="hidden md:flex absolute top-5 items-center justify-center w-6 h-6 rounded-full border-4 border-bg"
                      style={{ backgroundColor: cat?.accent ?? "var(--gold)" }}
                      aria-hidden
                    />
                    <div className="rounded-2xl border bg-card p-5 w-full h-full">
                      <span className="num text-2xl font-black text-gradient-gold">{formatNumber(ev.year, lang)}</span>
                      <h3 className="mt-2 text-sm font-bold leading-snug">{t(ev.title)}</h3>
                      <p className="mt-2 text-xs text-fg-soft leading-relaxed line-clamp-3">{t(ev.desc)}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/timeline"
            className="inline-flex items-center gap-2 rounded-2xl bg-fg text-bg px-7 py-3.5 font-bold hover:opacity-90 transition-opacity"
          >
            {t(ui.timeline_full)}
            <Icon name={lang === "fa" ? "ArrowLeft" : "ArrowRight"} className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
