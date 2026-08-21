content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
content = content.replace('href="/products/plywood"', 'href="/products?category=plywood"')
content = content.replace('href="/products/blockboard"', 'href="/products?category=blockboard"')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(content)
