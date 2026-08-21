import re

content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()

if 'import ManufacturingJourney' not in content:
    content = content.replace('import { JourneySection } from "@/components/sections/JourneySection";', 'import { JourneySection } from "@/components/sections/JourneySection";\nimport ManufacturingJourney from "@/components/ui/ManufacturingJourney";')

target = """        {/* Journey Section for Blockboards */}"""

new_code = """        {/* Journey Section for Plywood */}
        {product.category === "Plywood" && (
          <AnimatedReveal delay={0.1} className="mb-24 rounded-[40px] overflow-hidden shadow-2xl border border-gray-100">
            <ManufacturingJourney />
          </AnimatedReveal>
        )}

        {/* Journey Section for Blockboards */}"""

if "{product.category === \"Plywood\" && (" not in content:
    content = content.replace(target, new_code)
    open('src/app/products/[slug]/page.tsx', 'w', encoding='utf-8').write(content)
    print("Injected ManufacturingJourney into Plywood slug pages")
else:
    print("Already injected")
