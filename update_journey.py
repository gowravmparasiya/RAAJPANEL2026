content = """"use client";

import { motion } from "framer-motion";
import { TreePine, Layers, Thermometer, Drill, ShieldCheck, BadgeCheck, Truck } from "lucide-react";
import { BrandName } from "@/components/ui/BrandName";

const steps = [
  { id: 1, title: "Raw Material", desc: "100% imported pine timber, graded and sorted.", icon: TreePine },
  { id: 2, title: "Core Assembly", desc: "Zero-gap core battens laid with precision.", icon: Layers },
  { id: 3, title: "Hot Press", desc: "Four-times pressed under controlled heat.", icon: Thermometer },
  { id: 4, title: "Calibration", desc: "Sanded to a uniform, exact thickness.", icon: Drill },
  { id: 5, title: "Quality Testing", desc: "Bonding, moisture and flatness verified.", icon: ShieldCheck },
  { id: 6, title: "Packing", desc: "Edge-protected and batch-labelled.", icon: BadgeCheck },
  { id: 7, title: "Dispatch", desc: "Delivered through a Robust Network.", icon: Truck }
];

export function JourneySection() {
  return (
    <section className="bg-white py-32 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-[2px] bg-[#C59B27]"></div>
            <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">From Timber to Threshold</span>
            <div className="w-12 h-[2px] bg-[#C59B27]"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold text-brand-primary leading-[1.1] mb-6"
          >
            Journey of Blockboards
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-primary/80 text-lg"
          >
            Seven controlled stages that turn imported timber into a panel worthy of the <BrandName /> name.
          </motion.p>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-100 -translate-x-1/2"></div>
          
          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 1;
              const Icon = step.icon;
              
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-start md:items-center w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 top-0 md:top-1/2 w-12 h-12 bg-[#0A2A5E] rounded-full border-4 border-white shadow-lg flex items-center justify-center -translate-x-1/2 md:-translate-y-1/2 z-10">
                    <span className="text-[#C59B27] font-bold text-sm">0{step.id}</span>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-20 lg:pr-32 text-left md:text-right" : "md:pl-20 lg:pl-32 text-left"}`}>
                    <div className="bg-[#FDFBF7] p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-shadow group relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C59B27] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? "md:flex-row-reverse" : ""}`}>
                        <div className="w-12 h-12 rounded-full bg-[#0A2A5E]/5 flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6 text-[#C59B27]" />
                        </div>
                        <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary">{step.title}</h3>
                      </div>
                      
                      <p className="text-brand-primary/70 leading-relaxed text-lg">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
"""

open('src/components/sections/JourneySection.tsx', 'w', encoding='utf-8').write(content)
print("Updated JourneySection")
