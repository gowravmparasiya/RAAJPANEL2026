import re

content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
content = content.replace('import ManufacturingJourney from "@/components/ui/ManufacturingJourney";\n', '')
content = content.replace('      <ManufacturingJourney />\n', '')

open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(content)
print("Removed ManufacturingJourney from HomeClient")
