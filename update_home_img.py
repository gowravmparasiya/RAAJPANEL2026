content = open('src/app/HomeClient.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('src="/products/goldclass-blockboard-10x4-uploaded.png"', 'src="/products/goldclass-blockboard-10x4-home.jpg"')
open('src/app/HomeClient.tsx', 'w', encoding='utf-8').write(new_content)
print("SUCCESS")
