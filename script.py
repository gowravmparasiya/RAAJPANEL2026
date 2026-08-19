import re

old_content = open('old_home.tsx', 'r').read()
new_content = open('src/app/HomeClient.tsx', 'r').read()

old_pattern = r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\] aspect-\[9/16\] rounded-sm overflow-hidden shadow-2xl border border-\[\#d1a37a\]\">\s*<img src=\"/pine-texture.jpg\".*?</div>\s*</div>\s*</div>'
old_match = re.search(old_pattern, old_content, re.DOTALL)

if old_match:
    old_block = old_match.group(0)
    new_pattern = r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\] aspect-\[9/16\] rounded-sm overflow-hidden shadow-2xl border border-\[\#d1a37a\]\">\s*<img src=\"/products/10x4-front-page-image\.png\" alt=\"10x4 Blockboard\" className=\"absolute inset-0 w-full h-full object-cover\" />\s*</div>'
    
    cleaned_old_block = old_block.replace('INDIA&apos;S 1ST ', '')
    
    updated_content = re.sub(new_pattern, cleaned_old_block, new_content, flags=re.DOTALL)
    open('src/app/HomeClient.tsx', 'w').write(updated_content)
    print('SUCCESS')
else:
    print('NOT FOUND')
