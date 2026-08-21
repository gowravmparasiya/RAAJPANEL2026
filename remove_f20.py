import re

content = open('src/data/products.ts', 'r', encoding='utf-8').read()

# Replace in descriptions
content = content.replace(" and complying with the F20 Formaldehyde emission standard", "")
content = content.replace(" and complying with the F20 Formaldehyde standard", "")

# Remove from whyChooseUs
content = re.sub(r'F20 Formaldehyde standard compliance for healthy indoor air quality\.\n\s*', '', content)
content = re.sub(r'F20 Formaldehyde standard compliance for healthy indoor environments\.\n\s*', '', content)

# Remove from specifications (just in case they want all F20 mentions gone)
content = re.sub(r'\s*\{\s*label:\s*"Formaldehyde Standard",\s*value:\s*"F20"\s*\},', '', content)

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print("Removed F20 Formaldehyde references")
