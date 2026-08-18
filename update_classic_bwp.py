import os
import re

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_classic_bwp_block = """  {
    slug: "classic-bwp-grade-calibrated-plywood",
    category: "Plywood",
    name: "Raajpanel's Classic BWP Grade Calibrated Plywood",
    heroImage: "/products/classic-bwp-plywood.jpg",
    excerpt: "Raajpanel Classic BWP Grade Calibrated Plywood is manufactured using a composed core veneer construction to ensure perfect layering and uniform bonding strength. Engineered for long-lasting performance, it offers excellent resistance to Boiling Water, Moisture, and Termite Attacks - making it suitable for both interior and semi-exterior applications.",
    description: [
      "Raajpanel Classic BWP Grade Calibrated Plywood is manufactured using a composed core veneer construction to ensure perfect layering and uniform bonding strength. Engineered for long-lasting performance, it offers excellent resistance to Boiling Water, Moisture, and Termite Attacks - making it suitable for both interior and semi-exterior applications."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "Shield", title: "GLUE LINE", subtitle: "PROTECTION" },
      { iconName: "CloudRain", title: "ALL SEASON", subtitle: "PROTECTION" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose RAAJ PANEL’S BWP plywood products:
• These products have been intricately engineered for superior strength and durability.
• We also offer superior calibrations.
• These products have a consistent thickness.
• Our products are eco-friendly.
• These products are termite-proof and of high quality.
• These products offer glue-line protection and all-season production.`,
    banner: "RAAJPANEL'S CLASSIC BWP GRADE CALIBRATED PLYWOOD",
    specifications: [
      { label: "Type", value: "BWP Grade (Boiling Water Proof)" },
      { label: "Core Construction", value: "Composed Eucalyptus Core Veneer" },
      { label: "Adhesive", value: "Phenol Formaldehyde Resin (PF)" },
      { label: "Pressing", value: "Multi-Stage Pressed for Dimensional Accuracy" },
      { label: "Face Veneer", value: "Gurjan / Okumbe" },
      { label: "Calibration", value: "±0.10mm" },
      { label: "Conforms to", value: "IS 303:2024 Standards" },
      { label: "Water Resistance", value: "72 Hours Boiling Test Passed" },
      { label: "Applications", value: "Kitchens, Bathrooms, Outdoor Furniture, Wet Areas" }
    ]
  }"""

# Replace
pattern = r'\{\s*slug:\s*"classic-bwp-grade-calibrated-plywood".*?whyChooseUs:\s*"[^"]*"\s*\}'
content = re.sub(pattern, new_classic_bwp_block, content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated products.ts")
