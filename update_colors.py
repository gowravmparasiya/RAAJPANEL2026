import os, re

for r, _, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            path = os.path.join(r, f)
            with open(path, 'r', encoding='utf-8') as f_in:
                text = f_in.read()
                
            text = re.sub(r'\btext-black\b', 'text-brand-primary', text)
            text = re.sub(r'\btext-gray-[789]00\b', 'text-brand-primary', text)
            text = re.sub(r'\btext-gray-[56]00\b', 'text-brand-primary/80', text)
            text = re.sub(r'\btext-gray-[34]00\b', 'text-brand-primary/60', text)
            
            with open(path, 'w', encoding='utf-8') as f_out:
                f_out.write(text)
