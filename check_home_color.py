content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'bg-[#E6CBA3]' in line or 'pine-texture' in line:
        print(f'{i}: {line.strip()}')
