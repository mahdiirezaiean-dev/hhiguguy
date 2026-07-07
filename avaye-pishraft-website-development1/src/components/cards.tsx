"use client";

import Link from "next/link";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/format";
import type { Category, Achievement } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  const { t, lang } = useApp();
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 md:p-7 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5 opacity-80"
        style={{ background: `linear-gradient(90deg, ${category.accent}, transparent)` }}
      />
      <div
        className="flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-transform group-hover:scale-110"
        style={{ backgroundColor: `${category.accent}1f`, color: category.accent }}
      >
        <Icon name={category.icon} className="w-7 h-7" strokeWidth={1.75} />
      </div>
      <h3 className="text-xl font-black tracking-tight">{t(category.title)}</h3>
      <p className="mt-1 text-sm font-semibold" style={{ color: category.accent }}>{t(category.tagline)}</p>
      <p className="mt-3 text-sm text-fg-soft leading-relaxed line-clamp-3 flex-1">{t(category.description)}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="num text-xs font-semibold text-fg-soft">
          {formatNumber(category.achievements.length, lang)} {t(ui.achievements)}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-accent">
          {t(ui.view_category)}
          <Icon name={lang === "fa" ? "ArrowLeft" : "ArrowRight"} className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

export function AchievementCard({ achievement, accent }: { achievement: Achievement; accent: string }) {
  const { t, lang } = useApp();
  const first = achievement.stats[0];
  return (
    <Link
      href={`/achievement/${achievement.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 md:p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <span
          className="num inline-flex items-center rounded-full px-3 py-1 text-xs font-bold"
          style={{ backgroundColor: `${accent}1f`, color: accent }}
        >
          {formatNumber(achievement.year, lang)}
        </span>
        <Icon name={lang === "fa" ? "ArrowLeft" : "ArrowRight"} className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="text-lg font-black leading-snug">{t(achievement.title)}</h3>
      <p className="mt-2.5 text-sm text-fg-soft leading-relaxed line-clamp-3 flex-1">{t(achievement.summary)}</p>
      {first ? (
        <div className="mt-4 pt-4 border-t flex items-baseline gap-1.5">
          <span className="num text-2xl font-black text-gradient-gold">
            {formatNumber(first.value, lang, first.decimals ?? 0)}
          </span>
          {first.suffix ? <span className="text-sm font-bold" style={{ color: accent }}>{t(first.suffix)}</span> : null}
          <span className="text-xs text-fg-soft ms-1 line-clamp-1">{t(first.label)}</span>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {achievement.tags.map((tag, i) => (
          <span key={i} className="rounded-md bg-fg/5 px-2 py-0.5 text-[11px] font-medium text-fg-soft">
            {t(tag)}
          </span>
        ))}
      </div>
    </Link>
  );
}
