"use client";



import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion, useScroll, useSpring } from "framer-motion";

import { ShieldCheck, ArrowRight, CheckCircle2, Factory, Leaf, Droplets, Layers, Zap, TreePine, Ruler, Share2, Clock, ArrowUpRight, Download, Network, ChevronDown } from "lucide-react";


import { BrandName } from "@/components/ui/BrandName";
import type { FAQItem } from "@/lib/seo";



// eslint-disable-next-line @typescript-eslint/no-explicit-any

export default function HomeClient({ blogPosts, faqs = [] }: { blogPosts: any[]; faqs?: FAQItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const formatBrand = (text: string) => {
    if (!text) return text;
    return text.split(/(RAAJPANEL)/i).map((part, i) => 
      part.toUpperCase() === "RAAJPANEL" ? <BrandName key={i} /> : part
    );
  };

  return (

    <>

      {/* Hero Section */}

      <section className="relative pt-[110px] lg:pt-[130px] pb-20 lg:pb-32 bg-brand-background overflow-hidden">

        <div className="container mx-auto px-6 max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">

          

          {/* Left Text Content */}

          <div className="w-full lg:w-1/2 animate-fade-right lg:mt-24">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-[2px] bg-[#8B6508]"></div>

              <span className="text-[#8B6508] font-bold tracking-[0.2em] uppercase text-sm">100% Zero-Gap Calibrated Blockboard</span>

            </div>

            

            <h1 className="text-[2.25rem] leading-[1.15] md:text-[3.75rem] lg:text-[5.25rem] font-serif font-bold text-brand-primary mb-8">

              Crafted To <br className="hidden lg:block" />

              <span className="text-[#8B6508] font-serif italic" style={{ fontStyle: 'italic', color: '#8B6508' }}>Perfection.</span> <br/>

              Built To Last.

            </h1>

            

            <p className="text-lg md:text-xl text-brand-primary/80 mb-10 max-w-lg leading-relaxed">

              The King of Ply — India&apos;s No. 1 plywood distributors and calibrated blockboard solutions, engineered with precision and trusted by dealers nationwide.
            </p>
            
            {/* Removed hero buttons per user request */}
          </div>

          {/* Right Image Section */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-end justify-center pt-8 md:pt-0 animate-fade-left">
            <div className="relative w-full max-w-md lg:max-w-[450px] overflow-hidden shadow-2xl rounded-sm">
              <Image
                src="/products/home-hero-blockboard-new.jpg"
                alt="100% Zero-Gap Calibrated Blockboard"
                width={471}
                height={1024}
                priority
                sizes="(max-width: 1024px) 100vw, 450px"
                className="w-full h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-70">

          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-brand-primary">Scroll</span>

          <div className="w-[1px] h-10 bg-gradient-to-b from-brand-primary to-transparent"></div>

        </div>

      </section>







      {/* 3. Brand Overview */}

      <section className="py-24 bg-brand-background relative">

        <div className="container mx-auto px-6 max-w-7xl">

          <div className="flex flex-col lg:flex-row gap-16 items-center">

            

            {/* Left Image Section */}

            <div className="w-full lg:w-1/2 relative">

              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg">

                <Image 

                  src="/manufacturing-facility.jpg" 

                  alt="Modern automated RAAJPANEL manufacturing facility" 

                  fill

                  sizes="(max-width: 1024px) 100vw, 50vw"

                  className="object-cover"

                />

              </div>

              

              {/* Overlapping Card */}

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute top-3 right-3 lg:top-4 lg:right-4 bg-white/95 backdrop-blur-sm p-3 lg:p-6 rounded-xl lg:rounded-2xl shadow-xl max-w-[140px] sm:max-w-[180px] lg:max-w-[280px] border border-gray-50 z-20"
              >
                <p className="text-[#8B6508] font-bold tracking-widest uppercase text-[9px] sm:text-[10px] lg:text-xs mb-1 lg:mb-3">Our Motto</p>
                <p className="text-sm sm:text-base lg:text-xl font-[family:var(--font-futura)] font-bold text-[#0c1975] leading-snug italic">
                  &quot;Precision. Performance. Perfection.&quot;
                </p>
              </motion.div>

            </div>

            

            {/* Right Text Content */}

            <div className="w-full lg:w-1/2 pt-24 lg:pt-0 lg:pl-10">

              <div className="flex items-center gap-4 mb-6">

                <div className="w-12 h-px bg-[#8B6508]"></div>

                <span className="text-[#8B6508] font-bold tracking-widest uppercase text-sm">Who We Are</span>

              </div>

              

              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6 leading-tight">

                A material brand built on <span className="text-[#8B6508] italic">engineering</span>, not shortcuts.

              </h2>

              

              <p className="text-brand-primary/80 text-lg mb-12 leading-relaxed">

                <BrandName /> is the flagship brand of Raaj Wood Products (India). We combine 100% imported timber, modern machineries and a four-times hot-press process to manufacture plywood and blockboard that dealers specify by name.

              </p>

              

              {/* Stats Row */}





              <Link href="/about" className="px-8 py-3 rounded-full border border-gray-300 text-brand-primary font-bold hover:border-brand-primary transition-colors inline-block">

                Read Our Story

              </Link>

            </div>

          </div>

        </div>

      </section>



      {/* 4. Product Showcase */}

      <section className="py-24 bg-brand-background border-b border-gray-100">

        <div className="container mx-auto px-6 max-w-7xl">

          <div className="mb-20">

            <div className="flex items-center gap-4 mb-8">

               <div className="w-12 h-[1.5px] bg-[#8B6508]"></div>

               <span className="text-[#8B6508] font-semibold tracking-widest uppercase text-sm font-sans">THE COLLECTION</span>

            </div>

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-normal text-brand-primary mb-8 leading-tight">Products of <span className="font-bold"><BrandName /></span></h2>

            <p className="text-brand-primary/70 text-lg font-sans font-normal max-w-3xl leading-relaxed">We make only what we can perfect — 100% Zero-Gap Calibrated Blockboard and Premium Calibrated Plywood.</p>

          </div>

          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Card 1: Plywood */}

            <div className="flex flex-col group shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-3xl">

              {/* Image Container */}

              <div className="bg-[#f5f5f5] rounded-t-3xl relative h-[450px] flex justify-center items-center overflow-hidden border border-gray-100 border-b-0">

                <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">

                  CLASSIC
                </div>

                <Image src="/products/classic-plywood-mr.jpg" alt="Premium Calibrated Plywood" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain py-6 group-hover:scale-105 transition-transform duration-700" />

              </div>

              

              {/* Content Container */}

              <div className="bg-white rounded-b-3xl p-8 md:p-10 border border-gray-100 flex-1 flex flex-col">

                <h3 className="text-3xl font-[family:var(--font-futura)] text-brand-primary mb-3">Premium Calibrated Plywood</h3>

                <p className="text-brand-primary/80 text-sm mb-8">Precision-Calibrated Plywood for Modern Interiors.</p>

                

                <div className="flex gap-3 mb-10 flex-wrap">

                  <span className="bg-gray-50 text-brand-primary text-sm font-semibold px-4 py-2 rounded-full border border-gray-200">Type : AA | Grade : MR | Resin : E1</span>

                </div>

                

                <div className="border-t border-gray-100 pt-6 flex justify-between items-center mt-auto">
                  <Link href="/products?category=plywood" className="text-brand-primary font-bold text-sm hover:text-[#8B6508] transition-colors flex items-center gap-2">
                    Explore Calibrated Plywood <ArrowUpRight className="w-4 h-4 text-[#8B6508]" />
                  </Link>
                </div>

              </div>

            </div>



            {/* Card 2: Blockboard */}

            <div className="flex flex-col group shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-3xl">

              {/* Image Container */}

              <div className="bg-[#f5f5f5] rounded-t-3xl relative h-[450px] flex justify-center items-center overflow-hidden border border-gray-100 border-b-0">

                <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">

                  GOLDCLASS

                </div>

                <Image src="/products/goldclass-blockboard-mr-rotated.jpg" alt="Zero-Gap Calibrated Blockboard" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain py-6 group-hover:scale-105 transition-transform duration-700" />
              </div>

              

              {/* Content Container */}

              <div className="bg-white rounded-b-3xl p-8 md:p-10 border border-gray-100 flex-1 flex flex-col">

                <h3 className="text-3xl font-[family:var(--font-futura)] text-brand-primary mb-3">Zero-Gap Calibrated Blockboard</h3>

                <p className="text-brand-primary/80 text-sm mb-8">100% Zero-Gap Calibrated Blockboard.</p>

                

                <div className="flex gap-3 mb-10 flex-wrap">

                  <span className="bg-gray-50 text-brand-primary text-sm font-semibold px-4 py-2 rounded-full border border-gray-200">Type : AA | Grade : MR | Resin : E1</span>

                </div>

                

                <div className="border-t border-gray-100 pt-6 flex justify-between items-center mt-auto">
                  <Link href="/products?category=blockboard" className="text-brand-primary font-bold text-sm hover:text-[#8B6508] transition-colors flex items-center gap-2">
                    Explore Zero-Gap Blockboard <ArrowUpRight className="w-4 h-4 text-[#8B6508]" />
                  </Link>
                </div>

              </div>

            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
          <Link href="/products" className="px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base bg-brand-secondary text-brand-primary font-medium rounded-full hover:bg-brand-primary hover:text-white transition-colors w-[85%] max-w-sm sm:w-auto flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mx-auto sm:mx-0">
            Explore Products <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
          <a href="/RAAJPANEL_Catalogue.pdf" download className="px-6 py-3 text-sm sm:px-8 sm:py-4 sm:text-base bg-transparent border-2 border-brand-primary/20 text-brand-primary font-medium rounded-full hover:border-brand-primary transition-colors w-[85%] max-w-sm sm:w-auto text-center mx-auto sm:mx-0">
            Download Catalogue
          </a>
        </div>

      </section>

      {/* 5. The Journey of Quality */}





      {/* 7. Why Choose Us */}

      <section className="py-24 bg-[#FAFAFA] relative overflow-hidden">

        <div className="container mx-auto px-6 max-w-7xl">

          <div className="max-w-3xl mb-16">

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">Why professionals choose us.</h2>

            <p className="text-brand-primary/80 text-lg">

              Six reasons professionals trust <BrandName /> on projects that cannot fail.

            </p>

          </div>



          <div className="grid grid-cols-1 md:grid-cols-3 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">

            {[

              { icon: Factory, title: "Modern Technology", desc: "Precision presses and calibration lines remove human variance from every panel." },

              { icon: TreePine, title: "Premium Timber", desc: "100% imported pine wood, graded for uniform density and low resin bleed." },

              { icon: Ruler, title: "Precision Engineering", desc: "Zero-gap cores and calibrated thickness for flawless, flat surfaces." },

              { icon: ShieldCheck, title: "Quality Inspection", desc: "Every batch tested for bonding, moisture and dimensional tolerance." },

              { icon: Network, title: "Pan-India Supply", desc: "A strong and growing dealer network ensuring reliable supply across markets." },

              { icon: Clock, title: "Long Life", desc: "Termite, borer and weather resistance backed by a 20-year warranty." },

            ].map((feature, i) => (

              <div key={i} className="p-8 md:p-12 border-b border-r border-gray-100 last:border-b-0 md:[&:nth-child(n+4)]:border-b-0 md:[&:nth-child(3n)]:border-r-0 group hover:bg-gray-50/50 transition-colors">

                <div className="w-12 h-12 rounded-full border border-[#D4A373]/30 flex items-center justify-center text-[#D4A373] mb-8 group-hover:scale-110 transition-transform bg-white">

                  <feature.icon className="w-5 h-5" strokeWidth={1.5} />

                </div>

                <h3 className="text-xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4">{feature.title}</h3>

                <p className="text-brand-primary/80 font-bold text-sm leading-relaxed">

                  {feature.desc}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* 8. Frequently Asked Questions (AEO & Buyer Guide) */}
      {faqs.length > 0 && (
        <section className="py-24 bg-brand-background border-t border-gray-100">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-14">
              <p className="text-[#8B6508] font-bold tracking-[0.2em] uppercase text-sm mb-4">Quick Answers</p>
              <h2 className="text-3xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary leading-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50/70 transition-colors"
                    >
                      <span className="font-[family:var(--font-futura)] font-bold text-lg text-brand-primary">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8B6508] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-brand-primary/85 leading-relaxed text-base border-t border-gray-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      
    </>
  );
}
