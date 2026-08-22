import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "early-feet-jump.loca.lt",
    "chubby-tables-brush.loca.lt",
    "nasty-cobras-follow.loca.lt",
    "accessed-gibson-copies-pins.trycloudflare.com",
    "substantially-download-tmp-believes.trycloudflare.com",
    "layers-wto-polyphonic-highest.trycloudflare.com",
  ],
  async redirects() {
    return [
      // Exact matches for old patterns
      { source: "/products/plywood", destination: "/products?category=plywood", permanent: true },
      { source: "/products/block-board", destination: "/products?category=blockboard", permanent: true },
      { source: "/products/blockboard", destination: "/products?category=blockboard", permanent: true },
      { source: "/plywood", destination: "/products?category=plywood", permanent: true },
      { source: "/blockboard", destination: "/products?category=blockboard", permanent: true },
      { source: "/our-products", destination: "/products", permanent: true },
      { source: "/enquire", destination: "/contact", permanent: true },
      { source: "/enquire-now", destination: "/contact", permanent: true },
      { source: "/enquiry", destination: "/contact", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/about-raajpanel", destination: "/about", permanent: true },

      // Wildcard matches for old patterns (with trailing paths/slashes)
      { source: "/products/plywood/:path*", destination: "/products?category=plywood", permanent: true },
      { source: "/products/block-board/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/products/blockboard/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/plywood/:path*", destination: "/products?category=plywood", permanent: true },
      { source: "/blockboard/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/our-products/:path*", destination: "/products", permanent: true },
      { source: "/enquire/:path*", destination: "/contact", permanent: true },
      { source: "/enquire-now/:path*", destination: "/contact", permanent: true },
      { source: "/enquiry/:path*", destination: "/contact", permanent: true },
      { source: "/blogs/:path*", destination: "/blog", permanent: true },
      { source: "/about-raajpanel/:path*", destination: "/about", permanent: true },
      
      // Specifically target those long URLs from WP with exact or regex matches
      { source: "/zero-gap-bwp-grade-blockboard", destination: "/products?category=blockboard", permanent: true },
      { source: "/zero-gap-mr-grade-blockboard", destination: "/products?category=blockboard", permanent: true },
      { source: "/blockboard-vs-particle-board-which-one-should-you-choose-for-interiors", destination: "/blog", permanent: true },
      { source: "/best-blockboard-brands-in-india", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
