import re

content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()

# Replace the flex row with slashes to a flex col
pattern = r'<div className="flex flex-wrap items-center gap-x-2 gap-y-1">\s*<a href="tel:\+919449257878".*?>9449 25 7878</a>\s*<span.*?>/</span>\s*<a href="tel:\+919008298278".*?>9008 29 8278</a>\s*<span.*?>/</span>\s*<a href="tel:\+919898027878".*?>9898 02 7878</a>\s*</div>'

new_block = """<div className="flex flex-col gap-1">
                  <a href="tel:+919449257878" className="hover:text-white transition-colors block">9449 25 7878</a>
                  <a href="tel:+919008298278" className="hover:text-white transition-colors block">9008 29 8278</a>
                  <a href="tel:+919898027878" className="hover:text-white transition-colors block">9898 02 7878</a>
                </div>"""

content = re.sub(pattern, new_block, content, flags=re.DOTALL)

open('src/components/layout/Footer.tsx', 'w', encoding='utf-8').write(content)
print("Stacked footer")
