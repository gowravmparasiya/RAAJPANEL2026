import os
import re

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update the Product type
if 'banner?: string;' not in content:
    content = content.replace(
        '  whyChooseUs?: string;',
        '  whyChooseUs?: string;\n  banner?: string;\n  specifications?: { label: string; value: string }[];'
    )

# 2. Extract the MR Grade Blockboard and replace it
# Use a robust replacement block for the specific product slug "100-zero-gap-mr-grade"

new_mr_block = """  {
    slug: "100-zero-gap-mr-grade",
    category: "Block Board",
    name: "Raajpanel's Goldclass MR Grade Calibrated Blockboard",
    heroImage: "/products/zero-gap-mr.jpg",
    excerpt: "Raajpanel's Goldclass MR Grade Calibrated Blockboard is India's 1st 100% Zero-Gap Calibrated Pine Blockboard, crafted from superior imported pinewood. Each Panel is 4-times pressed using advanced hydraulic technology and constructed with a Zero-Gap auto-assembled frame, ensuring perfect bonding, uniform density, and exceptional stability. The boards are precisely calibrated for a smooth, uniform surface — making them ideal for high-end furniture and interiors requiring precision and durability.",
    description: [
      "Raajpanel's Goldclass MR Grade Calibrated Blockboard is India's 1st 100% Zero-Gap Calibrated Pine Blockboard, crafted from superior imported pinewood. Each Panel is 4-times pressed using advanced hydraulic technology and constructed with a Zero-Gap auto-assembled frame, ensuring perfect bonding, uniform density, and exceptional stability. The boards are precisely calibrated for a smooth, uniform surface — making them ideal for high-end furniture and interiors requiring precision and durability."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "Shield", title: "GLUE LINE", subtitle: "PROTECTION" },
      { iconName: "CloudRain", title: "ALL SEASON", subtitle: "PROTECTION" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: "Here are some reasons to choose RAAJ PANEL’S MR Grade Blockboard products:\\n• MR particle boards are manufactured with 100% imported pinewood core for strength and reliability.\\n• Zero-Gap Technology ensures no internal gaps for better load-bearing capacity in the MR particle board.\\n• Moisture-resistant (MR Grade) properties make this product suitable for dry interior conditions.\\n• Our products are eco-friendly.\\n• These products are termite-proof and of high quality.\\n• These products offer glue-line protection and all-season protection\\n\\nContact us to learn more about our blockboard products.",
    banner: "India's 1st 100% Zero-Gap Calibrated Blockboards | RAAJPANEL'S GOLDCLASS MR GRADE CALIBRATED BLOCKBOARD",
    specifications: [
      { label: "Type", value: "Moisture Resistant (MR Grade)" },
      { label: "Core Material", value: "Imported Pinewood (100% Zero Gap Frame)" },
      { label: "Face Veneer", value: "Gurjan" },
      { label: "Pressing", value: "4 Times Pressed with Calibrated Finish" },
      { label: "Adhesive", value: "Premium MR Synthetic Resin (Phenol-Modified)" },
      { label: "Thickness Available", value: "16mm, 19mm, 25mm" },
      { label: "Conforms to", value: "IS 1659" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Tested for", value: "Screw Holding, Moisture Absorption, Bending Strength, Adhesion" }
    ]
  }"""

# Find the block and replace it
# We will just use regex to replace everything from `slug: "100-zero-gap-mr-grade",` up to `whyChooseUs: "..."` and the closing `  },`
pattern = r'\{\s*slug:\s*"100-zero-gap-mr-grade".*?whyChooseUs:\s*"[^"]*"\s*\}'
content = re.sub(pattern, new_mr_block, content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated products.ts")
