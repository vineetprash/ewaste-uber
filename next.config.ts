import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['leaflet', 'react-leaflet'],
  },
  
  // Optimize images and static assets
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'unpkg.com',
      },
      {
        protocol: 'https',
        hostname: 'cdnjs.cloudflare.com',
      },
    ],
  },
  
  // Enable compression and optimization
  compress: true,
  
  // Optimize chunk loading
  webpack: (config) => {
    config.optimization.splitChunks = {
      chunks: 'all',
      cacheGroups: {
        maps: {
          name: 'maps',
          test: /[\\/]node_modules[\\/](leaflet|react-leaflet)[\\/]/,
          priority: 10,
          reuseExistingChunk: true,
        },
      },
    };
    return config;
  },
};

export default nextConfig;
