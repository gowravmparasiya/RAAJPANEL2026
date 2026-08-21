import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

if "import DynamicSpecDock" not in content:
    content = content.replace('import { useState, useEffect } from "react";', 'import { useState, useEffect } from "react";\nimport DynamicSpecDock from "@/components/ui/DynamicSpecDock";')

# Ensure cards have ids.
# `<motion.div key={product.slug}` is in the loop. We will change it to `<motion.div id={product.slug} key={product.slug}`
content = content.replace('key={product.slug}', 'id={product.slug} key={product.slug}')

# Now insert the <DynamicSpecDock /> right before the last closing </div> of the page.
dock_props = """
  const specProducts = productsData.map(p => {
    const typeSpec = p.specifications?.find(s => s.label === "Type");
    const gradeMatch = typeSpec?.value.includes("BWP") ? "BWP" : typeSpec?.value.includes("MR") ? "MR" : "Standard";
    
    const thickSpec = p.specifications?.find(s => s.label === "Thickness");
    
    return {
      slug: p.slug,
      name: p.name,
      grade: gradeMatch,
      thickness: thickSpec ? thickSpec.value : "N/A"
    };
  });
"""

# Find the end of the component
if "specProducts = productsData.map" not in content:
    content = content.replace('export default function ProductsPage() {', 'export default function ProductsPage() {\n' + dock_props)

if "<DynamicSpecDock" not in content:
    content = content.replace('</section>\n  \n      </div>', '</section>\n\n        <DynamicSpecDock products={specProducts} />\n      </div>')

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Injected")
