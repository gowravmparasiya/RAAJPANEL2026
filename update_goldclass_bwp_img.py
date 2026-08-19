content = open('src/data/products.ts', 'r', encoding='utf-8').read()
parts = content.split('slug: "100-zero-gap-bwp-grade",')
if len(parts) == 2:
    import re
    # We want to replace the FIRST occurrence of heroImage after the slug
    new_tail = re.sub(r'heroImage: ".*?",', 'heroImage: "/products/goldclass-blockboard-bwp-rotated.jpg",', parts[1], count=1)
    new_content = parts[0] + 'slug: "100-zero-gap-bwp-grade",' + new_tail
    open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
    print("SUCCESS")
else:
    print("FAILED TO SPLIT")
