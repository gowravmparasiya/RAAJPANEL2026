content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
for line in content.split('\n'):
    if 'home-hero-blockboard' in line:
        print(line.strip())
