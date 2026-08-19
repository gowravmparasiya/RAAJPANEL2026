content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('\n        </div>\n\n        {/* Scroll Indicator */}', '\n\n        {/* Scroll Indicator */}')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
