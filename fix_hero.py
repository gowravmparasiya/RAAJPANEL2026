content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
start_marker = '{/* Right Image Section */}'
end_marker = '{/* WhatsApp Float */}'
if start_marker in content and end_marker in content:
    start_idx = content.find(start_marker)
    end_idx = content.find(end_marker)
    
    new_section = '''{/* Right Image Section */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-end justify-center pt-8 md:pt-0 animate-fade-left">
            <div className="relative w-full max-w-md lg:max-w-[450px] overflow-hidden shadow-2xl rounded-sm">
              <img src="/products/home-hero-blockboard.png" alt="100% Zero-Gap Calibrated Blockboard" className="w-full h-auto drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      '''
    
    new_content = content[:start_idx] + new_section + content[end_idx:]
    open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
    print("SUCCESS")
else:
    print("MARKERS NOT FOUND")
