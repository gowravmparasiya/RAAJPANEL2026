content = open('src/data/products.ts', 'r', encoding='utf-8').read()

content = content.replace('heroImage: "/products/goldclass-blockboard-bwp-rotated.jpg"', 'heroImage: "/products/goldclass-blockboard-bwp.png"')
content = content.replace('heroImage: "/products/goldclass-blockboard-mr-rotated.png"', 'heroImage: "/products/goldclass-blockboard-mr.png"')

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print("Updated new image paths")
