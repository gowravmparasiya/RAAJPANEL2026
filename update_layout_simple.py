content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Find the boundaries for Plywood
p_start = content.find("{productsData.filter(p => p.category === 'Plywood'")
p_end = content.find("</section>", p_start)

# Find the boundaries for Blockboard 
b_start = content.find("{productsData.filter(p => p.category === 'Blockboard'")
b_end = content.find("</section>", b_start)

new_product_card = """
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-32">
          {productsData.filter(p => p.category === '__CATEGORY__' && p.name.toLowerCase().includes(activeTab)).map((product, idx) => (
             <motion.div 
               key={product.slug}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col group"
             >
                <Link href={`/products/${product.slug}`} className="relative aspect-[4/5] bg-[#F9F9F9] p-8 overflow-hidden flex items-center justify-center block">
                  <div className="absolute top-6 left-6 bg-[#0A2A5E] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full z-10 shadow-sm">
                    {activeTab.toUpperCase()}
                  </div>
                  <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-xl" />
                </Link>
                <div className="p-8 flex flex-col flex-grow relative">
                   {/* Decorative line */}
                   <div className="w-12 h-1 bg-[#C59B27] rounded-full mb-6"></div>
                   
                   <Link href={`/products/${product.slug}`}>
                     <h3 className="text-2xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4 hover:text-[#C59B27] transition-colors">{product.name}</h3>
                   </Link>
                   <p className="text-brand-primary/70 mb-8 line-clamp-3 text-sm leading-relaxed flex-grow">
                     {product.excerpt}
                   </p>
                   
                   <div className="grid grid-cols-2 gap-3 mt-auto pt-6 border-t border-gray-100">
                     <Link href={`/products/${product.slug}`} className="flex items-center justify-center bg-gray-50 text-brand-primary hover:bg-brand-primary hover:text-white px-4 py-3.5 rounded-xl font-bold transition-colors text-[13px] tracking-wide">
                       DETAILS
                     </Link>
                     <Link href="/contact" className="flex items-center justify-center bg-[#C59B27] text-white hover:bg-[#b08822] px-4 py-3.5 rounded-xl font-bold transition-colors text-[13px] tracking-wide gap-1.5 shadow-[0_4px_14px_rgba(197,155,39,0.3)] hover:shadow-[0_6px_20px_rgba(197,155,39,0.4)]">
                       ENQUIRE <ArrowRight className="w-3.5 h-3.5 -rotate-45" />
                     </Link>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
"""

new_content = content[:p_start] + new_product_card.replace('__CATEGORY__', 'Plywood').strip() + "\n      " + content[p_end:b_start] + new_product_card.replace('__CATEGORY__', 'Blockboard').strip() + "\n      " + content[b_end:]

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(new_content)
print("Replaced!")
