"use client";



import { motion } from "framer-motion";

import { Download, FileText, FileBadge2, ShieldCheck, ArrowRight } from "lucide-react";



export default function DownloadsPage() {

  const categories = [

    {

      title: "Product Brochures",

      description: "Complete details on our plywood and blockboard ranges.",

      items: [

        { name: "RAAJPANEL Premium Plywood Brochure", size: "2.4 MB", type: "PDF" },

        { name: "Zero-Gap Blockboard Catalog", size: "3.1 MB", type: "PDF" },

        { name: "Complete Collection 2026", size: "5.5 MB", type: "PDF" },

      ],

      icon: FileText

    },

    {

      title: "Technical Specifications",

      description: "Detailed engineering and material specs for dealers.",

      items: [

        { name: "Plywood Technical Data Sheet", size: "1.2 MB", type: "PDF" },

        { name: "Blockboard Load Testing Report", size: "1.8 MB", type: "PDF" },

        { name: "Resin & Bonding Analysis", size: "0.9 MB", type: "PDF" },

      ],

      icon: FileBadge2

    },

    {

      title: "Certifications & Warranties",

      description: "Official guarantee documents and quality certificates.",

      items: [

        { name: "ISO 9001:2015 Certificate", size: "0.5 MB", type: "PDF" },

        { name: "Termite & Borer 20-Year Warranty", size: "0.8 MB", type: "PDF" },

        { name: "Eco-Friendly Sourcing Certificate", size: "1.1 MB", type: "PDF" },

      ],

      icon: ShieldCheck

    }

  ];



  return (

    <main className="min-h-screen bg-brand-surface pt-32 pb-24">

      {/* Hero Section */}

      <section className="container mx-auto px-6 mb-20 text-center">

        <motion.div

          initial={{ opacity: 0, y: 20 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.6 }}

          className="max-w-3xl mx-auto"

        >

          <span className="text-brand-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Resources</span>

          <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-primary mb-6">

            Downloads

          </h1>

          <p className="text-brand-primary/80 text-lg">

            Access our complete library of product brochures, technical specifications, and official certifications.

          </p>

        </motion.div>

      </section>



      {/* Downloads Grid */}

      <section className="container mx-auto px-6 max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {categories.map((category, idx) => (

            <motion.div

              key={idx}

              initial={{ opacity: 0, y: 20 }}

              whileInView={{ opacity: 1, y: 0 }}

              viewport={{ once: true }}

              transition={{ delay: idx * 0.1, duration: 0.5 }}

              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300"

            >

              <div className="w-14 h-14 rounded-2xl bg-[#FAFAFA] border border-gray-100 flex items-center justify-center text-[#D4A373] mb-6">

                <category.icon className="w-6 h-6" />

              </div>

              

              <h2 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-3">

                {category.title}

              </h2>

              <p className="text-brand-primary/80 text-sm mb-8">

                {category.description}

              </p>

              

              <div className="space-y-4">

                {category.items.map((item, i) => (

                  <a 

                    key={i} 

                    href={`/downloads/${item.name.toLowerCase().replace(/ /g, '-')}.pdf`}

                    download

                    className="group flex items-center justify-between p-4 rounded-xl border border-gray-50 bg-[#FAFAFA] hover:bg-brand-primary hover:border-brand-primary transition-colors cursor-pointer block"

                  >

                    <div className="flex flex-col">

                      <span className="font-semibold text-brand-primary text-sm group-hover:text-white transition-colors">

                        {item.name}

                      </span>

                      <span className="text-xs text-brand-primary/80 group-hover:text-white/70 transition-colors mt-1">

                        {item.type} • {item.size}

                      </span>

                    </div>

                    

                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-primary shadow-sm group-hover:bg-brand-secondary transition-colors shrink-0">

                      <Download className="w-4 h-4" />

                    </div>

                  </a>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      

      {/* Contact Banner */}

      <section className="container mx-auto px-6 max-w-7xl mt-24">

        <motion.div 

          initial={{ opacity: 0, y: 20 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          className="bg-brand-primary rounded-3xl p-12 text-center text-white relative overflow-hidden"

        >

          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

          

          <div className="relative z-10 max-w-2xl mx-auto">

            <h2 className="text-3xl font-[family:var(--font-futura)] font-bold mb-4">Can&apos;t find what you&apos;re looking for?</h2>

            <p className="text-white/80 mb-8">

              Our technical team is ready to provide specific testing data, custom specifications, or detailed project analysis.

            </p>

            <a 

              href="/contact" 

              className="inline-flex items-center gap-2 bg-[#D4A373] text-brand-primary px-8 py-3 rounded-full font-bold hover:bg-white transition-colors"

            >

              Contact Support <ArrowRight className="w-4 h-4" />

            </a>

          </div>

        </motion.div>

      </section>

    </main>

  );

}

