"use client";



import Link from "next/link";

import { motion, useScroll, useSpring } from "framer-motion";

import { ShieldCheck, ArrowRight, CheckCircle2, Factory, Leaf, Droplets, Layers, Zap, TreePine, Ruler, Share2, Clock, ArrowUpRight, Download, Network } from "lucide-react";

import { JourneySection } from "@/components/sections/JourneySection";

import { Navbar } from "@/components/layout/Navbar";
import { BrandName } from "@/components/ui/BrandName";



// eslint-disable-next-line @typescript-eslint/no-explicit-any

export default function HomeClient({ blogPosts }: { blogPosts: any[] }) {
  const formatBrand = (text: string) => {
    if (!text) return text;
    return text.split(/(RAAJPANEL)/i).map((part, i) => 
      part.toUpperCase() === "RAAJPANEL" ? <BrandName key={i} /> : part
    );
  };

  return (

    <>

      <Navbar />



      {/* Hero Section */}

      <section className="relative pt-[110px] lg:pt-[130px] pb-20 lg:pb-32 bg-brand-background overflow-hidden">

        <div className="container mx-auto px-6 max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">

          

          {/* Left Text Content */}

          <div className="w-full lg:w-1/2 animate-fade-right lg:mt-24">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-[2px] bg-[#C59B27]"></div>

              <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">India&apos;s 1st 100% Zero-Gap Calibrated Blockboard</span>

            </div>

            

            <h1 className="text-[2.25rem] leading-[1.15] md:text-[3.75rem] lg:text-[5.25rem] font-serif font-bold text-brand-primary mb-8">

              Crafted To <br className="hidden lg:block" />

              <span className="text-[#C59B27] font-serif italic" style={{ fontStyle: 'italic', color: '#C59B27' }}>Perfection.</span> <br/>

              Built To Last.

            </h1>

            

            <p className="text-lg md:text-xl text-brand-primary/80 mb-10 max-w-lg leading-relaxed">

              Premium plywood and blockboard solutions engineered with precision — trusted by builders and interior professionals across India.
            </p>
            
            {/* Removed hero buttons per user request */}
          </div>

          {/* Right Image Section */}

          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-end justify-center pt-8 md:pt-0 animate-fade-left">

            

            <div className="relative w-full max-w-md lg:max-w-[450px] aspect-[9/16] rounded-sm overflow-hidden shadow-2xl border border-[#d1a37a]">

               <img src="/pine-texture.jpg" alt="Pine Wood Texture" className="absolute inset-0 w-full h-full object-cover" />

               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-[#d1a37a]/30 pointer-events-none"></div>

               

               {/* Printed Content Wrapper */}

               <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 mix-blend-multiply opacity-90 select-none">

                 

                 {/* Logo Area */}

                 <div className="flex flex-col items-center mb-6">

                   <div className="text-[#0c1975] text-4xl leading-none">♛</div>

                   <div className="border-2 border-[#0c1975] px-4 py-1 mt-1 font-serif text-3xl font-bold tracking-wider text-[#0c1975]"><BrandName /></div>

                   <div className="flex items-center gap-2 mt-1">

                     <span className="text-[#0c1975] text-xs">❦</span>

                     <span className="text-[#0c1975] text-xs font-bold tracking-[0.2em]">THE KING OF PLY</span>

                     <span className="text-[#0c1975] text-xs">❦</span>

                   </div>

                 </div>



                 {/* Title */}

                 <h2 className="text-[#ed145b] font-[family:var(--font-futura)] font-bold text-xl tracking-wide mb-1"><BrandName />&apos;S GOLD CLASS</h2>

                 <h3 className="text-[#0c1975] font-[family:var(--font-futura)] font-bold text-lg tracking-wide mb-6">ZERO-GAP CALIBRATED BLOCKBOARD</h3>



                 {/* Stamps */}

                 <div className="flex items-center justify-center gap-6 mb-6">

                   <div className="flex flex-col items-center border border-[#ed145b] p-1">

                     <span className="text-[#ed145b] text-[8px] font-bold">IS 1659 : 2004</span>

                     <span className="text-[#ed145b] font-bold text-lg leading-none">IST</span>

                   </div>

                   <div className="flex flex-col items-center">

                     <span className="text-[#0c1975] font-black text-2xl leading-none">E1</span>

                     <span className="text-[#0c1975] text-[10px] font-bold tracking-widest mt-1">RESIN</span>

                   </div>

                   <div className="flex flex-col items-center">

                     <div className="w-10 h-10 rounded-full border border-[#ed145b] flex items-center justify-center">

                       <span className="text-[#ed145b] font-bold text-lg leading-none">20</span>

                     </div>

                     <span className="text-[#ed145b] text-[8px] font-bold leading-tight mt-1 text-center">YEARS<br/>WARRANTY</span>

                   </div>

                   <div className="flex items-center gap-1 border-l-2 border-r-2 border-[#ed145b] px-2 h-10">

                     <span className="text-[#ed145b] text-3xl font-light leading-none">4</span>

                     <span className="text-[#ed145b] text-[8px] font-bold leading-tight flex flex-col justify-center"><span>TIMES</span><span>PRESSED</span></span>

                   </div>

                 </div>



                 {/* Sizes */}

                 <div className="flex items-center gap-3 mb-2 font-serif">

                   <span className="text-[#ed145b] text-3xl font-black">10 x 4</span>

                   <span className="text-[#0c1975] text-2xl font-bold tracking-wider">BLOCKBOARD</span>

                 </div>

                 <div className="text-[#0c1975] font-serif font-bold text-[15px] tracking-wide leading-tight mb-6">

                   INDIA&apos;S 1ST 100% ZERO-GAP<br/>CALIBRATED BLOCKBOARDS

                 </div>



                 {/* Specs */}

                 <div className="text-[#0c1975] text-xs font-semibold leading-relaxed mb-6 font-serif tracking-wider">

                   100% IMPORTED PINE WOOD<br/>

                   TYPE : &quot;AA&quot; | GRADE : MR<br/>

                   THICKNESS : 6, 12, 18mm | SIZE : 10x4, 8x4, 7x4 ft<br/>

                   MFG. YEAR : 2026 | BATCH NO :

                 </div>



                 {/* Features */}

                 <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left text-[9px] font-bold text-[#0c1975] mb-8">

                   <div className="flex items-center gap-1"><span className="text-[#ed145b]">🛡</span> WEATHER RESISTANT</div>

                   <div className="flex items-center gap-1"><span className="text-[#ed145b]">🛡</span> ECO FRIENDLY</div>

                   <div className="flex items-center gap-1"><span className="text-[#ed145b]">🛡</span> QUALITY CHECKED</div>

                   <div className="flex items-center gap-1"><span className="text-[#ed145b]">🛡</span> TERMITE & BORER RESISTANT</div>

                 </div>



                 {/* Footer */}

                 <div className="flex items-center gap-4 text-left">

                   <div className="text-[#0c1975] text-[10px] font-bold tracking-wider leading-tight">

                     A Quality Product Mfgd By :<br/>

                     RAAJ WOOD PRODUCTS (INDIA)

                   </div>

                   <div className="w-8 h-8 bg-[#0c1975] flex items-center justify-center p-[2px]">

                     <div className="w-full h-full bg-white relative">

                       {/* Mock QR Code Pattern */}

                       <div className="absolute top-0 left-0 w-2 h-2 bg-[#0c1975]"></div>

                       <div className="absolute top-0 right-0 w-2 h-2 bg-[#0c1975]"></div>

                       <div className="absolute bottom-0 left-0 w-2 h-2 bg-[#0c1975]"></div>

                       <div className="absolute top-1 left-3 w-1 h-1 bg-[#0c1975]"></div>

                       <div className="absolute bottom-1 right-2 w-2 h-2 bg-[#0c1975]"></div>

                       <div className="absolute top-3 left-1 w-2 h-2 bg-[#0c1975]"></div>

                       <div className="absolute bottom-2 right-1 w-1 h-1 bg-[#0c1975]"></div>

                     </div>

                   </div>

                 </div>



               </div>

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

                <img 

                  src="/manufacturing-facility.jpg" 

                  alt="Modern automated RAAJPANEL manufacturing facility" 

                  className="w-full h-full object-cover"

                />

              </div>

              

              {/* Overlapping Card */}

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-16 right-0 lg:-bottom-12 lg:-right-8 bg-white p-8 rounded-3xl shadow-xl max-w-[340px] border border-gray-50 z-20"
              >
                <p className="text-[#C59B27] font-bold tracking-widest uppercase text-xs mb-3">Our Motto</p>
                <h3 className="text-xl font-[family:var(--font-futura)] font-bold text-[#0c1975] leading-snug italic">
                  &quot;Precision. Performance. Perfection.&quot;
                </h3>
              </motion.div>

            </div>

            

            {/* Right Text Content */}

            <div className="w-full lg:w-1/2 pt-24 lg:pt-0 lg:pl-10">

              <div className="flex items-center gap-4 mb-6">

                <div className="w-12 h-px bg-brand-secondary"></div>

                <span className="text-brand-secondary font-bold tracking-widest uppercase text-sm">Who We Are</span>

              </div>

              

              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6 leading-tight">

                A material brand built on <span className="text-brand-secondary italic">engineering</span>, not shortcuts.

              </h2>

              

              <p className="text-brand-primary/80 text-lg mb-12 leading-relaxed">

                <BrandName /> is the flagship brand of Raaj Wood Products (India). We combine 100% imported timber, modern-calibrated machinery and a four-times hot-press process to manufacture plywood and blockboard that dealers specify by name.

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

               <div className="w-12 h-[1.5px] bg-[#D4A373]"></div>

               <span className="text-[#D4A373] font-semibold tracking-widest uppercase text-sm font-sans">THE COLLECTION</span>

            </div>

            <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-normal text-brand-primary mb-8 leading-tight">Products of <span className="font-bold"><BrandName /></span></h2>

            <p className="text-brand-primary/70 text-lg font-sans font-normal max-w-3xl leading-relaxed">We make only what we can perfect — India&apos;s first 100% Zero-Gap Calibrated Blockboard and Premium Calibrated Plywood.</p>

          </div>

          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Card 1: Plywood */}

            <div className="flex flex-col group shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-3xl">

              {/* Image Container */}

              <div className="bg-[#f5f5f5] rounded-t-3xl relative h-[450px] flex justify-center items-center overflow-hidden border border-gray-100 border-b-0">

                <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">

                  GOLD CLASS

                </div>

                <img src="/products/classic-plywood-mr.jpg" alt="Premium Calibrated Plywood" className="w-full h-full object-contain py-6 group-hover:scale-105 transition-transform duration-700" />

              </div>

              

              {/* Content Container */}

              <div className="bg-white rounded-b-3xl p-8 md:p-10 border border-gray-100 flex-1 flex flex-col">

                <h3 className="text-3xl font-[family:var(--font-futura)] text-brand-primary mb-3">Premium Calibrated Plywood</h3>

                <p className="text-brand-primary/80 text-sm mb-8">India&apos;s Finest Calibrated Plywood for Flawless Interiors.</p>

                

                <div className="flex gap-3 mb-10 flex-wrap">

                  <span className="bg-gray-50 text-brand-primary text-sm font-semibold px-4 py-2 rounded-full border border-gray-200">Type : AA | Grade : MR-COM | Resin : E1</span>

                </div>

                

                <div className="border-t border-gray-100 pt-6 flex justify-between items-center mt-auto">
                  <Link href="/products/plywood" className="text-brand-primary font-bold text-sm hover:text-brand-secondary transition-colors flex items-center gap-2">
                    Learn More <ArrowUpRight className="w-4 h-4 text-brand-secondary" />
                  </Link>
                </div>

              </div>

            </div>



            {/* Card 2: Blockboard */}

            <div className="flex flex-col group shadow-xl hover:shadow-2xl transition-shadow duration-500 rounded-3xl">

              {/* Image Container */}

              <div className="bg-[#f5f5f5] rounded-t-3xl relative h-[450px] flex justify-center items-center overflow-hidden border border-gray-100 border-b-0">

                <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">

                  GOLD CLASS

                </div>

                <img src="/products/goldclass-blockboard-10x4-uploaded.png" alt="Zero-Gap Calibrated Blockboard" className="w-full h-full object-contain py-6 group-hover:scale-105 transition-transform duration-700" />
              </div>

              

              {/* Content Container */}

              <div className="bg-white rounded-b-3xl p-8 md:p-10 border border-gray-100 flex-1 flex flex-col">

                <h3 className="text-3xl font-[family:var(--font-futura)] text-brand-primary mb-3">Zero-Gap Calibrated Blockboard</h3>

                <p className="text-brand-primary/80 text-sm mb-8">India&apos;s 1st 100% Zero-Gap Calibrated Blockboard.</p>

                

                <div className="flex gap-3 mb-10 flex-wrap">

                  <span className="bg-gray-50 text-brand-primary text-sm font-semibold px-4 py-2 rounded-full border border-gray-200">Type : AA | Grade : MR | Resin : E1</span>

                </div>

                

                <div className="border-t border-gray-100 pt-6 flex justify-between items-center mt-auto">
                  <Link href="/products/blockboard" className="text-brand-primary font-bold text-sm hover:text-brand-secondary transition-colors flex items-center gap-2">
                    Learn More <ArrowUpRight className="w-4 h-4 text-brand-secondary" />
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

      <JourneySection />



      {/* 6. Where It Lives (Applications) */}

      <section className="py-24 bg-brand-surface">

        <div className="container mx-auto px-6 max-w-7xl">

          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">

            <div>

              <div className="flex items-center gap-4 mb-4">

                <div className="w-12 h-[1px] bg-brand-secondary"></div>

                <span className="text-brand-secondary font-bold tracking-[0.2em] text-sm">WHERE IT LIVES</span>

              </div>

              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">

                Built for every premium space.

              </h2>

              <p className="text-brand-primary/80 text-lg max-w-xl">

                From luxury villas to corporate interiors, <BrandName /> performs where it matters most.

              </p>

            </div>

            <Link href="/applications" className="group flex items-center gap-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors">

              View All Applications <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />

            </Link>

          </div>



          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              { title: "Luxury Homes", slug: "luxury-homes", desc: "Seamless joinery for high-end residences.", img: "/app-luxury.jpg", colSpan: "lg:col-span-2" },
              { title: "Modular Kitchens", slug: "modular-kitchens", desc: "Moisture-resistant cabinetry that lasts.", img: "/app-kitchen.jpg", colSpan: "lg:col-span-1" },
              { title: "Wardrobes", slug: "wardrobes", desc: "Flat, stable panels for perfect shutters.", img: "/app-wardrobe.jpg", colSpan: "lg:col-span-1" },
              { title: "Corporate Offices", slug: "corporate-offices", desc: "Refined surfaces for workspaces.", img: "/app-office.jpg", colSpan: "lg:col-span-1" },
              { title: "Hospitality", slug: "hospitality", desc: "Durable elegance for hotels & resorts.", img: "/app-hospitality.jpg", colSpan: "lg:col-span-1" },
              { title: "Retail", slug: "retail", desc: "Display-grade finishes for storefronts.", img: "/app-retail.jpg", colSpan: "lg:col-span-1" },
            ].map((app, i) => (
              <Link href={`/applications/${app.slug}`} key={i} className={`group relative h-[350px] md:h-[400px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow block ${app.colSpan}`}>

                <img src={app.img} alt={app.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end">

                  <div className="flex items-end justify-between">

                    <div>

                      <h3 className="text-3xl md:text-4xl font-[family:var(--font-futura)] font-bold text-white mb-2">{app.title}</h3>

                      {app.desc && <p className="text-white/80 text-sm md:text-base font-medium max-w-[80%]">{app.desc}</p>}

                    </div>

                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 shrink-0 ${i === 0 ? 'bg-[#D4A373]' : 'bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-[#D4A373] group-hover:border-[#D4A373]'}`}>

                      <ArrowUpRight className="w-5 h-5" />

                    </div>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>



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

              { icon: Network, title: "Pan-India Supply", desc: "A robust logistics network ensuring reliable supply across the country." },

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



      {/* 8. Insights on material & design. */}

      <section className="py-24 bg-[#FAFAFA]">

        <div className="container mx-auto px-6 max-w-7xl">

          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">

            <div>

              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4">

                Insights on material &amp; design.

              </h2>

              <p className="text-brand-primary/80 text-lg max-w-2xl">

                Perspectives on manufacturing, architecture and specifying engineered wood.

              </p>

            </div>

            <Link href="/blog" className="group flex items-center gap-2 text-brand-primary font-bold hover:text-brand-secondary transition-colors whitespace-nowrap">

              All Articles <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />

            </Link>

          </div>



          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {blogPosts.map((post, i) => (

              <Link href={`/blog/${post.id}`} key={post.id} className="group cursor-pointer flex flex-col h-full">

                <div className="w-full h-[280px] rounded-3xl overflow-hidden mb-6 relative shadow-sm">

                  <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                </div>

                

                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-4">

                  <span className={i === 1 ? 'text-[#D4A373]' : 'text-brand-secondary'}>{post.category}</span>

                </div>

                

                <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-3 leading-snug group-hover:text-brand-secondary transition-colors">

                  {formatBrand(post.title)}

                </h3>

                

                <p className="text-brand-primary/80 mb-8 flex-grow leading-relaxed">

                  {formatBrand(post.desc)}

                </p>

                

                <div className="flex items-center justify-between pt-6 border-t border-gray-200 mt-auto">

                  <span className="text-sm text-brand-primary/80 font-medium">

                    {formatBrand(post.author)} <span className="mx-1">•</span> {post.date}

                  </span>

                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-[#D4A373] group-hover:bg-[#D4A373] group-hover:text-white transition-colors shadow-sm shrink-0">

                    <ArrowUpRight className="w-4 h-4" />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>



    </>

  );

}

