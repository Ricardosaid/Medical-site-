/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for Netlify (no server needed)
  output: 'export',
  // Disable Next/Image optimization so it works with static export
  images: { unoptimized: true },
  // Ensures relative asset paths work well in static hosts
  trailingSlash: true,
};

module.exports = nextConfig;
