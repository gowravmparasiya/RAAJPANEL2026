"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Download, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ProductsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');
  const [blockboardTab, setBlockboardTab] = useState<'goldclass' | 'classic'>('goldclass');

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    { q: "What Makes RAAJPANEL Plywood 'Calibrated'?", a: "Our plywood undergoes a rigorous four-time pressing process and sanding in modern calibrators to ensure uniform thickness across the entire panel." },
    { q: "What Does 'Zero-Gap' Blockboard Mean?", a: "It means the pine wood core battens are assembled seamlessly without any internal gaps, ensuring structural integrity and preventing warping." },
    { q: "Is the Product Termite and Borer Resistant?", a: "Yes, all our products are treated with specialized chemicals to ensure lifelong resistance against termites and borers." },
    { q: "What Sizes and Thicknesses Are Available?", a: "We offer standard sizes like 2440 x 1220 mm (8x4) and thicknesses ranging from 6mm to 19mm depending on the product line." },
    { q: "How Do I Become a Dealer?", a: "You can become a dealer by contacting our sales team through the Enquiry form. Our specialists will get back to you within 24 hours." }
  ];

  return (
    <div className="pt-32 pb-0 bg-[#FDFBF7]">
      {/* 1. Hero Section */}
      <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-4 text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-8">
            <div className="w-8 h-px bg-[#C59B27]"></div>
            THE COLLECTION
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-primary mb-8 leading-[1.1]">
            Products.<br />
            Engineered to Perfection.
          </h1>
          <p className="text-xl md:text-2xl text-brand-primary/80 leading-relaxed max-w-3xl">
            We manufacture only what we can perfect — 100% Zero-Gap Calibrated Blockboard and Premium Calibrated Plywood.
          </p>
        </motion.div>
      </section>

      
      

      {/* 2. Product 01: Plywood */}
      <section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Plywood */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setPlywoodTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setPlywoodTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
        </div>
        {plywoodTab === 'classic' && (
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px]"
          >
              <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">
                CLASSIC
              </div>
              <img src="/products/classic-plywood-mr.jpg" alt="RAAJPANEL Classic Calibrated Plywood" className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
          </motion.div>

          {/* Content Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">Premium Calibrated Plywood</h2>
            <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
              Engineered from 100% imported timber and four-times hot-pressed, our calibrated plywood delivers a perfectly uniform substrate for laminates and veneers — flat, strong and dimensionally stable for a lifetime.
            </p>

            {/* Specs Grid */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-3 gap-y-8 gap-x-4 shadow-sm">
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">TYPE</div>
                <div className="text-lg font-sans text-brand-primary">AA</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">GRADE</div>
                <div className="text-lg font-sans text-brand-primary">MR-COM</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">RESIN</div>
                <div className="text-lg font-sans text-brand-primary">E1</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">THICKNESS</div>
                <div className="text-lg font-sans text-brand-primary">6, 12, 18 mm</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">SIZE</div>
                <div className="text-lg font-sans text-brand-primary">8x4, 7x4 ft</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">WARRANTY</div>
                <div className="text-lg font-sans text-brand-primary">20 Years</div>
              </div>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "100% Imported Pine Wood Core",
                "Four-Times Pressed for Full Bonding",
                "Weather & Moisture Resistant",
                "Termite & Borer Resistant",
                "Calibrated Uniform Thickness"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <span className="text-brand-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
              </Link>
            </div>
          </motion.div>
        </div>
)}

{plywoodTab === 'goldclass' && (
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px]"
          >
              <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">
                Goldclass
              </div>
              <img src="/products/goldclass_bwp_plywood_rotated.jpg" alt="RAAJPANEL Goldclass Calibrated Plywood" className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
          </motion.div>

          {/* Content Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">Goldclass BWP Grade Calibrated Plywood</h2>
            <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
              Goldclass BWP Grade Calibrated Plywood is engineered for premium projects that demand superior waterproof strength and flawless finish. Made from Eucalyptus and Gurjan using advanced calibration technology — flat, strong and dimensionally stable for a lifetime.
            </p>

            {/* Specs Grid */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-3 gap-y-8 gap-x-4 shadow-sm">
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">TYPE</div>
                <div className="text-lg font-sans text-brand-primary">AA</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">GRADE</div>
                <div className="text-lg font-sans text-brand-primary">BWP</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">RESIN</div>
                <div className="text-lg font-sans text-brand-primary">BWP Resin</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">THICKNESS</div>
                <div className="text-lg font-sans text-brand-primary">6, 9, 12, 16, 19 mm</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">SIZE</div>
                <div className="text-lg font-sans text-brand-primary">8x4, 7x4 ft</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">WARRANTY</div>
                <div className="text-lg font-sans text-brand-primary">25 Years</div>
              </div>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "100% Calibrated",
                "Double Checked Quality",
                "All Season Protection",
                "Termite Proof",
                "Eco-Friendly"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <span className="text-brand-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
              </Link>
            </div>
          </motion.div>
        </div>
)}
      </section>

      {/* 3. Product 02: Blockboard */}
      <section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Blockboard */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setBlockboardTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setBlockboardTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
        </div>
        {blockboardTab === 'goldclass' && (
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">Zero-Gap Calibrated Blockboard</h2>
            <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
              A blockboard without compromise. Precisely calibrated pine core battens are assembled with zero internal gaps, then hot-pressed for a panel that stays flat under load and holds fittings with authority.
            </p>

            {/* Specs Grid */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-3 gap-y-8 gap-x-4 shadow-sm">
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">TYPE</div>
                <div className="text-lg font-sans text-brand-primary">AA</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">GRADE</div>
                <div className="text-lg font-sans text-brand-primary">MR</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">RESIN</div>
                <div className="text-lg font-sans text-brand-primary">E1</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">THICKNESS</div>
                <div className="text-lg font-sans text-brand-primary">6, 12, 18 mm</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">SIZE</div>
                <div className="text-lg font-sans text-brand-primary">10x4, 8x4, 7x4 ft</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">WARRANTY</div>
                <div className="text-lg font-sans text-brand-primary">20 Years</div>
              </div>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "India's 1st 100% Zero-Gap Core",
                "100% Imported Pine Wood",
                "Four-Times Pressed",
                "Weather Resistant & Eco-Friendly",
                "Termite & Borer Resistant",
                "Quality Checked, Batch Traceable"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <span className="text-brand-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
              </Link>
            </div>
          </motion.div>

          {/* Image Right */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 bg-[#F6F6F6] rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px]"
          >
            <div className="absolute top-8 left-8 bg-[#0A2A5E] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full z-10">
              Goldclass
            </div>
            <img src="/products/goldclass-blockboard-mr-rotated.jpg" alt="RAAJPANEL Goldclass Zero-Gap Blockboard" className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
          </motion.div>
        </div>
      
)}

{blockboardTab === 'classic' && (
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">Classic MR Grade Blockboards</h2>
            <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
              Classic MR Grade Blockboards are designed to deliver reliable performance for everyday interior applications. Combining strength and dimensional stability, these boards provide a smooth surface for laminating or painting.
            </p>

            
            {/* Specs Grid */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-2 gap-y-8 gap-x-4 shadow-sm">
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">TYPE</div>
                <div className="text-lg font-sans text-brand-primary">MR Grade</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">PERFORMANCE</div>
                <div className="text-lg font-sans text-brand-primary">Reliable Strength</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">SURFACE</div>
                <div className="text-lg font-sans text-brand-primary">Smooth</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">USABILITY</div>
                <div className="text-lg font-sans text-brand-primary">Easy to work with</div>
              </div>
            </div>

            
            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "Reliable Strength",
                "Smooth Surface",
                "Easy to work with",
                "Cost-efficient",
                "Lightweight & Durable"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <span className="text-brand-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
              </Link>
            </div>
          </motion.div>

          {/* Image Right */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 bg-[#F6F6F6] rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px]"
          >
            <div className="absolute top-8 left-8 bg-[#0A2A5E] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full z-10">
              CLASSIC
            </div>
            <img src="/products/classic_blockboard_rotated_new.jpg" alt="RAAJPANEL CLASSIC Zero-Gap Blockboard" className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
          </motion.div>
        </div>
      
)}
      </section>{/* 5. FAQ Section */}
      <section className="bg-white py-32 px-6 lg:px-12">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-4 text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6">
              <div className="w-8 h-px bg-[#C59B27]"></div>
              QUESTIONS
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-[family:var(--font-futura)] font-bold text-brand-primary">Good to know.</h2>
          </motion.div>
          
          <div className="lg:col-span-8 mt-4 lg:mt-0">
            <div className="border-t border-gray-200">
              {faqs.map((faq, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border-b border-gray-200"
                >
                  <button 
                    onClick={() => toggleFaq(i)}
                    className="w-full py-8 flex items-center justify-between text-left group"
                  >
                    <span className="text-xl md:text-2xl font-serif text-brand-primary group-hover:text-[#C59B27] transition-colors pr-8">{faq.q}</span>
                    <span className="text-brand-primary/60 shrink-0">
                      <Plus className={`w-5 h-5 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`} />
                    </span>
                  </button>
                  <motion.div 
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-lg text-brand-primary/80 leading-relaxed pr-12">
                      {faq.a}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
