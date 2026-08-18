export interface AppBenefit {
  title: string;
  description: string;
  iconName: string;
}

export interface ApplicationData {
  slug: string;
  title: string;
  heroSubtitle: string;
  heroImageText: string;
  description: string[];
  benefits: AppBenefit[];
  backgroundImages: {
    hero: string;
    secondary1: string;
    secondary2: string;
  };
}

export const applicationsData: ApplicationData[] = [
  {
    slug: "luxury-homes",
    title: "Luxury Homes",
    heroSubtitle: "Foundation for bespoke residential interiors.",
    heroImageText: "CRAFTED FOR LUXURY HOMES.",
    description: [
      "When it comes to luxury homes, every detail matters. From expansive living rooms to intimate private quarters, the foundation of premium interior design rests on materials that offer both structural integrity and a flawless canvas for aesthetic expression.",
      "RAAJPANEL provides the ultimate substrate for bespoke residential projects. Our 100% Zero-Gap calibrated blockboards and premium BWP grade plywood ensure that intricate veneers, high-end laminates, and custom paints sit perfectly flat, with no undulations or warping over time.",
      "Whether you are designing a statement wall, custom cabinetry, or architectural ceilings, our precision-engineered panels deliver the strength and timeless elegance that luxury residential spaces demand."
    ],
    benefits: [
      {
        title: "Flawless Finish",
        description: "Zero surface undulation ensures veneers and laminates look pristine.",
        iconName: "Target"
      },
      {
        title: "Borer & Termite Proof",
        description: "Treated with advanced chemicals to protect your investment for decades.",
        iconName: "Bug"
      },
      {
        title: "High Load Bearing",
        description: "Exceptional structural strength for heavy cabinetry and large furniture.",
        iconName: "Shield"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-luxury-homes.jpg",
      secondary1: "/app-backgrounds/app-1.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "modular-kitchens",
    title: "Modular Kitchens",
    heroSubtitle: "Moisture-resistant cabinetry that lasts.",
    heroImageText: "CRAFTED FOR MODULAR KITCHENS.",
    description: [
      "The modern kitchen is the heart of the home, but it is also one of the most demanding environments for interior materials. Constant exposure to moisture, heat, and heavy daily usage requires substrates that are exceptionally resilient.",
      "RAAJPANEL's Boiling Water Proof (BWP) grade plywood is engineered specifically for these challenging conditions. Bonded with high-quality phenol formaldehyde synthetic resins, our panels offer superior resistance to water and high humidity.",
      "With high screw-holding capacity and calibrated uniform thickness, our plywood ensures that modular hardware, hinges, and heavy drawers remain securely fastened and perfectly aligned for a lifetime of smooth operation."
    ],
    benefits: [
      {
        title: "Boiling Water Proof",
        description: "Tested for 72 hours in boiling water without delamination.",
        iconName: "CloudRain"
      },
      {
        title: "High Screw Holding",
        description: "Ensures heavy kitchen drawers and hinges never come loose.",
        iconName: "Target"
      },
      {
        title: "Dimensionally Stable",
        description: "Resists warping and bending even under extreme temperature changes.",
        iconName: "CheckCircle"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-modular-kitchens.jpg",
      secondary1: "/app-backgrounds/app-2.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "wardrobes",
    title: "Wardrobes",
    heroSubtitle: "Flat, stable panels for perfect shutters.",
    heroImageText: "CRAFTED FOR WARDROBES.",
    description: [
      "Wardrobes require large, continuous panels that must remain perfectly straight. Even a millimeter of warping can result in doors that don't close properly, gaps that let in dust, and a compromised aesthetic.",
      "RAAJPANEL's calibrated plywood and blockboards are manufactured using advanced European calibration technology, ensuring uniform thickness across the entire sheet. This precision is critical for creating tall wardrobe shutters that remain perfectly aligned.",
      "Our compact core filling and zero-gap technology provide the density needed for smooth sliding mechanisms and heavy-duty hinges, delivering wardrobes that look stunning and function flawlessly."
    ],
    benefits: [
      {
        title: "Warp Resistant",
        description: "Engineered to stay perfectly straight, ideal for tall wardrobe doors.",
        iconName: "Shield"
      },
      {
        title: "Uniform Thickness",
        description: "Advanced calibration ensures seamless alignment of shutters.",
        iconName: "Target"
      },
      {
        title: "Smooth Surface",
        description: "The perfect substrate for premium laminates, PU paints, and veneers.",
        iconName: "CheckCircle"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-wardrobes.jpg",
      secondary1: "/app-backgrounds/app-3.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "corporate-offices",
    title: "Corporate Offices",
    heroSubtitle: "Sleek, durable paneling for professional environments.",
    heroImageText: "CRAFTED FOR CORPORATE OFFICES.",
    description: [
      "Corporate environments require a delicate balance between sophisticated aesthetics and commercial-grade durability. From impressive reception desks and executive suites to highly trafficked open-plan workstations, the materials used must reflect the brand's identity while withstanding intense daily use.",
      "RAAJPANEL delivers the precision required for sleek, modern office designs. Our calibrated panels provide the structural integrity needed for expansive conference tables, seamless wall paneling, and acoustic treatments.",
      "With a commitment to low formaldehyde emissions, our eco-friendly plywood also contributes to healthier indoor air quality, making it the responsible choice for modern, sustainable workspaces."
    ],
    benefits: [
      {
        title: "Commercial Durability",
        description: "High impact resistance for highly trafficked office environments.",
        iconName: "Shield"
      },
      {
        title: "Eco-Friendly",
        description: "Low emission panels for healthier indoor air quality.",
        iconName: "Leaf"
      },
      {
        title: "Precision Engineering",
        description: "Perfect for seamless joinery in executive suites and conference rooms.",
        iconName: "Target"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-corporate-offices.jpg",
      secondary1: "/app-backgrounds/app-4.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    heroSubtitle: "Creating memorable guest experiences with premium finishes.",
    heroImageText: "CRAFTED FOR HOSPITALITY.",
    description: [
      "In the hospitality industry, the ambiance is as important as the service. Hotels, resorts, and high-end restaurants require interiors that immediately communicate luxury, comfort, and impeccable standards.",
      "RAAJPANEL's premium plywood and blockboards serve as the hidden strength behind stunning hotel lobbies, custom bar counters, and bespoke guest room furniture. Our zero-gap technology ensures that the decorative surfaces—whether rare veneers or intricate marquetry—are supported by a flawlessly smooth base.",
      "Built to endure the rigors of high guest turnover, our panels offer the longevity and aesthetic perfection required to keep hospitality spaces looking pristine year after year."
    ],
    benefits: [
      {
        title: "Aesthetic Perfection",
        description: "Provides a flawless base for the most luxurious decorative finishes.",
        iconName: "Target"
      },
      {
        title: "High Durability",
        description: "Built to withstand the wear and tear of high guest turnover.",
        iconName: "Shield"
      },
      {
        title: "Moisture Resistant",
        description: "Ideal for luxurious hotel bathrooms and spa areas.",
        iconName: "CloudRain"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-hospitality.jpg",
      secondary1: "/app-backgrounds/app-5.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "retail",
    title: "Retail",
    heroSubtitle: "High-traffic durability meeting high-end aesthetics.",
    heroImageText: "CRAFTED FOR RETAIL.",
    description: [
      "Retail spaces demand interiors that captivate customers while standing up to constant foot traffic and frequent merchandising updates. The fixtures and displays must highlight the products without showing premature signs of wear.",
      "RAAJPANEL offers the structural rigidity needed for heavy-duty retail shelving, display islands, and checkout counters. Our calibrated thickness guarantees precise joinery, essential for modern, minimalist retail designs where every seam is visible.",
      "From boutique showrooms to large department stores, our panels provide the reliable foundation needed to build engaging, durable, and visually striking retail environments."
    ],
    benefits: [
      {
        title: "Structural Rigidity",
        description: "Exceptional load-bearing capacity for heavy product displays.",
        iconName: "Shield"
      },
      {
        title: "Impact Resistant",
        description: "Tough core construction withstands shopping carts and foot traffic.",
        iconName: "Target"
      },
      {
        title: "Versatile Application",
        description: "Easily machinable for custom curved displays and intricate fixtures.",
        iconName: "CheckCircle"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-retail.jpg",
      secondary1: "/app-backgrounds/app-6.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "education",
    title: "Education",
    heroSubtitle: "Safe, resilient materials for modern learning spaces.",
    heroImageText: "CRAFTED FOR EDUCATION.",
    description: [
      "Educational institutions require materials that prioritize safety, longevity, and hygiene. From kindergarten classrooms to university lecture halls, furniture and fixtures endure intense, daily use.",
      "RAAJPANEL's robust plywood is engineered to absorb impact and resist wear. Our panels are used to construct durable desks, library shelving, laboratory benches, and locker rooms that can survive generations of students.",
      "Treated against borers and termites, and manufactured with non-toxic resins, our panels ensure a safe, healthy, and distraction-free environment for learning and development."
    ],
    benefits: [
      {
        title: "Impact & Wear Resistant",
        description: "Survives the intense daily usage of active student environments.",
        iconName: "Shield"
      },
      {
        title: "Safe & Non-Toxic",
        description: "Manufactured with low-emission resins for safer classroom air.",
        iconName: "Leaf"
      },
      {
        title: "Termite Protected",
        description: "Ensures long-term structural integrity of school infrastructure.",
        iconName: "Bug"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-education.jpg",
      secondary1: "/app-backgrounds/app-7.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    heroSubtitle: "Hygienic, reliable substrates for clinical settings.",
    heroImageText: "CRAFTED FOR HEALTHCARE.",
    description: [
      "In hospitals, clinics, and laboratories, hygiene and durability are paramount. The materials used must be easy to clean, resistant to chemicals, and capable of supporting heavy medical equipment.",
      "RAAJPANEL provides the stable, calibrated foundation necessary for clinical cabinetry, reception desks, and patient room furniture. Our panels ensure that laminates and antibacterial surfaces adhere perfectly, eliminating gaps where pathogens could hide.",
      "With high moisture resistance and exceptional screw-holding capacity, our plywood guarantees that critical healthcare infrastructure remains functional, sterile, and structurally sound under all conditions."
    ],
    benefits: [
      {
        title: "Seamless Substrate",
        description: "Zero surface gaps prevent the accumulation of dust and pathogens.",
        iconName: "Target"
      },
      {
        title: "Chemical & Moisture Resistant",
        description: "Stands up to rigorous cleaning protocols and clinical environments.",
        iconName: "CloudRain"
      },
      {
        title: "Heavy-Duty Support",
        description: "Reliable strength for cabinetry housing heavy medical equipment.",
        iconName: "Shield"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-healthcare.jpg",
      secondary1: "/app-backgrounds/app-8.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "architect-studios",
    title: "Architect Studios",
    heroSubtitle: "The ultimate canvas for visionary design.",
    heroImageText: "CRAFTED FOR ARCHITECTS.",
    description: [
      "Architects and interior designers push the boundaries of what is possible in space creation. To bring visionary designs from blueprint to reality, they require materials that offer uncompromising precision and versatility.",
      "RAAJPANEL is the brand of choice for design professionals. Our 100% calibrated panels allow for exact tolerances, enabling complex joinery, seamless paneling, and innovative structural forms that standard plywood simply cannot support.",
      "By eliminating internal gaps and surface undulations, we provide architects with the ultimate blank canvas, ensuring their creative vision is executed with flawless perfection."
    ],
    benefits: [
      {
        title: "Uncompromising Precision",
        description: "Calibrated to uniform thickness for exact architectural tolerances.",
        iconName: "Target"
      },
      {
        title: "Design Versatility",
        description: "Excellent machinability for complex curves and intricate joinery.",
        iconName: "CheckCircle"
      },
      {
        title: "Premium Substrate",
        description: "The ideal foundation for exotic veneers and specialized finishes.",
        iconName: "Shield"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-architect-studios.jpg",
      secondary1: "/app-backgrounds/app-9.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  },
  {
    slug: "builder-projects",
    title: "Builder Projects",
    heroSubtitle: "Scalable quality for large-scale developments.",
    heroImageText: "CRAFTED FOR BUILDERS.",
    description: [
      "Large-scale residential and commercial developments require a partner who can deliver consistent quality at scale. Builders need materials that minimize rework, reduce wastage, and guarantee long-term performance.",
      "RAAJPANEL's calibrated plywood and blockboards offer unmatched consistency from the first sheet to the thousandth. This uniformity speeds up the installation process, lowering labor costs and keeping projects on schedule.",
      "With rigorous quality control and exceptional durability, RAAJPANEL ensures that large-scale builder projects deliver the premium quality that buyers expect, reducing post-handover maintenance issues."
    ],
    benefits: [
      {
        title: "Consistent Quality",
        description: "Uniform thickness across every batch minimizes rework and wastage.",
        iconName: "CheckCircle"
      },
      {
        title: "Cost & Time Efficient",
        description: "Precision engineering speeds up installation and carpentry work.",
        iconName: "Target"
      },
      {
        title: "Long-Term Reliability",
        description: "Reduces post-handover complaints and maintenance for developers.",
        iconName: "Shield"
      }
    ],
    backgroundImages: {
      hero: "/app-backgrounds/hero-builder-projects.jpg",
      secondary1: "/app-backgrounds/app-10.jpg",
      secondary2: "/hero-board-uploaded.png"
    }
  }
];

export function getApplicationBySlug(slug: string): ApplicationData | undefined {
  return applicationsData.find(app => app.slug === slug);
}
