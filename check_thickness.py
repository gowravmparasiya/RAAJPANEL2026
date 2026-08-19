content = open('src/data/products.ts', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if '18mm' in line or '18 mm' in line or 'Thickness' in line or 'thickness' in line:
        print(f'{i}: {line.strip()}')
