content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
start = -1
for i, line in enumerate(lines):
    if 'Hero Graphic' in line or 'Right Image Section' in line:
        start = i
        break
for i in range(max(0, start - 5), min(len(lines), start + 20)):
    print(f'{i+1}: {lines[i]}')
