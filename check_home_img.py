content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'goldclass-blockboard-10x4-uploaded.png' in line:
        for j in range(i-5, i+5):
            print(f'{j}: {lines[j].strip()}')
