"use client";

import { useMemo, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { AchievementCard } from "@/components/cards";
import { ui } from "@/lib/i18n";
import { getCategory } from "@/lib/data";

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const { t, lang } = useApp();
  const category = getCategory(params.slug);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    if (!category) return [];
    const seen = new Map<string, { fa: string; en: string }>();
    category.achievements.forEach((a) => a.tags.forEach((tag) => seen.set(tag.en, tag)));
    return Array.from(seen.values());
  }, [category]);

  const filtered = useMemo(() => {
    if (!category) return [];
    const q = query.trim().toLowerCase();
    return category.achievements.filter((a) => {
      const matchesTag = !activeTag || a.tags.some((tag) => tag.en === activeTag);
      const matchesQuery =
        !q ||
        a.title.fa.toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q) ||
        a.summary.fa.toLowerCase().includes(q) ||
        a.summary.en.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [category, query, activeTag]);

  if (!category) return notFound();

  return (
    <div>
      {/* Category hero */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          className="absolute inset-0 -z-10 opacity-25"
          style={{ background: `radial-gradient(60% 80% at 15% 10%, ${category.accent}, transparent 60%)` }}
          aria-hidden
        />
        <div className="girih-bg absolute inset-0 -z-10 opacity-30" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/categories" className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg-soft hover:text-accent mb-8">
            <Icon name={lang === "fa" ? "ArrowRight" : "ArrowLeft"} className="w-4 h-4" />
            {t(ui.all_categories)}
          </Link>
          <div className="grid gap-8 lg:grid-cols-3 items-center">
            <div className="lg:col-span-2">
              <div
                className="flex items-center justify-center w-16 h-16 rounded-2xl mb-5"
                style={{ backgroundColor: `${category.accent}26`, color: category.accent }}
              >
                <Icon name={category.icon} className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight">{t(category.title)}</h1>
              <p className="mt-2 text-lg font-semibold" style={{ color: category.accent }}>{t(category.tagline)}</p>
              <p className="mt-5 text-base md:text-lg text-fg-soft leading-relaxed max-w-2xl">{t(category.description)}</p>
            </div>
            <div className="rounded-3xl border bg-card p-8">
              <Counter stat={category.headlineStat} />
            </div>
          </div>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
          <div className="relative md:w-80">
            <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 text-fg-soft">
              <Icon name="Search" className="w-4 h-4" />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(ui.search_ph)}
              className="w-full rounded-xl border bg-card ps-10 pe-4 py-2.5 outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTag(null)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold border transition-colors ${
                !activeTag ? "bg-accent text-white border-accent" : "hover:bg-fg/5"
              }`}
            >
              {t(ui.filter_all)}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag.en}
                onClick={() => setActiveTag(tag.en)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold border transition-colors ${
                  activeTag === tag.en ? "bg-accent text-white border-accent" : "hover:bg-fg/5"
                }`}
              >
                {t(tag)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-fg-soft py-16">{t(ui.no_results)}</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 70}>
                <AchievementCard achievement={a} accent={category.accent} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
