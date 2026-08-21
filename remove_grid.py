import re
content = open('src/app/enquire/page.tsx', 'r', encoding='utf-8').read()

pattern = r'\s*<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">.*?</div>\s*</div>\s*</div>'
replacement = '\n        </div>\n      </div>'

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
open('src/app/enquire/page.tsx', 'w', encoding='utf-8').write(new_content)
print("Removed grid")
