content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
content = content.replace(')}</div>', ')}')
open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
