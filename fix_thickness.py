content = open('src/data/products.ts', 'r', encoding='utf-8').read()
new_content = content.replace('      { label: "Thickness", value: "18mm" },', '      { label: "Thickness", value: "REPLACEME" },')
open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
