content = open('src/data/products.ts', 'r', encoding='utf-8').read()

# Replace the excerpt/description start for both Blockboards
content = content.replace("RAAJPANEL's Goldclass Zero-Gap Calibrated Blockboard (BWP Grade) is India's 1st", "We take pride in manufacturing India's First")
content = content.replace("RAAJPANEL's Goldclass Zero-Gap Calibrated Blockboard is India's 1st", "We take pride in manufacturing India's First")

open('src/data/products.ts', 'w', encoding='utf-8').write(content)
print('products.ts updated for India first')
