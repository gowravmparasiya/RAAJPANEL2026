import re

# 1. Update enquire page
content = open('src/app/enquire/page.tsx', 'r', encoding='utf-8').read()

pattern_logistics = r'\s*<div className="flex gap-5">\s*<div className="w-14 h-14 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-\[#C59B27\]">\s*<Users className="w-6 h-6" strokeWidth={1\.5} />\s*</div>\s*<div className="pt-1">\s*<h3 className="font-medium text-lg text-white mb-2 uppercase tracking-wider">Logistics Support</h3>\s*<p className="text-white/60 text-\[15px\] leading-relaxed pr-4">Access to our robust distribution network\.</p>\s*</div>\s*</div>'

content = re.sub(pattern_logistics, '', content, flags=re.DOTALL)
open('src/app/enquire/page.tsx', 'w', encoding='utf-8').write(content)


# 2. Update ArticleCTA.tsx
content = open('src/components/layout/ArticleCTA.tsx', 'r', encoding='utf-8').read()

# Change href to /enquire
content = content.replace('href="/contact"', 'href="/enquire"')

# Remove contact sales button
pattern_sales = r'\s*<Link href="/enquire" className="bg-white text-\[#16325B\].*?Contact Sales\s*</Link>'
content = re.sub(pattern_sales, '', content, flags=re.DOTALL | re.IGNORECASE)

open('src/components/layout/ArticleCTA.tsx', 'w', encoding='utf-8').write(content)


# 3. Update GlobalCTA.tsx
content = open('src/components/layout/GlobalCTA.tsx', 'r', encoding='utf-8').read()

pattern_sales_global = r'\s*<Link href="/contact" className="bg-white.*?Contact Sales\s*</Link>'
content = re.sub(pattern_sales_global, '', content, flags=re.DOTALL | re.IGNORECASE)

open('src/components/layout/GlobalCTA.tsx', 'w', encoding='utf-8').write(content)

print("Updates applied")
