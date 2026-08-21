import re

content = open('src/app/blog/page.tsx', 'r', encoding='utf-8').read()

if '"use client"' not in content:
    content = '"use client";\n' + content

if 'import { articles }' not in content:
    content = content.replace('import { Search, ArrowRight } from "lucide-react";', 'import { Search, ArrowRight, X } from "lucide-react";\nimport { articles } from "@/data/blog";')

state_injection = """
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<any | null>(null);

  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedPost]);
"""
content = re.sub(r'const \[activeFilter, setActiveFilter\] = useState\("All"\);\n\s*const \[searchQuery, setSearchQuery\] = useState\(""\);', state_injection, content, count=1)

card_pattern = r'<motion\.div\s+key=\{post\.slug\}\s+layout\s+initial=\{\{ opacity: 0, y: 30 \}\}\s+animate=\{\{ opacity: 1, y: 0 \}\}\s+exit=\{\{ opacity: 0, scale: 0\.95 \}\}\s+transition=\{\{ duration: 0\.4, delay: idx \* 0\.1 \}\}\s+>\s+<Link href=\{post\.slug \? `/blog/\$\{post\.slug\}` : "#"\} className="block h-full">'

new_card = """<motion.div
                  key={post.slug}
                  layoutId={`blog-card-${post.slug}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <div onClick={() => setSelectedPost(post)} className="block h-full cursor-pointer">"""

content = re.sub(card_pattern, new_card, content, count=1)

# Now, we know we replaced the opening tag, we just need to replace the single </Link> inside the map.
# The map ends around `))} \n </AnimatePresence>`
grid_start = content.find('{filteredPosts.map(')
grid_content = content[grid_start:]
grid_content = re.sub(r'</Link>\s*</motion\.div>', '</div>\n                </motion.div>', grid_content, count=1)
content = content[:grid_start] + grid_content


overlay = """
      {/* Expanding Drawer Overlay */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            layoutId={`blog-card-${selectedPost.slug}`}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto w-full h-full"
          >
            <div className="relative w-full min-h-screen bg-white">
              {/* Sticky Close Button */}
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="fixed top-6 right-6 md:top-8 md:right-8 w-12 h-12 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center z-50 border border-gray-200 shadow-sm hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-brand-primary" />
              </motion.button>

              {/* Drawer Content */}
              <div className="w-full h-[40vh] md:h-[60vh] relative">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 container mx-auto">
                  <div className="flex items-center gap-4 text-white/80 font-bold tracking-widest text-xs uppercase mb-4">
                    <span>{selectedPost.category}</span>
                    <div className="w-1 h-1 rounded-full bg-[#C59B27]"></div>
                    <span>{selectedPost.time}</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-white max-w-5xl leading-tight">
                    {selectedPost.title}
                  </h1>
                </div>
              </div>

              <div className="container mx-auto px-6 md:px-16 py-16 max-w-4xl">
                <div className="flex items-center gap-4 mb-12 pb-8 border-b border-gray-100">
                  <div className="w-12 h-12 rounded-full bg-brand-primary/5 flex items-center justify-center text-[#C59B27] font-bold text-xl">
                    R
                  </div>
                  <div>
                    <div className="font-bold text-brand-primary">{selectedPost.author}</div>
                    <div className="text-sm text-brand-primary/60">{selectedPost.date}</div>
                  </div>
                </div>

                <div className="prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-headings:text-brand-primary prose-p:text-brand-primary/80 prose-a:text-[#C59B27]">
                  {articles[selectedPost.slug as keyof typeof articles]?.content?.map((block: any, i: number) => {
                    if (block.type === 'p') return <p key={i}>{block.text}</p>;
                    if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>;
                    if (block.type === 'ul') return (
                      <ul key={i}>
                        {block.items.map((item: string, j: number) => <li key={j}>{item}</li>)}
                      </ul>
                    );
                    return null;
                  })}
                  {!articles[selectedPost.slug as keyof typeof articles] && (
                    <p>Loading full article content...</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
"""

content = content.replace('    </main>\n  );\n}', overlay + '    </main>\n  );\n}')

open('src/app/blog/page.tsx', 'w', encoding='utf-8').write(content)
print("Injected FLIP Drawer super cleanly")
