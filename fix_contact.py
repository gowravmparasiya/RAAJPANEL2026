content = open('src/app/contact/page.tsx', 'r', encoding='utf-8').read()

old_block = '''<a href="tel:+919449257878" className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm block hover:border-brand-primary/20 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6 group-hover:scale-110 group-hover:border-[#C59B27]/50 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">PHONE</div>
                <div className="text-brand-primary font-medium group-hover:text-[#C59B27] transition-colors">+91 94492 57878</div>
              </a>'''

new_block = '''<div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm block hover:border-brand-primary/20 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6 group-hover:scale-110 group-hover:border-[#C59B27]/50 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">PHONE</div>
                <div className="flex flex-col gap-2 mt-1">
                  <a href="tel:+919449257878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 94492 57878</a>
                  <a href="tel:+919008298278" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 90082 98278</a>
                  <a href="tel:+919898027878" className="text-brand-primary font-medium hover:text-[#C59B27] transition-colors block">+91 98980 27878</a>
                </div>
              </div>'''

new_content = content.replace(old_block, new_block)
open('src/app/contact/page.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
