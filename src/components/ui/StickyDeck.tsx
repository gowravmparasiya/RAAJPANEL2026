"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const cards = [
  {
    title: "100% Zero Gap Core",
    desc: "Our auto-assembled core process ensures absolutely zero gaps between timber layers, guaranteeing structural integrity and no internal weaknesses.",
    color: "bg-[#0A2A5E]",
    textColor: "text-white",
    number: "01"
  },
  {
    title: "Precision Calibrated",
    desc: "Every panel is calibrated to a fraction of a millimetre using state-of-the-art sanders, ensuring a perfectly smooth, level surface for premium laminates.",
    color: "bg-[#1B4079]",
    textColor: "text-white",
    number: "02"
  },
  {
    title: "E1 Grade Low Emission",
    desc: "We prioritize safety and sustainability. Our panels are bonded with E1 grade resins, ensuring minimal formaldehyde emission for safe indoor use.",
    color: "bg-[#FDFBF7]",
    textColor: "text-brand-primary",
    number: "03"
  },
  {
    title: "20-Year Warranty",
    desc: "Confidence engineered into every panel. We back our GOLDCLASS products with an uncompromising 20-year warranty against manufacturing defects.",
    color: "bg-[#C59B27]",
    textColor: "text-white",
    number: "04"
  }
];

export default function StickyDeck() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative w-full pb-[10vh]">
      {cards.map((card, i) => {
        // Calculate dynamic scaling for the card based on scroll progress.
        // As the user scrolls past this card, it scales down slightly to create a depth effect before being covered.
        const targetScale = 1 - ( (cards.length - i) * 0.05 );
        const range = [i * 0.25, 1];
        
        return (
          <Card 
            key={i} 
            i={i} 
            card={card} 
            progress={scrollYProgress} 
            range={range} 
            targetScale={targetScale} 
          />
        );
      })}
    </div>
  );
}

function Card({ i, card, progress, range, targetScale }: any) {
  const containerRef = useRef(null);
  
  // Scale down the card as the scroll progress advances through the range
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0 overflow-hidden">
      <motion.div 
        style={{ scale, top: `calc(-10% + ${i * 25}px)` }}
        className={`flex flex-col relative w-[90%] max-w-5xl h-[500px] md:h-[600px] rounded-3xl p-10 md:p-16 lg:p-20 shadow-2xl origin-top ${card.color}`}
      >
        <div className="absolute top-10 right-10 text-6xl md:text-8xl font-serif font-bold opacity-20">
          {card.number}
        </div>
        
        <div className="flex flex-col h-full justify-between z-10 relative">
          <div>
            <div className={`w-16 h-2 rounded-full mb-8 ${card.textColor === 'text-white' ? 'bg-white/30' : 'bg-[#C59B27]'}`}></div>
            <h2 className={`text-4xl md:text-6xl lg:text-7xl font-[family:var(--font-futura)] font-bold tracking-tight mb-8 ${card.textColor}`}>
              {card.title}
            </h2>
          </div>
          
          <div className="max-w-2xl">
            <p className={`text-lg md:text-2xl leading-relaxed ${card.textColor === 'text-white' ? 'text-white/80' : 'text-brand-primary/80'}`}>
              {card.desc}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}