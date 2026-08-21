import re

# 1. Read the slug page and extract the articles object
slug_content = open('src/app/blog/[slug]/page.tsx', 'r', encoding='utf-8').read()

match = re.search(r'(const articles = \{.*?\n\};\n)', slug_content, re.DOTALL)
if match:
    articles_obj = match.group(1)
    
    # 2. Create src/data/blog.ts
    data_content = f"export {articles_obj}"
    open('src/data/blog.ts', 'w', encoding='utf-8').write(data_content)
    
    # 3. Modify slug page to import from src/data/blog
    new_slug_content = slug_content.replace(articles_obj, 'import { articles } from "@/data/blog";\n\n')
    open('src/app/blog/[slug]/page.tsx', 'w', encoding='utf-8').write(new_slug_content)
    print("Extracted articles to src/data/blog.ts")
else:
    print("Could not find articles object")
