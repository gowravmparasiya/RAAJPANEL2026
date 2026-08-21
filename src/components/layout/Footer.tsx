"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, Phone, MapPin, ArrowUp, Send } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { BrandName } from "@/components/ui/BrandName";


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

export function Footer() {
  const pathname = usePathname();


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-primary text-white pt-20 pb-8 overflow-hidden">
      <motion.div 
        className="container mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        
      {/* Main Footer Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-16 mb-24">
        
        {/* Brand & Contact */}
        <motion.div variants={itemVariants} className="md:col-span-4 lg:col-span-5 pr-8">
          <div className="mb-8 inline-flex items-center w-48 h-auto">
            <img src="/official-logo.png" alt="RAAJPANEL" className="w-full object-contain" />
          </div>
          
          <p className="text-white/80 text-[15px] leading-[1.8] font-sans font-normal text-left mb-8 max-w-sm">
            Redefining quality with 100% Zero-Gap Calibrated Blockboard and Premium Calibrated Plywood — Engineered with Modern Technology, backed by our Robust Dealer Network.
          </p>
          
          <div className="space-y-5 text-[15px] text-white/80 font-sans font-normal">
            <div className="flex items-start gap-4 group">
              <Phone className="w-4 h-4 text-[#D4A373] shrink-0 mt-1 group-hover:scale-110 transition-transform" />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href="tel:+919449257878" className="hover:text-white transition-colors">+91 94492 57878</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919008298278" className="hover:text-white transition-colors">+91 90082 98278</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919898027878" className="hover:text-white transition-colors">+91 98980 27878</a>
              </div>
            </div>
            <a href="mailto:office@raajpanel.com" className="flex items-center gap-4 hover:text-white transition-colors group">
              <Mail className="w-4 h-4 text-[#D4A373] group-hover:scale-110 transition-transform" />
              <span>office@raajpanel.com</span>
            </a>
            <a href="https://maps.google.com/?q=Raaj+Wood+Products+India" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-white transition-colors group">
              <MapPin className="w-4 h-4 text-[#D4A373] group-hover:scale-110 transition-transform" />
              <span>Raaj Wood Products (India)</span>
            </a>
          </div>
        </motion.div>

        {/* Links Columns */}
        <div className="md:col-span-8 lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
          
          <motion.div variants={itemVariants}>
            <h4 className="font-sans font-semibold text-[13px] tracking-[0.2em] mb-8 text-[#D4A373]">PRODUCTS</h4>
            <ul className="space-y-5 text-[15px] text-white/80 font-sans font-normal">
              <li><Link href="/products?category=plywood" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white after:scale-x-0 hover:after:scale-x-100">Calibrated plywood</Link></li>
              <li><Link href="/products?category=blockboard" className="relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white after:scale-x-0 hover:after:scale-x-100">100% Zero gap block boards</Link></li>

              <li><Link href="/downloads" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/downloads' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Downloads</Link></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-sans font-semibold text-[13px] tracking-[0.2em] mb-8 text-[#D4A373]">COMPANY</h4>
            <ul className="space-y-5 text-[15px] text-white/80 font-sans font-normal">
              <li><Link href="/about" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/about' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>About Us</Link></li>
              <li><Link href="/why-raajpanel" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/why-raajpanel' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Why <BrandName /></Link></li>
              <li><Link href="/applications" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/applications' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Applications</Link></li>
              <li><Link href="/blog" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname?.startsWith('/blog') ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Blog</Link></li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-sans font-semibold text-[13px] tracking-[0.2em] mb-8 text-[#D4A373]">RESOURCES</h4>
            <ul className="space-y-5 text-[15px] text-white/80 font-sans font-normal">

              <li><Link href="/contact" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/contact' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Contact</Link></li>
              <li><Link href="/enquire" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/enquire' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Enquire</Link></li>
              <li><Link href="/privacy-policy" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/privacy-policy' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={`relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#D4A373] after:transition-transform after:duration-300 after:origin-left hover:text-white ${pathname === '/terms' ? 'after:scale-x-100 text-[#D4A373]' : 'after:scale-x-0 hover:after:scale-x-100'}`}>Terms & Conditions</Link></li>
            </ul>
          </motion.div>


          
        </div>
      </div>

        {/* Bottom Section */}
        <motion.div variants={itemVariants} className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/60">
          <p>&copy; 2026 <BrandName /> — Raaj Wood Products (India). All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-5">
              <a href="https://www.instagram.com/RAAJPANEL?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://www.facebook.com/RAAJPANEL" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/RAAJPANEL/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors focus:outline-none ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
        
      </motion.div>


    </footer>
  );
}
