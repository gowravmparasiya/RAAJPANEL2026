content = open('src/data/products.ts', 'r', encoding='utf-8').read()
updated_content = content.replace('heroImage: \"/products/classic_blockboard_1787073089115.jpg\",', 'heroImage: \"/products/classic_blockboard_rotated_new.jpg\",')
open('src/data/products.ts', 'w', encoding='utf-8').write(updated_content)
