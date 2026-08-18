import os
import re

def update_file(filepath, replacements):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for old, new in replacements:
        content = re.sub(old, new, content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

# 1. HomeClient.tsx
update_file(r'c:\Users\Hi\Documents\antigravity\epic-planck\src\app\HomeClient.tsx', [
    (r'\s*<div className="flex items-center gap-1 col-span-2 justify-center mt-1"><span className="text-\[#ed145b\]">🛡</span> GLUE LINE PROTECTION</div>', '')
])

# 2. products.ts
update_file(r'c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts', [
    (r'\{\s*iconName:\s*"Shield",\s*title:\s*"GLUE LINE",\s*subtitle:\s*"PROTECTION"\s*\},\n?\s*', ''),
    (r',\s*and have glue line protection,\s*and', ', and have'),
    (r'• These products offer glue-line protection and all-season prod[a-z]*\.?\\n?', ''),
    (r'• These products offer glue-line protection and all-season protection\\n?', ''),
    (r'• These products offer glue-line protection and all-season protection\n?', '')
])

# 3. blog/[slug]/page.tsx
update_file(r'c:\Users\Hi\Documents\antigravity\epic-planck\src\app\blog\[slug]\page.tsx', [
    (r'and glue line during manufacturing', 'during manufacturing'),
    (r',\s*glue-line protection', ''),
    (r'with a proven glue line', 'with proven durability'),
    (r' and glue-line protection', '')
])

# 4. products/page.tsx
update_file(r'c:\Users\Hi\Documents\antigravity\epic-planck\src\app\products\page.tsx', [
    (r'\s*"Glue-line protection",', '')
])

print("Glue line mentions removed.")
