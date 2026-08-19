content = open('src/data/products.ts', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'GOLDCLASS' in line:
        print(f'{i+1}: {line.strip()}')
