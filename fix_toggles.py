import re

content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# 1. Replace state definition
content = content.replace(
    "const [activeTab, setActiveTab] = useState<'classic' | 'goldclass'>('classic');",
    "const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');\n  const [blockboardTab, setBlockboardTab] = useState<'classic' | 'goldclass'>('classic');"
)

# 2. Fix the Plywood toggle bar
plywood_toggle_old = """
        {/* Toggle Bar for Plywood */}
        <div className="flex gap-2 p-2 bg-gray-100 rounded-full border border-gray-200 max-w-lg mx-auto mb-16 shadow-inner">
           <button 
             onClick={() => setActiveTab('classic')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeTab === 'classic' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setActiveTab('goldclass')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-all duration-300 rounded-full ${activeTab === 'goldclass' ? 'bg-[#C59B27] text-white shadow-md' : 'bg-transparent text-brand-primary/60 hover:text-brand-primary hover:bg-gray-200/50'}`}
           >
             GOLDCLASS
           </button>
        </div>
"""

plywood_toggle_new = """
        {/* Toggle Bar for Plywood */}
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
        </div>
"""
if "Toggle Bar for Plywood" in content:
    # Need to regex it because whitespace might differ slightly. Or just use a simple string replace on the onClick and className inside the Plywood section.
    pass

# We will just rewrite the file content more robustly.
