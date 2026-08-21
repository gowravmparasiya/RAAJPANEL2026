import re

content = open('src/app/contact/page.tsx', 'r', encoding='utf-8').read()

content = re.sub(r'\+91 94492 57878', '9449 25 7878', content)
content = re.sub(r'\+91 90082 98278', '9008 29 8278', content)
content = re.sub(r'\+91 98980 27878', '9898 02 7878', content)

open('src/app/contact/page.tsx', 'w', encoding='utf-8').write(content)

content_footer = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()

content_footer = re.sub(r'\+91 94492 57878', '9449 25 7878', content_footer)
content_footer = re.sub(r'\+91 90082 98278', '9008 29 8278', content_footer)
content_footer = re.sub(r'\+91 98980 27878', '9898 02 7878', content_footer)

open('src/components/layout/Footer.tsx', 'w', encoding='utf-8').write(content_footer)

print("Updated phones")
