/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { 
    unoptimized: true 
  },
  optimizeFonts: false,
  experimental: {
    esmExternals: false,
  },
};

module.exports = nextConfig;