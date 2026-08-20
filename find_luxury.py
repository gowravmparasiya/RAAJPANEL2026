import os
found = False
for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            content = open(path, 'r', encoding='utf-8').read()
            if 'LUXURY' in content:
                print(f'{path} contains LUXURY')
                found = True
if not found:
    print('Not found')
