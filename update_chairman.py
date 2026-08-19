content = open('src/app/about/chairman-message/page.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('We take pride in manufacturing 100% Zero-Gap Calibrated Blockboards', "We take pride in manufacturing India's First 100% Zero-Gap Calibrated Blockboards")
open('src/app/about/chairman-message/page.tsx', 'w', encoding='utf-8').write(new_content)
print('chairman-message updated')
