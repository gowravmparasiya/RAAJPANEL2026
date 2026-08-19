content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for j in range(270, 285):
    print(f'{j}: {lines[j].strip()}')
