import os
import re

filepath = r"c:\Users\Hi\Documents\antigravity\epic-planck\src\data\products.ts"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

new_classic_mr_block = """  {
    slug: "classic-mr-grade-calibrated-plywood",
    category: "Plywood",
    name: "Raajpanel's Classic MR Grade Calibrated Plywood",
    heroImage: "/products/classic-mr-plywood.jpg",
    excerpt: "Raajpanel's Classic MR Grade Calibrated Plywood is a 4-times pressed, Classic Interior-grade Plywood designed for Superior Strength, Dimensional Accuracy, and Smoothness. Made using Neemwood and Eucalyptus core veneers and pressed under uniform temperature and pressure, this Plywood ensures high mechanical strength and uniform thickness throughout the Panel.",
    description: [
      "Raajpanel's Classic MR Grade Calibrated Plywood is a 4-times pressed, Classic Interior-grade Plywood designed for Superior Strength, Dimensional Accuracy, and Smoothness. Made using Neemwood and Eucalyptus core veneers and pressed under uniform temperature and pressure, this Plywood ensures high mechanical strength and uniform thickness throughout the Panel."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "Shield", title: "GLUE LINE", subtitle: "PROTECTION" },
      { iconName: "CloudRain", title: "ALL SEASON", subtitle: "PROTECTION" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `RAAJ PANEL is a premium plywood company that provides high quality plywood products that are uniform and durable, and have versatile applications. Our MR plywood products are 100% calibrated, and double checked for quality. They are also termite proof, eco-friendly, and have glue line protection, and all season protection. These MR plywood products are ideal for modern living spaces, and adds reliability to your furniture, paneling, and interior projects.\\n\\nContact us to learn more about RAAJ PANEL, a trusted MR plywood company.`,
    banner: "RAAJPANEL'S CLASSIC MR GRADE CALIBRATED PLYWOOD",
    specifications: [
      { label: "Type", value: "MR Grade (Moisture Resistant)" },
      { label: "Core", value: "Neem and Eucalyptus" },
      { label: "Pressing", value: "4 Times Pressed for Stability" },
      { label: "Adhesive", value: "Modified Urea Formaldehyde Resin" },
      { label: "Face Veneer", value: "Gurjan / Okumbe" },
      { label: "Calibration", value: "±0.10mm Uniform Thickness" },
      { label: "Conforms to", value: "IS 303:2024" },
      { label: "Applications", value: "Furniture, Paneling, Interiors, Partitions" },
      { label: "Features", value: "Smooth Surface, High Screw Holding, Long Life" }
    ]
  }"""

# Replace
pattern = r'\{\s*slug:\s*"classic-mr-grade-calibrated-plywood".*?whyChooseUs:\s*"[^"]*"\s*\}'
content = re.sub(pattern, new_classic_mr_block, content, flags=re.DOTALL)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated products.ts")
