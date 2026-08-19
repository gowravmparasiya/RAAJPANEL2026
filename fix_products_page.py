content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('src="/products/goldclass-blockboard-10x4-mr.png"', 'src="/products/goldclass-blockboard-mr-rotated.jpg"')
open('src/app/products/page.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
