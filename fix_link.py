content = open('src/app/blog/page.tsx', 'r', encoding='utf-8').read()
content = content.replace('</Link>', '</div>')
open('src/app/blog/page.tsx', 'w', encoding='utf-8').write(content)
print("Fixed </Link>")
