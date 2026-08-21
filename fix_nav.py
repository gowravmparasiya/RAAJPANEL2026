content = open('src/components/layout/Navbar.tsx', 'r', encoding='utf-8').read()
content = content.replace('href: "/products#plywood"', 'href: "/products?category=plywood"')
content = content.replace('href: "/products#blockboard"', 'href: "/products?category=blockboard"')
open('src/components/layout/Navbar.tsx', 'w', encoding='utf-8').write(content)
