"use client";



import { useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import { BrandName } from "@/components/ui/BrandName";
import { FacilityCollage } from "@/components/ui/FacilityCollage";



export default function AboutPage() {

  const containerRef = useRef(null);



  // For the slide-to-reveal on the craftsman image

  const { scrollYProgress } = useScroll({

    target: containerRef,

    offset: ["start end", "end start"]

  });



  return (

    <div className="pt-32 pb-0 bg-[#FAFAFA]" ref={containerRef}>

      

      {/* 1. Hero Section */}

      <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl mt-12">

        <div className="max-w-4xl">

          <div className="flex items-center gap-4 mb-10">

            <div className="w-12 h-[2px] bg-[#C59B27]"></div>

            <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">Our Story</span>

          </div>

          

          <h1 className="text-[3rem] md:text-[5.5rem] leading-[1.05] font-serif font-bold text-brand-primary mb-8">

            We don&apos;t sell plywood.<br />

            We engineer trust.

          </h1>

          

          <p className="text-xl md:text-2xl text-brand-primary/80 leading-relaxed">

            <BrandName /> is the flagship brand of Raaj Wood Products (India) — a manufacturer obsessed with precision, consistency and the confidence of everyone who builds with our panels.

          </p>

        </div>

      </section>


      {/* 2. Logo Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <img 
            src="/official-logo.png" 
            alt="RAAJPANEL Official Logo" 
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </section>


      {/* 3. Vision & Mission */}
      <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[#F6F6F6] rounded-2xl p-10 md:p-12"
          >
            <div className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6">Our Vision</div>
            <h3 className="text-xl md:text-2xl font-[family:var(--font-futura)] font-medium text-brand-primary leading-relaxed">
              To redefine India&apos;s Blockboard & Plywood standards through Innovation, Precision, and Sustainable Craftsmanship - becoming the most trusted name in Engineered Wood Panel solutions.
            </h3>
          </motion.div>

          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="bg-[#F6F6F6] rounded-2xl p-10 md:p-12"
          >
            <div className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6">Our Mission</div>
            <h3 className="text-xl md:text-2xl font-[family:var(--font-futura)] font-medium text-brand-primary leading-relaxed">
              To craft World Class Blockboards & Plywoods that combine Strength, Style, and Sustainability - creating lasting value for our Customers, Architects, Partners, and the environment based on Trust and Transparency.
            </h3>
          </motion.div>

        </div>

      </section>









      {/* 5. Our Values */}

      <section className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">

        <div className="mb-16">

          <div className="flex items-center gap-4 mb-6">

            <div className="w-12 h-[2px] bg-[#C59B27]"></div>

            <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">What Guides Us</span>

          </div>

          <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary">Our values.</h2>

        </div>

        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {[

            { title: "Precision", desc: "We measure everything, because what cannot be measured cannot be guaranteed." },

            { title: "Integrity", desc: "Honest specifications and warranties we stand behind." },

            { title: "Craftsmanship", desc: "The human eye guiding the precision of machines." },

            { title: "Innovation", desc: "India's first 100% Zero-Gap Calibrated Blockboard is only the beginning." },

          ].map((val, i) => (

            <div key={i} className="pt-6 border-t-2 border-[#C59B27]/50">

              <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4">{val.title}</h3>

              <p className="text-brand-primary/80 leading-relaxed">{val.desc}</p>

            </div>

          ))}

        </div>

      </section>



      {/* 6. Infrastructure (Dark Split Section) */}

      <section className="bg-[#121E31] py-32 overflow-hidden relative text-white">

        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">

          <div className="flex flex-col lg:flex-row gap-16 items-center">

            

            {/* Left Content */}

            <div className="w-full lg:w-1/2 z-10">

              <div className="flex items-center gap-4 mb-6">

                <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">Infrastructure</span>

              </div>

              

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold mb-8 leading-[1.1]">

                Modern technology,<br />

                engineered on Indian soil.

              </h2>

              

              



            </div>

            

            {/* Right Image */}

            <div className="w-full lg:w-1/2 relative z-10">

              <div className="rounded-3xl overflow-hidden shadow-2xl relative">

                <img src="/manufacturing-facility.jpg" alt="Automated Manufacturing Robotics" className="w-full h-auto object-cover" />

              </div>

            </div>

            

          </div>

        </div>

      </section>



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



