content = open('src/components/layout/Navbar.tsx', 'r', encoding='utf-8').read()
new_content = content.replace('{ name: "Classic BWP Grade Calibrated Plywood", href: "/products/goldclass-bwp-calibrated-plywood" }', '{ name: "Goldclass BWP Grade Calibrated Plywood", href: "/products/goldclass-bwp-calibrated-plywood" }')
open('src/components/layout/Navbar.tsx', 'w', encoding='utf-8').write(new_content)
