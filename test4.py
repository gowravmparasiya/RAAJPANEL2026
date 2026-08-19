import codecs
import re
content = codecs.open('old_home_real.tsx', 'r', 'utf-16').read()
match = re.search(r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\].*?</div>\s*</div>\s*</div>', content, re.DOTALL)
if match:
    old_block = match.group(0)
    cleaned_old_block = old_block.replace('INDIA&apos;S 1ST ', '')
    new_content = codecs.open('src/app/HomeClient.tsx', 'r', 'utf-8').read()
    new_pattern = r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\] aspect-\[9/16\] rounded-sm overflow-hidden shadow-2xl border border-\[\#d1a37a\]\">\s*<img src=\"/products/10x4-front-page-image\.png\" alt=\"10x4 Blockboard\" className=\"absolute inset-0 w-full h-full object-cover\" />\s*</div>'
    updated_content = re.sub(new_pattern, cleaned_old_block, new_content, flags=re.DOTALL)
    codecs.open('src/app/HomeClient.tsx', 'w', 'utf-8').write(updated_content)
    print('SUCCESS')
else:
    print('NOT FOUND')
