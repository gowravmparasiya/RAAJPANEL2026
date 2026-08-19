content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'max-w-[420px]' in line or 'max-w-[480px]' in line:
        for j in range(i-2, i+5):
            print(f'{j}: {lines[j]}')
