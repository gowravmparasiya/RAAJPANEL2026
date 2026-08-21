import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

if "import { useEffect" not in content:
    content = content.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";')

# Inject state and useEffect
state_str = """  const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');
  const [blockboardTab, setBlockboardTab] = useState<'classic' | 'goldclass'>('classic');
  const [activeCategory, setActiveCategory] = useState<'all' | 'Plywood' | 'Blockboard'>('all');

  useEffect(() => {
    const search = window.location.search;
    if (search.includes('category=plywood')) setActiveCategory('Plywood');
    else if (search.includes('category=blockboard')) setActiveCategory('Blockboard');
    else setActiveCategory('all');
  }, []);"""

content = re.sub(r'const \[plywoodTab.*?useState.*?;\n.*?const \[blockboardTab.*?useState.*?;', state_str, content, count=1, flags=re.DOTALL)

# Now, we need to conditionally render the Plywood section and Blockboard section
# Plywood section starts at {/* 2. Product 01: Plywood */}
plywood_start = content.find('{/* 2. Product 01: Plywood */}')
content = content[:plywood_start] + "{(activeCategory === 'all' || activeCategory === 'Plywood') && (\n        " + content[plywood_start:]

plywood_end = content.find('</section>', plywood_start) + len('</section>')
content = content[:plywood_end] + "\n        )}\n" + content[plywood_end:]

# Blockboard section starts at {/* 3. Product 02: Blockboard */}
blockboard_start = content.find('{/* 3. Product 02: Blockboard */}')
content = content[:blockboard_start] + "{(activeCategory === 'all' || activeCategory === 'Blockboard') && (\n        " + content[blockboard_start:]

blockboard_end = content.find('</section>', blockboard_start) + len('</section>')
content = content[:blockboard_end] + "\n        )}\n" + content[blockboard_end:]

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated successfully")
