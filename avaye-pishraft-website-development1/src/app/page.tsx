import { Hero } from "@/components/hero";
import { StatsBand, CategoriesSection, TimelinePreview } from "@/components/sections";
import { Guestbook } from "@/components/guestbook";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <CategoriesSection />
      <TimelinePreview />
      <Guestbook />
    </>
  );
}
