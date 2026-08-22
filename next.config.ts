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
      // Old product URL patterns
      { source: "/products/plywood", destination: "/products?category=plywood", permanent: true },
      { source: "/products/blockboard", destination: "/products?category=blockboard", permanent: true },
      { source: "/plywood", destination: "/products?category=plywood", permanent: true },
      { source: "/blockboard", destination: "/products?category=blockboard", permanent: true },
      // Old contact/enquire patterns
      { source: "/enquire", destination: "/contact", permanent: true },
      { source: "/enquiry", destination: "/contact", permanent: true },
      // Old blog patterns
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blog/best-blockboard-brands", destination: "/blog", permanent: true },
      { source: "/blog/best-blockboard-brands-in-india", destination: "/blog", permanent: true },
      // Generic catch for any unmatched /blog/* patterns that don't exist
    ];
  },
};

export default nextConfig;
