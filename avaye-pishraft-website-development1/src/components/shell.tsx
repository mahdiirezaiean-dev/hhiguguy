"use client";

import type { ReactNode } from "react";
import { AppProvider } from "./providers";
import { Header } from "./header";
import { Footer } from "./footer";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      <Header />
      <main className="min-h-screen pt-16 md:pt-20">{children}</main>
      <Footer />
    </AppProvider>
  );
}
