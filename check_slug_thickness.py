content = open('src/data/products.ts', 'r', encoding='utf-8').read()
import re
matches = re.finditer(r'slug:\s*"(.*?)",', content)
for m in matches:
    slug = m.group(1)
    # Find the next 'Thickness'
    idx = content.find('Thickness', m.end())
    if idx != -1:
        end_line = content.find('\n', idx)
        print(f"Slug: {slug} -> {content[idx:end_line]}")
