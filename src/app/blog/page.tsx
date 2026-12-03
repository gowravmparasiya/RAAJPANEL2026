"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { BrandName } from "@/components/ui/BrandName";
import { moreBlogPostCards } from "@/data/blog";

export default function BlogPage() {
  const formatBrand = (text: string) => {
    if (!text) return text;
    return text.split(/(RAAJPANEL)/i).map((part, i) => 
      part.toUpperCase() === "RAAJPANEL" ? <BrandName key={i} /> : part
    );
  };

  const filters = [
    "Architecture",
    "Guides",
    "Interiors",
    "Manufacturing",
    "Materials",
    "Technology"
  ];

  const posts = [
    {
      slug: "e1-grade-resin-low-emission-plywood",
      category: "MATERIALS",
      time: "6 MIN",
      title: "Why E1-Grade Low-Emission Resin Matters for Modern Indoor Air Quality",
      excerpt: "Most homeowners inspect laminate color and sheet thickness — few check what holds the plies together. Here is why E1-grade resin is essential for healthy living spaces.",
      author: "RAAJPANEL Editorial",
      date: "2 Dec 2026",
      image: "/app-backgrounds/app-8.jpg"
    },
    {
      slug: "imported-pinewood-vs-hardwood-blockboard",
      category: "MANUFACTURING",
      time: "6 MIN",
      title: "100% Imported Pinewood vs. Mixed Hardwood Cores: What Makes a Blockboard Stay Flat?",
      excerpt: "Not all blockboards behave the same after six months on site. Inside how timber selection, kiln seasoning, and zero-gap assembly determine flatness.",
      author: "RAAJPANEL Editorial",
      date: "2 Dec 2026",
      image: "/facility/media_1786949095423.jpg"
    },
    {
      slug: "bwp-grade-plywood-for-coastal-and-humid-climates",
      category: "ARCHITECTURE",
      time: "7 MIN",
      title: "Specifying Boiling Water Proof (BWP) Panels for Coastal and High-Humidity Architecture",
      excerpt: "From coastal residences to monsoon-exposed utility zones, here is how architects specify BWP calibrated plywood and blockboard to prevent swelling and delamination.",
      author: "RAAJPANEL Editorial",
      date: "2 Dec 2026",
      image: "/app-luxury.jpg"
    },
    {
      slug: "calibrated-plywood-for-cnc-and-modular-manufacturing",
      category: "TECHNOLOGY",
      time: "5 MIN",
      title: "Why ±0.10mm Calibration Tolerance Matters for CNC Routing and Modular Factories",
      excerpt: "In modern modular furniture production, uneven sheet thickness slows down edge-banding, ruins grooving depth, and creates assembly gaps. Precision calibration solves it.",
      author: "RAAJPANEL Editorial",
      date: "2 Dec 2026",
      image: "/facility/media_1786949135767.jpg"
    },
    ...moreBlogPostCards,
    {
      slug: "best-plywood-for-home-interiors",
      category: "GUIDES",
      time: "6 MIN",
      title: "Best Plywood for Home Interiors: How to Choose the Right Grade and Finish",
      excerpt: "When upgrading your home interiors, selecting the right plywood is crucial, not just for aesthetics but also for long-term durability.",
      author: "RAAJPANEL Editorial",
      date: "12 Aug 2026",
      image: "/blog/best-plywood-for-home-interiors.jpg"
    },
    {
      slug: "how-to-check-plywood-quality",
      category: "GUIDES",
      time: "8 MIN",
      title: "How to Check Plywood Quality – A Complete Guide by RAAJPANEL",
      excerpt: "Whether you’re building a home that reflects your personality or executing a commercial interior project, the strength, durability, and finish of plywood are critical.",
      author: "RAAJPANEL Editorial",
      date: "12 Aug 2026",
      image: "/blog/how-to-check-plywood-quality.jpg"
    },
    {
      slug: "blockboard-vs-plywood-bangalore",
      category: "GUIDES",
      time: "7 MIN",
      title: "Blockboard Vs Plywood: Which Is Better For Bangalore Homes?",
      excerpt: "Choosing between blockboard and plywood is a common decision homeowners and professionals face when building interiors—especially in a city like Bangalore.",
      author: "RAAJPANEL Editorial",
      date: "12 Aug 2026",
      image: "/blog/blockboard-plywood-hero.jpg"
    },
    {
      slug: "termite-and-borer-resistance",
      category: "MATERIALS",
      time: "5 MIN",
      title: "Termite and Borer Resistance: Fact vs Marketing",
      excerpt: "What actually protects an engineered panel from pests — and how to read a specification sheet s...",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/post1.jpg"
    },
    {
      slug: "designing-luxury-villas",
      category: "ARCHITECTURE",
      time: "6 MIN",
      title: "Designing Luxury Villas with Engineered Wood",
      excerpt: "How leading interior dealers are using calibrated panels to achieve seamless surfaces,...",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/post2.png"
    },
    {
      slug: "modern-technology-on-the-indian-factory-floor",
      category: "TECHNOLOGY",
      time: "8 MIN",
      title: "Modern Technology on the Indian Factory Floor",
      excerpt: "Inside the machinery and process control that let a homegrown manufacturer compete with...",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/post3.png"
    },
    {
      slug: "choosing-the-right-plywood-for-modular-kitchens",
      category: "INTERIORS",
      time: "6 MIN",
      title: "Choosing the Right Plywood for Modular Kitchens",
      excerpt: "Moisture, weight, and finish — a practical guide for dealers and homeowners on specifying th...",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/post4.png"
    },
    {
      slug: "the-science-of-zero-gap-calibration",
      category: "MANUFACTURING",
      time: "7 MIN",
      title: "The Science of Zero-Gap Calibration in Premium Blockboard",
      excerpt: "How precision calibration eliminates internal gaps and delivers a perfectly flat, dimensionally stabl...",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/post5.jpg"
    },
    {
      slug: "a-buyers-guide-to-panel-thickness",
      category: "GUIDES",
      time: "5 MIN",
      title: "A Buyer's Guide to Panel Thickness and Sizing",
      excerpt: "From 18mm plywood to 19mm blockboard — how to match panel thickness to application for strength, weight and cost efficiency.",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      image: "/blog/featured.png"
    },
    {
      slug: "blockboard-vs-particle-board",
      category: "GUIDES",
      time: "7 MIN",
      title: "Blockboard Vs Particle Board: Which One Should You Choose For Interiors?",
      excerpt: "Blockboard and particle board are two of the most popular materials for modular interiors, but they are radically different in terms of quality, strength, and durability.",
      author: "RAAJPANEL Editorial",
      date: "12 Aug 2026",
      image: "/blog/blockboard-vs-particle-board.jpg"
    },
    {
      title: "Top 10 Applications Of Plywood In Modern Interior Design",
      excerpt: "Let's be honest, when we think about home interiors, plywood is not typically the first item that springs to mind. But behind every lovely kitchen, comfy bedroom, and stylish wall unit is a silent hero: plywood.",
      date: "August 12, 2026",
      category: "INTERIORS",
      time: "8 MIN",
      image: "/blog/post4.png",
      slug: "top-10-applications-of-plywood",
      author: "RAAJPANEL Editorial"
    }
  ];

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

  
  const PAGE_SIZE = 9;
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredPosts = posts.filter(post => {
    const matchesFilter = activeFilter === "All" || post.category.toLowerCase() === activeFilter.toLowerCase();
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const remainingCount = filteredPosts.length - visiblePosts.length;

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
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
            THE JOURNAL
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-primary mb-8 leading-[1.1]">
            Material, design<br className="hidden md:block" /> & manufacturing.
          </h1>
          <p className="text-lg md:text-xl text-brand-primary/80 leading-[1.8] max-w-3xl">
            Perspectives for dealers, builders and everyone who cares about what a space is made of.
          </p>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="container mx-auto px-6 lg:px-12 mb-20 max-w-7xl">
        <Link href="/blog/a-buyers-guide-to-panel-thickness" className="block">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 cursor-pointer group"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-video md:aspect-[4/3] bg-gray-100">
              <Image 
                src="/blog/featured.png" 
                alt="A Buyer's Guide to Panel Thickness" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <div className="flex flex-col justify-center py-6">
              <div className="flex items-center text-xs font-medium tracking-widest uppercase mb-6">
                <span className="text-[#C59B27]">FEATURED · GUIDES</span>
                <span className="mx-3 text-brand-primary/60">•</span>
                <Clock className="w-3.5 h-3.5 text-brand-primary/60 mr-1.5" />
                <span className="text-brand-primary/60">5 MIN</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-[family:var(--font-futura)] text-brand-primary leading-tight mb-6 transition-colors duration-300 group-hover:text-[#C59B27]">
                A Buyer's Guide to Panel<br className="hidden lg:block" /> Thickness and Sizing
              </h2>
              <p className="text-lg text-brand-primary/80 leading-[1.8] mb-10 max-w-lg">
                From 18mm plywood to 19mm blockboard — how to match panel thickness to application for strength, weight and cost efficiency.
              </p>
              <div className="text-sm text-brand-primary/80">
                <BrandName /> Editorial
              </div>
            </div>
          </motion.div>
        </Link>
      </section>

      {/* Blog Feed */}
      <section className="container mx-auto px-6 lg:px-12 max-w-7xl">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-16 gap-6 border-t border-gray-100 pt-12">
          <div className="flex gap-3 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
            <button 
              onClick={() => handleFilterChange("All")}
              className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                activeFilter === "All" 
                  ? "bg-[#C59B27] text-white shadow-sm" 
                  : "border border-gray-200 text-brand-primary/80 hover:border-[#C59B27]"
              }`}
            >
              All
            </button>
            {filters.map((filter) => (
              <button 
                key={filter} 
                onClick={() => handleFilterChange(filter)}
                className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                  activeFilter === filter 
                    ? "bg-[#C59B27] text-white shadow-sm" 
                    : "border border-gray-200 text-brand-primary/80 hover:border-[#C59B27]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="relative min-w-[280px]">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/60" />
            <input 
              type="text" 
              placeholder="Search articles" 
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#C59B27] transition-colors" 
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 min-h-[400px]">
          <AnimatePresence mode="sync">
            {visiblePosts.map((post, idx) => (
              <motion.div
                  key={post.slug}
                  layoutId={`blog-card-${post.slug}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: Math.min(idx % PAGE_SIZE, 6) * 0.05 }}
                >
                  <Link href={`/blog/${post.slug}`} className="block h-full cursor-pointer">
                  <div className="group cursor-pointer flex flex-col h-full">
                    {/* Image */}
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-8 bg-gray-100">
                      <Image 
                        src={post.image} 
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    </div>
                    
                    {/* Meta */}
                    <div className="flex items-center text-xs font-medium tracking-widest uppercase mb-5">
                      <span className="text-[#C59B27]">{post.category}</span>
                      <span className="mx-3 text-brand-primary/60">•</span>
                      <Clock className="w-3.5 h-3.5 text-brand-primary/60 mr-1.5" />
                      <span className="text-brand-primary/60">{post.time}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[26px] font-[family:var(--font-futura)] text-brand-primary leading-[1.3] mb-4 transition-colors duration-300 group-hover:text-[#C59B27]">
                      {formatBrand(post.title)}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-brand-primary/80 leading-relaxed mb-8 flex-grow line-clamp-3">
                      {formatBrand(post.excerpt)}
                    </p>

                    {/* Author & Button */}
                    <div className="border-t border-gray-100 pt-6 flex justify-between items-center mt-auto">
                      <div className="text-sm text-brand-primary/80">
                        {formatBrand(post.author)} · {post.date}
                      </div>
                      <div className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center transition-colors duration-300 group-hover:border-[#C59B27] group-hover:bg-[#C59B27]/5">
                        <ArrowUpRight className="w-4 h-4 text-[#C59B27]" strokeWidth={2} />
                      </div>
                    </div>
                  </div>
                </Link>
                </motion.div>
            ))}
          </AnimatePresence>
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <p className="text-xl text-brand-primary/80">No articles found matching your criteria.</p>
              <button 
                onClick={() => { handleFilterChange("All"); handleSearchChange(""); }}
                className="mt-4 text-[#C59B27] hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>

        {/* Pagination Controls */}
        {filteredPosts.length > 0 && (
          <div className="mt-16 flex flex-col items-center gap-4 border-t border-gray-100 pt-12">
            <p className="text-sm text-brand-primary/70">
              Showing {visiblePosts.length} of {filteredPosts.length} articles
            </p>
            {remainingCount > 0 && (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-8 py-3.5 rounded-full bg-[#0A2A5E] text-white text-sm font-medium tracking-wide hover:bg-[#071d42] transition-colors shadow-sm"
              >
                Load More Articles ({remainingCount} remaining)
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

