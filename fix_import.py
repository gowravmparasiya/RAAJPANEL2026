content = open('src/app/blog/page.tsx', 'r', encoding='utf-8').read()
content = content.replace('import { useState } from "react";', 'import { useState, useEffect } from "react";')
open('src/app/blog/page.tsx', 'w', encoding='utf-8').write(content)
print("Fixed useEffect import")
