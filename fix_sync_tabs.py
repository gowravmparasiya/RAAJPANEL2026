content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

import re

# 1. Replace the two individual states with one unified state
content = re.sub(
    r"const \[plywoodTab, setPlywoodTab\] = useState\<'classic' \| 'goldclass'\>\('.*?'\);\s*const \[blockboardTab, setBlockboardTab\] = useState\<'goldclass' \| 'classic'\>\('.*?'\);",
    "const [activeTab, setActiveTab] = useState<'classic' | 'goldclass'>('classic');",
    content
)

# 2. Replace all instances of plywoodTab and setPlywoodTab
content = content.replace('plywoodTab', 'activeTab')
content = content.replace('setPlywoodTab', 'setActiveTab')

# 3. Replace all instances of blockboardTab and setBlockboardTab
content = content.replace('blockboardTab', 'activeTab')
content = content.replace('setBlockboardTab', 'setActiveTab')

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
