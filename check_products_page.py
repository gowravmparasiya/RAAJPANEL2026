content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'Zero-Gap Calibrated Blockboard' in line or '10x4' in line:
        for j in range(i-5, i+5):
            print(f'{j}: {lines[j].strip()}')
