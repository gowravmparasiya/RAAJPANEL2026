import os
import re

src_dir = 'src'
public_dir = 'public'

public_files = set()
for root, dirs, files in os.walk(public_dir):
    for f in files:
        rel_path = os.path.relpath(os.path.join(root, f), public_dir).replace('\\', '/')
        public_files.add('/' + rel_path)

references = set()
pattern = re.compile(r'\"(/[a-zA-Z0-9_\-\./]+?\.(?:png|jpg|jpeg|svg|pdf))\"', re.IGNORECASE)

for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(('.tsx', '.ts', '.js', '.jsx', '.css')):
            with open(os.path.join(root, f), 'r', encoding='utf-8', errors='ignore') as file:
                content = file.read()
                matches = pattern.findall(content)
                for match in matches:
                    references.add(match)

missing = []
for ref in references:
    if ref not in public_files:
        missing.append(ref)

unused = []
for pf in public_files:
    if pf not in references:
        unused.append(pf)

print('--- MISSING IMAGES ---')
for m in sorted(missing): print(m)

print('\n--- UNUSED IMAGES ---')
for u in sorted(unused): print(u)
