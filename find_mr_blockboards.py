content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
slugs = re.findall(r'slug: "(.*?)",', content)
for s in slugs:
    if 'mr' in s.lower() and 'blockboard' in s.lower():
        print(s)
