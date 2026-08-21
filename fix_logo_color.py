import re

content = open('src/components/layout/PageTransition.tsx', 'r', encoding='utf-8').read()
content = content.replace('className="h-16 w-auto object-contain brightness-0 invert drop-shadow-lg"', 'className="h-16 w-auto object-contain drop-shadow-lg"')
open('src/components/layout/PageTransition.tsx', 'w', encoding='utf-8').write(content)
print("Removed brightness-0 invert")
