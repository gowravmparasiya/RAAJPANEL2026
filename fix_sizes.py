import json
import re

content = open('src/data/products.ts', 'r', encoding='utf-8').read()

# For Plywood products: replace whatever Size string they have with "8x4 / 7x4 feet"
# For Blockboard products: replace whatever Size string they have with "8x4 / 7x4 feet (sizes available up to 10x4)"

def update_sizes(content):
    # Split content by 'name: '
    parts = content.split('name: "')
    out = [parts[0]]
    for p in parts[1:]:
        if 'Plywood' in p.split('"')[0]:
            # Replace size value
            p = re.sub(r'{\s*label:\s*"Size",\s*value:\s*".*?"\s*}', '{ label: "Size", value: "8x4 / 7x4 feet" }', p)
        elif 'Blockboard' in p.split('"')[0]:
            # Replace size value
            p = re.sub(r'{\s*label:\s*"Size",\s*value:\s*".*?"\s*}', '{ label: "Size", value: "8x4 / 7x4 feet (sizes available up to 10x4)" }', p)
        out.append(p)
    return 'name: "'.join(out)

new_content = update_sizes(content)
open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
print("Updated sizes")
