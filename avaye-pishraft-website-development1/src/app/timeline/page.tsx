"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/sections";
import { ui } from "@/lib/i18n";
import { timeline, categories } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export default function TimelinePage() {
  const { t, lang } = useApp();
  const decades = useMemo(() => Array.from(new Set(timeline.map((e) => e.decade))), []);
  const [decade, setDecade] = useState<string | null>(null);

  const events = decade ? timeline.filter((e) => e.decade === decade) : timeline;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <Reveal>
        <SectionHeading kicker={t(ui.nav_timeline)} title={t(ui.timeline_title)} sub={t(ui.timeline_sub)} />
      </Reveal>

      {/* Decade filters */}
      <div className="flex flex-wrap gap-2 mb-12">
        <button
          onClick={() => setDecade(null)}
          className={`rounded-full px-4 py-2 text-sm font-bold border transition-colors ${
            !decade ? "bg-accent text-white border-accent" : "hover:bg-fg/5"
          }`}
        >
          {t(ui.filter_all)}
        </button>
        {decades.map((d) => (
          <button
            key={d}
            onClick={() => setDecade(d)}
            className={`rounded-full px-4 py-2 text-sm font-bold border transition-colors ${
              decade === d ? "bg-accent text-white border-accent" : "hover:bg-fg/5"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Timeline rail */}
      <div className="relative">
        {/* vertical thread */}
        <div className="absolute top-0 bottom-0 start-4 md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-gold to-transparent" aria-hidden />

        <ol className="space-y-8 md:space-y-0">
          {events.map((ev, i) => {
            const cat = categories.find((c) => c.slug === ev.categorySlug);
            const accent = cat?.accent ?? "var(--gold)";
            const left = i % 2 === 0;
            return (
              <Reveal
                key={`${ev.year}-${i}`}
                as="li"
                delay={(i % 4) * 60}
                className="relative ps-12 md:ps-0 md:grid md:grid-cols-2 md:gap-10 md:items-center"
              >
                {/* node */}
                <span
                  className="absolute start-4 md:start-1/2 top-2 md:top-1/2 -translate-x-1/2 rtl:translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full border-4 border-bg shadow-md"
                  style={{ backgroundColor: accent }}
                  aria-hidden
                >
                  {cat ? <Icon name={cat.icon} className="w-4 h-4 text-white" strokeWidth={2.25} /> : null}
                </span>

                <div className={`md:py-8 ${left ? "md:col-start-1 md:text-end md:pe-12" : "md:col-start-2 md:ps-12"}`}>
                  <div className="rounded-2xl border bg-card p-6 hover:shadow-xl transition-shadow">
                    <span className="num text-3xl font-black text-gradient-gold">{formatNumber(ev.year, lang)}</span>
                    <h3 className="mt-2 text-lg font-black leading-snug">{t(ev.title)}</h3>
                    <p className="mt-2 text-sm text-fg-soft leading-relaxed">{t(ev.desc)}</p>
                    {cat ? (
                      <Link
                        href={`/category/${cat.slug}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold"
                        style={{ color: accent }}
                      >
                        <Icon name={cat.icon} className="w-4 h-4" />
                        {t(cat.title)}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
