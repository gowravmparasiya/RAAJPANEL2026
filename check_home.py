content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if 'CLASSIC CLASS' in line:
        print(f'{i-2}: {lines[i-2].strip()}')
        print(f'{i-1}: {lines[i-1].strip()}')
        print(f'{i}: {line.strip()}')
        print(f'{i+1}: {lines[i+1].strip()}')
        print(f'{i+2}: {lines[i+2].strip()}')
