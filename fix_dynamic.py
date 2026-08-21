content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

content = content.replace("spec.value.split('|')[0].strip() if '|' in spec.value else spec.value", "spec.value.includes('|') ? spec.value.split('|')[0].trim() : spec.value")

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
