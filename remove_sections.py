import re

content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()

start_6 = content.find('{/* 6. Where It Lives (Applications) */}')
start_7 = content.find('{/* 7. Why Choose Us */}')
start_8 = content.find('{/* 8. Insights on material & design. */}')

if start_6 != -1 and start_7 != -1 and start_8 != -1:
    new_content = content[:start_6] + content[start_7:start_8] + "\n    </>\n  );\n}\n"
    open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
    print("Removed Applications and Blogs sections")
else:
    print("Could not find sections!")
