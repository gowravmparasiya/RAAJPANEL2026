content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'relative z-10 w-full max-w-[420px] mx-auto aspect-[1/2]' in line or 'relative z-10 w-full max-w-[480px] mx-auto aspect-[1/2]' in line or 'aspect-[1/2]' in line:
        for j in range(i-5, i+10):
            print(f'{j}: {lines[j].strip()}')
