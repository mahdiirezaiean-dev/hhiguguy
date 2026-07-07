import type { Lang } from "./types";

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFaDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatNumber(value: number, lang: Lang, decimals = 0): string {
  const rounded = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  const grouped = rounded.replace(/\B(?=(\d{3})+(?!\d))/g, lang === "fa" ? "٬" : ",");
  return lang === "fa" ? toFaDigits(grouped) : grouped;
}
