import os
for root, _, files in os.walk('src/app'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            content = open(path, 'r', encoding='utf-8').read()
            if '+91 94492 57878' in content:
                print(path)
