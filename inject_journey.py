import re

content = open('src/app/why-raajpanel/page.tsx', 'r', encoding='utf-8').read()

if 'import ManufacturingJourney' not in content:
    content = content.replace('import { FacilityCollage } from "@/components/ui/FacilityCollage";', 'import { FacilityCollage } from "@/components/ui/FacilityCollage";\nimport ManufacturingJourney from "@/components/ui/ManufacturingJourney";')

target = "{/* 7. Gallery Section */}"

if target in content and "<ManufacturingJourney />" not in content:
    content = content.replace(target, "<ManufacturingJourney />\n\n        " + target)
    open('src/app/why-raajpanel/page.tsx', 'w', encoding='utf-8').write(content)
    print("Injected ManufacturingJourney")
else:
    print("Could not find target or already injected")
