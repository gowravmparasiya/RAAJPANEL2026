import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

category_toggle = """
        {/* Category Toggle Bar */}
        <div className="container mx-auto px-6 lg:px-12 mb-16 max-w-7xl flex justify-center">
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-2xl w-full shadow-inner">
             <button 
               onClick={() => { setActiveCategory('all'); window.history.replaceState({}, '', '/products'); }} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'all' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               ALL PRODUCTS
             </button>
             <button 
               onClick={() => { setActiveCategory('Plywood'); window.history.replaceState({}, '', '/products?category=plywood'); }} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'Plywood' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               PLYWOOD
             </button>
             <button 
               onClick={() => { setActiveCategory('Blockboard'); window.history.replaceState({}, '', '/products?category=blockboard'); }} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeCategory === 'Blockboard' ? 'bg-[#0A2A5E] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               BLOCKBOARD
             </button>
          </div>
        </div>
"""

# Insert it right before {/* 2. Product 01: Plywood */}
insert_idx = content.find("{(activeCategory === 'all' || activeCategory === 'Plywood') && (")
content = content[:insert_idx] + category_toggle + "\n        " + content[insert_idx:]

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Toggle added!")
