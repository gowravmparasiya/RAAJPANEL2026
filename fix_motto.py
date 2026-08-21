import re
content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()

pattern = r'className="absolute -bottom-16 right-0 lg:-bottom-12 lg:-right-8 bg-white p-8 rounded-3xl shadow-xl'
replacement = 'className="absolute -top-16 right-0 lg:-top-12 lg:-right-8 bg-white p-8 rounded-3xl shadow-xl'

new_content = re.sub(pattern, replacement, content)
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
print("Updated HomeClient.tsx")
