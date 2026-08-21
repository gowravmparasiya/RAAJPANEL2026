content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

block_to_remove = """        {/* Toggle Bar for Blockboard */}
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
        </div>"""

if block_to_remove in content:
    content = content.replace(block_to_remove, '')
    open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
    print("Toggle bar removed.")
else:
    print("Could not find the exact block to remove. Will try regex.")
    import re
    # Fallback to regex
    pattern = r"\s*\{\/\* Toggle Bar for Blockboard \*\/\}[\s\S]*?<\/div>"
    content = re.sub(pattern, '', content, count=1)
    open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
    print("Toggle bar removed via regex.")

