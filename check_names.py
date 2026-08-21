content = open('src/data/products.ts', 'r', encoding='utf-8').read()
products = []
import re
for match in re.finditer(r'name: "(.*?)"', content):
    products.append(match.group(1))
print("\n".join(products))
