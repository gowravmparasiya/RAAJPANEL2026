content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

import re

# We will replace the toggle bar divs

# Plywood toggle replacement
old_plywood_toggle = r"""<div className="flex gap-2 p-2 bg-\[#0A2A5E\] rounded-md shadow-lg max-w-xl mx-auto mb-16">
           <button 
             onClick=\{\(\) => setPlywoodTab\('classic'\)\} 
             className=\{`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm \$\{plywoodTab === 'classic' \? 'bg-\[#FFC000\] text-\[#0A2A5E\]' : 'bg-white text-\[#0A2A5E\] hover:bg-gray-100'\}`\}
           >
             CLASSIC
           </button>
           <button 
             onClick=\{\(\) => setPlywoodTab\('goldclass'\)\} 
             className=\{`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm \$\{plywoodTab === 'goldclass' \? 'bg-\[#FFC000\] text-\[#0A2A5E\]' : 'bg-white text-\[#0A2A5E\] hover:bg-gray-100'\}`\}
           >
             GOLDCLASS
           </button>
        </div>"""

new_plywood_toggle = """<div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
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

content = re.sub(old_plywood_toggle, new_plywood_toggle, content)

# Blockboard toggle replacement
old_blockboard_toggle = r"""<div className="flex gap-2 p-2 bg-\[#0A2A5E\] rounded-md shadow-lg max-w-xl mx-auto mb-16">
           <button 
             onClick=\{\(\) => setBlockboardTab\('classic'\)\} 
             className=\{`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm \$\{blockboardTab === 'classic' \? 'bg-\[#FFC000\] text-\[#0A2A5E\]' : 'bg-white text-\[#0A2A5E\] hover:bg-gray-100'\}`\}
           >
             CLASSIC
           </button>
           <button 
             onClick=\{\(\) => setBlockboardTab\('goldclass'\)\} 
             className=\{`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm \$\{blockboardTab === 'goldclass' \? 'bg-\[#FFC000\] text-\[#0A2A5E\]' : 'bg-white text-\[#0A2A5E\] hover:bg-gray-100'\}`\}
           >
             GOLDCLASS
           </button>
        </div>"""

new_blockboard_toggle = """<div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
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

content = re.sub(old_blockboard_toggle, new_blockboard_toggle, content)

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
