import re

content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()

content = content.replace("India&apos;s Finest Calibrated Plywood for Flawless Interiors.", "Precision-Calibrated Plywood for Modern Interiors.")

open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(content)
print("Updated tagline in HomeClient")
