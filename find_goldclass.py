import os
for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            content = open(path, 'r', encoding='utf-8').read()
            if 'GOLDCLASS' in content:
                print(path)
