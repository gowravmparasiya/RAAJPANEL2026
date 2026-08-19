content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()
for i, line in enumerate(content.split('\n')):
    if 'CLASS' in line.upper():
        print(f'{i+1}: {line.strip()}')
