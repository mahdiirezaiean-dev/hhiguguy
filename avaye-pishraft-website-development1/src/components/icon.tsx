"use client";

import {
  FlaskConical, Rocket, HeartPulse, Factory, Wheat, Building2,
  GraduationCap, Palette, Clock, BarChart3, ArrowRight, ArrowLeft,
  Menu, X, Sun, Moon, Globe, Search, Mail, ChevronDown,
  Sparkles, MapPin, Atom, Zap, Send, Quote, TrendingUp, Award,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  FlaskConical, Rocket, HeartPulse, Factory, Wheat, Building2,
  GraduationCap, Palette, Clock, BarChart3, ArrowRight, ArrowLeft,
  Menu, X, Sun, Moon, Globe, Search, Mail, ChevronDown,
  Sparkles, MapPin, Atom, Zap, Send, Quote, TrendingUp, Award,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = MAP[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
