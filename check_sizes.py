content = open('src/data/products.ts', 'r', encoding='utf-8').read()
for line in content.split('\n'):
    if 'label: "Size"' in line:
        print(line.strip())
