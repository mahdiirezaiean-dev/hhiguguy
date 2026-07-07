"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { ui, LANGS } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

const NAV = [
  { href: "/", key: "nav_home" as const },
  { href: "/categories", key: "nav_categories" as const },
  { href: "/timeline", key: "nav_timeline" as const },
  { href: "/about", key: "nav_about" as const },
  { href: "/creator", key: "nav_creator" as const },
];

export function Header() {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const nextLang: Lang = lang === "fa" ? "en" : "fa";
  const nextLangLabel = LANGS.find((l) => l.code === nextLang)?.native ?? "";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass bg-bg/80 border-b shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="relative flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-green to-firouzeh text-white shadow-md">
              <Icon name="Sparkles" className="w-5 h-5" strokeWidth={2} />
            </span>
            <span className="leading-tight">
              <span className="block font-black text-base md:text-lg tracking-tight">{t(ui.brand)}</span>
              <span className="block text-[10px] md:text-xs text-fg-soft">{t(ui.brandSub)}</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "text-accent bg-accent/10"
                    : "text-fg-soft hover:text-fg hover:bg-fg/5"
                }`}
              >
                {t(ui[item.key])}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setLang(nextLang)}
              className="flex items-center gap-1.5 h-9 px-3 rounded-lg border text-sm font-semibold hover:bg-fg/5 transition-colors"
              aria-label="Change language"
            >
              <Icon name="Globe" className="w-4 h-4" />
              <span>{nextLangLabel}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-lg border hover:bg-fg/5 transition-colors"
              aria-label="Toggle theme"
            >
              <Icon name={theme === "dark" ? "Sun" : "Moon"} className="w-4 h-4" />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg border hover:bg-fg/5 transition-colors"
              aria-label="Menu"
              aria-expanded={open}
            >
              <Icon name={open ? "X" : "Menu"} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out glass bg-bg/95 border-b ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 sm:px-6 py-3 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                isActive(item.href) ? "text-accent bg-accent/10" : "text-fg hover:bg-fg/5"
              }`}
            >
              {t(ui[item.key])}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
