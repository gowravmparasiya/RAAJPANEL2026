content = open('src/data/products.ts', 'r', encoding='utf-8').read()
parts = content.split('slug: "100-zero-gap-mr-grade",')
if len(parts) == 2:
    new_tail = parts[1].replace('heroImage: "/products/goldclass-blockboard-10x4-mr.png",', 'heroImage: "/products/goldclass-blockboard-10x4-mr-new.jpg",', 1)
    new_content = parts[0] + 'slug: "100-zero-gap-mr-grade",' + new_tail
    open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
    print("SUCCESS")
else:
    print("FAILED TO SPLIT")
