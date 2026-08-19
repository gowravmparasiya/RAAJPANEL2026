content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(50, 65):
    print(f'{i}: {lines[i]}')
