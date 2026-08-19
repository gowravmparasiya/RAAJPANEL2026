"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Crown } from "lucide-react";
import { cn } from "@/lib/utils";


export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [expandedMobileMenus, setExpandedMobileMenus] = useState<Record<string, boolean>>({});

  const toggleMobileMenu = (name: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedMobileMenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const pathname = usePathname();
  type NavLink = {
    name: string;
    href: string;
    dropdown?: {
      name: string;
      href: string;
      subDropdown?: {
        name: string;
        href: string;
      }[];
    }[];
  };

  const navLinks: NavLink[] = [
    { name: "Home", href: "/" },
    { 
      name: "About", 
      href: "/about",
      dropdown: [
        { name: "Introduction", href: "/about" },
        { name: "Chairman message", href: "/about/chairman-message" },
      ]
    },
    { 
      name: "Products", 
      href: "/products",
      dropdown: [
        { 
          name: "Plywood", 
          href: "/products#plywood", 
          subDropdown: [
            { name: "Classic MR Grade Calibrated Plywood", href: "/products/classic-mr-grade-calibrated-plywood" },
            { name: "Classic BWP Grade Calibrated Plywood", href: "/products/classic-bwp-grade-calibrated-plywood" },
            { name: "Classic Class BWP Grade Calibrated Plywood", href: "/products/goldclass-bwp-calibrated-plywood" }
          ]
        },
        { 
          name: "Block Board", 
          href: "/products#blockboard", 
          subDropdown: [
            { name: "GOLDCLASS MR Grade 100% Zero Gap Calibrated Blockboards", href: "/products/100-zero-gap-mr-grade" },
            { name: "GOLDCLASS BWP Grade 100% Zero Gap Calibrated Blockboards", href: "/products/100-zero-gap-bwp-grade" },
            { name: "Classic MR Grade Blockboards", href: "/products/classic-blockboards" }
          ]
        }
      ]
    },
    { name: "Why RAAJPANEL", href: "/why-raajpanel" },
    { name: "Applications", href: "/applications" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-brand-surface/85 backdrop-blur-md shadow-sm transition-all duration-300 border-b border-white/20">
        <div className="container mx-auto px-6 max-w-7xl h-16 md:h-20 flex items-center justify-between gap-6 lg:gap-8">
          
          {/* Logo - Stays fixed on the left */}
          <Link href="/" className="flex items-center shrink-0 hover:opacity-90 transition-opacity">
            <img src="/official-logo.png" alt="RAAJPANEL The King of Ply" className="h-[50px] md:h-[75px] object-contain" />
          </Link>

          {/* Desktop Nav - Fills remaining space and centers items, with a minimum margin from logo */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 justify-center flex-1 ml-4 xl:ml-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));

              if (link.dropdown) {
                return (
                  <div key={link.name} className="relative group">
                    <Link
                      href={link.href}
                      className={cn(
                        "relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#D49A36] after:transition-transform after:duration-300 after:origin-left font-bold text-[16px] xl:text-[17px] whitespace-nowrap transition-colors",
                        isActive 
                          ? "text-[#D49A36] after:scale-x-100" 
                          : "text-brand-primary hover:text-[#D49A36] after:scale-x-0 group-hover:after:scale-x-100"
                      )}
                    >
                      {link.name}
                    </Link>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <div className="bg-white rounded-xl shadow-lg border border-black/5 py-2 w-64 flex flex-col relative overflow-visible">
                        {link.dropdown.map((subItem) => (
                          <div key={subItem.name} className="relative group/sub">
                            <Link
                              href={subItem.href}
                              className="px-5 py-3 text-[15px] font-medium text-brand-primary hover:text-[#D49A36] hover:bg-black/5 transition-colors flex items-center justify-between"
                            >
                              {subItem.name}
                              {subItem.subDropdown && (
                                <ChevronDown className="w-4 h-4 -rotate-90 text-brand-primary/50 group-hover/sub:text-[#D49A36] transition-colors" />
                              )}
                            </Link>
                            
                            {/* Sub-Dropdown (Flyout to the right) */}
                            {subItem.subDropdown && (
                              <div className="absolute top-0 left-full pl-1 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 w-72">
                                <div className="bg-white rounded-xl shadow-lg border border-black/5 py-2 flex flex-col overflow-hidden">
                                  {subItem.subDropdown.map((nestedItem) => (
                                    <Link
                                      key={nestedItem.name}
                                      href={nestedItem.href}
                                      className="px-5 py-3 text-[15px] font-medium text-brand-primary hover:text-[#D49A36] hover:bg-black/5 transition-colors"
                                    >
                                      {nestedItem.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#D49A36] after:transition-transform after:duration-300 after:origin-left font-bold text-[16px] xl:text-[17px] whitespace-nowrap transition-colors",
                    isActive 
                      ? "text-[#D49A36] after:scale-x-100" 
                      : "text-brand-primary hover:text-[#D49A36] after:scale-x-0 hover:after:scale-x-100"
                  )}
                >
                  {link.name === "Why RAAJPANEL" ? (
                    <>Why <span className="font-noto font-bold tracking-wider">RAAJPANEL</span></>
                  ) : (
                    link.name
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA - Stays fixed on the right */}
          <div className="hidden lg:flex justify-end items-center gap-3 xl:gap-4 shrink-0">
            <Link
              href="/enquire"
              className="bg-[#D49A36] text-white px-5 xl:px-8 py-2.5 rounded-full font-bold hover:bg-[#b8832a] hover:scale-105 hover:shadow-[0_8px_20px_rgba(212,154,54,0.5)] transition-all duration-300 shadow-[0_4px_14px_rgba(212,154,54,0.4)] whitespace-nowrap text-[16px] xl:text-[17px]"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-brand-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-brand-surface shadow-lg border-t border-brand-background/50 flex flex-col py-4 px-6 max-h-[80vh] overflow-y-auto gap-4">
            {navLinks.map((link) => (
              <div key={link.name} className="flex flex-col">
                <div className="flex items-center justify-between">
                  <Link 
                    href={link.href} 
                    className={cn(
                      "font-medium py-2 flex-1",
                      pathname === link.href ? "text-[#D49A36]" : "text-brand-primary"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name === "Why RAAJPANEL" ? (
                      <>Why <span className="font-noto font-bold tracking-wider">RAAJPANEL</span></>
                    ) : (
                      link.name
                    )}
                  </Link>
                  {link.dropdown && (
                    <button 
                      onClick={(e) => toggleMobileMenu(link.name, e)}
                      className="p-2 -mr-2"
                    >
                      <ChevronDown className={cn("w-5 h-5 transition-transform", expandedMobileMenus[link.name] ? "rotate-180" : "")} />
                    </button>
                  )}
                </div>
                
                {link.dropdown && expandedMobileMenus[link.name] && (
                  <div className="flex flex-col pl-4 border-l-2 border-brand-primary/10 mt-1 space-y-1">
                    {link.dropdown.map((subItem) => (
                      <div key={subItem.name} className="flex flex-col">
                        <div className="flex items-center justify-between">
                          <Link
                            href={subItem.href}
                            className={cn(
                              "py-1.5 text-[15px] flex-1",
                              pathname === subItem.href ? "text-[#D49A36] font-medium" : "text-brand-primary/80"
                            )}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                          {subItem.subDropdown && (
                            <button 
                              onClick={(e) => toggleMobileMenu(subItem.name, e)}
                              className="p-1 -mr-1"
                            >
                              <ChevronDown className={cn("w-4 h-4 transition-transform", expandedMobileMenus[subItem.name] ? "rotate-180" : "")} />
                            </button>
                          )}
                        </div>
                        {subItem.subDropdown && expandedMobileMenus[subItem.name] && (
                          <div className="flex flex-col pl-4 border-l-2 border-brand-primary/10 mt-1 space-y-1">
                            {subItem.subDropdown.map((nestedItem) => (
                              <Link
                                key={nestedItem.name}
                                href={nestedItem.href}
                                className={cn(
                                  "py-1 text-[14px]",
                                  pathname === nestedItem.href ? "text-[#D49A36] font-medium" : "text-brand-primary/60"
                                )}
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {nestedItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/enquire"
              className="bg-[#D49A36] text-center text-white px-6 py-3 rounded-full font-medium mt-2 shadow-[0_4px_14px_rgba(212,154,54,0.4)]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Enquire Now
            </Link>
          </div>
        )}
      </header>

    </>
  );
}
