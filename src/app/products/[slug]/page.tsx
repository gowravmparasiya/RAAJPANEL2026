import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/products";
import { Target, CheckCircle, Bug, Shield, CloudRain, Leaf } from "lucide-react";
import { AnimatedReveal, AnimatedStagger, AnimatedItem } from "@/components/AnimatedReveal";

export function generateStaticParams() {
  return [
    { slug: "classic-mr-grade-calibrated-plywood" },
    { slug: "classic-bwp-grade-calibrated-plywood" },
    { slug: "goldclass-bwp-calibrated-plywood" },
    { slug: "100-zero-gap-bwp-grade" },
    { slug: "100-zero-gap-mr-grade" },
  ];
}

const getIconComponent = (name: string) => {
  switch (name) {
    case "Target": return <Target className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "CheckCircle": return <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Bug": return <Bug className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Shield": return <Shield className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "CloudRain": return <CloudRain className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Leaf": return <Leaf className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    default: return <Target className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
  }
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        
        {/* Breadcrumb */}
        <AnimatedReveal>
          <div className="flex items-center gap-2 text-sm text-brand-primary/80 font-medium mb-12">
            <Link href="/" className="hover:text-[#D49A36] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#D49A36] transition-colors">Products</Link>
            <span>/</span>
            <span className="text-[#D49A36]">{product.category}</span>
          </div>
        </AnimatedReveal>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          <AnimatedReveal delay={0.1}>
            <div className="flex items-center gap-4 text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6">
              <div className="w-8 h-px bg-[#C59B27]"></div>
              {product.category}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-primary leading-[1.1] mb-8">
              {product.name}
            </h1>
            <div className="text-lg text-brand-primary/80 leading-relaxed whitespace-pre-wrap">
              {product.excerpt}
            </div>
          </AnimatedReveal>
          <AnimatedReveal delay={0.3} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm relative aspect-square overflow-hidden group flex items-center justify-center">
            <div className="absolute top-6 left-6 bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full tracking-widest shadow-md z-10">
              {product.category === 'Plywood' ? 'CLASSIC CLASS' : 'GOLD CLASS'}
            </div>
            <img 
              src={product.heroImage} 
              alt={product.name} 
              className="w-full h-full object-contain rounded-2xl group-hover:scale-105 transition-transform duration-700" 
            />
          </AnimatedReveal>
        </div>

        {/* Banner Section */}
        {/* @ts-ignore - banner might not be on all products yet */}
        {product.banner && (
          <AnimatedReveal delay={0.2} className="w-full bg-[#0c1975] text-white py-6 px-4 md:px-8 rounded-2xl mb-20 text-center shadow-lg border-l-4 border-[#C59B27]">
            <p className="font-[family:var(--font-futura)] text-lg md:text-xl font-medium tracking-wide uppercase">{/* @ts-ignore */}{product.banner}</p>
          </AnimatedReveal>
        )}

        {/* Description Section */}
        <AnimatedReveal delay={0.1} className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-8">Description</h2>
          <div className="space-y-6 text-lg text-brand-primary/80 leading-relaxed">
            {product.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </AnimatedReveal>

        {/* Features Grid */}
        {product.features && product.features.length > 0 && (
          <div className="mb-24">
            <AnimatedStagger className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {product.features.map((feature, index) => (
                <AnimatedItem key={index} className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 bg-[#0A2A5E] rounded-full flex items-center justify-center mb-6">
                    {getIconComponent(feature.iconName)}
                  </div>
                  <h3 className="text-xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-1 tracking-wide">{feature.title}</h3>
                  {feature.subtitle && (
                    <p className="text-sm font-medium text-[#0A2A5E] tracking-widest uppercase">{feature.subtitle}</p>
                  )}
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>
        )}

        {/* Technical Specifications */}
        {/* @ts-ignore - specs might not be on all products yet */}
        {product.specifications && product.specifications.length > 0 && (
          <AnimatedReveal delay={0.1} className="max-w-5xl mx-auto mb-24">
            <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8 md:p-14">
              <div className="flex justify-center mb-10">
                <div className="inline-flex items-center gap-4">
                  <div className="w-12 h-[2px] bg-[#C59B27]"></div>
                  <h2 className="text-3xl md:text-4xl font-[family:var(--font-futura)] font-bold text-brand-primary uppercase">Technical Specifications</h2>
                  <div className="w-12 h-[2px] bg-[#C59B27]"></div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {/* @ts-ignore */}
                {product.specifications.map((spec, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-start border-b border-gray-100 pb-4 hover:bg-gray-50/50 transition-colors rounded-lg px-2 -mx-2">
                    <span className="text-[#C59B27] font-bold tracking-widest uppercase text-xs w-full sm:w-1/3 shrink-0 mb-2 sm:mb-0 pt-1">{spec.label}</span>
                    <span className="text-brand-primary/80 font-medium text-base w-full sm:w-2/3">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>
        )}

        {/* Why Choose Us */}
        {product.whyChooseUs && (
          <AnimatedReveal delay={0.1} className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-10 md:p-16 mb-20">
            <h2 className="text-3xl md:text-4xl font-[family:var(--font-futura)] font-bold text-[#0A2A5E] mb-8">
              Why Choose RAAJPANEL – A Trusted {product.category === "Plywood" ? "MR Plywood" : "Blockboard"} Brand?
            </h2>
            <div className="text-lg text-brand-primary/80 leading-relaxed whitespace-pre-wrap mb-10 max-w-4xl">
              {product.whyChooseUs}
            </div>
            <Link 
              href="/enquire" 
              className="inline-flex bg-[#0A2A5E] text-white px-10 py-4 rounded-full font-medium hover:bg-[#071d42] hover:scale-105 transition-all duration-300 shadow-md"
            >
              Enquire
            </Link>
          </AnimatedReveal>
        )}

      </div>
    </div>
  );
}
