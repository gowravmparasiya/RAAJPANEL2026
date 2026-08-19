content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('CLASSIC CLASS', 'CLASSIC')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
