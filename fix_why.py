import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

old_specs = """                   {/* Specifications */}
                   {product.specifications && (
                     <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
                       {product.specifications.slice(0, 4).map((spec, i) => (
                         <div key={i}>
                           <div className="text-[10px] text-brand-primary/60 font-bold tracking-widest uppercase mb-1.5">{spec.label}</div>
                           <div className="text-sm font-semibold text-brand-primary">{spec.value.includes('|') ? spec.value.split('|')[0].trim() : spec.value}</div>
                         </div>
                       ))}
                     </div>
                   )}"""

new_specs_and_why = old_specs + """\n                   {/* Why Choose Us */}
                   {product.whyChooseUs && (
                     <div className="bg-brand-primary/5 rounded-2xl p-6 mb-8">
                       <h4 className="text-xs font-bold tracking-widest text-[#C59B27] uppercase mb-3">Why Choose Us</h4>
                       <p className="text-sm text-brand-primary/80 leading-relaxed whitespace-pre-line">{product.whyChooseUs}</p>
                     </div>
                   )}"""

content = content.replace(old_specs, new_specs_and_why)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("whyChooseUs added!")
