import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Remove the 'ALL PRODUCTS' button
target_button = """               <button 
                 onClick={() => { setActiveCategory('all'); window.history.replaceState({}, '', '/products'); }} 
                 className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'all' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
               >
                 ALL PRODUCTS
               </button>"""

content = content.replace(target_button, "")

# Change default state to Plywood
content = content.replace("useState<'all' | 'Plywood' | 'Blockboard'>('all')", "useState<'all' | 'Plywood' | 'Blockboard'>('Plywood')")

# Change useEffect logic
old_effect = """    if (search.includes('category=plywood')) setActiveCategory('Plywood');
    else if (search.includes('category=blockboard')) setActiveCategory('Blockboard');
    else setActiveCategory('all');"""

new_effect = """    if (search.includes('category=blockboard')) setActiveCategory('Blockboard');
    else setActiveCategory('Plywood');"""

content = content.replace(old_effect, new_effect)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Removed ALL PRODUCTS button")
