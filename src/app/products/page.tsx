"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Download, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DynamicSpecDock from "@/components/ui/DynamicSpecDock";
import { productsData } from "@/data/products";
import { JourneySection } from "@/components/sections/JourneySection";
import ManufacturingJourney from "@/components/ui/ManufacturingJourney";

function ProductsContent() {

  const specProducts = productsData.map(p => {
    const typeSpec = p.specifications?.find(s => s.label === "Type");
    const gradeMatch = typeSpec?.value.includes("BWP") ? "BWP" : typeSpec?.value.includes("MR") ? "MR" : "Standard";
    
    const thickSpec = p.specifications?.find(s => s.label === "Thickness");
    
    return {
      slug: p.slug,
      name: p.name,
      grade: gradeMatch,
      thickness: thickSpec ? thickSpec.value : "N/A"
    };
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('goldclass');
  const [blockboardTab, setBlockboardTab] = useState<'classic' | 'goldclass'>('goldclass');
  const [activeCategory, setActiveCategory] = useState<'all' | 'Plywood' | 'Blockboard'>('Plywood');

  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  useEffect(() => {
    if (categoryParam === 'blockboard') setActiveCategory('Blockboard');
    else if (categoryParam === 'plywood') setActiveCategory('Plywood');
  }, [categoryParam]);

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

      
      

      
        {/* Category Toggle Bar */}
        <div className="container mx-auto px-6 lg:px-12 mb-16 max-w-7xl flex justify-center">
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-2xl w-full shadow-inner">
             
             <button 
               onClick={() => { setActiveCategory('Plywood'); window.history.replaceState({}, '', '/products?category=plywood'); }} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'Plywood' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               PLYWOOD
             </button>
             <button 
               onClick={() => { setActiveCategory('Blockboard'); window.history.replaceState({}, '', '/products?category=blockboard'); }} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'Blockboard' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               BLOCKBOARD
             </button>
          </div>
        </div>

        {/* 2. Product 01: Plywood */}
        {(activeCategory === 'all' || activeCategory === 'Plywood') && (
      <section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Plywood */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setPlywoodTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
             <button 
             onClick={() => setPlywoodTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
        </div>

        <div className="flex flex-col gap-12 mb-32">
          {productsData.filter(p => p.category === 'Plywood' && p.name.toLowerCase().includes(plywoodTab)).map((product, idx) => (
             <motion.div 
               id={product.slug} key={product.slug}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col lg:flex-row group"
             >
                {/* Image Section */}
                <Link href={`/products/${product.slug}`} className="relative w-full lg:w-2/5 xl:w-1/3 bg-[#F9F9F9] p-8 pt-20 overflow-hidden flex items-start justify-center min-h-[300px] lg:min-h-full">
                  <div className="absolute top-6 left-6 bg-[#0A2A5E] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full z-10 shadow-sm">
                    {plywoodTab.toUpperCase()}
                  </div>
                  <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 drop-shadow-xl max-h-[600px]" />
                </Link>
                
                {/* Content Section */}
                <div className="p-8 lg:p-10 flex flex-col flex-grow w-full lg:w-3/5 xl:w-2/3">
                   {/* Decorative line */}
                   <div className="w-12 h-1 bg-[#C59B27] rounded-full mb-6"></div>
                   
                   <Link href={`/products/${product.slug}`}>
                     <h3 className="text-2xl md:text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4 hover:text-[#C59B27] transition-colors">{product.name}</h3>
                   </Link>
                   <div className="flex flex-col gap-3 mb-8 flex-grow">
                     {product.description.map((paragraph, i) => (
                       <p key={i} className="text-brand-primary/75 text-sm md:text-base leading-relaxed">
                         {paragraph}
                       </p>
                     ))}
                   </div>

                   {/* Client Prescribed Features Icons */}
                  <div className="flex flex-wrap gap-4 md:gap-6 mb-8 mt-6">
                    {[
                      "/features/isi-certified.png",
                      "/features/4-times-pressed.png",
                      "/features/advanced-machinery.png",
                      "/features/e1-resin.png",
                      "/features/20-years-warranty.png"
                    ].map((imgSrc, i) => (
                      <div key={i} className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20">
                        <img 
                          src={imgSrc} 
                          alt="Feature" 
                          className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Specifications */}
                   {product.specifications && (
                     <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
                       {product.specifications.slice(0, 4).map((spec, i) => (
                         <div key={i}>
                           <div className="text-[10px] text-brand-primary/60 font-bold tracking-widest uppercase mb-1.5">{spec.label}</div>
                           <div className="text-sm font-semibold text-brand-primary">{spec.value.includes('|') ? spec.value.split('|')[0].trim() : spec.value}</div>
                         </div>
                       ))}
                     </div>
                   )}
                   {/* Why Choose Us */}
                   {product.whyChooseUs && (
                     <div className="bg-brand-primary/5 rounded-2xl p-6 mb-8">
                       <h4 className="text-xs font-bold tracking-widest text-[#C59B27] uppercase mb-3">Why Choose Us</h4>
                       <p className="text-sm text-brand-primary/80 leading-relaxed whitespace-pre-line">{product.whyChooseUs}</p>
                     </div>
                   )}

                   <div className="flex flex-wrap gap-4 mt-auto border-t border-gray-100 pt-8">
                     <Link href={`/products/${product.slug}`} className="flex items-center justify-center bg-gray-50 text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide">
                       VIEW FULL DETAILS
                     </Link>
                     <Link href="/contact" className="flex items-center justify-center bg-[#C59B27] text-white hover:bg-[#b08822] px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide gap-2 shadow-[0_4px_14px_rgba(197,155,39,0.3)] hover:shadow-[0_6px_20px_rgba(197,155,39,0.4)]">
                       ENQUIRE NOW <ArrowRight className="w-4 h-4 -rotate-45" />
                     </Link>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
      </section>
        )}

        {(activeCategory === 'all' || activeCategory === 'Plywood') && (
          <div className="mb-40">
            <ManufacturingJourney />
          </div>
        )}


      {/* 3. Product 02: Blockboard */}
        {(activeCategory === 'all' || activeCategory === 'Blockboard') && (
      <section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">


                {/* Toggle Bar for Blockboard */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setBlockboardTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
             <button 
             onClick={() => setBlockboardTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
        </div>

<div className="flex flex-col gap-12 mb-32">
          {productsData.filter(p => p.category === 'Blockboard' && p.name.toLowerCase().includes(blockboardTab)).map((product, idx) => (
             <motion.div 
               id={product.slug} key={product.slug}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col lg:flex-row group"
             >
                {/* Image Section */}
                <Link href={`/products/${product.slug}`} className="relative w-full lg:w-2/5 xl:w-1/3 bg-[#F9F9F9] p-8 pt-20 overflow-hidden flex items-start justify-center min-h-[300px] lg:min-h-full">
                  <div className="absolute top-6 left-6 bg-[#0A2A5E] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full z-10 shadow-sm">
                    {blockboardTab.toUpperCase()}
                  </div>
                  <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 drop-shadow-xl max-h-[600px]" />
                </Link>
                
                {/* Content Section */}
                <div className="p-8 lg:p-10 flex flex-col flex-grow w-full lg:w-3/5 xl:w-2/3">
                   {/* Decorative line */}
                   <div className="w-12 h-1 bg-[#C59B27] rounded-full mb-6"></div>
                   
                   <Link href={`/products/${product.slug}`}>
                     <h3 className="text-2xl md:text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4 hover:text-[#C59B27] transition-colors">{product.name}</h3>
                   </Link>
                   <div className="flex flex-col gap-3 mb-8 flex-grow">
                     {product.description.map((paragraph, i) => (
                       <p key={i} className="text-brand-primary/75 text-sm md:text-base leading-relaxed">
                         {paragraph}
                       </p>
                     ))}
                   </div>

                   {/* Client Prescribed Features Icons */}
                  <div className="flex flex-wrap gap-4 md:gap-6 mb-8 mt-6">
                    {[
                      "/features/isi-certified.png",
                      "/features/4-times-pressed.png",
                      "/features/advanced-machinery.png",
                      "/features/e1-resin.png",
                      "/features/20-years-warranty.png"
                    ].map((imgSrc, i) => (
                      <div key={i} className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20">
                        <img 
                          src={imgSrc} 
                          alt="Feature" 
                          className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Specifications */}
                   {product.specifications && (
                     <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
                       {product.specifications.slice(0, 4).map((spec, i) => (
                         <div key={i}>
                           <div className="text-[10px] text-brand-primary/60 font-bold tracking-widest uppercase mb-1.5">{spec.label}</div>
                           <div className="text-sm font-semibold text-brand-primary">{spec.value.includes('|') ? spec.value.split('|')[0].trim() : spec.value}</div>
                         </div>
                       ))}
                     </div>
                   )}
                   {/* Why Choose Us */}
                   {product.whyChooseUs && (
                     <div className="bg-brand-primary/5 rounded-2xl p-6 mb-8">
                       <h4 className="text-xs font-bold tracking-widest text-[#C59B27] uppercase mb-3">Why Choose Us</h4>
                       <p className="text-sm text-brand-primary/80 leading-relaxed whitespace-pre-line">{product.whyChooseUs}</p>
                     </div>
                   )}

                   <div className="flex flex-wrap gap-4 mt-auto border-t border-gray-100 pt-8">
                     <Link href={`/products/${product.slug}`} className="flex items-center justify-center bg-gray-50 text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide">
                       VIEW FULL DETAILS
                     </Link>
                     <Link href="/contact" className="flex items-center justify-center bg-[#C59B27] text-white hover:bg-[#b08822] px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide gap-2 shadow-[0_4px_14px_rgba(197,155,39,0.3)] hover:shadow-[0_6px_20px_rgba(197,155,39,0.4)]">
                       ENQUIRE NOW <ArrowRight className="w-4 h-4 -rotate-45" />
                     </Link>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
      </section>
        )}

        {(activeCategory === 'all' || activeCategory === 'Blockboard') && (
          <div className="mb-40">
            <JourneySection />
          </div>
        )}

{/* 5. FAQ Section */}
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


export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-32">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
