import re
content = open('old_home.tsx', 'r').read()
match = re.search(r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\].*?</div>\s*</div>\s*</div>', content, re.DOTALL)
if match:
    print(match.group(0)[:500])
else:
    print('Pattern not found')
