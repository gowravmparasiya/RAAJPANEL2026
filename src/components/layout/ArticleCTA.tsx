"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ArticleCTA() {
  return (
    <section className="relative bg-brand-primary text-white py-32 md:py-40 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url("/cta-bg-premium.jpg")' }}
      ></div>
      <div className="absolute inset-0 bg-brand-primary/80 mix-blend-multiply z-10"></div>
      
      <div className="container mx-auto px-6 relative z-20 text-center max-w-4xl">
        <div className="text-[#D4A373] font-sans font-semibold tracking-[0.2em] uppercase text-[13px] mb-8">
          LET'S WORK TOGETHER
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-[family:var(--font-futura)] font-bold mb-8 leading-[1.1]">
          Let's Build Better<br />
          <span className="italic text-[#D4A373] font-light">Spaces</span> Together.
        </h2>
        <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12 max-w-2xl mx-auto font-light">
          Tell us about your project and our specialists will respond within 24 hours with technical guidance and dealer support.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="bg-[#D4A373] text-[#16325B] px-8 py-4 rounded-full font-bold hover:bg-white transition-colors inline-flex items-center gap-2">
            Start an Enquiry <ArrowRight className="w-4 h-4 -rotate-45" />
          </Link>
          <Link href="/contact" className="bg-white text-[#16325B] px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center min-w-[200px]">
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}
