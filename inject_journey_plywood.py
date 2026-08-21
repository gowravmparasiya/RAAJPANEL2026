import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

if 'import ManufacturingJourney' not in content:
    content = content.replace('import { JourneySection } from "@/components/sections/JourneySection";', 'import { JourneySection } from "@/components/sections/JourneySection";\nimport ManufacturingJourney from "@/components/ui/ManufacturingJourney";')

target = """      </section>
        )}


      {/* 3. Product 02: Blockboard */}"""

new_code = """      </section>
        )}

        {(activeCategory === 'all' || activeCategory === 'Plywood') && (
          <div className="mb-40">
            <ManufacturingJourney />
          </div>
        )}


      {/* 3. Product 02: Blockboard */}"""

if "<ManufacturingJourney />" not in content:
    content = content.replace(target, new_code)
    open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
    print("Injected ManufacturingJourney into Plywood section of Products page")
else:
    print("Already injected")
