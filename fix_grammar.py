content = open('src/data/products.ts', 'r', encoding='utf-8').read()

new_content = content.replace('Made from Eucalyptus and Gurjan and advanced calibration technology', 'Made from Eucalyptus and Gurjan using advanced calibration technology')

open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
