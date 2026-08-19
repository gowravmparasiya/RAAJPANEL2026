content = open('src/data/products.ts', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(115, 130):
    print(f'{i}: {lines[i]}')
