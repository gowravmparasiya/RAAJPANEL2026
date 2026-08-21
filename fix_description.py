import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Replace product.excerpt with product.description mapping
old_excerpt = """                   <p className="text-brand-primary/70 mb-8 text-sm md:text-base leading-relaxed flex-grow">
                     {product.excerpt}
                   </p>"""

new_description = """                   <div className="flex flex-col gap-3 mb-8 flex-grow">
                     {product.description.map((paragraph, i) => (
                       <p key={i} className="text-brand-primary/75 text-sm md:text-base leading-relaxed">
                         {paragraph}
                       </p>
                     ))}
                   </div>"""

content = content.replace(old_excerpt, new_description)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Description added!")
