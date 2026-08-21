content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
content = content.replace("useState<'goldclass' | 'classic'>('goldclass');", "useState<'classic' | 'goldclass'>('classic');")
open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
