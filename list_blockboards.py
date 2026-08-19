content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
slugs = re.findall(r'slug: "(.*?)",\s+category: "(.*?)",\s+name: "(.*?)",', content)
for s in slugs:
    if 'block' in s[1].lower():
        print(s)
