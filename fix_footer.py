import re
content = open("src/components/layout/Footer.tsx", "r", encoding="utf-8").read()

pattern = r'<li><Link href="/enquire" className={`relative pb-1.+?Enquire</Link></li>'
new_content = re.sub(pattern, '', content)

open("src/components/layout/Footer.tsx", "w", encoding="utf-8").write(new_content)
print("Updated Footer.tsx")
