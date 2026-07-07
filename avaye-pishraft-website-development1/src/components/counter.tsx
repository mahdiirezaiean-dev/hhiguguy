"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "./providers";
import { formatNumber } from "@/lib/format";
import type { StatItem } from "@/lib/types";

export function Counter({ stat, className = "" }: { stat: StatItem; className?: string }) {
  const { lang, t } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(stat.value * eased);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stat.value]);

  return (
    <div ref={ref} className={className}>
      <div className="num flex items-baseline gap-1 justify-center">
        {stat.prefix ? <span className="text-lg md:text-xl font-medium">{t(stat.prefix)}</span> : null}
        <span className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gradient-gold">
          {formatNumber(val, lang, stat.decimals ?? 0)}
        </span>
        {stat.suffix ? <span className="text-lg md:text-xl font-bold text-accent">{t(stat.suffix)}</span> : null}
      </div>
      <p className="mt-2 text-sm md:text-base text-fg-soft text-center leading-relaxed">{t(stat.label)}</p>
    </div>
  );
}
