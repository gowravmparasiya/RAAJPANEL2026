content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i in range(285, 295):
    print(f'{i+1}: {lines[i]}')
