import re
new_content = open('src/app/HomeClient.tsx', 'r').read()

new_pattern = r'<div className=\"relative w-full max-w-md lg:max-w-\[450px\] aspect-\[9/16\] rounded-sm overflow-hidden shadow-2xl border border-\[\#d1a37a\]\">\s*<img src=\"/products/10x4-front-page-image\.png\" alt=\"10x4 Blockboard\" className=\"absolute inset-0 w-full h-full object-cover\" />\s*</div>'

old_block = '''<div className=\"relative w-full max-w-md lg:max-w-[450px] aspect-[9/16] rounded-sm overflow-hidden shadow-2xl border border-[#d1a37a]\">
               <img src=\"/pine-texture.jpg\" alt=\"Pine Wood Texture\" className=\"absolute inset-0 w-full h-full object-cover\" />
               <div className=\"absolute inset-0 bg-gradient-to-br from-white/10 to-[#d1a37a]/30 pointer-events-none\"></div>
               
               {/* Printed Content Wrapper */}
               <div className=\"absolute inset-0 flex flex-col items-center justify-center text-center p-6 mix-blend-multiply opacity-90 select-none\">
                 
                 {/* Logo Area */}
                 <div className=\"flex flex-col items-center mb-6\">
                   <div className=\"text-[#0c1975] text-4xl leading-none\">?</div>
                   <div className=\"border-2 border-[#0c1975] px-4 py-1 mt-1 font-serif text-3xl font-bold tracking-wider text-[#0c1975]\"><BrandName /></div>
                   <div className=\"flex items-center gap-2 mt-1\">
                     <span className=\"text-[#0c1975] text-xs\">?</span>
                     <span className=\"text-[#0c1975] text-xs font-bold tracking-[0.2em]\">THE KING OF PLY</span>
                     <span className=\"text-[#0c1975] text-xs\">?</span>
                   </div>
                 </div>

                 {/* Title */}
                 <h2 className=\"text-[#ed145b] font-[family:var(--font-futura)] font-bold text-xl tracking-wide mb-1\"><BrandName />&apos;S GOLD CLASS</h2>
                 <h3 className=\"text-[#0c1975] font-[family:var(--font-futura)] font-bold text-lg tracking-wide mb-6\">ZERO-GAP CALIBRATED BLOCKBOARD</h3>

                 {/* Stamps */}
                 <div className=\"flex items-center justify-center gap-6 mb-6\">
                   <div className=\"flex flex-col items-center border border-[#ed145b] p-1\">
                     <span className=\"text-[#ed145b] text-[8px] font-bold\">IS 1659 : 2004</span>
                     <span className=\"text-[#ed145b] font-bold text-lg leading-none\">IST</span>
                   </div>
                   <div className=\"flex flex-col items-center\">
                     <span className=\"text-[#0c1975] font-black text-2xl leading-none\">E1</span>
                     <span className=\"text-[#0c1975] text-[10px] font-bold tracking-widest mt-1\">RESIN</span>
                   </div>
                   <div className=\"flex flex-col items-center\">
                     <div className=\"w-10 h-10 rounded-full border border-[#ed145b] flex items-center justify-center\">
                       <span className=\"text-[#ed145b] font-bold text-lg leading-none\">20</span>
                     </div>
                     <span className=\"text-[#ed145b] text-[8px] font-bold leading-tight mt-1 text-center\">YEARS<br/>WARRANTY</span>
                   </div>
                   <div className=\"flex items-center gap-1 border-l-2 border-r-2 border-[#ed145b] px-2 h-10\">
                     <span className=\"text-[#ed145b] text-3xl font-light leading-none\">4</span>
                     <span className=\"text-[#ed145b] text-[8px] font-bold leading-tight flex flex-col justify-center\"><span>TIMES</span><span>PRESSED</span></span>
                   </div>
                 </div>

                 {/* Sizes */}
                 <div className=\"flex items-center gap-3 mb-2 font-serif\">
                   <span className=\"text-[#ed145b] text-3xl font-black\">10 x 4</span>
                   <span className=\"text-[#0c1975] text-2xl font-bold tracking-wider\">BLOCKBOARD</span>
                 </div>
                 <div className=\"text-[#0c1975] font-serif font-bold text-[15px] tracking-wide leading-tight mb-6\">
                   CALIBRATED BLOCKBOARDS
                 </div>

                 {/* Specs */}
                 <div className=\"text-[#0c1975] text-xs font-semibold leading-relaxed mb-6 font-serif tracking-wider\">
                   100% IMPORTED PINE WOOD<br/>
                   TYPE : &quot;AA&quot; | GRADE : MR<br/>
                   THICKNESS : 6, 12, 18mm | SIZE : 10x4, 8x4, 7x4 ft<br/>
                   MFG. YEAR : 2026 | BATCH NO :
                 </div>

                 {/* Features */}
                 <div className=\"grid grid-cols-2 gap-x-4 gap-y-1 text-left text-[9px] font-bold text-[#0c1975] mb-8\">
                   <div className=\"flex items-center gap-1\"><span className=\"text-[#ed145b]\">??</span> WEATHER RESISTANT</div>
                   <div className=\"flex items-center gap-1\"><span className=\"text-[#ed145b]\">??</span> ECO FRIENDLY</div>
                   <div className=\"flex items-center gap-1\"><span className=\"text-[#ed145b]\">??</span> QUALITY CHECKED</div>
                   <div className=\"flex items-center gap-1\"><span className=\"text-[#ed145b]\">??</span> TERMITE & BORER RESISTANT</div>
                 </div>

                 {/* Footer */}
                 <div className=\"flex items-center gap-4 text-left\">
                   <div className=\"text-[#0c1975] text-[10px] font-bold tracking-wider leading-tight\">
                     A Quality Product Mfgd By :<br/>
                     RAAJ WOOD PRODUCTS (INDIA)
                   </div>
                   <div className=\"w-8 h-8 bg-[#0c1975] flex items-center justify-center p-[2px]\">
                     <div className=\"w-full h-full bg-white relative\">
                       {/* Mock QR Code Pattern */}
                       <div className=\"absolute top-0 left-0 w-2 h-2 bg-[#0c1975]\"></div>
                       <div className=\"absolute top-0 right-0 w-2 h-2 bg-[#0c1975]\"></div>
                       <div className=\"absolute bottom-0 left-0 w-2 h-2 bg-[#0c1975]\"></div>
                       <div className=\"absolute top-1 left-3 w-1 h-1 bg-[#0c1975]\"></div>
                       <div className=\"absolute bottom-1 right-2 w-2 h-2 bg-[#0c1975]\"></div>
                       <div className=\"absolute top-3 left-1 w-2 h-2 bg-[#0c1975]\"></div>
                       <div className=\"absolute bottom-2 right-1 w-1 h-1 bg-[#0c1975]\"></div>
                     </div>
                   </div>
                 </div>

               </div>
            </div>'''

updated_content = re.sub(new_pattern, old_block, new_content, flags=re.DOTALL)
open('src/app/HomeClient.tsx', 'w').write(updated_content)
