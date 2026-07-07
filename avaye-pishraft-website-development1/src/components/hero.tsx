"use client";

import Link from "next/link";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { ui } from "@/lib/i18n";

export function Hero() {
  const { t, lang } = useApp();

  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center">
      {/* Aurora + pattern background */}
      <div className="absolute inset-0 -z-10 bg-bg" />
      <div className="hero-aurora absolute inset-0 -z-10 opacity-70 dark:opacity-60" aria-hidden />
      <div className="girih-bg absolute inset-0 -z-10 opacity-50" aria-hidden />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, transparent 40%, var(--bg) 92%)",
        }}
        aria-hidden
      />

      {/* Floating girih star */}
      <div className="absolute top-1/2 ltr:right-[-6rem] rtl:left-[-6rem] -translate-y-1/2 w-[28rem] h-[28rem] opacity-[0.12] dark:opacity-[0.16] animate-floaty pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" className="w-full h-full text-gold">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M100 8 L124 48 L172 48 L148 88 L172 128 L124 128 L100 168 L76 128 L28 128 L52 88 L28 48 L76 48 Z" />
            <path d="M100 28 L116 56 L148 56 L132 84 L148 112 L116 112 L100 140 L84 112 L52 112 L68 84 L52 56 L84 56 Z" />
            <circle cx="100" cy="88" r="30" />
            <circle cx="100" cy="88" r="16" />
          </g>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-accent backdrop-blur">
            <Icon name="MapPin" className="w-4 h-4" />
            {t(ui.hero_kicker)}
          </div>

          <h1 className="mt-6 font-black leading-[0.95] tracking-tight text-[clamp(3rem,11vw,7.5rem)]">
            <span className="block">{t(ui.hero_title_1)}</span>
            <span className="block text-gradient-gold pb-2">{t(ui.hero_title_2)}</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-fg-soft leading-relaxed max-w-2xl">
            {t(ui.hero_sub)}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
            <Link
              href="/categories"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-green to-firouzeh px-7 py-3.5 text-white font-bold shadow-lg shadow-green/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              {t(ui.hero_cta_1)}
              <Icon name={lang === "fa" ? "ArrowLeft" : "ArrowRight"} className="w-5 h-5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/timeline"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-fg/15 px-7 py-3.5 font-bold hover:border-accent hover:text-accent transition-colors"
            >
              <Icon name="Clock" className="w-5 h-5" />
              {t(ui.hero_cta_2)}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 inset-x-0 flex flex-col items-center gap-2 text-fg-soft animate-bounce">
        <span className="text-xs font-medium">{t(ui.scroll)}</span>
        <Icon name="ChevronDown" className="w-5 h-5" />
      </div>
    </section>
  );
}
