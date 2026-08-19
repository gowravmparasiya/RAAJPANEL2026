content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'Blockboard Graphic' in line:
        for j in range(i, i+50):
            print(f'{j}: {lines[j]}')
