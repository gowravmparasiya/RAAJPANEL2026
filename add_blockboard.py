import os

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Rename existing
content = content.replace('name: "100% Zero-Gap BWP Grade",', 'name: "Gold Class BWP Grade 100% Zero Gap Calibrated Blockboard",')
content = content.replace('name: "100% Zero-Gap MR Grade Blockboard",', 'name: "Gold Class MR Grade 100% Zero Gap Calibrated Blockboard",')

# 2. Add "Classic Blockboards"
# Find the end of the array
array_end = content.rfind('  }\n];')

new_product = """  },
  {
    slug: "classic-blockboards",
    category: "Block Board",
    name: "Classic Blockboards",
    heroImage: "/products/zero-gap-mr.jpg",
    excerpt: "Classic Blockboards are designed to deliver reliable performance for everyday interior applications. Combining strength and dimensional stability, these boards provide a smooth surface for laminating or painting.",
    description: [
      "Crafted with select timber and bonded under high pressure, Classic Blockboards are the go-to choice for dependable interior woodwork. They provide excellent screw-holding capacity and resistance to warping.",
      "Perfect for making cabinets, shelves, and lightweight doors, this blockboard is engineered for longevity while being economical and easy to work with for carpenters."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: "Classic Blockboards offer the perfect balance of cost-efficiency and performance. They are lightweight, durable, and easy to handle for a variety of residential projects."
"""

if "Classic Blockboards" not in content:
    content = content[:array_end] + new_product + content[array_end:]

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated products.ts")
