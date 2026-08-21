content = open('src/components/layout/PageTransition.tsx', 'r', encoding='utf-8').read()
content = content.replace('raajpanel-logo.png', 'official-logo.png')
open('src/components/layout/PageTransition.tsx', 'w', encoding='utf-8').write(content)
