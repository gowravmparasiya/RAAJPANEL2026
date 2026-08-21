import re

content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()

if 'import ManufacturingJourney' not in content:
    content = content.replace('import Link from "next/link";', 'import Link from "next/link";\nimport ManufacturingJourney from "@/components/ui/ManufacturingJourney";')

target = "{/* 5. The Journey of Quality */}"

if "<ManufacturingJourney />" not in content:
    content = content.replace(target, target + "\n      <ManufacturingJourney />\n")
    open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(content)
    print("Injected ManufacturingJourney into HomeClient")
else:
    print("Already injected")
