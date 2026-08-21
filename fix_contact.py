import re

content = open('src/app/contact/page.tsx', 'r', encoding='utf-8').read()

old_block = """                  <div className="flex flex-col gap-2 mt-1">
                    <a href="tel:+919449257878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 94492 57878</a>
                    <a href="tel:+919008298278" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 90082 98278</a>
                    <a href="tel:+919898027878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 98980 27878</a>
                  </div>"""

new_block = """                  <div className="flex flex-col gap-2 mt-1">
                    <a href="tel:+919449257878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 9449 25 7878</a>
                    <a href="tel:+919008298278" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 9008 29 8278</a>
                    <a href="tel:+919898027878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 9898 02 7878</a>
                  </div>"""

# Wait, user explicitly provided the formatting without the "+91".
# Let's see if they want to keep the +91. "9449 25 7878". I'll remove the +91 from the display text based on their specific request.

new_block_exact = """                  <div className="flex flex-col gap-2 mt-1">
                    <a href="tel:+919449257878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">9449 25 7878</a>
                    <a href="tel:+919008298278" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">9008 29 8278</a>
                    <a href="tel:+919898027878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">9898 02 7878</a>
                  </div>"""

content = content.replace(old_block, new_block_exact)
open('src/app/contact/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated contact page")
