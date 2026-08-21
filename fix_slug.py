import re
content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()

pattern = r'\{\s*/\*\s*Features Grid\s*\*/\s*\}(.+?)\{\s*/\*\s*Technical Specifications\s*\*/\s*\}'

replacement = """        {/* Client Prescribed Features */}
        <div className="mb-24 w-full bg-[#16325B] rounded-[40px] px-6 py-8 md:px-10 shadow-2xl overflow-hidden relative border-4 border-[#C59B27]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50"></div>
          
          <AnimatedStagger className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-between items-center gap-y-10 gap-x-6 relative z-10">
            {[
              "/features/isi-certified.png",
              "/features/4-times-pressed.png",
              "/features/advanced-machinery.png",
              "/features/e1-resin.png",
              "/features/20-years-warranty.png"
            ].map((imgSrc, index) => (
              <AnimatedItem key={index} className="flex justify-center group w-1/2 sm:w-1/3 lg:w-auto">
                <img 
                  src={imgSrc} 
                  alt="Product Feature" 
                  className="w-32 h-32 md:w-40 md:h-40 object-contain group-hover:scale-110 transition-transform duration-300" 
                />
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>

        {/* Technical Specifications */}"""

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
open('src/app/products/[slug]/page.tsx', 'w', encoding='utf-8').write(new_content)
print("Updated [slug]/page.tsx")
