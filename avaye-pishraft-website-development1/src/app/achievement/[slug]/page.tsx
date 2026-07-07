"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { AchievementCard } from "@/components/cards";
import { ui } from "@/lib/i18n";
import { getAchievement, getCategory } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export default function AchievementPage() {
  const params = useParams<{ slug: string }>();
  const { t, lang } = useApp();
  const achievement = getAchievement(params.slug);
  const category = achievement ? getCategory(achievement.categorySlug) : undefined;

  if (!achievement || !category) return notFound();

  const related = category.achievements.filter((a) => a.slug !== achievement.slug).slice(0, 3);
  const paragraphs = t(achievement.body).split(/(?<=\.)\s+/).reduce<string[]>((acc, s, i) => {
    const idx = Math.floor(i / 2);
    acc[idx] = (acc[idx] ? acc[idx] + " " : "") + s;
    return acc;
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div
          className="absolute inset-0 -z-10 opacity-25"
          style={{ background: `radial-gradient(60% 80% at 85% 0%, ${category.accent}, transparent 60%)` }}
          aria-hidden
        />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Link
              href={`/category/${category.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg-soft hover:text-accent"
            >
              <Icon name={lang === "fa" ? "ArrowRight" : "ArrowLeft"} className="w-4 h-4" />
              {t(category.title)}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className="num inline-flex items-center rounded-full px-3.5 py-1 text-sm font-bold"
              style={{ backgroundColor: `${category.accent}1f`, color: category.accent }}
            >
              {formatNumber(achievement.year, lang)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-fg-soft">
              <Icon name={category.icon} className="w-4 h-4" />
              {t(ui.in_category)}: {t(category.title)}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">{t(achievement.title)}</h1>
          <p className="mt-5 text-lg md:text-xl text-fg-soft leading-relaxed">{t(achievement.summary)}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {achievement.tags.map((tag, i) => (
              <span key={i} className="rounded-lg bg-fg/5 px-3 py-1 text-sm font-medium text-fg-soft">
                {t(tag)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-12">
        {/* Stats */}
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 mb-12">
            {achievement.stats.map((stat, i) => (
              <div key={i} className="rounded-2xl border bg-card p-6">
                <Counter stat={stat} />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Body */}
        <Reveal>
          <article className="prose-lg max-w-none">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded-full" style={{ backgroundColor: category.accent }} />
              {t(ui.full_story)}
            </h2>
            <div className="space-y-5 text-base md:text-lg leading-relaxed text-fg-soft">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </Reveal>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          <h2 className="text-2xl font-black mb-6">{t(ui.related)}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 70}>
                <AchievementCard achievement={a} accent={category.accent} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
