content = open('src/data/products.ts', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(120, 140):
    print(f'{i}: {lines[i]}')
