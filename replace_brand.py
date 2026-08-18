import os
import re

src_dir = r"c:\Users\Hi\Documents\antigravity\epic-planck\src"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    
    # Normalize to RAAJ PANEL
    content = re.sub(r'RaajPanel|raajpanel|RAAJPANEL|Raajpanel', 'RAAJ PANEL', content)
    content = content.replace('office@RAAJ PANEL.com', 'office@raajpanel.com')
    content = content.replace('RAAJ PANEL.com', 'raajpanel.com')
    content = content.replace('why-RAAJ PANEL', 'why-raajpanel')

    uses_brandname = False
    
    def jsx_replacer(match):
        nonlocal uses_brandname
        inner_text = match.group(1)
        if 'RAAJ PANEL' in inner_text:
            if '=' in inner_text or '{' in inner_text or '`' in inner_text or '<' in inner_text or '>' in inner_text:
                return f">{inner_text}<"
                
            new_inner = inner_text.replace('RAAJ PANEL', '<BrandName />')
            if new_inner != inner_text:
                uses_brandname = True
            return f">{new_inner}<"
        return match.group(0)

    if filepath.endswith('.tsx') and 'blog\\[slug]\\page.tsx' not in filepath and 'blog/[slug]/page.tsx' not in filepath and 'ArticleContent.tsx' not in filepath:
        content = re.sub(r'>([^<]+)<', jsx_replacer, content)
        
        if uses_brandname:
            if 'BrandName' not in original_content:
                imports_end = content.rfind('import ')
                if imports_end != -1:
                    line_end = content.find('\n', imports_end)
                    content = content[:line_end+1] + 'import { BrandName } from "@/components/ui/BrandName";\n' + content[line_end+1:]
                else:
                    content = 'import { BrandName } from "@/components/ui/BrandName";\n' + content

    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            process_file(os.path.join(root, file))
