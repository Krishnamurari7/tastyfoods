/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", 
  trailingSlash: true,
  images: {
    // All assets are local for static export; disable optimization to ensure they render in `out/`
    unoptimized: true,
  },
};

module.exports = nextConfig;


