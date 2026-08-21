content = open('src/data/products.ts', 'r', encoding='utf-8').read()

content = content.replace('heroImage: "/products/classic-plywood-mr.jpg"', 'heroImage: "/products/classic-plywood-mr.png"')
content = content.replace('heroImage: "/products/classic-plywood-bwp.jpg"', 'heroImage: "/products/classic-plywood-bwp.png"')
content = content.replace('heroImage: "/products/goldclass_bwp_plywood_rotated.jpg"', 'heroImage: "/products/goldclass-plywood-bwp.png"')
# goldclass-blockboard-bwp-rotated.jpg stays as is (missing)
content = content.replace('heroImage: "/products/goldclass-blockboard-mr-rotated.jpg"', 'heroImage: "/products/goldclass-blockboard-mr-rotated.png"')
content = content.replace('heroImage: "/products/classic_blockboard_rotated_new.jpg"', 'heroImage: "/products/classic-blockboard-mr.png"')

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print("Updated image paths")
