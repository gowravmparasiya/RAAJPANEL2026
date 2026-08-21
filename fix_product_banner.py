import re

content = open('src/app/products/[slug]/page.tsx', 'r', encoding='utf-8').read()

# Fix getIconComponent
old_icon_func = """const getIconComponent = (name: string) => {
  switch (name) {
    case "Target": return <Target className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "CheckCircle": return <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Bug": return <Bug className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Shield": return <Shield className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "CloudRain": return <CloudRain className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    case "Leaf": return <Leaf className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
    default: return <Target className="w-8 h-8 md:w-10 md:h-10 text-[#C59B27]" />;
  }
};"""

new_icon_func = """const getIconComponent = (name: string, className: string = "w-8 h-8 md:w-10 md:h-10 text-[#C59B27]") => {
  switch (name) {
    case "Target": return <Target className={className} />;
    case "CheckCircle": return <CheckCircle className={className} />;
    case "Bug": return <Bug className={className} />;
    case "Shield": return <Shield className={className} />;
    case "CloudRain": return <CloudRain className={className} />;
    case "Leaf": return <Leaf className={className} />;
    default: return <Target className={className} />;
  }
};"""
content = content.replace(old_icon_func, new_icon_func)

# Replace the Features grid
old_grid = """          <div className="mb-24">
            <AnimatedStagger className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {product.features.map((feature, index) => (
                <AnimatedItem key={index} className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-20 h-20 bg-[#0A2A5E] rounded-full flex items-center justify-center mb-6">
                    {getIconComponent(feature.iconName)}
                  </div>
                  <h3 className="text-xl font-[family:var(--font-futura)] font-bold text-brand-primary mb-1 tracking-wide">{feature.title}</h3>
                  {feature.subtitle && (
                    <p className="text-sm font-medium text-[#0A2A5E] tracking-widest uppercase">{feature.subtitle}</p>
                  )}
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>"""

new_grid = """          <div className="mb-24 w-full bg-[#C59B27] rounded-[40px] px-6 py-8 md:px-10 md:py-10 shadow-2xl overflow-hidden relative border-4 border-white/20">
            {/* Subtle background pattern/glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50"></div>
            
            <AnimatedStagger className="flex flex-wrap lg:flex-nowrap justify-center lg:justify-between items-center gap-y-10 gap-x-6 relative z-10">
              {product.features.map((feature, index) => (
                <AnimatedItem key={index} className="flex items-center gap-4 text-left group min-w-[200px] lg:min-w-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-[#0A2A5E] rounded-full flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {getIconComponent(feature.iconName, "w-6 h-6 md:w-8 md:h-8 text-[#C59B27]")}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[15px] md:text-lg font-[family:var(--font-futura)] font-bold text-[#0A2A5E] tracking-wide leading-tight uppercase">
                      {feature.title}
                    </h3>
                    {feature.subtitle && (
                      <p className="text-xs md:text-sm font-bold text-white tracking-widest uppercase leading-tight mt-1">
                        {feature.subtitle}
                      </p>
                    )}
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>"""

content = content.replace(old_grid, new_grid)

open('src/app/products/[slug]/page.tsx', 'w', encoding='utf-8').write(content)
print("Updated Product Banner")
