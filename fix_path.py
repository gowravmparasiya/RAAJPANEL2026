content = open('src/data/products.ts', 'r').read()
updated_content = content.replace('heroImage: \"/classic_blockboard_1787073089115.jpg\",', 'heroImage: \"/products/classic_blockboard_1787073089115.jpg\",')
open('src/data/products.ts', 'w').write(updated_content)
