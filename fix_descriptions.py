import re
content = open('src/data/products.ts', 'r', encoding='utf-8').read()

# Replace weird encoding artifacts in descriptions
content = re.sub(r'2440mm.*?1220mm\s*\(8.*?4\)', '8x4 / 7x4 feet', content)
content = re.sub(r'10.*?4\s*format\s*\(3048mm.*?1220mm\)', '10x4 / 8x4 / 7x4 feet format', content)

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print("Updated descriptions")
