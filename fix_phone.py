content = open('src/components/layout/Footer.tsx', 'r', encoding='utf-8').read()

old_block = '''<a href="tel:+919449257878" className="flex items-center gap-4 hover:text-white transition-colors group">
              <Phone className="w-4 h-4 text-[#D4A373] group-hover:scale-110 transition-transform" />
              <span>+91 94492 57878 / +91 90082 98278 / +91 98980 27878</span>
            </a>'''

new_block = '''<div className="flex items-start gap-4 group">
              <Phone className="w-4 h-4 text-[#D4A373] shrink-0 mt-1 group-hover:scale-110 transition-transform" />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href="tel:+919449257878" className="hover:text-white transition-colors">+91 94492 57878</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919008298278" className="hover:text-white transition-colors">+91 90082 98278</a>
                <span className="text-white/40">/</span>
                <a href="tel:+919898027878" className="hover:text-white transition-colors">+91 98980 27878</a>
              </div>
            </div>'''

new_content = content.replace(old_block, new_block)
open('src/components/layout/Footer.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
