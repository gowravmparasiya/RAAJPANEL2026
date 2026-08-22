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
      // Old product URL patterns (catch all old WP links)
      { source: "/products/plywood/:path*", destination: "/products?category=plywood", permanent: true },
      { source: "/products/block-board/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/products/blockboard/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/plywood/:path*", destination: "/products?category=plywood", permanent: true },
      { source: "/blockboard/:path*", destination: "/products?category=blockboard", permanent: true },
      { source: "/our-products/:path*", destination: "/products", permanent: true },
      { source: "/zero-gap-:path*", destination: "/products?category=blockboard", permanent: true },
      
      // Old contact/enquire patterns
      { source: "/enquire/:path*", destination: "/contact", permanent: true },
      { source: "/enquire-now/:path*", destination: "/contact", permanent: true },
      { source: "/enquiry/:path*", destination: "/contact", permanent: true },
      
      // Old blog & about patterns
      { source: "/blogs/:path*", destination: "/blog", permanent: true },
      { source: "/about-raajpanel/:path*", destination: "/about", permanent: true },
      
      // Catch specific long old blog posts
      { source: "/blockboard-vs-particle-board-:path*", destination: "/blog", permanent: true },
      { source: "/best-blockboard-brands-:path*", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
