"use client";

import { motion } from "framer-motion";
import { BrandName } from "@/components/ui/BrandName";

export default function ChairmanMessagePage() {
  return (
    <div className="pt-40 pb-20 bg-[#FAFAFA] min-h-[80vh]">
      <section className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white border border-gray-100 rounded-3xl p-10 md:p-16 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C59B27]/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[2px] bg-[#C59B27]"></div>
              <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">Chairman&apos;s Message</span>
            </div>
            
            <div className="space-y-6 text-brand-primary/85 text-lg md:text-xl leading-relaxed font-light">
              <p>&quot;It gives me immense pride to welcome you to <BrandName /> – The King of Ply. Our journey in the Wood Panel Industry has been built over decades of Experience, Passion, and Innovation. With <BrandName />, we are shaping a new-age brand born from legacy but driven by Technology and Precision.</p>
              
              <p>We take pride in manufacturing India&apos;s 1st 100% Zero-Gap Calibrated Blockboards, crafted using advanced joinery and multi-stage hydraulic pressing technology. Each Panel that leaves our factory stands as a symbol of Accuracy, Endurance, and Perfection — redefining the standards of quality in the Blockboard industry.</p>
              
              <p><BrandName /> represents a powerful blend of tradition and transformation — a brand where modern automation meets skilled craftsmanship. Our fully equipped, state-of-the-art facility ensures every Blockboard and Plywood Panel is engineered to meet the most demanding requirements of Dealers, Architects, and Designers across India.</p>
              
              <p>As we move ahead, our mission remains clear: To make <BrandName /> the most trusted name in the Blockboard &amp; Plywood industry — a brand that stands tall for Precision, Performance, and Perfection.&quot;</p>
            </div>
            
            <div className="mt-10 pt-8 border-t border-gray-100 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center text-[#C59B27] font-[family:var(--font-noto-serif)] text-2xl font-bold shadow-md shrink-0">
                JP
              </div>
              <div>
                <h4 className="text-2xl font-[family:var(--font-noto-serif)] font-bold text-brand-primary">Jitendra R Patel</h4>
                <p className="text-[#C59B27] font-medium tracking-widest uppercase text-xs mt-1">CEO</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
