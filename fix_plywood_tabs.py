content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Remove the Plywood / Blockboard activeTab state
content = content.replace("const [activeTab, setActiveTab] = useState<'plywood' | 'blockboard'>('plywood');", "const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');")

# Remove the top toggle bar
import re
content = re.sub(r'\{/\* Toggle Bar \*/\}.*?</section>', '', content, flags=re.DOTALL)

# Remove the conditional rendering of the sections
content = content.replace("{activeTab === 'plywood' && (\n      <section", "<section")
content = content.replace("</section>\n      )}\n\n      {/* 3. Product 02: Blockboard */}", "</section>\n\n      {/* 3. Product 02: Blockboard */}")
content = content.replace("{activeTab === 'blockboard' && (\n      <section", "<section")
content = content.replace("</section>\n      )}\n\n\n\n      {/* 5. FAQ Section */}", "</section>\n\n\n\n      {/* 5. FAQ Section */}")

# Now inject the toggle bar INSIDE the Plywood section
plywood_start = '<section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">'
plywood_toggle = """<section id="plywood" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Plywood */}
        <div className="flex gap-2 p-2 bg-[#0A2A5E] rounded-md shadow-lg max-w-xl mx-auto mb-16">
           <button 
             onClick={() => setPlywoodTab('classic')} 
             className={`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${plywoodTab === 'classic' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setPlywoodTab('goldclass')} 
             className={`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${plywoodTab === 'goldclass' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             GOLDCLASS
           </button>
        </div>"""
content = content.replace(plywood_start, plywood_toggle)

# Now, we need to make the content of the Plywood section conditional based on plywoodTab.
# The grid starts right after the new toggle bar.
# I will replace the Plywood grid with a conditional block.

# Find the entire Plywood grid block
grid_start = '<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">'
grid_end = '</div>\n      </section>'

pattern = r'<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">.*?(?=</div>\n      </section>)'
plywood_grid_match = re.search(pattern, content, flags=re.DOTALL)
if plywood_grid_match:
    original_grid = plywood_grid_match.group(0)
    
    # We will wrap the original grid in `{plywoodTab === 'classic' && ( original_grid )}`
    # And create a goldclass_grid for `{plywoodTab === 'goldclass' && ( goldclass_grid )}`
    
    goldclass_grid = original_grid.replace('/products/classic-plywood-mr.jpg', '/products/goldclass_bwp_plywood_rotated.jpg')
    goldclass_grid = goldclass_grid.replace('CLASSIC', 'Goldclass')
    goldclass_grid = goldclass_grid.replace('RAAJPANEL Classic Calibrated Plywood', 'RAAJPANEL Goldclass Calibrated Plywood')
    goldclass_grid = goldclass_grid.replace('Premium Calibrated Plywood', 'Goldclass BWP Grade Calibrated Plywood')
    goldclass_grid = goldclass_grid.replace('Engineered from 100% imported timber and four-times hot-pressed, our calibrated plywood delivers a perfectly uniform substrate for laminates and veneers', 'Goldclass BWP Grade Calibrated Plywood is engineered for premium projects that demand superior waterproof strength and flawless finish. Made from Eucalyptus and Gurjan using advanced calibration technology')
    
    # Replace specs
    goldclass_grid = goldclass_grid.replace('MR-COM', 'BWP')
    goldclass_grid = goldclass_grid.replace('E1', 'BWP Resin')
    goldclass_grid = goldclass_grid.replace('6, 12, 18 mm', '6, 9, 12, 16, 19 mm')
    goldclass_grid = goldclass_grid.replace('20 Years', '25 Years')
    
    # Replace features
    goldclass_grid = goldclass_grid.replace('100% Imported Pine Wood Core', '100% Calibrated')
    goldclass_grid = goldclass_grid.replace('Four-Times Pressed for Full Bonding', 'Double Checked Quality')
    goldclass_grid = goldclass_grid.replace('Weather & Moisture Resistant', 'All Season Protection')
    goldclass_grid = goldclass_grid.replace('Termite & Borer Resistant', 'Termite Proof')
    goldclass_grid = goldclass_grid.replace('Calibrated Uniform Thickness', 'Eco-Friendly')
    
    new_grids = f"{{plywoodTab === 'classic' && (\n{original_grid}\n)}}\n\n{{plywoodTab === 'goldclass' && (\n{goldclass_grid}\n)}}"
    
    content = content[:plywood_grid_match.start()] + new_grids + content[plywood_grid_match.end():]

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
