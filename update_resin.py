content = open('src/data/products.ts', 'r', encoding='utf-8').read()
new_content = content.replace('With E1 Resin bonding and F20 Formaldehyde standard compliance, it is a trusted choice for all furniture, paneling, and interior applications.', 'Our low-emission products are a trusted choice for furniture, panelling, and interior applications.')
new_content = new_content.replace('With E1 Resin bonding and F20 Formaldehyde standard compliance, it is ideal for kitchens, bathrooms, and high-moisture interior applications.', 'Our low-emission products are ideal for kitchens, bathrooms, and high-moisture interior applications.')

# Wait, let's also check descriptions, not just excerpts!
new_content = new_content.replace('With E1 Resin bonding and F20 Formaldehyde standard compliance, it is a trusted choice for all furniture, paneling, and interior applications.', 'Our low-emission products are a trusted choice for furniture, panelling, and interior applications.')

open('src/data/products.ts', 'w', encoding='utf-8').write(new_content)
print('products.ts updated')
