content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
for match in re.finditer(r'name: "(.*?)".*?specifications: \[(.*?)\]', content, re.DOTALL):
    name = match.group(1)
    specs = match.group(2)
    has_size = "Size" in specs
    print(f"{name} -> Has Size: {has_size}")
