content = open('src/app/layout.tsx', 'r', encoding='utf-8').read()

if "import { PageTransition }" not in content:
    content = content.replace('import { GlobalCTA } from "@/components/layout/GlobalCTA";', 'import { GlobalCTA } from "@/components/layout/GlobalCTA";\nimport { PageTransition } from "@/components/layout/PageTransition";')
    content = content.replace('<main className="flex-grow">\n          {children}\n        </main>', '<main className="flex-grow flex flex-col">\n          <PageTransition>\n            {children}\n          </PageTransition>\n        </main>')
    open('src/app/layout.tsx', 'w', encoding='utf-8').write(content)
    print("layout updated")
