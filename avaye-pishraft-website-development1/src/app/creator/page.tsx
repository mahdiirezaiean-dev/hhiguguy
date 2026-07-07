"use client";

import { useApp } from "@/components/providers";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ui } from "@/lib/i18n";

const CONTENT = {
  name: { fa: "محمد مهدی رضائیان", en: "Mohammad Mahdi Rezaiean" },
  role: { fa: "طراح و توسعه‌دهنده", en: "Designer & Developer" },
  bio: {
    fa: "محمد مهدی رضائیان، طراح و توسعه‌دهنده‌ای است که «آوای پیشرفت» را با هدف ساخت روایتی مدرن، دقیق و بصری از دستاوردهای ایران طراحی و توسعه داده است. تمرکز او بر ترکیب طراحی سطح‌بالا، تجربه کاربری روان و محتوای مستند و آماری است تا سایتی ساخته شود که بتوان با افتخار آن را با هر مخاطبی به اشتراک گذاشت.",
    en: "Mohammad Mahdi Rezaiean is a designer and developer who created and built \"Avaye Pishraft\" to craft a modern, precise and visual narrative of Iran's achievements. His focus is combining high-end design, smooth user experience and documentary, data-driven content to build a site worth sharing proudly with any audience.",
  },
  reach: { fa: "راه‌های ارتباط", en: "Get in touch" },
};

export default function CreatorPage() {
  const { t } = useApp();
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border bg-card p-8 md:p-12 text-center">
          <div className="girih-bg absolute inset-0 opacity-30 pointer-events-none" aria-hidden />
          <div className="relative">
            <div className="mx-auto flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green to-firouzeh text-white text-3xl font-black shadow-lg">
              م ر
            </div>
            <h1 className="mt-6 text-3xl md:text-4xl font-black tracking-tight">{t(CONTENT.name)}</h1>
            <p className="mt-2 font-semibold text-accent">{t(CONTENT.role)}</p>
            <p className="mt-6 text-base md:text-lg text-fg-soft leading-relaxed">{t(CONTENT.bio)}</p>

            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase tracking-widest text-fg-soft mb-4">{t(CONTENT.reach)}</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="https://instagram.com/mahdiirezaiean"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-2xl border-2 px-6 py-3 font-bold hover:border-accent hover:text-accent transition-colors w-full sm:w-auto justify-center"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  mahdiirezaiean@
                </a>
                <a
                  href="mailto:mahdirezaiean01@gmail.com"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-green to-firouzeh px-6 py-3 text-white font-bold shadow-lg shadow-green/25 hover:-translate-y-0.5 transition-all w-full sm:w-auto justify-center"
                >
                  <Icon name="Mail" className="w-5 h-5" />
                  mahdirezaiean01@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
