import os, re

for r, _, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            path = os.path.join(r, f)
            with open(path, 'r', encoding='utf-8') as f_in:
                text = f_in.read()
                
            text = re.sub(r'text-\[#(111111|333333|000000)\]', 'text-brand-primary', text)
            text = re.sub(r'text-\[#(4a4a4a|666666|888888)\]', 'text-brand-primary/80', text)
            
            with open(path, 'w', encoding='utf-8') as f_out:
                f_out.write(text)
