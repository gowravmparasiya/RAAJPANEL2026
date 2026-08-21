import re
content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Replace the export default function ProductsPage() with function ProductsContent()
content = content.replace("export default function ProductsPage() {", "function ProductsContent() {")

# Add useSearchParams
content = content.replace('import { useState, useEffect } from "react";', 'import { useState, useEffect, Suspense } from "react";\nimport { useSearchParams } from "next/navigation";')

# Replace the old useEffect
old_use_effect = """  useEffect(() => {
    const search = window.location.search;
    if (search.includes('category=blockboard')) setActiveCategory('Blockboard');
    else setActiveCategory('Plywood');
  }, []);"""

new_use_effect = """  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  useEffect(() => {
    if (categoryParam === 'blockboard') setActiveCategory('Blockboard');
    elif (categoryParam === 'plywood') setActiveCategory('Plywood');
  }, [categoryParam]);"""

new_use_effect = new_use_effect.replace("elif", "else if")

content = content.replace(old_use_effect, new_use_effect)

# At the end of the file, add the wrapper
content += """

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-32">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
"""

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated products/page.tsx with useSearchParams")
