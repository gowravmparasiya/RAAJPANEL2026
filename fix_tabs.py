content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Add activeTab state
content = content.replace('const [openFaq, setOpenFaq] = useState<number | null>(null);', "const [openFaq, setOpenFaq] = useState<number | null>(null);\n  const [activeTab, setActiveTab] = useState<'plywood' | 'blockboard'>('plywood');")

toggle_bar = """
      {/* Toggle Bar */}
      <section className="container mx-auto px-6 lg:px-12 mb-20 max-w-4xl">
        <div className="flex gap-2 p-2 bg-[#0A2A5E] rounded-md shadow-lg">
           <button 
             onClick={() => setActiveTab('plywood')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${activeTab === 'plywood' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             PLYWOOD
           </button>
           <button 
             onClick={() => setActiveTab('blockboard')} 
             className={`flex-1 py-4 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${activeTab === 'blockboard' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             BLOCKBOARD
           </button>
        </div>
      </section>
"""

content = content.replace('{/* 2. Product 01: Plywood */}', toggle_bar + '\n      {/* 2. Product 01: Plywood */}')

content = content.replace('<section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">', '{activeTab === \'plywood\' && (\n      <section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">')
content = content.replace('</section>\n\n      {/* 3. Product 02: Blockboard */}', '</section>\n      )}\n\n      {/* 3. Product 02: Blockboard */}')

content = content.replace('<section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">', '{activeTab === \'blockboard\' && (\n      <section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">')
content = content.replace('</section>\n\n\n\n      {/* 5. FAQ Section */}', '</section>\n      )}\n\n\n\n      {/* 5. FAQ Section */}')

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
