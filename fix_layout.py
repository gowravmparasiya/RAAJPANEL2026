import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# We need to replace the entire <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-32"> block for both Plywood and Blockboard.
# But also we need to import Check from lucide-react if it's missing.

if "import { ArrowRight }" in content and "Check" not in content:
    content = content.replace("import { ArrowRight } from \"lucide-react\";", "import { ArrowRight, Check } from \"lucide-react\";")

list_layout = """<div className="flex flex-col gap-12 mb-32">
          {productsData.filter(p => p.category === 'CATEGORY_PLACEHOLDER' && p.name.toLowerCase().includes(TAB_PLACEHOLDER)).map((product, idx) => (
             <motion.div 
               key={product.slug}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col lg:flex-row group"
             >
                {/* Image Section */}
                <Link href={`/products/${product.slug}`} className="relative w-full lg:w-2/5 xl:w-1/3 bg-[#F9F9F9] p-8 overflow-hidden flex items-center justify-center min-h-[300px] lg:min-h-full">
                  <div className="absolute top-6 left-6 bg-[#0A2A5E] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full z-10 shadow-sm">
                    {TAB_PLACEHOLDER.toUpperCase()}
                  </div>
                  <img src={product.heroImage} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 drop-shadow-xl max-h-[400px]" />
                </Link>
                
                {/* Content Section */}
                <div className="p-8 lg:p-10 flex flex-col flex-grow w-full lg:w-3/5 xl:w-2/3">
                   {/* Decorative line */}
                   <div className="w-12 h-1 bg-[#C59B27] rounded-full mb-6"></div>
                   
                   <Link href={`/products/${product.slug}`}>
                     <h3 className="text-2xl md:text-3xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-4 hover:text-[#C59B27] transition-colors">{product.name}</h3>
                   </Link>
                   <p className="text-brand-primary/70 mb-8 text-sm md:text-base leading-relaxed flex-grow">
                     {product.excerpt}
                   </p>

                   {/* Features */}
                   {product.features && (
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                       {product.features.slice(0, 3).map((feature, i) => (
                         <div key={i} className="flex items-start gap-2.5">
                           <Check className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                           <span className="text-xs font-bold text-brand-primary/80 uppercase tracking-wider leading-snug">{feature.title} <br className="hidden md:block"/>{feature.subtitle || ''}</span>
                         </div>
                       ))}
                     </div>
                   )}
                   
                   {/* Specifications */}
                   {product.specifications && (
                     <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
                       {product.specifications.slice(0, 4).map((spec, i) => (
                         <div key={i}>
                           <div className="text-[10px] text-brand-primary/60 font-bold tracking-widest uppercase mb-1.5">{spec.label}</div>
                           <div className="text-sm font-semibold text-brand-primary">{spec.value.includes('|') ? spec.value.split('|')[0].trim() : spec.value}</div>
                         </div>
                       ))}
                     </div>
                   )}

                   <div className="flex flex-wrap gap-4 mt-auto border-t border-gray-100 pt-8">
                     <Link href={`/products/${product.slug}`} className="flex items-center justify-center bg-gray-50 text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide">
                       VIEW FULL DETAILS
                     </Link>
                     <Link href="/contact" className="flex items-center justify-center bg-[#C59B27] text-white hover:bg-[#b08822] px-8 py-3.5 rounded-xl font-bold transition-colors text-sm tracking-wide gap-2 shadow-[0_4px_14px_rgba(197,155,39,0.3)] hover:shadow-[0_6px_20px_rgba(197,155,39,0.4)]">
                       ENQUIRE NOW <ArrowRight className="w-4 h-4 -rotate-45" />
                     </Link>
                   </div>
                </div>
             </motion.div>
          ))}
        </div>"""

# Replace Plywood grid
plywood_pattern = r'<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-32">[\s\S]*?\{productsData\.filter\(p => p\.category === \'Plywood\'[\s\S]*?<\/div>[\s\S]*?<\/div>[\s\S]*?<\/motion\.div>[\s\S]*?\)\)}[\s\S]*?<\/div>'
plywood_list = list_layout.replace('CATEGORY_PLACEHOLDER', 'Plywood').replace('TAB_PLACEHOLDER', 'plywoodTab')
content = re.sub(plywood_pattern, plywood_list, content, count=1)

# Replace Blockboard grid
blockboard_pattern = r'<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-32">[\s\S]*?\{productsData\.filter\(p => p\.category === \'Blockboard\'[\s\S]*?<\/div>[\s\S]*?<\/div>[\s\S]*?<\/motion\.div>[\s\S]*?\)\)}[\s\S]*?<\/div>'
blockboard_list = list_layout.replace('CATEGORY_PLACEHOLDER', 'Blockboard').replace('TAB_PLACEHOLDER', 'blockboardTab')
content = re.sub(blockboard_pattern, blockboard_list, content, count=1)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated successfully")
