content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(70, 200):
    print(f'{i}: {lines[i]}')
