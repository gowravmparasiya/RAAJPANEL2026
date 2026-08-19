content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(170, 190):
    print(f'{i}: {lines[i]}')
