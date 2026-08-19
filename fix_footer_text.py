# -*- coding: utf-8 -*-
content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()

import re
pattern = r'<p className="text-white/80 text-\[15px\] leading-\[1\.8\] font-sans font-normal mb-8 max-w-sm">.*?</p>'
replacement = '<p className="text-white/80 text-[15px] leading-[1.8] font-sans font-normal text-left mb-8 max-w-sm">\n            Redefining quality with 100% Zero-Gap Calibrated Blockboard and Premium Calibrated Plywood — engineered with modern technology, backed by our robust dealer network.\n          </p>'

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

open('src/components/layout/Footer.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
