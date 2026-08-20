content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

# Add blockboardTab state
content = content.replace("const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');", "const [plywoodTab, setPlywoodTab] = useState<'classic' | 'goldclass'>('classic');\n  const [blockboardTab, setBlockboardTab] = useState<'goldclass' | 'classic'>('goldclass');")

# Inject Toggle Bar for Blockboard
blockboard_start = '<section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">'
blockboard_toggle = """<section id="blockboard" className="container mx-auto px-6 lg:px-12 mb-40 max-w-7xl">
        {/* Toggle Bar for Blockboard */}
        <div className="flex gap-2 p-2 bg-[#0A2A5E] rounded-md shadow-lg max-w-xl mx-auto mb-16">
           <button 
             onClick={() => setBlockboardTab('classic')} 
             className={`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${blockboardTab === 'classic' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             CLASSIC
           </button>
           <button 
             onClick={() => setBlockboardTab('goldclass')} 
             className={`flex-1 py-3 text-center font-bold text-sm md:text-base tracking-widest transition-colors rounded-sm ${blockboardTab === 'goldclass' ? 'bg-[#FFC000] text-[#0A2A5E]' : 'bg-white text-[#0A2A5E] hover:bg-gray-100'}`}
           >
             GOLDCLASS
           </button>
        </div>"""
content = content.replace(blockboard_start, blockboard_toggle)

# Find just the Blockboard grid
# It starts right after blockboard_toggle.
import re
pattern = r'(?<=<!-- BLOCKBOARD START -->\n)(.*?)(?=\n\n\n\n      \{\/\* 5\. FAQ Section \*\/})'
# wait, there's no <!-- BLOCKBOARD START -->
# Let's split on '{/* 3. Product 02: Blockboard */}'
parts = content.split('{/* 3. Product 02: Blockboard */}')
if len(parts) > 1:
    before_blockboard = parts[0]
    blockboard_part = parts[1]
    
    # Split at FAQ
    blockboard_parts = blockboard_part.split('{/* 5. FAQ Section */}')
    actual_blockboard = blockboard_parts[0]
    faq_part = blockboard_parts[1]
    
    # Find the grid inside actual_blockboard
    grid_pattern = r'(<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">.*?</section>)'
    
    match = re.search(grid_pattern, actual_blockboard, flags=re.DOTALL)
    if match:
        goldclass_grid = match.group(1)
        
        # We need to strip out `</section>` from goldclass_grid so we can append it at the very end
        goldclass_grid = goldclass_grid.replace('</section>', '')
        
        # We create classic_grid based on goldclass_grid
        classic_grid = goldclass_grid.replace('/products/goldclass-blockboard-mr-rotated.jpg', '/products/classic_blockboard_rotated_new.jpg')
        classic_grid = classic_grid.replace('Goldclass', 'CLASSIC')
        classic_grid = classic_grid.replace('Zero-Gap Calibrated Blockboard', 'Classic MR Grade Blockboards')
        classic_grid = classic_grid.replace('A blockboard without compromise. Precisely calibrated pine core battens are assembled with zero internal gaps, then hot-pressed for a panel that stays flat under load and holds fittings with authority.', 'Classic MR Grade Blockboards are designed to deliver reliable performance for everyday interior applications. Combining strength and dimensional stability, these boards provide a smooth surface for laminating or painting.')
        
        # We simplify specs and features for Classic Blockboard (from products.ts)
        classic_specs_grid = """
            {/* Specs Grid */}
            <div className="bg-white border border-gray-100 rounded-2xl p-8 mb-10 grid grid-cols-2 gap-y-8 gap-x-4 shadow-sm">
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">TYPE</div>
                <div className="text-lg font-sans text-brand-primary">MR Grade</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">PERFORMANCE</div>
                <div className="text-lg font-sans text-brand-primary">Reliable Strength</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">SURFACE</div>
                <div className="text-lg font-sans text-brand-primary">Smooth</div>
              </div>
              <div>
                <div className="text-xs text-brand-primary/60 font-bold tracking-widest uppercase mb-2">USABILITY</div>
                <div className="text-lg font-sans text-brand-primary">Easy to work with</div>
              </div>
            </div>
"""
        # Replace specs in classic grid
        specs_pattern = r'\{\/\* Specs Grid \*\/\}.*?(?=\{\/\* Features List \*\/})'
        classic_grid = re.sub(specs_pattern, classic_specs_grid + '\n            ', classic_grid, flags=re.DOTALL)
        
        # Simplify features for Classic Blockboard
        classic_features_list = """
            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "Reliable Strength",
                "Smooth Surface",
                "Easy to work with",
                "Cost-efficient",
                "Lightweight & Durable"
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
                  <span className="text-brand-primary/80">{feature}</span>
                </div>
              ))}
            </div>
"""
        features_pattern = r'\{\/\* Features List \*\/\}.*?(?=\{\/\* Buttons \*\/})'
        classic_grid = re.sub(features_pattern, classic_features_list + '\n            ', classic_grid, flags=re.DOTALL)

        new_grids = f"{{blockboardTab === 'goldclass' && (\n{goldclass_grid}\n)}}\n\n{{blockboardTab === 'classic' && (\n{classic_grid}\n)}}\n      </section>"
        
        new_actual_blockboard = actual_blockboard[:match.start()] + new_grids
        
        content = before_blockboard + '{/* 3. Product 02: Blockboard */}' + new_actual_blockboard + '{/* 5. FAQ Section */}' + faq_part

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
