content = open('src/data/products.ts', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(112, 117):
    print(f'{i}: {lines[i]}')
