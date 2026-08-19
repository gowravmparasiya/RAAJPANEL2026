content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(80, 100):
    print(f'{i}: {lines[i]}')
for i in range(150, 170):
    print(f'{i}: {lines[i]}')
