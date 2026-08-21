import re

content = open('src/app/why-raajpanel/page.tsx', 'r', encoding='utf-8').read()

# Remove import
content = content.replace('import ManufacturingJourney from "@/components/ui/ManufacturingJourney";\n', '')

# Remove component usage
content = content.replace('<ManufacturingJourney />\n', '')

open('src/app/why-raajpanel/page.tsx', 'w', encoding='utf-8').write(content)
print("Removed ManufacturingJourney from Why Raajpanel page")
