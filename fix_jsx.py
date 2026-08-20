content = open('src/app/products/page.tsx', 'r', encoding='utf-8').read()

content = content.replace('          </motion.div>\n        \n)}', '          </motion.div>\n        </div>\n)}')
content = content.replace('          </motion.div>\n        \n)}</div>', '          </motion.div>\n        </div>\n)}')

open('src/app/products/page.tsx', 'w', encoding='utf-8').write(content)
print('SUCCESS')
