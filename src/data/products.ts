import { LucideIcon, Target, CheckCircle, Bug, Shield, CloudRain, Leaf } from "lucide-react";

export type ProductFeature = {
  iconName: string;
  title: string;
  subtitle?: string;
};

export type Product = {
  slug: string;
  category: "Plywood" | "Block Board";
  name: string;
  heroImage: string;
  excerpt: string;
  description: string[];
  features: ProductFeature[];
  whyChooseUs?: string;
  banner?: string;
  specifications?: { label: string; value: string }[];
};

export const productsData: Product[] = [
    {
    slug: "classic-mr-grade-calibrated-plywood",
    category: "Plywood",
    name: "RAAJPANEL's Classic Calibrated Plywood (MR-COM Grade)",
    heroImage: "/products/classic-plywood-mr.jpg",
    excerpt: "RAAJPANEL's Classic Calibrated Plywood is a 4-times pressed, interior-grade plywood designed for superior strength, dimensional accuracy, and smoothness. With E1 Resin bonding and F20 Formaldehyde standard compliance, it is a trusted choice for all furniture, paneling, and interior applications.",
    description: [
      "RAAJPANEL's Classic Calibrated Plywood (MR-COM Grade) is a 4-times pressed interior-grade plywood designed for superior strength, dimensional accuracy, and a smooth, uniform surface. Bonded with E1 Grade Resin and complying with the F20 Formaldehyde emission standard, it ensures safe, durable performance for everyday indoor applications.",
      "Precisely calibrated to tight tolerances and manufactured by Raaj Wood Products (India), this plywood is ideal for wardrobes, furniture, wall paneling, and partitions — delivering reliability and finish quality that professionals trust."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "QUALITY", subtitle: "CHECKED" },
      { iconName: "Bug", title: "TERMITE &", subtitle: "BORER RESISTANT" },
      { iconName: "CloudRain", title: "WEATHER", subtitle: "RESISTANT" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose RAAJPANEL's Classic Calibrated Plywood:
• 100% calibrated for uniform thickness across every sheet.
• E1 Grade Resin bonding ensures low emission and eco-safe performance.
• F20 Formaldehyde standard compliance for healthy indoor air quality.
• 4-times pressed for maximum density and dimensional stability.
• Weather resistant and suitable for a wide range of interior applications.
• Termite & borer resistant for long-lasting protection.

• Manufactured by Raaj Wood Products (India) with trusted quality control.

Contact us to learn more about RAAJPANEL's Classic Plywood range.`,
    banner: "RAAJPANEL'S CLASSIC CALIBRATED PLYWOOD — PLYWOOD FOR INTERIOR PURPOSES",
    specifications: [
      { label: "Type", value: "\"AA\" Grade | MR-COM (Moisture Resistant Commercial)" },
      { label: "Application", value: "Plywood for Interior Purposes" },
      { label: "Adhesive", value: "E1 Resin (Low Emission, Eco-Friendly)" },
      { label: "Formaldehyde Standard", value: "F20" },
      { label: "Pressing", value: "4 Times Pressed with Calibrated Finish" },
      { label: "Thickness", value: "18mm" },
      { label: "Size", value: "2440mm × 1220mm (8 × 4) / 3048mm × 1220mm (10 × 4)" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Manufacturer", value: "Raaj Wood Products (India)" },
      { label: "Features", value: "Weather Resistant, Eco Friendly, Quality Checked, Termite & Borer Resistant" }
    ]
  },
    {    slug: "classic-bwp-grade-calibrated-plywood",
    category: "Plywood",
    name: "RAAJPANEL's Classic Calibrated Plywood (BWP Grade)",
    heroImage: "/products/classic-plywood-bwp.jpg",
    excerpt: "RAAJPANEL's Classic Calibrated Plywood (BWP Grade) is a 4-times pressed, boiling waterproof plywood engineered for superior strength and long-lasting performance. With E1 Resin bonding and F20 Formaldehyde standard compliance, it is ideal for kitchens, bathrooms, and high-moisture interior applications.",
    description: [
      "RAAJPANEL's Classic Calibrated Plywood (BWP Grade) is a 4-times pressed interior plywood delivering exceptional resistance to boiling water, moisture, and termite attacks. Bonded with E1 Grade Resin and complying with the F20 Formaldehyde standard, it ensures safe, durable performance across demanding indoor environments.",
      "Precision-calibrated to tight tolerances and manufactured by Raaj Wood Products (India), this BWP plywood is ideal for modular kitchens, bathroom cabinets, wet-area furniture, and any interior application where moisture resistance is critical."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "QUALITY", subtitle: "CHECKED" },
      { iconName: "Bug", title: "TERMITE &", subtitle: "BORER RESISTANT" },
      { iconName: "CloudRain", title: "WEATHER", subtitle: "RESISTANT" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose RAAJPANEL's Classic BWP Calibrated Plywood:
• 100% calibrated for uniform thickness and machining accuracy.
• E1 Grade Resin bonding for low-emission, eco-safe performance.
• F20 Formaldehyde standard compliance for healthy indoor environments.
• 4-times pressed for maximum strength and dimensional stability.
• Boiling Water Proof (BWP) — tested for 72 hours of water immersion.
• Weather resistant for broad climatic conditions.
• Termite & borer resistant for long-lasting protection.

• Manufactured by Raaj Wood Products (India).

Contact us to learn more about RAAJPANEL's Classic BWP Plywood.`,
    banner: "RAAJPANEL'S CLASSIC CALIBRATED PLYWOOD — PLYWOOD FOR INTERIOR PURPOSES",
    specifications: [
      { label: "Type", value: "\"AA\" Grade | BWP (Boiling Water Proof)" },
      { label: "Application", value: "Plywood for Interior Purposes" },
      { label: "Adhesive", value: "E1 Resin (Low Emission, Eco-Friendly)" },
      { label: "Formaldehyde Standard", value: "F20" },
      { label: "Pressing", value: "4 Times Pressed with Calibrated Finish" },
      { label: "Thickness", value: "18mm" },
      { label: "Size", value: "2440mm × 1220mm (8 × 4) / 3048mm × 1220mm (10 × 4)" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Water Resistance", value: "72 Hours Boiling Test Passed" },
      { label: "Manufacturer", value: "Raaj Wood Products (India)" },
      { label: "Features", value: "Weather Resistant, Eco Friendly, Quality Checked, Termite & Borer Resistant" }
    ]
  },
  {
    slug: "goldclass-bwp-calibrated-plywood",
    category: "Plywood",
    name: "Gold Class BWP Grade Calibrated Plywood",
    heroImage: "/products/goldclass-bwp-plywood.jpg",
    excerpt: "Gold Class BWP Grade Calibrated Plywood is engineered for premium projects that demand superior waterproof strength and flawless finish. Manufactured using high-quality hardwood and advanced calibration technology, it ensures consistent thickness and durability.\n\nDesigned for performance in extreme conditions, this plywood offers excellent resistance to moisture, making it ideal for both residential and commercial applications that require lasting reliability.",
    description: [
      "Gold Class BWP Grade Calibrated Plywood is a premium-grade plywood designed to meet the demands of high-end projects where quality, durability, and finish matter the most. Crafted using selected hardwood and bonded with superior quality waterproof resins, it undergoes advanced calibration to achieve uniform thickness across every sheet. This precision not only enhances its structural stability but also ensures a smooth surface that is perfect for lamination, veneers, and intricate finishes, making it a preferred choice for luxury interiors and designer projects.",
      "Built to perform exceptionally in moist and humid conditions, Goldclass BWP Plywood offers 100% boiling waterproof (BWP) performance, making it ideal for applications exposed to water and weather changes. Whether it’s modular kitchens, bathroom cabinets, or premium office furniture, this plywood guarantees long-lasting strength and resistance against warping, swelling, and termite attacks. It’s the perfect combination of durability, elegance, and reliability, elevating the aesthetics and lifespan of every project it becomes a part of."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "DOUBLE", subtitle: "CHECKED QUALITY" },
      { iconName: "Bug", title: "TERMITE", subtitle: "PROOF" },
      { iconName: "CloudRain", title: "ALL SEASON", subtitle: "PROTECTION" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: "Here are some reasons to choose RAAJPANEL’S Gold Class BWP calibrated plywood products:\n• These products have been intricately engineered for superior strength and durability.\n• We also offer superior calibrations.\n• These products have a consistent thickness.\n• Our products are eco-friendly.\n• These products are termite-proof and of high quality.\n\nContact us to learn more about BWP calibrated plywood products."
  },

  {
    slug: "100-zero-gap-bwp-grade",
    category: "Block Board",
    name: "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard (BWP Grade)",
    heroImage: "/products/goldclass-blockboard-10x4-mr.png",
    excerpt: "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard (BWP Grade) is India's 1st 100% Zero-Gap Calibrated Pine Blockboard — crafted from 100% Imported Pinewood with E1 Resin bonding. Each panel is 4-times hot-pressed using a Zero-Gap auto-assembled frame, offering unmatched dimensional stability and full boiling waterproof performance.",
    description: [
      "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard (BWP Grade) is India's 1st 100% Zero-Gap Calibrated Pine Blockboard. Crafted from 100% Imported Pinewood and bonded with E1 Grade Resin, each panel is 4-times hot-pressed using a Zero-Gap auto-assembled frame. This ensures perfect bonding, uniform density, and exceptional resistance to water, humidity, and extreme weather conditions.",
      "Available in 2440mm × 1220mm (8×4) format and precision-calibrated to tight tolerances, this BWP blockboard conforms to IS 1659:2004 standards. Every panel is tested for weather resistance, termite & borer resistance — delivered by Raaj Wood Products (India)."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "QUALITY", subtitle: "CHECKED" },
      { iconName: "Bug", title: "TERMITE &", subtitle: "BORER RESISTANT" },
      { iconName: "CloudRain", title: "WEATHER", subtitle: "RESISTANT" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose RAAJPANEL's Gold Class BWP Blockboard:
• Manufactured with 100% Imported Pinewood core for superior strength and reliability.
• Zero-Gap Technology eliminates internal gaps for better load-bearing capacity and structural integrity.
• E1 Grade Resin bonding ensures safe, low-emission adhesive performance.
• 4-times hot-pressed for maximum density, flatness, and dimensional accuracy.
• Boiling Water Proof (BWP) — ideal for kitchens, bathrooms, and wet-area furniture.

• Weather resistant and suitable for both interior and semi-exterior conditions.
• Termite & borer resistant for long-lasting protection.
• Eco-friendly manufacturing by Raaj Wood Products (India).
• Backed by a 20-Year product warranty.

Contact us to learn more about our Gold Class BWP Blockboard range.`,
    banner: "India's 1st 100% Zero-Gap Calibrated Blockboards | RAAJPANEL's GOLD CLASS BWP GRADE CALIBRATED BLOCKBOARD",
    specifications: [
      { label: "Type", value: "\"AA\" Grade | BWP (Boiling Water Proof)" },
      { label: "Standard", value: "IS 1659:2004" },
      { label: "Core Material", value: "100% Imported Pinewood (Zero-Gap Auto-Assembled Frame)" },
      { label: "Adhesive", value: "E1 Resin (Low Emission, Eco-Friendly)" },
      { label: "Face Veneer", value: "Gurjan" },
      { label: "Pressing", value: "4 Times Hot Pressed with Calibrated Finish" },
      { label: "Thickness", value: "19mm" },
      { label: "Size", value: "2440mm × 1220mm (8 × 4)" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Water Resistance", value: "72 Hours Boiling Test Passed" },
      { label: "Warranty", value: "20 Years" },
      { label: "Manufacturer", value: "Raaj Wood Products (India)" },
      { label: "Features", value: "Weather Resistant, Eco Friendly, Quality Checked, Termite & Borer Resistant" }
    ]
  },
  {
    slug: "100-zero-gap-mr-grade",
    category: "Block Board",
    name: "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard (MR Grade)",
    heroImage: "/products/goldclass-blockboard-10x4-mr.png",
    excerpt: "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard is India's 1st 100% Zero-Gap Calibrated Pine Blockboard — a 10×4 blockboard crafted from 100% Imported Pinewood with E1 Resin bonding. Each panel is 4-times pressed using advanced hydraulic technology and constructed with a Zero-Gap auto-assembled frame, ensuring perfect bonding, uniform density, and exceptional stability for high-end furniture and interiors.",
    description: [
      "RAAJPANEL's Gold Class Zero-Gap Calibrated Blockboard is India's 1st 100% Zero-Gap Calibrated Pine Blockboard. Crafted from 100% Imported Pinewood and bonded with E1 Grade Resin, each panel is 4-times pressed under advanced hydraulic technology using a Zero-Gap auto-assembled frame. This ensures perfect bonding, uniform density, and exceptional dimensional stability — making it the ideal choice for wardrobes, modular furniture, doors, and premium interior applications that demand precision and longevity.",
      "Available in a 10×4 format (3048mm × 1220mm) and precision-calibrated to tight tolerances, this blockboard conforms to IS 1659:2004 standards. Every panel is tested for weather resistance, termite & borer resistance — delivered by Raaj Wood Products (India), a name synonymous with quality and trust."
    ],
    features: [
      { iconName: "Target", title: "100%", subtitle: "CALIBRATED" },
      { iconName: "CheckCircle", title: "QUALITY", subtitle: "CHECKED" },
      { iconName: "Bug", title: "TERMITE &", subtitle: "BORER RESISTANT" },
      { iconName: "CloudRain", title: "WEATHER", subtitle: "RESISTANT" },
      { iconName: "Leaf", title: "ECO-", subtitle: "FRIENDLY" }
    ],
    whyChooseUs: `Here are some reasons to choose RAAJPANEL's Gold Class MR Grade Blockboard:
• Manufactured with 100% Imported Pinewood core for superior strength and reliability.
• Zero-Gap Technology eliminates internal gaps for better load-bearing capacity and structural integrity.
• E1 Grade Resin bonding ensures safe, low-emission adhesive performance.
• 4-times hot-pressed for maximum density, flatness, and dimensional accuracy.

• Weather resistant and suitable for a wide range of interior dry conditions.
• Termite & borer resistant for long-lasting protection.
• Eco-friendly manufacturing by Raaj Wood Products (India).
• Backed by a 20-Year product warranty.

Contact us to learn more about our Gold Class Blockboard range.`,
    banner: "India's 1st 100% Zero-Gap Calibrated Blockboards | RAAJPANEL's GOLD CLASS MR GRADE CALIBRATED BLOCKBOARD",
    specifications: [
      { label: "Type", value: "\"AA\" Grade | Moisture Resistant (MR Grade)" },
      { label: "Standard", value: "IS 1659:2004" },
      { label: "Core Material", value: "100% Imported Pinewood (Zero-Gap Auto-Assembled Frame)" },
      { label: "Adhesive", value: "E1 Resin (Low Emission, Eco-Friendly)" },
      { label: "Face Veneer", value: "Gurjan" },
      { label: "Pressing", value: "4 Times Hot Pressed with Calibrated Finish" },
      { label: "Thickness", value: "19mm" },
      { label: "Size", value: "2440mm × 1220mm (8 × 4) / 3048mm × 1220mm (10 × 4)" },
      { label: "Calibration Tolerance", value: "±0.10mm" },
      { label: "Warranty", value: "20 Years" },
      { label: "Manufacturer", value: "Raaj Wood Products (India)" },
      { label: "Features", value: "Weather Resistant, Eco Friendly, Quality Checked, Termite & Borer Resistant" }
    ]
  },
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
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find(p => p.slug === slug);
}
