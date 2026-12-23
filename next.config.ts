import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep title, canonical and robots inside the initial HTML head for every user agent.
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      { source: "/:symbol([&$]|%26|%24)", destination: "/", statusCode: 301 },
      { source: "/shbook-riyadh", destination: "/services#fencing", permanent: true },
      { source: "/blog/best-car-parking-shades-riyadh", destination: "/blog/installing-umbrellas-riyadh-quality-prices-types", permanent: true },
      { source: "/blog/5-mistakes-building-warehouses-saudi", destination: "/services#service-4", permanent: true },
      { source: "/blog/modern-iron-works-laser-gates", destination: "/hadada-saudi", permanent: true },
      { source: "/blog/modern-wall-screens-ideas-2026", destination: "/services#service-2", permanent: true },
      { source: "/blog/barbed-wire-fences-prices-farms", destination: "/blog/types-of-agricultural-fences-in-saudi-arabia", permanent: true },
      { source: "/blog/comprehensive-guide-umbrellas-screens", destination: "/blog/installing-umbrellas-riyadh-quality-prices-types", statusCode: 301 },
      { source: "/blog/secrets-of-galvanized-fences-saudi", destination: "/blog/types-of-agricultural-fences-in-saudi-arabia", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: [{"key":"Content-Security-Policy","value":"default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https:; connect-src 'self'; frame-src https://www.google.com https://maps.google.com; form-action 'self'; upgrade-insecure-requests"},{"key":"X-Content-Type-Options","value":"nosniff"},{"key":"Referrer-Policy","value":"strict-origin-when-cross-origin"},{"key":"X-Frame-Options","value":"SAMEORIGIN"}] }];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
  },

  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;

