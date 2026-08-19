import os

src_dir = 'src'
for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.tsx', '.ts', '.js', '.jsx', '.css')):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            
            if 'Classic Class' in content or 'CLASSIC CLASS' in content:
                new_content = content.replace('Classic Class', 'Classic').replace('CLASSIC CLASS', 'CLASSIC')
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content)
                print(f"Updated {filepath}")
