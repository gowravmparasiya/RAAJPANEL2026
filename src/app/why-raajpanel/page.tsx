"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { Check } from "lucide-react";
import StickyDeck from "@/components/ui/StickyDeck";
import { useRef } from "react";
import { BrandName } from "@/components/ui/BrandName";
import { FacilityCollage } from "@/components/ui/FacilityCollage";
import ManufacturingJourney from "@/components/ui/ManufacturingJourney";
function AnimatedCounter({ num, suffix }: { num: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, num, { duration: 2, ease: "easeOut" });
      return animation.stop;
    }
  }, [isInView, num, count]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl lg:text-7xl font-serif text-[#102a43] mb-4 flex items-center justify-start">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </div>
  );
}

export default function WhyRaajpanelPage() {
  const stats = [
    { num: 20, suffix: "+", label: "YEARS OF EXCELLENCE" },
    { num: 50, suffix: "+", label: "CITIES SERVED" },
    { num: 100, suffix: "M+", label: "SQ. FT SUPPLIED" },
    { num: 20, suffix: " Yr", label: "PRODUCT WARRANTY" }
  ];

  const reasons = [
    { title: "Modern Technology", desc: "World-class machinery for repeatable precision." },
    { title: "Premium Raw Materials", desc: "100% imported timber, responsibly sourced." },
    { title: "Zero Gap Manufacturing", desc: "100% zero-gap calibrated core." },
    { title: "Precision Engineering", desc: "Calibrated to a fraction of a millimetre." },
    { title: "Strict Quality Control", desc: "Batch-level testing and traceability." },
    { title: "Professional Team", desc: "Decades of combined manufacturing expertise." },
    { title: "Reliable Supply", desc: "Consistent availability, via our robust network." },
    { title: "Pan-India Reach", desc: "Delivering quality products across the nation." },
    { title: "20-Year Warranty", desc: "Confidence engineered into every panel." }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="pt-32 pb-0 bg-white">
      {/* 1. Hero Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-24 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="relative text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-8 pl-12 md:pl-0">
            <span className="absolute right-[calc(100%+1.5rem)] top-1/2 -translate-y-1/2 w-10 h-[1px] bg-[#C59B27] hidden md:block"></span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-[#C59B27] md:hidden"></span>
            WHY <BrandName />
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-primary mb-8 leading-[1.1]">
            Precision you can<br className="hidden md:block" />
            specify with confidence.
          </h1>
          <p className="text-lg md:text-xl text-brand-primary/80 leading-[1.8] max-w-3xl">
            When a project cannot fail, the substrate cannot either. Here is why<br className="hidden md:block" /> dealers and builders trust <BrandName />.
          </p>
        </motion.div>
      </section>

      {/* 2. Stats Section */}
      <section className="bg-[#FDFBF7] py-24 px-6 lg:px-12 mb-32">
        <div className="container mx-auto max-w-7xl">

        </div>
      </section>

      {/* 3. The Nine Reasons Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="relative text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6 pl-12 md:pl-0">
            <span className="absolute right-[calc(100%+1.5rem)] top-1/2 -translate-y-1/2 w-10 h-[1px] bg-[#C59B27] hidden md:block"></span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-[#C59B27] md:hidden"></span>
            THE NINE REASONS
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">
            Engineered advantages.
          </h2>
          <p className="text-lg md:text-xl text-brand-primary/80 leading-[1.8]">
            Every one of these is a manufacturing decision, not a marketing claim.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
        >
          {reasons.map((reason, idx) => (
            <motion.div key={idx} variants={itemVariants} className="flex gap-4">
              <div className="shrink-0 mt-1">
                <div className="w-10 h-10 rounded-full border border-[#C59B27]/50 flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#C59B27]" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-[family:var(--font-futura)] text-brand-primary mb-3">{reason.title}</h3>
                <p className="text-[15px] text-brand-primary/80 leading-[1.8]">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. Quality Measured (Tools Image Section) */}
      <section className="bg-[#FDFBF7] py-24 lg:py-32 px-6 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="/tools-board.png" 
                alt="Woodworking tools on a board" 
                className="w-full h-auto rounded-3xl shadow-xl object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6 pl-12 md:pl-0">
                <span className="absolute right-[calc(100%+1.5rem)] top-1/2 -translate-y-1/2 w-10 h-[1px] bg-[#C59B27] hidden md:block"></span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-[#C59B27] md:hidden"></span>
                QUALITY, MEASURED
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-8 leading-[1.1]">
                What cannot be measured<br className="hidden md:block" />
                cannot be guaranteed.
              </h2>
              <p className="text-lg text-brand-primary/80 leading-[1.8] mb-6">
                Every batch is tested for bonding strength, moisture content and thickness tolerance before it leaves the facility. Our 20-year warranty isn't a promise — it's the natural consequence of a process that leaves nothing to chance.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <ManufacturingJourney />

        {/* 7. Gallery Section */}
      <section className="bg-white py-32">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C59B27]"></div>
              <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">Inside the Facility</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold text-brand-primary">Craft, captured.</h2>
          </div>
          <FacilityCollage />
        </div>
      </section>
    </div>
  );
}
