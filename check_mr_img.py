content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
slugs = re.findall(r'slug: "100-zero-gap-mr-grade",.*?heroImage: "(.*?)",', content, re.DOTALL)
print(slugs)
