"use client";

import { motion } from "framer-motion";

const IMAGES = [
  "media_1786948984909.jpg",
  "media_1786948992530.jpg",
  "media_1786948998715.jpg",
  "media_1786949034248.jpg",
  "media_1786949067730.jpg",
  "media_1786949074765.jpg",
  "media_1786949080400.jpg",
  "media_1786949089397.jpg",
  "media_1786949095423.jpg",
  "media_1786949122320.jpg",
  "media_1786949135767.jpg",
  "media_1786949142432.jpg",
  "media_1786949149065.jpg",
  "media_1786949166580.jpg",
  "media_1786949172043.jpg",
  "media_1786949177950.jpg",
  "media_1786949184494.jpg",
  "media_1786949195501.jpg",
  "media_1786949201005.jpg",
  "media_1786949206418.jpg",
  "media_1786949212310.jpg",
  "media_1786949217632.jpg",
  "media_1786949234934.jpg",
  "media_1786949240456.jpg",
  "media_1786949246314.jpg"
];

export function FacilityCollage() {
  const getSpanClasses = (idx: number) => {
    // Dynamic pattern for a premium bento collage look
    if (idx === 0 || idx === 7 || idx === 14 || idx === 21) {
      return "col-span-2 row-span-2"; // Large feature block
    }
    if (idx === 3 || idx === 10 || idx === 17 || idx === 23) {
      return "col-span-2 row-span-1"; // Wide horizontal block
    }
    if (idx === 5 || idx === 12 || idx === 19 || idx === 24) {
      return "col-span-1 row-span-2"; // Tall vertical block
    }
    return "col-span-1 row-span-1"; // Standard block
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 auto-rows-[150px] md:auto-rows-[200px] gap-3 md:gap-4 grid-flow-dense">
      {IMAGES.map((src, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: (idx % 6) * 0.1 }}
          className={`relative group overflow-hidden rounded-xl bg-gray-100 ${getSpanClasses(idx)} shadow-sm hover:shadow-xl transition-all duration-500`}
        >
          <img
            src={`/facility/${src}`}
            alt={`Manufacturing Facility ${idx + 1}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/10 transition-colors duration-500 ease-out" />
        </motion.div>
      ))}
    </div>
  );
}
