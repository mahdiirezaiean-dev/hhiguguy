"use client";

import { useApp } from "@/components/providers";
import { CategoryCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/sections";
import { ui } from "@/lib/i18n";
import { categories } from "@/lib/data";

export default function CategoriesPage() {
  const { t } = useApp();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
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
  );
}
