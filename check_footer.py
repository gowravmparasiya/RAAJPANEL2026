content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(45, 75):
    print(f'{i}: {lines[i]}')
