export type Lang = "fa" | "en";

export type Loc = Record<Lang, string>;

export interface StatItem {
  value: number;
  suffix?: Loc;
  prefix?: Loc;
  label: Loc;
  decimals?: number;
}

export interface Achievement {
  slug: string;
  categorySlug: string;
  year: number;
  title: Loc;
  summary: Loc;
  body: Loc;
  stats: StatItem[];
  tags: Loc[];
}

export interface Category {
  slug: string;
  icon: string;
  accent: string;
  title: Loc;
  tagline: Loc;
  description: Loc;
  headlineStat: StatItem;
  achievements: Achievement[];
}

export interface TimelineEvent {
  year: number;
  decade: string;
  categorySlug: string;
  title: Loc;
  desc: Loc;
}
