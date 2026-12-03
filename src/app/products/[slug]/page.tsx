import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/products";
import { Target, CheckCircle, Bug, Shield, CloudRain, Leaf } from "lucide-react";
import { AnimatedReveal, AnimatedStagger, AnimatedItem } from "@/components/AnimatedReveal";
import { JourneySection } from "@/components/sections/JourneySection";
import ManufacturingJourney from "@/components/ui/ManufacturingJourney";
import { BRAND_NAME, COMPANY_NAME, SITE_URL, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [
    { slug: "classic-mr-grade-calibrated-plywood" },
    { slug: "classic-bwp-grade-calibrated-plywood" },
    { slug: "goldclass-bwp-calibrated-plywood" },
    { slug: "100-zero-gap-bwp-grade" },
    { slug: "100-zero-gap-mr-grade" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return buildPageMetadata({
    title: product.name,
    description: product.excerpt.replace(/\s+/g, " ").trim().slice(0, 160),
    path: `/products/${slug}`,
    keywords: [
      product.name,
      product.category,
      `${product.category} India`,
      product.slug.replace(/-/g, " "),
      "calibrated wood panel",
      "RAAJPANEL specifications",
    ],
    image: product.heroImage,
  });
}

const getIconComponent = (name: string, className: string = "w-8 h-8 md:w-10 md:h-10 text-[#C59B27]") => {
  switch (name) {
    case "Target": return <Target className={className} />;
    case "CheckCircle": return <CheckCircle className={className} />;
    case "Bug": return <Bug className={className} />;
    case "Shield": return <Shield className={className} />;
    case "CloudRain": return <CloudRain className={className} />;
    case "Leaf": return <Leaf className={className} />;
    default: return <Target className={className} />;
  }
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${SITE_URL}/products/${product.slug}#product`,
        "name": product.name,
        "description": product.excerpt.replace(/\s+/g, " ").trim(),
        "image": `${SITE_URL}${product.heroImage}`,
        "category": product.category,
        "brand": {
          "@type": "Brand",
          "name": BRAND_NAME,
        },
        "manufacturer": {
          "@type": "Organization",
          "name": COMPANY_NAME,
          "url": SITE_URL,
        },
        "url": `${SITE_URL}/products/${product.slug}`,
        ...(product.specifications
          ? {
              "additionalProperty": product.specifications.map((spec) => ({
                "@type": "PropertyValue",
                "name": spec.label,
                "value": spec.value,
              })),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": `${SITE_URL}/products` },
          { "@type": "ListItem", "position": 3, "name": product.name, "item": `${SITE_URL}/products/${product.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="pt-32 pb-20 bg-[#FDFBF7] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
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
              {product.name.includes('GOLDCLASS') ? 'GOLDCLASS' : 'CLASSIC'}
            </div>
            <Image 
              src={product.heroImage} 
              alt={product.name} 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-contain rounded-2xl p-6 group-hover:scale-105 transition-transform duration-700" 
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

                {/* Client Prescribed Features */}
        <div className="mb-24 w-full bg-[#16325B] rounded-[40px] px-6 py-8 md:px-10 shadow-2xl overflow-hidden relative border-4 border-[#C59B27]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50"></div>
          
          <AnimatedStagger className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-between items-center gap-y-10 gap-x-6 relative z-10">
            {[
              "/features/isi-certified.png",
              "/features/4-times-pressed.png",
              "/features/advanced-machinery.png",
              "/features/e1-resin.png",
              "/features/20-years-warranty.png"
            ].map((imgSrc, index) => (
              <AnimatedItem key={index} className="flex justify-center group w-1/2 sm:w-1/3 lg:w-auto">
                <img 
                  src={imgSrc} 
                  alt="Product Feature" 
                  className="w-32 h-32 md:w-40 md:h-40 object-contain group-hover:scale-110 transition-transform duration-300" 
                />
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>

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

        {/* Journey Section for Plywood */}
        {product.category === "Plywood" && (
          <AnimatedReveal delay={0.1} className="mb-24 rounded-[40px] overflow-hidden shadow-2xl border border-gray-100">
            <ManufacturingJourney />
          </AnimatedReveal>
        )}

        {/* Journey Section for Blockboards */}
        {product.category === "Blockboard" && (
          <AnimatedReveal delay={0.1} className="mb-24 rounded-[40px] overflow-hidden shadow-2xl border border-gray-100">
            <JourneySection />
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
              href="/contact" 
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
