"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { BrandName } from "@/components/ui/BrandName";

export function JourneySection() {
  const journeyRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const journeySteps = [
    { num: "01", title: "Raw Material", desc: "100% imported pine timber, graded and sorted." },
    { num: "02", title: "Seasoning", desc: "Kiln-dried to the ideal moisture content." },
    { num: "03", title: "Core Assembly", desc: "Zero-gap core battens laid with precision." },
    { num: "04", title: "Hot Press", desc: "Four-times pressed under controlled heat." },
    { num: "05", title: "Calibration", desc: "Sanded to a uniform, exact thickness." },
    { num: "06", title: "Quality Testing", desc: "Bonding, moisture and flatness verified." },
    { num: "07", title: "Packing", desc: "Edge-protected and batch-labelled." },
    { num: "08", title: "Dispatch", desc: "Delivered through a Robust Network." },
  ];

  return (
    <section className="bg-brand-background py-24 relative overflow-hidden" ref={journeyRef}>
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="w-8 h-[1.5px] bg-[#D4A373]"></div>
             <span className="text-[#D4A373] font-bold tracking-widest uppercase text-sm">FROM TIMBER TO THRESHOLD</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] text-[#1a1a1a] mb-6">The Manufacturing Journey</h2>
          <p className="text-brand-primary/80 text-lg">Eight controlled stages that turn imported timber into a panel worthy of the <BrandName /> name.</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-brand-secondary/20 md:-ml-0.5 rounded-full" />
          
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-brand-secondary md:-ml-0.5 origin-top rounded-full"
            style={{ scaleY }}
          />

          <div className="space-y-16">
            {journeySteps.map((step, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'pl-16 text-left' : 'pr-16 text-right'}`}
                >
                  <h3 className="text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-3">{step.title}</h3>
                  <p className="text-brand-primary/80 text-lg leading-relaxed">{step.desc}</p>
                </motion.div>
                
                <motion.div 
                  initial={{ scale: 0.8, backgroundColor: "#ffffff", color: "#1a1a1a" }}
                  whileInView={{ scale: 1.15, backgroundColor: "#C59B27", color: "#ffffff" }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                  className="absolute left-4 md:left-1/2 w-9 h-9 rounded-full border-4 border-[#C59B27] -ml-4 md:-ml-4.5 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(197,155,39,0.4)]"
                >
                  <span className="text-[10px] font-bold">{step.num}</span>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="pl-16 md:hidden w-full pt-2"
                >
                  <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-2">{step.title}</h3>
                  <p className="text-brand-primary/80 leading-relaxed">{step.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
