content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
for match in re.finditer(r'name: "(.*?)"(.*?)(specifications: \[.*?\])', content, re.DOTALL):
    name = match.group(1)
    specs = match.group(3)
    size_match = re.search(r'{ label: "Size".*?}', specs)
    size = size_match.group(0) if size_match else "No size found"
    print(f"{name}: {size}")
