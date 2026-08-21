import re
content = open('src/app/enquire/page.tsx', 'r', encoding='utf-8').read()

buggy = """        </div>
      </div>
        </div>
      </div>"""

fixed = """        </div>
      </div>"""

content = content.replace(buggy, fixed)
open('src/app/enquire/page.tsx', 'w', encoding='utf-8').write(content)
print("Fixed closing tags")
