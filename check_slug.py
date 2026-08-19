content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'GOLDCLASS' in line:
        print(f'{i+1}: {line.strip()}')
