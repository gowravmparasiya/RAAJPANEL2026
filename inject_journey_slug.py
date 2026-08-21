import re

content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()

if 'import { JourneySection }' not in content:
    content = content.replace('import { AnimatedReveal, AnimatedStagger, AnimatedItem } from "@/components/AnimatedReveal";', 'import { AnimatedReveal, AnimatedStagger, AnimatedItem } from "@/components/AnimatedReveal";\nimport { JourneySection } from "@/components/sections/JourneySection";')

target = """        {/* Why Choose Us */}"""
new_code = """        {/* Journey Section for Blockboards */}
        {product.category === "Blockboard" && (
          <AnimatedReveal delay={0.1} className="mb-24 rounded-[40px] overflow-hidden shadow-2xl border border-gray-100">
            <JourneySection />
          </AnimatedReveal>
        )}

        {/* Why Choose Us */}"""

if "{product.category === \"Blockboard\" && (" not in content:
    content = content.replace(target, new_code)
    open('src/app/products/[slug]/page.tsx', 'w', encoding='utf-8').write(content)
    print("Injected into [slug]/page.tsx")
