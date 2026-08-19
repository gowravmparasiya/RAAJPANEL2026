content = open('src/data/products.ts', 'r', encoding='utf-8').read()
parts = content.split('slug: "goldclass-bwp-calibrated-plywood",')
if len(parts) == 2:
    new_tail = parts[1].replace('Classic BWP', 'Goldclass BWP')
    new_content = parts[0] + 'slug: "goldclass-bwp-calibrated-plywood",' + new_tail
    open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
    print("SUCCESS")
else:
    print("FAILED TO SPLIT")
