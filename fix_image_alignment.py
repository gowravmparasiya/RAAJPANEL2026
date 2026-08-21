import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Change max-h-[400px] to max-h-[600px]
content = content.replace("max-h-[400px]", "max-h-[600px]")

# Change items-center to items-start with some top padding
# We will replace "p-8 overflow-hidden flex items-center justify-center" with "p-8 pt-20 overflow-hidden flex items-start justify-center"
content = content.replace("p-8 overflow-hidden flex items-center justify-center", "p-8 pt-20 overflow-hidden flex items-start justify-center")

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated image alignment in Products page")
