content = open('src/app/contact/page.tsx', 'r', encoding='utf-8').read()
lines = content.split('\n')
for i, line in enumerate(lines):
    if '+91 94492 57878' in line:
        for j in range(max(0, i-10), min(len(lines), i+15)):
            print(f'{j+1}: {lines[j]}')
        break
