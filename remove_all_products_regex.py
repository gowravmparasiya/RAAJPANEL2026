import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Use regex to find and remove the ALL PRODUCTS button
pattern = r'<button\s+onClick=\{\(\) => \{ setActiveCategory\(\'all\'\); window\.history\.replaceState\(\{\}, \'\', \'/products\'\); \}\}\s+className=\{`flex-1.*?ALL PRODUCTS\s+</button>'
content = re.sub(pattern, '', content, flags=re.DOTALL)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Removed ALL PRODUCTS button with regex")
