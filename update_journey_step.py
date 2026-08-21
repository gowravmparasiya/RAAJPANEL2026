import re

content = open('src/components/ui/ManufacturingJourney.tsx', 'r', encoding='utf-8').read()

old_desc = 'desc: "Cross-banded assembly using E1-grade resins, completely eliminating internal core gaps and overlaps."'
new_desc = 'desc: "Automated core composing technology ensures precise veneer alignment and consistent joints, followed by controlled layering and bonding for uniform panel construction."'

content = content.replace(old_desc, new_desc)

open('src/components/ui/ManufacturingJourney.tsx', 'w', encoding='utf-8').write(content)
print("Updated Layering & Bonding description")
