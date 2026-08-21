content = open('src/components/layout/Navbar.tsx', 'r', encoding='utf-8').read()

import re

# Remove the subDropdown array entirely for Plywood and Blockboard
pattern = r'subDropdown:\s*\[\s*\{.*?\}\s*\]'
content = re.sub(pattern, '', content, flags=re.DOTALL)

open('src/components/layout/Navbar.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
