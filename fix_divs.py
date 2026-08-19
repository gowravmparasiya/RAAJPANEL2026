import codecs
import re
content = codecs.open('src/app/HomeClient.tsx', 'r', 'utf-8').read()

# We might be missing closing divs for the Printed Content Wrapper and the main relative container.
# Let's count them. The div className=\"relative w-full max-w-md ... block needs to be closed.

# Let's just fix it.
fixed = content.replace('</div>\n\n                   </div>\n\n          </div>\n\n        </div>', '</div>\n                   </div>\n                 </div>\n               </div>\n            </div>\n          </div>\n        </div>')

codecs.open('src/app/HomeClient.tsx', 'w', 'utf-8').write(fixed)
