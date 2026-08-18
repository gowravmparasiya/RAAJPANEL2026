import os, re

for r, _, files in os.walk('src/app/blog'):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            path = os.path.join(r, f)
            with open(path, 'r', encoding='utf-8') as f_in:
                text = f_in.read()
            
            # Replace tags: ["..."] with tags: []
            new_text = re.sub(r'tags:\s*\[.*?\]', 'tags: []', text, flags=re.DOTALL)
            
            if new_text != text:
                with open(path, 'w', encoding='utf-8') as f_out:
                    f_out.write(new_text)
                print(f"Updated {path}")
