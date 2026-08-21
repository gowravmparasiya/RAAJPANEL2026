import re
content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

pattern = r'\{\s*/\*\s*Features\s*\*/\s*\}.+?\{\s*/\*\s*Specifications\s*\*/\s*\}'

replacement = """{/* Client Prescribed Features Icons */}
                  <div className="flex flex-wrap gap-4 md:gap-6 mb-8 mt-6">
                    {[
                      "/features/isi-certified.png",
                      "/features/4-times-pressed.png",
                      "/features/advanced-machinery.png",
                      "/features/e1-resin.png",
                      "/features/20-years-warranty.png"
                    ].map((imgSrc, i) => (
                      <div key={i} className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20">
                        <img 
                          src={imgSrc} 
                          alt="Feature" 
                          className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Specifications */}"""

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
open('src/app/products/page.tsx', 'w', encoding='utf-8').write(new_content)
print("Updated products/page.tsx")
