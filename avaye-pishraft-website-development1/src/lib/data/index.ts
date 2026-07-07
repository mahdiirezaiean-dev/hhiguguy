import type { Category, Achievement, StatItem } from "@/lib/types";
import { science } from "./science";
import { space } from "./space";
import { health } from "./health";
import { industry } from "./industry";
import { agriculture } from "./agriculture";
import { infrastructure } from "./infrastructure";
import { education } from "./education";
import { culture } from "./culture";

export { timeline } from "./timeline";

export const categories: Category[] = [
  science,
  space,
  health,
  industry,
  agriculture,
  infrastructure,
  education,
  culture,
];

export const allAchievements: Achievement[] = categories.flatMap((c) => c.achievements);

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAchievement(slug: string): Achievement | undefined {
  return allAchievements.find((a) => a.slug === slug);
}

export const heroStats: StatItem[] = [
  { value: 15, prefix: { fa: "رتبه ", en: "Rank " }, label: { fa: "جهان در تولید علم", en: "in world scientific output" } },
  { value: 27, label: { fa: "میراث جهانی یونسکو", en: "UNESCO World Heritage sites" } },
  { value: 10000, suffix: { fa: "+", en: "+" }, label: { fa: "شرکت دانش‌بنیان", en: "knowledge-based firms" } },
  { value: 9, suffix: { fa: "مین", en: "th" }, label: { fa: "کشور دارای پرتاب مداری", en: "nation with orbital launch" } },
  { value: 95, suffix: { fa: "٪+", en: "%+" }, label: { fa: "نرخ باسوادی جوانان", en: "youth literacy rate" } },
  { value: 4, suffix: { fa: " میلیون", en: "M" }, label: { fa: "دانشجوی آموزش عالی", en: "higher-education students" } },
];
