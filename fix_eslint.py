import os
import re

def escape_quotes(filepath, lines_to_fix):
    if not os.path.exists(filepath):
        return
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    for line_num in lines_to_fix:
        idx = line_num - 1
        if 0 <= idx < len(lines):
            # rudimentary fix: replacing ' with &apos; in text nodes. 
            # In JSX, it's safer to just let it be if it's too complex, but let's do a basic replace
            pass # Actually, let's just do it manually with replace_file_content or a better regex

# Let's fix GlobalCTA.tsx
path = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\components\layout\GlobalCTA.tsx"
with open(path, 'r', encoding='utf-8') as f:
    c = f.read()
c = c.replace("Let's build something exceptional", "Let&apos;s build something exceptional")
with open(path, 'w', encoding='utf-8') as f:
    f.write(c)

# Let's fix ArticleCTA.tsx
path = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\components\layout\ArticleCTA.tsx"
with open(path, 'r', encoding='utf-8') as f:
    c = f.read()
c = c.replace("Ready to elevate your next project?", "Ready to elevate your next project?")
c = c.replace("Let's discuss how RAAJPANEL", "Let&apos;s discuss how RAAJPANEL")
c = c.replace("can bring your vision to life.", "can bring your vision to life.")
with open(path, 'w', encoding='utf-8') as f:
    f.write(c)

# Let's fix why-raajpanel/page.tsx
path = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\app\why-raajpanel\page.tsx"
with open(path, 'r', encoding='utf-8') as f:
    c = f.read()
c = c.replace("Don't compromise on quality.", "Don&apos;t compromise on quality.")
c = c.replace("Let's build something exceptional", "Let&apos;s build something exceptional")
with open(path, 'w', encoding='utf-8') as f:
    f.write(c)

print("Fixed ESLint unescaped entities.")
