content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Add import
if 'import { productsData }' not in content:
    content = content.replace('import { useState } from "react";', 'import { useState } from "react";\nimport { productsData } from "@/data/products";')

# We need to extract the parts before plywood and after blockboard
import re
pattern = r'(<section id="plywood".*?)(?=\{\/\* 5\. FAQ Section \*\/\})'

new_sections = """<section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Plywood */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setPlywoodTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setPlywoodTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
        </div>

        {productsData.filter(p => p.category === 'Plywood' && p.name.toLowerCase().includes(plywoodTab)).map((product, idx) => (
          <div key={product.slug} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={idx % 2 === 0 ? "order-2 lg:order-1" : "order-2"}
            >
              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">{product.name}</h2>
              <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
                {product.excerpt}
              </p>

              {/* Specs Grid */}
              {product.specifications && (
                <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-2 gap-y-8 gap-x-4 shadow-sm">
                  {product.specifications.slice(0, 4).map((spec, i) => (
                    <div key={i}>
                      <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">{spec.label}</div>
                      <div className="text-lg font-sans text-brand-primary">{spec.value.split('|')[0].strip() if '|' in spec.value else spec.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                    <span className="text-brand-primary/80">{feature.title} {feature.subtitle || ''}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href={`/products/${product.slug}`} className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-primary/90 transition-colors inline-flex items-center gap-2">
                  View Details
                </Link>
                <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                  Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
                </Link>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`bg-[#F6F6F6] rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px] ${idx % 2 === 0 ? 'order-1 lg:order-2' : 'order-1'}`}
            >
              <div className="absolute top-8 left-8 bg-[#0A2A5E] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full z-10">
                {plywoodTab.toUpperCase()}
              </div>
              <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
            </motion.div>
          </div>
        ))}
      </section>

      {/* 3. Product 02: Blockboard */}
      <section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Blockboard */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setBlockboardTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setBlockboardTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
        </div>

        {productsData.filter(p => p.category === 'Blockboard' && p.name.toLowerCase().includes(blockboardTab)).map((product, idx) => (
          <div key={product.slug} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={idx % 2 === 0 ? "order-2 lg:order-1" : "order-2"}
            >
              <h2 className="text-4xl md:text-5xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-6">{product.name}</h2>
              <p className="text-lg text-brand-primary/80 leading-relaxed mb-10">
                {product.excerpt}
              </p>

              {/* Specs Grid */}
              {product.specifications && (
                <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-2 gap-y-8 gap-x-4 shadow-sm">
                  {product.specifications.slice(0, 4).map((spec, i) => (
                    <div key={i}>
                      <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">{spec.label}</div>
                      <div className="text-lg font-sans text-brand-primary">{spec.value.split('|')[0].strip() if '|' in spec.value else spec.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                    <span className="text-brand-primary/80">{feature.title} {feature.subtitle || ''}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href={`/products/${product.slug}`} className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:bg-brand-primary/90 transition-colors inline-flex items-center gap-2">
                  View Details
                </Link>
                <Link href="/contact" className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-bold hover:bg-[#b08822] transition-colors inline-flex items-center gap-2">
                  Enquire <ArrowRight className="w-4 h-4 -rotate-45" />
                </Link>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`bg-[#F6F6F6] rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center relative aspect-[4/5] lg:aspect-auto lg:h-[800px] ${idx % 2 === 0 ? 'order-1 lg:order-2' : 'order-1'}`}
            >
              <div className="absolute top-8 left-8 bg-[#0A2A5E] text-white text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full z-10">
                {blockboardTab.toUpperCase()}
              </div>
              <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-500" />
            </motion.div>
          </div>
        ))}
      </section>
"""

content = re.sub(pattern, new_sections, content, flags=re.DOTALL)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
