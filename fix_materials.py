content = open('src/data/products.ts', 'r', encoding='utf-8').read()

new_content = content.replace('Manufactured using high-quality hardwood', 'Made from Eucalyptus and Gurjan')
new_content = new_content.replace('Crafted using selected hardwood', 'Made from Eucalyptus and Gurjan')

open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
