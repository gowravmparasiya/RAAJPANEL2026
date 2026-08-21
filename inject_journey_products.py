import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

if 'import { JourneySection }' not in content:
    content = content.replace('import { productsData } from "@/data/products";', 'import { productsData } from "@/data/products";\nimport { JourneySection } from "@/components/sections/JourneySection";')

target = """      </section>
        )}

{/* 5. FAQ Section */}"""

new_code = """      </section>
        )}

        {(activeCategory === 'all' || activeCategory === 'Blockboard') && (
          <div className="mb-40">
            <JourneySection />
          </div>
        )}

{/* 5. FAQ Section */}"""

content = content.replace(target, new_code)
open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Injected JourneySection into Products Page")
