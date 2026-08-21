"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductSpec {
  slug: string;
  name: string;
  grade: string;
  thickness: string;
}

interface DynamicSpecDockProps {
  products: ProductSpec[];
}

export default function DynamicSpecDock({ products }: DynamicSpecDockProps) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Find which product is closest to the center of the viewport
      let closestSlug: string | null = null;
      let minDistance = Infinity;
      const centerY = window.innerHeight / 2;

      products.forEach((p) => {
        const el = document.getElementById(p.slug);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Check if element is at least partially in the viewport vertically
          if (rect.top < window.innerHeight && rect.bottom > 0) {
             const elementCenter = rect.top + rect.height / 2;
             const distance = Math.abs(centerY - elementCenter);
             if (distance < minDistance) {
               minDistance = distance;
               closestSlug = p.slug;
             }
          }
        }
      });

      setActiveSlug(closestSlug);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [products]);

  const activeProduct = products.find((p) => p.slug === activeSlug);

  return (
    <AnimatePresence>
      {activeProduct && (
        <motion.div
          initial={{ y: 100, opacity: 0, x: "-50%" }}
          animate={{ y: 0, opacity: 1, x: "-50%" }}
          exit={{ y: 100, opacity: 0, x: "-50%" }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-8 left-1/2 z-[100] w-[90%] max-w-2xl pointer-events-none"
        >
          <div className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.1)] rounded-full p-2 flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-4 px-4 overflow-hidden">
               <div className="w-2 h-2 bg-[#C59B27] rounded-full animate-pulse shrink-0"></div>
               <div className="text-brand-primary font-bold text-sm truncate max-w-[200px] md:max-w-xs font-[family:var(--font-futura)]">
                 {activeProduct.name.replace("RAAJPANEL's ", "")}
               </div>
            </div>
            
            <div className="flex items-center gap-2 pr-2">
              <div className="hidden sm:flex flex-col bg-brand-primary/5 rounded-full px-4 py-1.5 border border-brand-primary/10">
                <span className="text-[9px] uppercase tracking-widest text-brand-primary/50 font-bold leading-none mb-0.5">Grade</span>
                <span className="text-xs font-bold text-brand-primary leading-none">{activeProduct.grade}</span>
              </div>
              <div className="flex flex-col bg-brand-primary/5 rounded-full px-4 py-1.5 border border-brand-primary/10">
                <span className="text-[9px] uppercase tracking-widest text-brand-primary/50 font-bold leading-none mb-0.5">Thickness</span>
                <span className="text-xs font-bold text-brand-primary leading-none">{activeProduct.thickness}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}