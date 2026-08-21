import os

files_to_update = [
    'src/app/HomeClient.tsx',
    'src/app/products/[slug]/page.tsx',
    'src/components/ui/StickyDeck.tsx',
    'src/data/blog.ts',
    'src/data/products.ts'
]

for file_path in files_to_update:
    content = open(file_path, 'r', encoding='utf-8').read()
    new_content = content.replace("Goldclass", "GOLDCLASS")
    if content != new_content:
        open(file_path, 'w', encoding='utf-8').write(new_content)
        print(f"Updated {file_path}")

