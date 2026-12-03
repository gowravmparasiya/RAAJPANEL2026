import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getApplicationBySlug, applicationsData } from "@/data/applications";
import { Target, CheckCircle, Bug, Shield, CloudRain, Leaf } from "lucide-react";
import { AnimatedReveal, AnimatedStagger, AnimatedItem } from "@/components/AnimatedReveal";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return applicationsData.map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);

  if (!application) {
    return { title: "Application Not Found" };
  }

  return buildPageMetadata({
    title: `Plywood & Blockboard for ${application.title}`,
    description: `${application.heroSubtitle} ${application.description[0]?.slice(0, 120) ?? ""}`.trim(),
    path: `/applications/${slug}`,
    keywords: [
      `plywood for ${application.title.toLowerCase()}`,
      `blockboard for ${application.title.toLowerCase()}`,
      application.title,
      "calibrated plywood applications",
      "zero-gap blockboard applications",
    ],
    image: application.backgroundImages.hero,
  });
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

export default async function ApplicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const application = getApplicationBySlug(resolvedParams.slug);

  if (!application) {
    notFound();
  }

  const appJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/applications/${application.slug}`,
        "name": `Plywood & Blockboard for ${application.title} | RAAJPANEL`,
        "description": application.heroSubtitle,
        "url": `${SITE_URL}/applications/${application.slug}`,
        "isPartOf": { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Applications", "item": `${SITE_URL}/applications` },
          { "@type": "ListItem", "position": 3, "name": application.title, "item": `${SITE_URL}/applications/${application.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      
      {/* 
        DYNAMIC HERO COMPONENT 
        This recreates the user's uploaded "CRAFTED FOR LUXURY HOMES" image programmatically!
      */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image (AI Generated Environment) */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url(${application.backgroundImages.hero})` }}
        ></div>
        
        {/* Subtle Dark Overlay so text is readable */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        {/* Content Overlay */}
        <div className="relative z-30 container mx-auto px-6 lg:px-12 w-full flex flex-col justify-between h-full py-32 pointer-events-none">
          
          <AnimatedReveal>
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight uppercase tracking-tighter drop-shadow-lg">
                <span className="block text-white/90">CRAFTED FOR</span>
                <span className="block text-[#D49A36]">{application.title}.</span>
              </h1>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.4} className="self-end max-w-xl text-right mt-auto">
            <h2 className="text-2xl md:text-3xl font-[family:var(--font-futura)] text-white tracking-widest font-bold uppercase drop-shadow-md">
              WHERE PRECISION MEETS TIMELESS ELEGANCE.
            </h2>
            <p className="mt-4 text-[#D49A36] font-bold tracking-[0.2em] uppercase text-sm">
              INDIA'S 1ST 100% ZERO-GAP CALIBRATED BLOCKBOARDS & PLYWOOD
            </p>
          </AnimatedReveal>

        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl py-24">
        
        {/* Breadcrumb */}
        <AnimatedReveal>
          <div className="flex items-center gap-2 text-sm text-brand-primary/80 font-medium mb-16">
            <Link href="/" className="hover:text-[#D49A36] transition-colors pointer-events-auto">Home</Link>
            <span>/</span>
            <Link href="/applications" className="hover:text-[#D49A36] transition-colors pointer-events-auto">Applications</Link>
            <span>/</span>
            <span className="text-[#D49A36]">{application.title}</span>
          </div>
        </AnimatedReveal>

        {/* Description Section */}
        <AnimatedReveal delay={0.1} className="max-w-4xl mx-auto mb-24 text-center">
          <div className="flex items-center justify-center gap-4 text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm mb-6">
            <div className="w-8 h-px bg-[#C59B27]"></div>
            APPLICATION FOCUS
            <div className="w-8 h-px bg-[#C59B27]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-10 leading-[1.2]">
            {application.heroSubtitle}
          </h2>
          <div className="space-y-6 text-lg text-brand-primary/80 leading-relaxed text-left">
            {application.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </AnimatedReveal>

        {/* Benefits Grid */}
        {application.benefits && application.benefits.length > 0 && (
          <div className="mb-24">
            <AnimatedStagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {application.benefits.map((benefit, index) => (
                <AnimatedItem key={index} className="flex flex-col items-center text-center p-10 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                  <div className="w-20 h-20 bg-[#0A2A5E] rounded-full flex items-center justify-center mb-8">
                    {getIconComponent(benefit.iconName)}
                  </div>
                  <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4">{benefit.title}</h3>
                  <p className="text-[16px] text-brand-primary/80 leading-relaxed">{benefit.description}</p>
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>
        )}

        {/* Gallery / Secondary Image */}
        <div className="mb-24">
          <AnimatedReveal delay={0.1}>
            <div className="rounded-3xl overflow-hidden group relative shadow-xl h-full flex items-center bg-gray-50 aspect-[21/9]">
              <img 
                src={application.backgroundImages.secondary1} 
                alt={`${application.title} Application`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#0A2A5E]/5 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          </AnimatedReveal>
        </div>

      </div>
    </div>
  );
}
