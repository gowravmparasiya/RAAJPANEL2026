import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# 1. Update initial states
content = content.replace("useState<'classic' | 'goldclass'>('classic')", "useState<'classic' | 'goldclass'>('goldclass')")

# 2. Swap Plywood Tabs
plywood_old = """          {/* Toggle Bar for Plywood */}
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
             <button 
               onClick={() => setPlywoodTab('classic')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               CLASSIC
             </button>
             <button 
               onClick={() => setPlywoodTab('goldclass')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               GOLDCLASS
             </button>
          </div>"""

plywood_new = """          {/* Toggle Bar for Plywood */}
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
             <button 
               onClick={() => setPlywoodTab('goldclass')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               GOLDCLASS
             </button>
             <button 
               onClick={() => setPlywoodTab('classic')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${plywoodTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               CLASSIC
             </button>
          </div>"""

content = content.replace(plywood_old, plywood_new)

# 3. Swap Blockboard Tabs
blockboard_old = """                  {/* Toggle Bar for Blockboard */}
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
             <button 
               onClick={() => setBlockboardTab('classic')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               CLASSIC
             </button>
             <button 
               onClick={() => setBlockboardTab('goldclass')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               GOLDCLASS
             </button>
          </div>"""

blockboard_new = """                  {/* Toggle Bar for Blockboard */}
          <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
             <button 
               onClick={() => setBlockboardTab('goldclass')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               GOLDCLASS
             </button>
             <button 
               onClick={() => setBlockboardTab('classic')} 
               className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${blockboardTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
             >
               CLASSIC
             </button>
          </div>"""

content = content.replace(blockboard_old, blockboard_new)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print("Swapped Goldclass and Classic tabs")
