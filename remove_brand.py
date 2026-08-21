import re

content = open('src/data/products.ts', 'r', encoding='utf-8').read()

# Remove RAAJPANEL's from the start of the excerpt strings
content = content.replace('excerpt: "RAAJPANEL\'s ', 'excerpt: "')

# Remove RAAJPANEL's from the start of the description array strings
content = content.replace('      "RAAJPANEL\'s ', '      "')

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print("Removed RAAJPANEL's from descriptions and excerpts")
