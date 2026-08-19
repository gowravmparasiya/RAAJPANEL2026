# -*- coding: utf-8 -*-
content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()

import re
old_text = 'engineered with modern technology, backed by our robust dealer network.'
new_text = 'Engineered with Modern Technology, backed by our Robust Dealer Network.'

content = content.replace(old_text, new_text)

open('src/components/layout/Footer.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
