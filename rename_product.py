import os
import re

src_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\src"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    
    # Replace 'Gold Class BWP Calibrated Plywood' and 'Goldclass BWP Calibrated Plywood'
    # but be careful not to replace the slug 'goldclass-bwp-calibrated-plywood'
    
    # We will do case-sensitive replace for the variations in text
    content = content.replace("Gold Class BWP Calibrated Plywood", "Gold Class BWP Grade Calibrated Plywood")
    content = content.replace("Goldclass BWP Calibrated Plywood", "Gold Class BWP Grade Calibrated Plywood")
    
    # Also handle lowercase variations if they aren't part of a slug (slug uses hyphens)
    content = content.replace("Gold class BWP Calibrated Plywood", "Gold Class BWP Grade Calibrated Plywood")
    content = content.replace("goldclass BWP Calibrated Plywood", "Gold Class BWP Grade Calibrated Plywood")
    
    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
