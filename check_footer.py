content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(50, 75):
    print(f'{i+1}: {lines[i]}')
