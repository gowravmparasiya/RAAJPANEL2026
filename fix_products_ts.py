content = open('src/data/products.ts', 'r', encoding='utf-8').read()
new_content = content.replace('Gold Class', 'Goldclass')
new_content = new_content.replace('GOLD CLASS', 'GOLDCLASS')
new_content = new_content.replace('Block Board', 'Blockboard')
new_content = new_content.replace('Block board', 'Blockboard')
new_content = new_content.replace('BLOCK BOARD', 'BLOCKBOARD')

import re
# We need to change 18mm to 19mm ONLY for BWP items.
# Let's find classic-bwp-grade-calibrated-plywood block.
idx = new_content.find('classic-bwp-grade-calibrated-plywood')
if idx != -1:
    idx_thick = new_content.find('{ label: "Thickness", value: "18mm" }', idx)
    if idx_thick != -1:
        new_content = new_content[:idx_thick] + '{ label: "Thickness", value: "19mm" }' + new_content[idx_thick+37:]

open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
print("SUCCESS")
