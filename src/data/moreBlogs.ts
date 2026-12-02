export type BlogContentBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogArticle {
  category: "GUIDES" | "MATERIALS" | "ARCHITECTURE" | "TECHNOLOGY" | "INTERIORS" | "MANUFACTURING";
  time: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
  content: BlogContentBlock[];
}

export const moreArticles: Record<string, BlogArticle> = {
  "tall-pantry-pullout-unit-plywood-requirements": {
    category: "INTERIORS",
    time: "6 MIN READ",
    title: "Tall Pantry Pull-Out Units: Why Side-Panel Rigidity and BWP Grading Matter",
    excerpt: "Full-height kitchen pantry pull-outs concentrate 80+ kg on side-mounted steel runners. Specify the right BWP plywood thickness and screw grip.",
    author: "RAAJPANEL Editorial",
    date: "1 December 2026",
    image: "/app-kitchen.jpg",
    tags: ["Modular Kitchens", "Pantry Pullout", "BWP Plywood"],
    content: [
      { type: "p", text: "A 7-foot tall kitchen pantry unit puts intense cantilever forces onto side carcass walls every time a fully loaded wire or glass-basket frame slides forward." },
      { type: "h2", text: "Why Pantry Side Panels Fail First" },
      { type: "ul", items: [
        "Top and bottom runner brackets apply continuous shear stress to mounting screws.",
        "Kitchen steam from nearby ovens or dishwashers weakens non-waterproof cores.",
        "Uneven panel thickness throws tall tandem runners out of alignment."
      ] },
      { type: "p", text: "Using 19mm [Classic Calibrated Plywood (BWP Grade)](/products/classic-bwp-grade-calibrated-plywood) or [GOLDCLASS BWP Calibrated Plywood](/products/goldclass-bwp-calibrated-plywood) ensures high screw retention and ±0.10mm alignment for smooth soft-close glide." }
    ]
  },
  "reception-desk-and-curved-joinery-paneling": {
    category: "ARCHITECTURE",
    time: "5 MIN READ",
    title: "Designing Feature Reception Desks and Architectural Wall Framing with Calibrated Panels",
    excerpt: "Commercial reception desks greet every visitor who walks in. Here is how calibrated carcasses and zero-gap blockboards keep large desks straight and clean.",
    author: "RAAJPANEL Editorial",
    date: "1 December 2026",
    image: "/app-office.jpg",
    tags: ["Commercial Architecture", "Reception Desks", "Millwork"],
    content: [
      { type: "p", text: "Large reception desks and lobby feature walls often combine stone-clad fronts, concealed LED coves, and long cantilevered transaction counters that leave no room for substrate warpage." },
      { type: "ul", items: [
        "Build internal structural ribs and return gables from 18mm Classic MR or BWP Calibrated Plywood.",
        "Use 19mm GOLDCLASS Zero-Gap Blockboard for long uninterrupted modesty panels and overhang tops.",
        "Seal floor-touching plinth bases against daily mopping moisture with BWP-grade substrates."
      ] },
      { type: "p", text: "Explore our [Corporate Office Applications](/applications/corporate-offices) for commercial joinery ideas." }
    ]
  },
  "carpenter-site-finishing-tips-for-calibrated-boards": {
    category: "GUIDES",
    time: "6 MIN READ",
    title: "On-Site Joinery Best Practices: Blade Selection, Edge Sealing, and Laminating Calibrated Plywood",
    excerpt: "Even the finest factory-calibrated panel benefits from sharp carbide blades and disciplined edge sealing on site. A quick checklist for carpentry teams.",
    author: "RAAJPANEL Editorial",
    date: "1 December 2026",
    image: "/craftsman-new.jpg",
    tags: ["Carpentry Guide", "Site Finishing", "Lamination"],
    content: [
      { type: "p", text: "Factory calibration gives craftsmen a uniform ±0.10mm foundation, and clean site tooling preserves that precision all the way through handover." },
      { type: "ul", items: [
        "Use fine-tooth (60T–80T) TCT saw blades to cut Gurjan and Eucalyptus face veneers without edge splintering.",
        "Apply balanced backing laminates on the inside of shutters whenever decorative HPL is pressed outside.",
        "Seal exposed plumbing and sink-cutout edges immediately after routing."
      ] }
    ]
  },
  "jamply-16mm-lightweight-partition-and-backing-applications": {
    category: "MATERIALS",
    time: "5 MIN READ",
    title: "When to Specify 16mm Plywood for Partitions, Loft Boxing, and Wall Backing",
    excerpt: "Not every surface needs heavy 19mm structural board. Discover where 16mm calibrated plywood saves dead weight and cost without sacrificing flatness.",
    author: "RAAJPANEL Editorial",
    date: "30 November 2026",
    image: "/app-retail.jpg",
    tags: ["16mm Plywood", "Partitions", "Cost Efficiency"],
    content: [
      { type: "p", text: "While 18mm plywood and 19mm blockboard anchor heavy wardrobes and kitchens, lighter 16mm boards often hit the sweet spot for non-load-bearing partitions, overhead loft framing, and decorative wall substrates." },
      { type: "image", src: "/app-backgrounds/app-9.jpg", alt: "Wood partitions and shelving inside a studio space" },
      { type: "ul", items: [
        "Reduces dead weight on ceiling-hung pelmets and partition frames.",
        "Lowers overall BOQ cost on large residential and commercial fit-outs.",
        "Maintains clean surface flatness for laminates and wallcoverings."
      ] }
    ]
  },
  "post-press-conditioning-and-cool-stacking-stability": {
    category: "MANUFACTURING",
    time: "5 MIN READ",
    title: "Why Post-Press Conditioning Determines Whether a Panel Stays Flat After Delivery",
    excerpt: "What happens right after a board leaves the hot press matters as much as pressing itself. Inside controlled cooling and conditioning cycles.",
    author: "RAAJPANEL Editorial",
    date: "30 November 2026",
    image: "/facility/media_1786949074765.jpg",
    tags: ["Conditioning", "Flatness", "Manufacturing"],
    content: [
      { type: "p", text: "Freshly pressed plywood and blockboard exit hydraulic hot presses above 100°C. Rushing straight into trimming or dispatch before internal temperatures and moisture equalize can lock residual stress inside the sheet." },
      { type: "ul", items: [
        "Controlled flat conditioning stacks allow thermal and moisture gradients to settle evenly.",
        "Wide-belt calibration after conditioning machines each sheet to final ±0.10mm flatness.",
        "Results in stable boards that stay true during storage, CNC routing, and installation."
      ] }
    ]
  },
  "modular-wardrobe-carcass-and-shutter-spec": {
    category: "INTERIORS",
    time: "6 MIN READ",
    title: "Modular Wardrobe Design: Matching Plywood Carcasses with Blockboard Shutters",
    excerpt: "Why pairing 18mm calibrated plywood boxes with 19mm zero-gap pinewood blockboard shutters prevents hinge sag and tall-door bowing.",
    author: "RAAJPANEL Editorial",
    date: "29 November 2026",
    image: "/app-backgrounds/hero-wardrobes.jpg",
    tags: ["Wardrobes", "Blockboard Shutters", "Calibrated Plywood"],
    content: [
      { type: "p", text: "A modern full-height wardrobe faces two very different structural demands: the carcass must carry heavy shelving loads and internal drawer channels, while tall shutters must stay dead flat across years of daily opening and closing." },
      { type: "h2", text: "Why One Board Type Rarely Fits Both Roles" },
      { type: "p", text: "Multi-ply sheets excel in box construction where screws enter both faces and edges. On tall 7-foot or 8-foot hinged doors, however, lighter vertical stiffness becomes critical so soft-close hinges are not overloaded." },
      { type: "ul", items: [
        "Use 18mm Classic MR or BWP Calibrated Plywood for wardrobe carcasses, drawer boxes, and mid-stiles.",
        "Use 19mm GOLDCLASS Zero-Gap Blockboard for full-height hinged shutters and loft doors.",
        "Maintain ±0.10mm calibration tolerance across both boards so laminates and edge bands line up cleanly."
      ] },
      { type: "h2", text: "Recommended Wardrobe Specification" },
      { type: "table", headers: ["Component", "Recommended Thickness", "Suggested RAAJPANEL Product"], rows: [
        ["Carcass & Shelves", "18mm", "Classic Calibrated Plywood (MR Grade)"],
        ["Tall Hinged Shutters", "19mm", "GOLDCLASS Zero-Gap Blockboard (MR Grade)"],
        ["External Wall-Facing Back", "18mm / 19mm BWP", "Classic Calibrated Plywood (BWP Grade)"]
      ] },
      { type: "p", text: "Explore our [Classic MR Calibrated Plywood](/products/classic-mr-grade-calibrated-plywood) and [GOLDCLASS Zero-Gap Blockboard](/products/100-zero-gap-mr-grade) to build wardrobes that stay aligned year after year." }
    ]
  },
  "luxury-villa-seamless-joinery-detailing": {
    category: "ARCHITECTURE",
    time: "6 MIN READ",
    title: "Flush Architectural Joinery in Modern Villas: Why Calibration Tolerance Shows Under Grazing Light",
    excerpt: "Architectural wall lighting exposes even minor substrate ripples. Here is how ±0.10mm calibration protects luxury villa interiors.",
    author: "RAAJPANEL Editorial",
    date: "28 November 2026",
    image: "/app-backgrounds/hero-luxury-homes.jpg",
    tags: ["Luxury Villas", "Architectural Joinery", "Calibration"],
    content: [
      { type: "p", text: "In contemporary villa architecture, concealed doors, continuous veneer walls, and shadow-gap cabinetry rely on razor-straight lines. Under recessed cove or grazing wall-washer lighting, even a 0.5mm thickness variation creates visible waves across satin lacquer or natural veneer." },
      { type: "h2", text: "Eliminating Telegraphing Before Finishing" },
      { type: "p", text: "Telegraphing occurs when core gaps or uneven veneer thickness show through the finished surface weeks after polishing. 4-times pressing combined with multi-head wide-belt calibration removes high and low spots before a single drop of polish is applied." },
      { type: "ul", items: [
        "Specify ±0.10mm calibrated substrates for all feature walls and concealed jib doors.",
        "Choose 100% imported pinewood zero-gap cores for tall panels up to 10x4 feet.",
        "Ensure E1-grade resin bonding to prevent odour buildup in air-conditioned residences."
      ] },
      { type: "p", text: "For high-spec residential commissions, [GOLDCLASS BWP Grade Calibrated Plywood](/products/goldclass-bwp-calibrated-plywood) delivers the surface uniformity luxury detailing demands." }
    ]
  },
  "gurjan-face-veneer-why-it-matters": {
    category: "MATERIALS",
    time: "5 MIN READ",
    title: "Gurjan Face Veneers Explained: Surface Density, Finish Adhesion, and Longevity",
    excerpt: "The outer face veneer determines how well a panel accepts laminates, veneers, and impact. Learn what separates true Gurjan faces from soft substitutes.",
    author: "RAAJPANEL Editorial",
    date: "27 November 2026",
    image: "/pine-texture.jpg",
    tags: ["Gurjan Veneer", "Materials", "Surface Finish"],
    content: [
      { type: "p", text: "When evaluating an engineered panel, the face veneer is the critical bridge between the structural core and the decorative finish. Soft or porous face veneers crush easily during pressing and chip along saw kerfs." },
      { type: "h2", text: "Key Advantages of Gurjan Face Veneers" },
      { type: "ul", items: [
        "Higher surface hardness resists denting during site transport and fabrication.",
        "Tight, fine grain structure produces crisp edges on beam saws and CNC routers.",
        "Superior bond anchorage for high-pressure laminates, PU coatings, and decorative veneers."
      ] },
      { type: "p", text: "RAAJPANEL pairs Gurjan face veneers with 100% imported pinewood cores across its [GOLDCLASS Blockboard](/products/100-zero-gap-bwp-grade) and Eucalyptus-Gurjan [GOLDCLASS Plywood](/products/goldclass-bwp-calibrated-plywood) ranges." }
    ]
  },
  "island-kitchen-cabinetry-load-and-moisture-guide": {
    category: "INTERIORS",
    time: "6 MIN READ",
    title: "Designing Kitchen Islands That Resist Heat, Steam, and Heavy Countertop Loads",
    excerpt: "Kitchen islands carry heavy stone slabs while sitting steps away from sinks and dishwashers. Specify the right BWP structural core.",
    author: "RAAJPANEL Editorial",
    date: "26 November 2026",
    image: "/app-backgrounds/hero-modular-kitchens.jpg",
    tags: ["Modular Kitchens", "BWP Plywood", "Kitchen Island"],
    content: [
      { type: "p", text: "A kitchen island combines structural stone support, plumbing cutouts, deep pot drawers, and appliance heat in one compact footprint. Using MR-grade or particle board in an island base invites premature swelling around sink and dishwasher zones." },
      { type: "h2", text: "Structural Checklist for Island Base Units" },
      { type: "ul", items: [
        "Specify 19mm Classic BWP or GOLDCLASS BWP Calibrated Plywood for all base carcasses.",
        "Use full-depth top bearers to distribute quartz or granite slab weight evenly.",
        "Seal every plumbing and hob cutout edge with waterproof sealant prior to countertop mounting."
      ] },
      { type: "p", text: "Read the technical profile of [Classic Calibrated Plywood (BWP Grade)](/products/classic-bwp-grade-calibrated-plywood), tested for 72 hours of boiling water resistance." }
    ]
  },
  "four-times-pressing-cycle-explained": {
    category: "MANUFACTURING",
    time: "6 MIN READ",
    title: "Inside the 4-Times Pressing Process: Why Repeated Thermal Bonding Eliminates Core Voids",
    excerpt: "Single-press boards often hide unbonded pockets. See how RAAJPANEL's 4-times pressing cycle builds uniform density from core to face.",
    author: "RAAJPANEL Editorial",
    date: "25 November 2026",
    image: "/facility/media_1786948984909.jpg",
    tags: ["4-Times Pressed", "Manufacturing", "Hot Press"],
    content: [
      { type: "p", text: "In plywood and blockboard manufacturing, pressing is where timber layers become a unified structural composite. Skipping stages or rushing cure times leaves microscopic voids that weaken screw grip and invite moisture ingress." },
      { type: "h2", text: "What Happens Across Four Press Stages" },
      { type: "ul", items: [
        "Core preparation and pre-pressing stabilize batten and veneer alignment before final curing.",
        "Controlled thermal cycles activate E1-grade resin uniformly through the full panel thickness.",
        "Final calibration pressing locks dimensional flatness prior to wide-belt sanding."
      ] },
      { type: "p", text: "Every sheet in the [RAAJPANEL Calibrated Range](/products) undergoes 4-times pressing for predictable density and long-term stability." }
    ]
  },
  "edge-banding-adhesion-on-calibrated-plywood": {
    category: "TECHNOLOGY",
    time: "5 MIN READ",
    title: "Optimizing PUR and EVA Edge-Banding Adhesion on Calibrated Plywood Edges",
    excerpt: "Peeling edge tape ruins modular cabinetry fast. Discover how uniform board density and ±0.10mm calibration improve edge-banding grip.",
    author: "RAAJPANEL Editorial",
    date: "24 November 2026",
    image: "/facility/media_1786949089397.jpg",
    tags: ["Edge Banding", "Modular Factories", "Technology"],
    content: [
      { type: "p", text: "In automated modular production, edge-banding failure is one of the highest warranty risks. When board thickness fluctuates or core layers contain gaps, the edge-bander roller cannot apply uniform pressure across the PVC tape." },
      { type: "h2", text: "Why Substrate Precision Governs Edge Life" },
      { type: "ul", items: [
        "Zero-gap cores give hot-melt EVA and moisture-curing PUR adhesives a continuous bonding surface.",
        "±0.10mm thickness consistency keeps top and bottom trimming cutters aligned without gouging laminates.",
        "Clean-cut Gurjan and Eucalyptus plies prevent edge tear-out during pre-milling."
      ] },
      { type: "p", text: "Pairing PUR adhesive with [Classic Calibrated Plywood](/products/classic-bwp-grade-calibrated-plywood) delivers sealed edges built for humid Indian kitchens." }
    ]
  },
  "how-builders-estimate-plywood-and-blockboard-boqs": {
    category: "GUIDES",
    time: "7 MIN READ",
    title: "A Builder's Guide to Estimating Plywood vs. Blockboard Quantities for Multi-Unit Projects",
    excerpt: "Accurate sheet takeoff reduces site scrap and procurement delays. Use this practical BOQ framework for residential towers and villas.",
    author: "RAAJPANEL Editorial",
    date: "23 November 2026",
    image: "/app-backgrounds/hero-builder-projects.jpg",
    tags: ["BOQ", "Builders", "Project Estimation"],
    content: [
      { type: "p", text: "On multi-apartment residential developments, over-ordering engineered wood ties up site capital while under-ordering stalls carpentry teams. Separating carcass sheets from shutter sheets early in the BOQ keeps procurement lean." },
      { type: "h2", text: "Three Steps to Cleaner Sheet Takeoffs" },
      { type: "ul", items: [
        "Segregate wet-area BOQ line items (BWP 19mm) from dry-area cabinetry (MR 18mm) before tendering.",
        "Map tall shutter elevations to 8x4 or 10x4 Zero-Gap Blockboard to avoid spliced joints.",
        "Factor 7%–10% nesting allowance for standard 8x4 cutting optimization."
      ] },
      { type: "p", text: "Contact Raaj Wood Products (India) via our [Contact page](/contact) for project-scale BOQ schedules and standard sheet sizing." }
    ]
  },
  "hospitality-hotel-suite-casegoods-spec": {
    category: "ARCHITECTURE",
    time: "6 MIN READ",
    title: "Specifying Durable, High-Traffic Panels for Boutique Hotel Suites and Lobbies",
    excerpt: "Hotel casegoods endure luggage impacts, daily housekeeping moisture, and constant HVAC cycling. Here is how hospitality architects specify panels.",
    author: "RAAJPANEL Editorial",
    date: "22 November 2026",
    image: "/app-backgrounds/hero-hospitality.jpg",
    tags: ["Hospitality", "Hotel Interiors", "Architecture"],
    content: [
      { type: "p", text: "Unlike private homes, hotel guest rooms undergo continuous turnover, luggage impacts against wardrobe corners, and rapid temperature shifts when rooms switch from vacant to cooled." },
      { type: "h2", text: "Hospitality Specification Priorities" },
      { type: "ul", items: [
        "Specify BWP-grade calibrated substrates around minibar alcoves, vanity counters, and luggage benches.",
        "Use E1 low-emission resin boards so newly handed-over suites open without chemical odours.",
        "Rely on high-screw-holding Eucalyptus/Gurjan ply for heavy headboard wall cleats."
      ] },
      { type: "p", text: "See how our [Hospitality Applications](/applications/hospitality) support durable commercial rollouts." }
    ]
  },
  "floor-to-ceiling-sliding-wardrobe-doors": {
    category: "INTERIORS",
    time: "6 MIN READ",
    title: "Engineering Floor-to-Ceiling Sliding Wardrobe Doors Without Bowing",
    excerpt: "Oversized sliding doors look effortless when closed—until poor core stability causes tracks to bind. Here is how to build them right.",
    author: "RAAJPANEL Editorial",
    date: "21 November 2026",
    image: "/app-wardrobe.jpg",
    tags: ["Sliding Doors", "Wardrobes", "10x4 Blockboard"],
    content: [
      { type: "p", text: "Sliding wardrobe shutters running 8 to 10 feet tall offer minimal clearance between overlapping panels. Even a 3mm bow across the height can cause doors to scrape against each other or derail soft-close top tracks." },
      { type: "h2", text: "Best Practices for Tall Sliding Panels" },
      { type: "ul", items: [
        "Select 19mm 10x4 GOLDCLASS Zero-Gap Blockboard so each tall door is cut from one continuous sheet.",
        "Balance both sides of the shutter with matching laminate or backing liner to equalize moisture tension.",
        "Incorporate recessed aluminum door straighteners only as secondary reinforcement on ultra-wide leaves."
      ] },
      { type: "p", text: "Discover why [100% Zero-Gap MR Blockboard](/products/100-zero-gap-mr-grade) is built specifically for tall shutter spans." }
    ]
  },
  "eucalyptus-core-veneer-strength-profile": {
    category: "MATERIALS",
    time: "5 MIN READ",
    title: "Eucalyptus Core Veneers in Calibrated Plywood: Density, Screw Grip, and Stability",
    excerpt: "What makes Eucalyptus core veneers ideal for structural interior plywood? A closer look at density, fastener retention, and multi-ply balance.",
    author: "RAAJPANEL Editorial",
    date: "20 November 2026",
    image: "/app-backgrounds/app-1.jpg",
    tags: ["Eucalyptus", "Core Veneer", "Screw Grip"],
    content: [
      { type: "p", text: "A plywood sheet is only as reliable as the alternating core veneers hidden inside. Uniform hardwood veneers like Eucalyptus give calibrated plywood high modulus of elasticity and dependable screw retention." },
      { type: "h2", text: "Why Eucalyptus + Gurjan Works So Well" },
      { type: "ul", items: [
        "High internal density prevents screw stripping in heavy pull-out pantry hardware.",
        "Cross-banded veneer orientation minimizes expansion along both length and width.",
        "Pairs cleanly with Gurjan face veneers in [GOLDCLASS BWP Calibrated Plywood](/products/goldclass-bwp-calibrated-plywood)."
      ] }
    ]
  },
  "10x4-oversized-blockboard-sheets-advantage": {
    category: "MATERIALS",
    time: "5 MIN READ",
    title: "When to Specify 10x4 Oversized Blockboard Sheets to Eliminate Horizontal Joints",
    excerpt: "High-ceiling apartments often exceed 8 feet. Using 10x4 blockboard sheets removes unsightly mid-height seams on doors and wall panels.",
    author: "RAAJPANEL Editorial",
    date: "19 November 2026",
    image: "/products/home-hero-blockboard-new.jpg",
    tags: ["10x4 Sheet", "Blockboard", "Full-Height Panels"],
    content: [
      { type: "p", text: "Modern residential ceilings frequently reach 9.5 to 10.5 feet. Building full-height wardrobes or panelling out of standard 8x4 boards forces carpenters to add a separate loft shutter or visible horizontal joint." },
      { type: "h2", text: "Architectural Benefits of 10x4 Format" },
      { type: "ul", items: [
        "Continuous uninterrupted grain on fluted, veneered, or matte laminate wardrobes.",
        "Fewer separate loft hinges and cleaner vertical elevation lines.",
        "Available in [GOLDCLASS Zero-Gap Calibrated Blockboard](/products/100-zero-gap-mr-grade) up to 10x4 feet."
      ] }
    ]
  },
  "automated-glue-spreading-and-resin-uniformity": {
    category: "MANUFACTURING",
    time: "5 MIN READ",
    title: "Automated Resin Spreading: Preventing Dry Spots and Delamination Across Full Sheets",
    excerpt: "Consistent glue line thickness is invisible from the outside—yet it determines whether a sheet survives years of humidity.",
    author: "RAAJPANEL Editorial",
    date: "18 November 2026",
    image: "/facility/media_1786948992530.jpg",
    tags: ["Resin Bonding", "Manufacturing", "Quality Control"],
    content: [
      { type: "p", text: "Manual adhesive application leaves thick puddles in one area and starved dry zones in another. Precision roller glue spreaders meter E1-grade resin uniformly across every veneer face before layup." },
      { type: "h2", text: "Why Uniform Glue Spread Prevents Warping" },
      { type: "ul", items: [
        "Balanced resin weight prevents localized moisture pockets during hot pressing.",
        "Every square inch of face and core achieves identical shear bond strength.",
        "Eliminates hollow blister spots when cutting or routing finished sheets on site."
      ] }
    ]
  },
  "corporate-office-acoustic-partitions-and-workstations": {
    category: "ARCHITECTURE",
    time: "6 MIN READ",
    title: "Commercial Office Workstations and Acoustic Partitions: Balancing Weight and Rigidity",
    excerpt: "Modern workplaces demand long-span desks, phone booths, and conference credenzas that stand up to daily commercial use.",
    author: "RAAJPANEL Editorial",
    date: "17 November 2026",
    image: "/app-backgrounds/hero-corporate-offices.jpg",
    tags: ["Commercial Offices", "Workstations", "Partitions"],
    content: [
      { type: "p", text: "Commercial fit-outs move on tight schedules and demand clean site assembly. Long conference tables and continuous workstation runs require substrates that will not sag under monitor arms and heavy use." },
      { type: "h2", text: "Commercial Fit-Out Recommendations" },
      { type: "ul", items: [
        "Use 19mm Zero-Gap Blockboard for long desk spans and full-height acoustic partition cores.",
        "Specify 18mm Classic MR Calibrated Plywood for pedestal storage and breakroom cabinetry.",
        "Use E1 low-emission boards so teams can occupy freshly completed floors immediately."
      ] },
      { type: "p", text: "Explore our [Corporate Office Applications](/applications/corporate-offices) for commercial specifications." }
    ]
  },
  "home-office-and-study-ergonomic-joinery": {
    category: "INTERIORS",
    time: "5 MIN READ",
    title: "Built-In Home Office Desks and Wall Libraries: Span Limits and Panel Selection",
    excerpt: "Avoid sagging study tables and bowed bookshelves by matching panel thickness and core direction to unsupported span lengths.",
    author: "RAAJPANEL Editorial",
    date: "16 November 2026",
    image: "/app-backgrounds/app-2.jpg",
    tags: ["Home Office", "Study Tables", "Bookshelves"],
    content: [
      { type: "p", text: "Floating study desks and wide open bookshelves look sleek in renders, yet thin or low-density boards noticeably dip in the center within months of loading books and dual monitors." },
      { type: "h2", text: "Practical Span Rules for Built-In Desks" },
      { type: "ul", items: [
        "Keep unsupported 18mm plywood shelves under 750mm, or step up to 19mm blockboard for wider spans.",
        "Orient blockboard battens along the length of the desk for maximum bending resistance.",
        "Anchor wall-mounted desks into masonry with concealed steel brackets fastened through solid calibrated cores."
      ] }
    ]
  },
  "cnc-nesting-waste-reduction-with-consistent-sheets": {
    category: "TECHNOLOGY",
    time: "6 MIN READ",
    title: "Cutting List Optimization: How Tight Sheet Tolerances Reduce CNC Wastage by 12%",
    excerpt: "Edge defects and out-of-square sheets force operators to add wide trim margins. Calibrated, square panels let factories nest tighter.",
    author: "RAAJPANEL Editorial",
    date: "15 November 2026",
    image: "/facility/media_1786949122320.jpg",
    tags: ["CNC Nesting", "Yield Optimization", "Factory Precision"],
    content: [
      { type: "p", text: "When factory sheets arrive out of square or with rough edges, nesting software must trim 15mm–20mm off every perimeter before cutting parts. Across hundreds of sheets, that lost perimeter adds up to significant material waste." },
      { type: "h2", text: "How Factory Precision Saves Material" },
      { type: "ul", items: [
        "Tight ±0.10mm thickness consistency keeps vacuum hold-down suction secure during high-speed CNC routing.",
        "Square factory trimming allows tighter perimeter offsets on beam saws.",
        "Consistent 8x4 and 7x4 sheet dimensions match digital cut-lists without manual re-squaring."
      ] }
    ]
  },
  "mr-vs-bwr-vs-bwp-grade-comparison": {
    category: "MATERIALS",
    time: "6 MIN READ",
    title: "MR vs. BWR vs. BWP Plywood: Decoding Indian Grading Standards Clearly",
    excerpt: "Confused by MR, BWR, and BWP labels at the timber showroom? Here is a clear breakdown of adhesive chemistry, testing, and ideal rooms.",
    author: "RAAJPANEL Editorial",
    date: "14 November 2026",
    image: "/products/zero-gap-bwp.jpg",
    tags: ["MR vs BWP", "Standards", "Plywood Grades"],
    content: [
      { type: "p", text: "Understanding Indian plywood grades saves homeowners from overspending in dry bedrooms—or worse, under-specifying in wet kitchens and bathrooms." },
      { type: "table", headers: ["Grade", "Full Form", "Best Suited For"], rows: [
        ["MR", "Moisture Resistant", "Wardrobes, beds, study units, dry living-room paneling"],
        ["BWR", "Boiling Water Resistant", "Semi-humid utility zones and general interior joinery"],
        ["BWP", "Boiling Water Proof (IS:710)", "Modular kitchens, under-sink units, bathroom vanities, coastal homes"]
      ] },
      { type: "p", text: "Compare [Classic MR Grade](/products/classic-mr-grade-calibrated-plywood) and [Classic BWP Grade](/products/classic-bwp-grade-calibrated-plywood) to match every zone in your project." }
    ]
  },
  "dealer-storage-and-stacking-best-practices": {
    category: "GUIDES",
    time: "5 MIN READ",
    title: "How Plywood Dealers Should Stack, Store, and Acclimatize Sheets Before Delivery",
    excerpt: "Proper warehouse stacking keeps calibrated sheets flat from factory dispatch to site carpentry. Essential storage guidelines for dealers.",
    author: "RAAJPANEL Editorial",
    date: "13 November 2026",
    image: "/facility/media_1786949217632.jpg",
    tags: ["Dealers", "Warehousing", "Handling Guide"],
    content: [
      { type: "p", text: "Even a precision-calibrated panel can pick up temporary bow if leaned diagonally against a damp warehouse wall for weeks. Good storage habits protect sheet flatness until installation day." },
      { type: "ul", items: [
        "Store sheets flat horizontally on level bearers spaced every 600mm to prevent sagging.",
        "Keep stacks at least 150mm off concrete floors to block ground moisture wicking.",
        "Place a sacrificial cover board over the top sheet to shield against dust and ambient humidity swings."
      ] }
    ]
  },
  "retail-showroom-display-fixtures-engineering": {
    category: "ARCHITECTURE",
    time: "5 MIN READ",
    title: "High-Load Retail Display Fixtures: Selecting Panels for Heavy Merchandise",
    excerpt: "From footwear walls to electronics counters, retail millwork must combine fast site rollout with high load-bearing strength.",
    author: "RAAJPANEL Editorial",
    date: "12 November 2026",
    image: "/app-backgrounds/hero-retail.jpg",
    tags: ["Retail Interiors", "Millwork", "Display Fixtures"],
    content: [
      { type: "p", text: "Retail rollouts operate under strict mall fit-out deadlines and heavy display loads. Cantilevered shelving, slat-wall displays, and cash-wrap counters demand boards that hold fasteners tightly without splitting." },
      { type: "ul", items: [
        "Use 18mm calibrated plywood for CNC-slotted display backings and high-load plinths.",
        "Specify 19mm Zero-Gap Blockboard for tall perimeter fitting-room doors and full-height storage.",
        "Uniform thickness allows modular fixture kits to assemble rapidly overnight."
      ] }
    ]
  },
  "bathroom-vanity-moisture-proofing-checklist": {
    category: "INTERIORS",
    time: "5 MIN READ",
    title: "Bathroom Vanity Joinery: Five Material Rules to Prevent Edge Swelling",
    excerpt: "Bathroom vanities sit in daily steam and splash zones. Combine BWP calibrated plywood with proper edge detailing to make them last.",
    author: "RAAJPANEL Editorial",
    date: "11 November 2026",
    image: "/app-backgrounds/app-4.jpg",
    tags: ["Bathrooms", "Vanities", "Waterproof Plywood"],
    content: [
      { type: "p", text: "Bathroom cabinets fail most often at the bottom edge of doors and around basin trap cutouts where water drips unnoticed." },
      { type: "ul", items: [
        "Always specify BWP-grade calibrated plywood such as GOLDCLASS BWP or Classic BWP.",
        "Raise floor-standing vanities on waterproof legs rather than resting raw board edges on wet tiles.",
        "Seal all drilled hinge holes and plumbing cutouts with epoxy or PU sealer before mounting."
      ] }
    ]
  },
  "multi-head-wide-belt-sanding-calibration": {
    category: "MANUFACTURING",
    time: "6 MIN READ",
    title: "Multi-Head Wide-Belt Calibration: Achieving ±0.10mm Sheet Consistency",
    excerpt: "Ordinary sanding smooths a surface; precision calibration machines every square inch to a uniform thickness tolerance.",
    author: "RAAJPANEL Editorial",
    date: "10 November 2026",
    image: "/facility/media_1786949034248.jpg",
    tags: ["Calibration", "Wide-Belt Sanding", "Precision"],
    content: [
      { type: "p", text: "Standard hand-sanded plywood can vary by up to a full millimeter between sheet center and edges. Multi-head wide-belt calibrators pass each pressed board through opposing steel and rubber drums at controlled feed speeds." },
      { type: "h2", text: "Why ±0.10mm Makes Carpentry Faster" },
      { type: "ul", items: [
        "Carcass joints meet flush without step-offs at corners.",
        "Laminate pressing requires less adhesive buildup and leaves zero air pockets.",
        "Ready-to-finish smoothness reduces on-site sanding labour."
      ] }
    ]
  },
  "kiln-seasoning-and-equilibrium-moisture-content": {
    category: "MATERIALS",
    time: "6 MIN READ",
    title: "Equilibrium Moisture Content (EMC): How Proper Kiln Seasoning Prevents Post-Installation Warping",
    excerpt: "Unseasoned wood shrinks after delivery. Learn why controlled kiln drying to balanced moisture levels is essential before pressing.",
    author: "RAAJPANEL Editorial",
    date: "8 November 2026",
    image: "/products/zero-gap-mr.jpg",
    tags: ["Kiln Seasoning", "Moisture Control", "Wood Science"],
    content: [
      { type: "p", text: "Wood is hygroscopic—it naturally absorbs or releases moisture until it reaches equilibrium with surrounding air. If timber cores are pressed too wet, they shrink once installed in a dry apartment, pulling laminates and veneers out of true." },
      { type: "h2", text: "Controlling Moisture Before the Press" },
      { type: "ul", items: [
        "Imported pinewood battens and hardwood veneers are kiln-seasoned to uniform target moisture ranges.",
        "Consistent core moisture prevents internal stress after 4-times hot pressing.",
        "Results in panels tailored for regional Indian humidity shifts."
      ] }
    ]
  },
  "hydraulic-hot-press-temperature-and-pressure-curves": {
    category: "TECHNOLOGY",
    time: "5 MIN READ",
    title: "Precision Hydraulic Hot-Pressing: Controlling Temperature and Pressure Curves",
    excerpt: "Great adhesive chemistry fails without accurate heat transfer. Inside the hydraulic press parameters behind permanent wood bonding.",
    author: "RAAJPANEL Editorial",
    date: "7 November 2026",
    image: "/facility/media_1786949149065.jpg",
    tags: ["Hot Press", "Hydraulics", "Bonding Strength"],
    content: [
      { type: "p", text: "Curing phenolic and E1-grade resins requires hitting exact core-line temperatures under uniform platen pressure. Too little pressure leaves voids; uneven platen heat under-cures inner glue lines." },
      { type: "ul", items: [
        "Digital PLC controls monitor platen pressure and dwell time across every pressing cycle.",
        "Uniform heat distribution guarantees complete resin polymerization across 18mm and 19mm panels.",
        "Produces high shear strength that passes boiling-water delamination tests."
      ] }
    ]
  },
  "healthcare-clinic-hygienic-cabinetry-standards": {
    category: "ARCHITECTURE",
    time: "6 MIN READ",
    title: "Healthcare & Clinic Cabinetry: Why Low-Emission, Moisture-Sealed Substrates Matter",
    excerpt: "Medical clinics and diagnostic centers require frequent surface sanitization and clean indoor air. Choose substrates built for sterile environments.",
    author: "RAAJPANEL Editorial",
    date: "6 November 2026",
    image: "/app-backgrounds/hero-healthcare.jpg",
    tags: ["Healthcare", "Low Emission", "E1 Resin"],
    content: [
      { type: "p", text: "Hospital nurse stations, dental cabinetry, and pharmacy storage face harsh disinfectants and strict indoor air quality expectations." },
      { type: "ul", items: [
        "E1-grade low-emission resin minimizes indoor VOC exposure for patients and staff.",
        "BWP-grade calibrated cores resist moisture near scrub sinks and sterile prep counters.",
        "Smooth calibrated surfaces accept antibacterial high-pressure laminates cleanly."
      ] },
      { type: "p", text: "Learn more about our [Healthcare Solutions](/applications/healthcare)." }
    ]
  },
  "walk-in-closet-lighting-and-routing-details": {
    category: "INTERIORS",
    time: "5 MIN READ",
    title: "Integrating LED Channels and Concealed Hardware in Walk-In Closets",
    excerpt: "Routed aluminum light profiles and pocket doors remove material from panel faces—here is why core density keeps closets rigid.",
    author: "RAAJPANEL Editorial",
    date: "5 November 2026",
    image: "/app-backgrounds/app-6.jpg",
    tags: ["Walk-In Closets", "LED Routing", "Interior Detailing"],
    content: [
      { type: "p", text: "Modern walk-in wardrobes rely on recessed vertical LED channels, glass-front display frames, and pull-out trouser racks. Routing 8mm–10mm grooves into side panels demands dense, gap-free substrates." },
      { type: "ul", items: [
        "Calibrated multi-ply boards keep routed channel depths clean without exposing internal voids.",
        "High screw-holding density supports heavy pull-out accessories cleanly.",
        "Pair 18mm calibrated carcasses with zero-gap shutters for crisp shadow lines."
      ] }
    ]
  },
  "zero-gap-core-composing-technology": {
    category: "MANUFACTURING",
    time: "6 MIN READ",
    title: "How Auto-Assembled Core Composers Eliminate Gaps in Modern Blockboard",
    excerpt: "Hand-laid core strips inevitably leave gaps. Discover how automated core-composing frames create India's 100% Zero-Gap Pine Blockboard.",
    author: "RAAJPANEL Editorial",
    date: "4 November 2026",
    image: "/facility/media_1786949067730.jpg",
    tags: ["Zero-Gap", "Core Composer", "Blockboard"],
    content: [
      { type: "p", text: "Traditional blockboard assembly depended on workers placing wooden battens side by side by hand—leaving inconsistent seams that turned into hollow gaps after trimming." },
      { type: "h2", text: "The Auto-Assembled Frame Advantage" },
      { type: "ul", items: [
        "Precision-planed imported pinewood battens are pressed tightly edge-to-edge on automated composers.",
        "Zero internal voids ensure clean edge cuts anywhere on the 8x4 or 10x4 sheet.",
        "Delivers consistent load-bearing strength and a 20-year warranty across our GOLDCLASS blockboard line."
      ] }
    ]
  },
  "understanding-is-1659-and-is-710-standards": {
    category: "GUIDES",
    time: "7 MIN READ",
    title: "IS:710 vs. IS 1659:2004 vs. IS:303 — A Quick Reference Guide for Specifiers",
    excerpt: "Indian Standard codes tell you exactly how a board was tested. Keep this cheat sheet handy when reviewing dealer invoices and BOQs.",
    author: "RAAJPANEL Editorial",
    date: "3 November 2026",
    image: "/hero-board-highres.jpg",
    tags: ["ISI Standards", "IS 1659", "IS 710"],
    content: [
      { type: "p", text: "Bureau of Indian Standards (BIS) codes separate marketing claims from verified performance benchmarks." },
      { type: "table", headers: ["Standard Code", "Product Covered", "Key Performance Focus"], rows: [
        ["IS:303", "Plywood for General Purposes (MR / BWR)", "Interior moisture resistance & bonding strength"],
        ["IS:710", "Marine / Boiling Water Proof Plywood (BWP)", "72-hour boiling water test & exterior/wet durability"],
        ["IS 1659:2004", "Blockboards (MR & BWP)", "Core batten assembly, flatness, and waterproof/interior bonding"]
      ] },
      { type: "p", text: "RAAJPANEL's GOLDCLASS Zero-Gap Blockboard conforms to IS 1659:2004 standards with ±0.10mm calibration tolerance." }
    ]
  },
  "pesticide-treatment-in-glue-line-and-timber": {
    category: "MATERIALS",
    time: "5 MIN READ",
    title: "Glue-Line Poisoning vs. Surface Spraying: Real Termite and Borer Protection",
    excerpt: "Surface sprays wear off the moment a sheet is cut or sanded. Learn why internal timber and glue-line treatment protects the entire panel.",
    author: "RAAJPANEL Editorial",
    date: "2 November 2026",
    image: "/blog-termite.jpg",
    tags: ["Termite Proof", "Borer Resistant", "Treatment"],
    content: [
      { type: "p", text: "Once a sheet reaches site, carpenters saw it into dozens of pieces, plane edges, and drill hundreds of screw holes. Any surface-only chemical coat is breached immediately." },
      { type: "ul", items: [
        "Integrating protective treatment into both timber processing and resin glue lines protects every layer.",
        "Cut edges remain protected against subterranean termites and wood borers.",
        "Backed by strict manufacturing quality control at Raaj Wood Products (India)."
      ] }
    ]
  },
  "digital-moisture-meters-in-timber-grading": {
    category: "TECHNOLOGY",
    time: "5 MIN READ",
    title: "Inline Moisture Sensors: Why Every Veneer Sheet Is Screened Before Pressing",
    excerpt: "One damp veneer can trigger steam blisters inside a hot press. Inline moisture scanning catches wet sheets before layup begins.",
    author: "RAAJPANEL Editorial",
    date: "1 November 2026",
    image: "/facility/media_1786949166580.jpg",
    tags: ["Moisture Sensors", "Factory Tech", "Veneer Grading"],
    content: [
      { type: "p", text: "During hot pressing at high temperatures, excess water trapped inside a core veneer turns into high-pressure steam—causing hidden steam blisters or weak adhesive cure." },
      { type: "ul", items: [
        "Inline digital sensors check veneer moisture uniformly across every sheet width.",
        "Out-of-range sheets are routed back for re-drying before reaching the glue spreader.",
        "Guarantees uniform bond integrity across every batch."
      ] }
    ]
  },
  "educational-campus-library-and-lab-furniture": {
    category: "ARCHITECTURE",
    time: "6 MIN READ",
    title: "Heavy-Duty School and University Furniture: Screw-Holding and Impact Resistance",
    excerpt: "Campus desks, library stacks, and laboratory benches take years of heavy impact. Specify boards built for institutional durability.",
    author: "RAAJPANEL Editorial",
    date: "30 October 2026",
    image: "/app-backgrounds/hero-education.jpg",
    tags: ["Education", "Institutional Furniture", "Durability"],
    content: [
      { type: "p", text: "Educational institutions need furniture that survives decades of student traffic, heavy book loads, and seasonal humidity in non-air-conditioned classrooms." },
      { type: "ul", items: [
        "Specify 18mm–19mm BWP calibrated plywood for chemistry lab counters and sink benches.",
        "Use 19mm Zero-Gap Blockboard for long library reading tables and locker doors.",
        "E1-grade low-emission resin supports healthy indoor air in densely occupied classrooms."
      ] }
    ]
  },
  "acoustic-wall-paneling-for-media-rooms": {
    category: "INTERIORS",
    time: "5 MIN READ",
    title: "Acoustic Slatted Wall Paneling for Living Rooms and Home Theatres",
    excerpt: "Slatted wood walls bring warmth and acoustic control to media rooms—provided the backing panel stays straight over full wall heights.",
    author: "RAAJPANEL Editorial",
    date: "29 October 2026",
    image: "/blog/top10-wall-paneling.jpg",
    tags: ["Wall Paneling", "Home Theatre", "Acoustics"],
    content: [
      { type: "p", text: "Timber slats mounted over acoustic felt and a rigid backing board dramatically reduce echo in open living rooms and dedicated home theatres." },
      { type: "ul", items: [
        "Use calibrated MR or BWP plywood backing depending on exterior-wall dampness exposure.",
        "Use 19mm Zero-Gap Blockboard battens or sub-frames for deep shadow-gap wall profiles.",
        "Uniform thickness keeps parallel vertical slats visually crisp across wide walls."
      ] }
    ]
  },
  "batch-level-quality-testing-in-indian-plywood": {
    category: "MANUFACTURING",
    time: "6 MIN READ",
    title: "What Happens in Batch Quality Testing: Density, Glue Shear, and Boiling Water Checks",
    excerpt: "Quality cannot be guessed at the loading bay. Inside the lab checks that verify every batch before dispatch.",
    author: "RAAJPANEL Editorial",
    date: "27 October 2026",
    image: "/facility/media_1786949080400.jpg",
    tags: ["Quality Testing", "Lab Checks", "Manufacturing"],
    content: [
      { type: "p", text: "Visual inspection alone misses internal bond strength and moisture resistance. Every production batch at Raaj Wood Products undergoes destructive and dimensional verification." },
      { type: "ul", items: [
        "Multi-point micrometer checks verify ±0.10mm calibration tolerance across corners and center.",
        "72-hour boiling water immersion validates BWP glue-line permanence.",
        "Glue-shear and knife tests confirm complete veneer-to-core fiber tear."
      ] }
    ]
  },
  "comparing-veneer-laminate-and-acrylic-substrates": {
    category: "MATERIALS",
    time: "6 MIN READ",
    title: "Preparing Calibrated Substrates for Natural Veneer, High-Gloss Acrylic, and HPL",
    excerpt: "Different decorative finishes react differently to substrate texture. Match your surface finish with the right calibrated base board.",
    author: "RAAJPANEL Editorial",
    date: "26 October 2026",
    image: "/app-backgrounds/app-3.jpg",
    tags: ["Laminates", "Acrylic Finish", "Veneer Pressing"],
    content: [
      { type: "p", text: "High-gloss acrylic and thin 0.8mm laminates mirror every bump beneath them. Preparing the right base board is half the finish quality." },
      { type: "ul", items: [
        "Always press decorative finishes symmetrically on both faces of shutters to prevent cupping.",
        "Choose factory-calibrated plywood or zero-gap blockboard for high-gloss PU and acrylic doors.",
        "Allow boards and laminates to acclimatize in the same room for 24 hours before cold or hot pressing."
      ] }
    ]
  },
  "how-to-verify-genuine-warranty-and-isi-markings": {
    category: "GUIDES",
    time: "5 MIN READ",
    title: "Checking Stamp Authenticity, Batch Codes, and Warranty Terms on Every Sheet",
    excerpt: "Protect your site investment by verifying genuine RAAJPANEL branding, grade stamps, and warranty documentation upon delivery.",
    author: "RAAJPANEL Editorial",
    date: "25 October 2026",
    image: "/cta-bg-premium.jpg",
    tags: ["Buyer Checklist", "Warranty", "Authenticity"],
    content: [
      { type: "p", text: "Site deliveries often mix grades if stacks are not inspected on arrival. Taking two minutes at unloading prevents wrong-grade sheets from entering wet zones." },
      { type: "ul", items: [
        "Verify clear RAAJPANEL face markings, product grade (MR vs. BWP), and thickness stamp.",
        "Confirm batch traceability and authorized dealer invoicing for 20-year GOLDCLASS warranty coverage.",
        "Check edge continuity along cut ends—Zero-Gap blockboards show tight batten alignment without voids."
      ] }
    ]
  },
  "architect-studio-sample-board-specification-guide": {
    category: "ARCHITECTURE",
    time: "5 MIN READ",
    title: "How Principal Architects Evaluate Panel Samples Before Locking BOQs",
    excerpt: "What should sit in your studio material library? Five quick physical tests architects run on 6x6-inch panel swatches.",
    author: "RAAJPANEL Editorial",
    date: "24 October 2026",
    image: "/app-backgrounds/hero-architect-studios.jpg",
    tags: ["Architects", "Material Library", "BOQ Specification"],
    content: [
      { type: "p", text: "A 6x6-inch sample block reveals almost everything you need to know about how a full 8x4 sheet will behave on site." },
      { type: "ul", items: [
        "Inspect all four cut edges under bright light for core overlaps or gaps.",
        "Measure thickness with digital calipers at all four corners to verify ±0.10mm consistency.",
        "Test screw bite along the edge face and check odour neutrality for E1 resin compliance."
      ] },
      { type: "p", text: "Request technical datasheets and studio samples via our [Downloads](/downloads) or [Contact](/contact) pages." }
    ]
  },
  "concealed-hinge-cup-boring-and-screw-pullout-science": {
    category: "TECHNOLOGY",
    time: "5 MIN READ",
    title: "Hardware Pullout Physics: Why Core Density Governs Soft-Close Hinge Longevity",
    excerpt: "Heavy kitchen and wardrobe doors rely on tiny 35mm hinge cups and short Euro screws. Here is why calibrated core density stops doors from drooping.",
    author: "RAAJPANEL Editorial",
    date: "23 October 2026",
    image: "/facility/media_1786949184494.jpg",
    tags: ["Hardware", "Hinges", "Core Density"],
    content: [
      { type: "p", text: "Soft-close hydraulic hinges exert torque on mounting plates every time a shutter snaps shut. In crumbly particle board or gapped cores, Euro screws gradually enlarge their holes until the door drops." },
      { type: "ul", items: [
        "Solid imported pinewood cores in Zero-Gap Blockboard grip hinge screws cleanly along the entire thread.",
        "Dense Eucalyptus/Gurjan multi-ply carcasses hold drawer-runner screws firmly under full pantry loads.",
        "Consistent 18mm–19mm thickness prevents cup-boring bits from poking through the front laminate."
      ] }
    ]
  },
  "kids-bedroom-furniture-safety-and-durability": {
    category: "INTERIORS",
    time: "5 MIN READ",
    title: "Safe, Low-Emission Plywood for Children's Bedrooms and Bunk Beds",
    excerpt: "Children spend hours sleeping and studying in closed bedrooms. Combine low-emission E1 resin with impact-resistant structural boards.",
    author: "RAAJPANEL Editorial",
    date: "22 October 2026",
    image: "/blog/top10-study-table.jpg",
    tags: ["Kids Room", "Bunk Beds", "E1 Safety"],
    content: [
      { type: "p", text: "Bunk beds, study desks, and toy storage in kids' rooms need two things above all: clean indoor air and enough strength to handle climbing and daily rough use." },
      { type: "ul", items: [
        "Choose E1-grade low-emission bonded panels to keep bedroom air safe overnight.",
        "Use 18mm Classic MR Calibrated Plywood for bed frames, ladder side rails, and study carcasses.",
        "Round off laminated edges cleanly on calibrated sheets for splinter-free safety."
      ] }
    ]
  },
  "responsible-timber-sourcing-and-factory-sustainability": {
    category: "MANUFACTURING",
    time: "6 MIN READ",
    title: "Sustainable Timber Sourcing and Clean Press Operations on the Factory Floor",
    excerpt: "Modern panel manufacturing pairs plantation-grown hardwoods and imported pine with low-emission resins and minimal offcut waste.",
    author: "RAAJPANEL Editorial",
    date: "18 October 2026",
    image: "/manufacturing-facility.jpg",
    tags: ["Sustainability", "Timber Sourcing", "Eco-Friendly"],
    content: [
      { type: "p", text: "Building responsibly means looking beyond marketing labels to timber renewability, adhesive toxicity, and manufacturing longevity—because a panel that lasts 20 years replaces three disposable boards." },
      { type: "ul", items: [
        "Plantation Eucalyptus and responsibly sourced imported pinewood reduce pressure on old-growth forests.",
        "E1 low-emission resin protects factory workers as well as end-user homes.",
        "Longer service life and 20-year GOLDCLASS durability lower lifetime interior replacement waste."
      ] }
    ]
  },
  "flush-door-vs-blockboard-shutter-selection": {
    category: "GUIDES",
    time: "5 MIN READ",
    title: "Flush Doors vs. 19mm Blockboard Shutters: Where Each Option Performs Best",
    excerpt: "Not sure whether to specify thick flush doors or 19mm–25mm zero-gap blockboard for room doors and tall closets? Compare them here.",
    author: "RAAJPANEL Editorial",
    date: "17 October 2026",
    image: "/blog/top10-doors.jpg",
    tags: ["Doors", "Blockboard", "Buyers Guide"],
    content: [
      { type: "p", text: "Both flush doors and blockboards share solid-strip core engineering, yet thickness, lock-block reinforcement, and frame integration separate their ideal uses." },
      { type: "ul", items: [
        "Use 19mm GOLDCLASS Zero-Gap Blockboard for wardrobe shutters, loft doors, and interior partitions.",
        "Step up to BWP-grade cores whenever doors face bathrooms, utility balconies, or exterior corridors.",
        "Pair blockboard doors with properly seasoned hardwood frames for smooth latch alignment."
      ] }
    ]
  },
  "laser-aligned-panel-trimming-and-squareness": {
    category: "TECHNOLOGY",
    time: "5 MIN READ",
    title: "Diagonal Squareness Matters: How Automated Trimming Saves Carpenters Site Time",
    excerpt: "A sheet that is 4mm out of square forces carpenters to recut every edge before carcass assembly. Factory squaring solves it.",
    author: "RAAJPANEL Editorial",
    date: "15 October 2026",
    image: "/facility/media_1786949201005.jpg",
    tags: ["Squareness", "DD Saw", "Factory Precision"],
    content: [
      { type: "p", text: "Double-dimension (DD) trimming saws square all four sides of a pressed board to exact 90-degree corners after cooling." },
      { type: "ul", items: [
        "Equal diagonal measurements across 8x4 sheets eliminate site re-squaring waste.",
        "Modular factories can feed calibrated sheets straight onto CNC beds or beam saws.",
        "Cleaner factory edges speed up edge-banding setup and reduce tool wear."
      ] }
    ]
  },
  "monsoon-site-precautions-for-interior-woodwork": {
    category: "GUIDES",
    time: "6 MIN READ",
    title: "Monsoon Interior Work: Site Storage and Sealing Precautions Before Laminating",
    excerpt: "Renovating during the rains? Follow these simple on-site precautions to keep plywood and blockboard dry before lamination.",
    author: "RAAJPANEL Editorial",
    date: "10 October 2026",
    image: "/app-backgrounds/app-5.jpg",
    tags: ["Monsoon Care", "Site Guide", "Interior Work"],
    content: [
      { type: "p", text: "Monsoon humidity can push indoor relative humidity above 80% on active construction sites with freshly plastered walls and open windows." },
      { type: "ul", items: [
        "Wait for wall plaster and screed work to dry fully before bringing timber panels onto the floor.",
        "Stack delivered sheets flat on dry wooden battens away from open window sills.",
        "Use BWP-grade calibrated boards in kitchens, utility zones, and exterior-wall paneling, and seal cut edges promptly."
      ] }
    ]
  }
};

function toShortDate(dateStr: string): string {
  const [day, month, year] = dateStr.split(" ");
  if (!day || !month || !year) return dateStr;
  return `${day} ${month.slice(0, 3)} ${year}`;
}

export const moreBlogPostCards = Object.entries(moreArticles).map(([slug, article]) => ({
  slug,
  category: article.category,
  time: article.time.replace(" READ", ""),
  title: article.title,
  excerpt: article.excerpt,
  author: article.author,
  date: toShortDate(article.date),
  image: article.image,
}));
