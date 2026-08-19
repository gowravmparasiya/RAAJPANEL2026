content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('src="/products/home-hero-blockboard.png"', 'src="/products/home-hero-blockboard-new.jpg"')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
print('SUCCESS')
