import os
import re

src_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\src"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    def replacer(match):
        tag_content = match.group(0)
        new_tag = re.sub(r'\bfont-serif\b', 'font-[family:var(--font-futura)]', tag_content)
        new_tag = re.sub(r'font-\[family:var\(--font-cinzel\)\]', 'font-[family:var(--font-futura)]', new_tag)
        return new_tag

    new_content = re.sub(r'<h[2-6]\b[^>]*>', replacer, content)

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
