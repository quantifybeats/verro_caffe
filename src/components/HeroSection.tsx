"use client";

import { HeroGeometric } from "@/components/ui/shape-landing-hero";

export function HeroSection() {
  return (
    <section id="hero" className="w-full">
      <HeroGeometric 
        badge="Vero Caffè"
        title1="Your Perfect"
        title2="Coffee Escape"
      />
    </section>
  );
}
