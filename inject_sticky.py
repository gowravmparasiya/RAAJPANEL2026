import re

content = open('src/app/why-raajpanel/page.tsx', 'r', encoding='utf-8').read()

if "import StickyDeck" not in content:
    content = content.replace('import { Check } from "lucide-react";', 'import { Check } from "lucide-react";\nimport StickyDeck from "@/components/ui/StickyDeck";')

# Find the section to replace: <section className="container mx-auto px-6 lg:px-12 mb-32 max-w-7xl">
# It starts around here. Let's find "3. The RAAJPANEL Difference (Reasons Grid)"
start_idx = content.find("{/* 3. The RAAJPANEL Difference (Reasons Grid) */}")
end_idx = content.find("</section>", start_idx) + len("</section>")

if start_idx != -1 and end_idx != -1:
    new_section = """{/* 3. The RAAJPANEL Difference (Sticky Deck) */}
        <section className="bg-[#051530] py-32">
          <div className="container mx-auto px-6 lg:px-12 max-w-7xl mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#C59B27]"></div>
              <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-sm">Our Core Pillars</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-[family:var(--font-futura)] font-bold text-white max-w-3xl leading-[1.1]">
              The RAAJPANEL Difference.
            </h2>
          </div>
          
          <StickyDeck />
        </section>"""
    
    content = content[:start_idx] + new_section + content[end_idx:]

open('src/app/why-raajpanel/page.tsx', 'w', encoding='utf-8').write(content)
print("Injected StickyDeck")
