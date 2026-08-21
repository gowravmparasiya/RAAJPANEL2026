content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()

content = content.replace("{product.category === 'Plywood' ? 'CLASSIC' : 'Goldclass'}", "{product.name.includes('Goldclass') ? 'GOLDCLASS' : 'CLASSIC'}")

open('src/app/products/[slug]/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
