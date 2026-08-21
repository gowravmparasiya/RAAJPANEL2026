content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

content = content.replace("{(activeCategory === 'all' || activeCategory === 'Plywood') && (\n        {/* 2. Product 01: Plywood */}\n      <section", "{/* 2. Product 01: Plywood */}\n        {(activeCategory === 'all' || activeCategory === 'Plywood') && (\n      <section")

content = content.replace("{(activeCategory === 'all' || activeCategory === 'Blockboard') && (\n        {/* 3. Product 02: Blockboard */}\n      <section", "{/* 3. Product 02: Blockboard */}\n        {(activeCategory === 'all' || activeCategory === 'Blockboard') && (\n      <section")

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Fixed syntax")
