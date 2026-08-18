"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { applicationsData } from "@/data/applications";
import { BrandName } from "@/components/ui/BrandName";

export default function ApplicationsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-20 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="relative text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-8 pl-12 md:pl-0">
            <span className="absolute right-[calc(100%+1.5rem)] top-1/2 -translate-y-1/2 w-10 h-[1px] bg-[#C59B27] hidden md:block"></span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-[#C59B27] md:hidden"></span>
            APPLICATIONS
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-primary mb-8 leading-[1.1]">
            Where premium<br className="hidden md:block" /> spaces begin.
          </h1>
          <p className="text-lg md:text-xl text-brand-primary/80 leading-[1.8] max-w-3xl">
            <BrandName /> panels bring flatness, strength and a flawless finish to the<br className="hidden md:block" /> spaces people remember.
          </p>
        </motion.div>
      </section>

      {/* Grid Section */}
      <section className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {applicationsData.map((app, idx) => (
            <Link href={`/applications/${app.slug}`} key={idx}>
              <motion.div 
                variants={itemVariants}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer"
              >
                {/* Background Image */}
                <img 
                  src={app.backgroundImages.hero} 
                  alt={app.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Text Container */}
                <div className="absolute bottom-6 left-6 right-20 flex flex-col justify-end overflow-hidden">
                  <div className="transition-transform duration-500 ease-out translate-y-7 group-hover:translate-y-0">
                    <h3 className="text-2xl md:text-3xl font-[family:var(--font-futura)] text-white mb-2">{app.title}</h3>
                    <p className="text-white/80 text-[15px] leading-relaxed opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
                      {app.heroSubtitle}
                    </p>
                  </div>
                </div>
                
                {/* Icon Button */}
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-colors duration-300 group-hover:bg-[#C59B27]">
                  <ArrowUpRight className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
