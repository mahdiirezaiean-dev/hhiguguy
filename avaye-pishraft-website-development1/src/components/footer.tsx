"use client";

import Link from "next/link";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { ui } from "@/lib/i18n";
import { categories } from "@/lib/data";

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t bg-bg-2/60">
      <div className="girih-bg absolute inset-0 opacity-40 pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-green to-firouzeh text-white">
                <Icon name="Sparkles" className="w-5 h-5" strokeWidth={2} />
              </span>
              <span>
                <span className="block font-black text-lg">{t(ui.brand)}</span>
                <span className="block text-xs text-fg-soft">{t(ui.brandSub)}</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-fg-soft leading-relaxed max-w-xs">{t(ui.footer_tag)}</p>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wide text-fg-soft mb-4">{t(ui.quick_links)}</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/categories" className="hover:text-accent transition-colors">{t(ui.nav_categories)}</Link></li>
              <li><Link href="/timeline" className="hover:text-accent transition-colors">{t(ui.nav_timeline)}</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">{t(ui.nav_about)}</Link></li>
              <li><Link href="/creator" className="hover:text-accent transition-colors">{t(ui.nav_creator)}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wide text-fg-soft mb-4">{t(ui.cats_title)}</h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="hover:text-accent transition-colors">{t(c.title)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-wide text-fg-soft mb-4">{t(ui.contact)}</h3>
            <p className="text-sm text-fg-soft mb-4">
              {t(ui.footer_built)}{" "}
              <Link href="/creator" className="font-bold text-fg hover:text-accent">محمد مهدی رضائیان</Link>
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/mahdiirezaiean"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl border hover:bg-accent hover:text-white hover:border-accent transition-colors"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="mailto:mahdirezaiean01@gmail.com"
                className="flex items-center justify-center w-10 h-10 rounded-xl border hover:bg-accent hover:text-white hover:border-accent transition-colors"
                aria-label="Email"
              >
                <Icon name="Mail" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-fg-soft">
          <p>© {year} {t(ui.brand)}. {t(ui.footer_rights)}</p>
          <p>{t(ui.footer_built)} <span className="font-semibold text-fg">Mohammad Mahdi Rezaiean</span></p>
        </div>
      </div>
    </footer>
  );
}
