"use client";

import { motion, Variants } from "framer-motion";
import { ArrowLeft, Clock, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCTA } from "@/components/layout/ArticleCTA";
import { useScroll } from "framer-motion";
import { useState, useEffect } from "react";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function ArticleContent({ article }: { article: any }) {
  const { scrollYProgress } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setScrollProgress(latest * 100);
    });
  }, [scrollYProgress]);

  const formatBrand = (text: string, keyPrefix: string = "") => {
    if (!text) return text;
    return text.split(/(RAAJPANEL)/i).map((part, i) => 
      part.toUpperCase() === "RAAJPANEL" ? <span key={`${keyPrefix}-brand-${i}`} className="font-noto uppercase tracking-wider text-brand-primary">RAAJPANEL</span> : part
    );
  };

  const parseText = (text: string) => {
    if (!text) return text;
    
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    
    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={`text-before-${match.index}`}>{formatBrand(text.slice(lastIndex, match.index), `before-${match.index}`)}</span>);
      }
      
      parts.push(
        <a key={`link-${match.index}`} href={match[2]} className="text-[#C59B27] underline hover:text-[#b08822] transition-colors" target={match[2].startsWith('http') ? "_blank" : undefined} rel={match[2].startsWith('http') ? "noopener noreferrer" : undefined}>
          {formatBrand(match[1], `linktext-${match.index}`)}
        </a>
      );
      
      lastIndex = linkRegex.lastIndex;
    }
    
    if (lastIndex < text.length) {
      parts.push(<span key={`text-after-${lastIndex}`}>{formatBrand(text.slice(lastIndex), `after-${lastIndex}`)}</span>);
    }
    
    return parts.length > 0 ? parts : formatBrand(text);
  };

  return (
    <>
      <motion.article 
        initial="hidden" 
        animate="visible" 
        className="pt-32 pb-20 bg-white min-h-screen selection:bg-[#C59B27] selection:text-white"
      >
      <div 
        className="fixed top-0 left-0 h-1 bg-[#C59B27] z-50 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <header className="container mx-auto px-6 lg:px-12 max-w-5xl mb-16">
        <motion.div variants={fadeUpVariants} className="mb-12">
          <Link 
            href="/blog" 
            className="inline-flex items-center text-sm font-medium text-brand-primary/80 hover:text-[#C59B27] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Journal
          </Link>
        </motion.div>

        <motion.div variants={fadeUpVariants} className="flex items-center text-xs font-medium tracking-widest uppercase mb-6">
          <span className="text-[#8B6508]">{article.category}</span>
          <span className="mx-3 text-brand-primary/60">•</span>
          <Clock className="w-3.5 h-3.5 text-brand-primary/60 mr-1.5" />
          <span className="text-brand-primary/60">{article.time}</span>
        </motion.div>

        <motion.h1 variants={fadeUpVariants} className="text-4xl md:text-6xl font-serif text-brand-primary leading-tight mb-8">
          {parseText(article.title)}
        </motion.h1>

        <motion.div variants={fadeUpVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4 border border-gray-200">
              <span className="text-xl font-serif text-[#8B6508]">R</span>
            </div>
            <div>
              <div className="font-medium text-brand-primary">{parseText(article.author)}</div>
              <div className="text-sm text-brand-primary/80">{article.date}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm text-brand-primary/80 font-medium mr-2">Share:</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Share article" className="p-2 rounded-full hover:bg-gray-100 text-brand-primary/60 hover:text-[#8B6508]"><Share2 className="w-4 h-4"/></button>
            </div>
          </div>
        </motion.div>
      </header>

      <motion.div variants={fadeUpVariants} className="container mx-auto px-6 lg:px-12 max-w-6xl mb-20">
        <div className="aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden bg-gray-100 relative group">
          <Image 
            src={article.image} 
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 1152px"
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
        {(article.quickAnswer || article.excerpt) && (
          <aside
            aria-label="Quick Answer"
            data-speakable="summary"
            className="mb-12 rounded-2xl border border-[#8B6508]/25 bg-[#FDFBF7] p-6 md:p-8"
          >
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8B6508] mb-3">
              Key Takeaway
            </p>
            <p className="text-base md:text-lg text-brand-primary leading-relaxed font-medium">
              {parseText(article.quickAnswer || article.excerpt)}
            </p>
          </aside>
        )}

        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="prose prose-lg max-w-none prose-headings:font-[family:var(--font-futura)] prose-headings:text-brand-primary prose-p:text-brand-primary/80 prose-a:text-[#8B6508]"
        >
          {article.content.map((block: any, idx: number) => {

            switch (block.type) {
              case "h2":
                return (
                  <motion.h2 variants={fadeUpVariants} key={idx} className="text-3xl md:text-4xl font-[family:var(--font-futura)] font-bold text-brand-primary mt-16 mb-8 leading-[1.2]">
                    {parseText(block.text)}
                  </motion.h2>
                );
              case "h3":
                return (
                  <motion.h3 variants={fadeUpVariants} key={idx} className="text-2xl md:text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mt-12 mb-6 leading-[1.2]">
                    {parseText(block.text)}
                  </motion.h3>
                );
              case "p":
                return (
                  <motion.p variants={fadeUpVariants} key={idx} className="text-lg md:text-xl text-brand-primary/80 leading-[1.8] mb-8 font-light">
                    {parseText(block.text)}
                  </motion.p>
                );
              case "ul":
                return (
                  <motion.ul variants={fadeUpVariants} key={idx} className="list-disc list-inside text-lg md:text-xl text-brand-primary/80 leading-[1.8] mb-8 font-light space-y-4">
                    {block.items?.map((item: string, i: number) => (
                      <li key={i}>{parseText(item)}</li>
                    ))}
                  </motion.ul>
                );
              case "table":
                return (
                  <motion.div variants={fadeUpVariants} key={idx} className="overflow-x-auto mb-8 mt-6 rounded-lg border border-gray-200">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead className="bg-gray-50">
                        <tr>
                          {block.headers?.map((h: string, i: number) => (
                            <th key={i} className="border-b border-gray-200 py-4 px-6 text-brand-primary font-semibold font-sans">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows?.map((row: string[], i: number) => (
                          <tr key={i} className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                            {row.map((cell: string, j: number) => (
                              <td key={j} className={`py-4 px-6 text-brand-primary/80 font-light ${j === 0 ? 'font-medium text-brand-primary' : ''}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                );
              case "image":
                return (
                  <motion.div variants={fadeUpVariants} key={idx} className="relative my-10 rounded-2xl overflow-hidden bg-gray-50 aspect-video md:aspect-[16/9] lg:aspect-[21/9]">
                    <Image 
                      src={block.src} 
                      alt={block.alt || article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover"
                    />
                  </motion.div>
                );
              default:
                return null;
            }
          })}
        </motion.div>
      </div>

      {article.faqs && article.faqs.length > 0 && (
        <section
          aria-label="Frequently Asked Questions"
          className="container mx-auto px-6 lg:px-12 max-w-3xl mt-16 pt-12 border-t border-gray-100"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8B6508] mb-3">
            Common Questions
          </p>
          <h2 className="text-2xl md:text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {article.faqs.map((faq: { q: string; a: string }, i: number) => (
              <div key={i} className="rounded-2xl border border-gray-200 bg-[#FDFBF7] p-6">
                <h3 className="text-lg font-[family:var(--font-futura)] font-bold text-brand-primary mb-2">
                  {parseText(faq.q)}
                </h3>
                <p className="text-base text-brand-primary/85 leading-relaxed">
                  {parseText(faq.a)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {article.tags && article.tags.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 lg:px-12 max-w-3xl mt-16 pt-8 border-t border-gray-100"
        >
          <div className="flex flex-wrap gap-3">
            {article.tags.map((tag: string) => (
              <span key={tag} className="px-4 py-1.5 bg-gray-50 border border-gray-200 text-brand-primary/80 rounded-full text-sm font-medium tracking-wide">
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>
      )}
      </motion.article>
      <ArticleCTA />
    </>
  );
}
