import os
import re

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_bwp_block = """  {
    slug: "100-zero-gap-bwp-grade",
    category: "Block Board",
    name: "Raajpanel's Goldclass BWP Grade Calibrated Blockboard",
    heroImage: "/products/zero-gap-bwp.jpg",
    excerpt: "Engineered for superior performance, Raajpanel's Goldclass BWP Grade Calibrated Blockboard is crafted from 100% Imported Pinewood using Zero-Gap auto-assembly technology and 4-stage hot pressing for unmatched bonding. Designed to perform in all-weather conditions, it is a Boiling Water proof (BWP) Blockboard ideal for Modular Kitchens, Wardrobes, and Wet-area furniture where long-term dimensional stability is crucial.",
    description: [
      "Engineered for superior performance, Raajpanel's Goldclass BWP Grade Calibrated Blockboard is crafted from 100% Imported Pinewood using Zero-Gap auto-assembly technology and 4-stage hot pressing for unmatched bonding. Designed to perform in all-weather conditions, it is a Boiling Water proof (BWP) Blockboard ideal for Modular Kitchens, Wardrobes, and Wet-area furniture where long-term dimensional stability is crucial."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "Shield", title: "GLUE LINE", subtitle: "PROTECTION" },
      { iconName: "CloudRain", title: "ALL SEASON", subtitle: "PROTECTION" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose our zero-gap BWP blockboard:
• This blockboard is engineered with precision to eliminate internal gaps that weaken traditional blockboards.
• Every panel is pressed with boiling water-proof (BWP) grade adhesive, making it resistant to water, humidity, and extreme weather conditions.
• This blockboard not only enhances the lifespan of your furniture but also reduces the risk of bending, cracking, or warping over time.
• Our products are eco-friendly.
• These products are termite-proof and of high quality.
• These products offer glue-line protection and all-season protection

Contact us to check out our BWP blockboards.`,
    banner: "India's 1st 100% Zero-Gap Calibrated Blockboards | RAAJPANEL'S GOLDCLASS BWP GRADE CALIBRATED BLOCKBOARD",
    specifications: [
      { label: "Type", value: "Boiling Water Proof (BWP Grade)" },
      { label: "Core Material", value: "Imported Pinewood (100% Zero Gap Frame)" },
      { label: "Face Veneer", value: "Gurjan" },
      { label: "Pressing", value: "4 Times Pressed with Calibrated Finish" },
      { label: "Adhesive", value: "Phenol Formaldehyde (PF) Resin" },
      { label: "Thickness Available", value: "16mm, 19mm, 25mm" },
      { label: "Conforms to", value: "IS 1659" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Tested for", value: "Screw Holding, Moisture Absorption, Bending Strength, Adhesion" },
      { label: "Boiling Water Resistance", value: "72 Hours Test Passed" }
    ]
  }"""

# Find the block and replace it
# Use regex to replace everything from `slug: "100-zero-gap-bwp-grade",` up to `whyChooseUs: "..."` and the closing `  },`
# The original whyChooseUs uses double quotes, so we match it.
pattern = r'\{\s*slug:\s*"100-zero-gap-bwp-grade".*?whyChooseUs:\s*"[^"]*"\s*\}'
content = re.sub(pattern, new_bwp_block, content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated products.ts")
