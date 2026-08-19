content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('trusted by builders and interior professionals across India', 'trusted by dealers across India')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
print('HomeClient updated')
