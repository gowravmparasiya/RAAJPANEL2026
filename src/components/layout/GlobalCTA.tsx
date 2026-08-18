"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

export function GlobalCTA() {
  const pathname = usePathname();

  if (pathname.startsWith('/blog') || pathname === '/contact' || pathname === '/enquire') {
    return null;
  }

  return (
    <section 
      className="relative bg-[#0c1975] text-white py-32 md:py-40 overflow-hidden"
      style={{
        backgroundImage: "url('/cta-bg-premium.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-[#0c1975]/90 backdrop-blur-[2px]"></div>
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-[family:var(--font-futura)] font-bold mb-8 leading-[1.1]">
          Let's Build Better<br />
          <span className="italic text-[#C59B27] font-light">Spaces</span> Together.
        </h2>
        <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12 max-w-2xl mx-auto font-light">
          Tell us about your project and our specialists will respond within 24 hours with technical guidance and dealer support.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/enquire" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
            Start an Enquiry <ArrowRight className="w-4 h-4 -rotate-45" />
          </Link>
          <Link href="/contact" className="bg-white text-[#102a43] px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center min-w-[200px]">
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}
