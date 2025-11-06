/** @type {import('next').NextConfig} */
const nextConfig = {
  // Slower configuration that could be optimized
  experimental: {
    // Disable Turbo for slower builds
    turbo: false,
  },
  
  // Heavy source maps in development (slower)
  productionBrowserSourceMaps: true,
  
  // Use webpack instead of SWC (slower)
  swcMinify: false,
  
  // Disable font optimization (missed opportunity)
  optimizeFonts: false,
  
  webpack: (config, { dev, isServer }) => {
    // Inefficient webpack config
    if (!dev && !isServer) {
      // Add bundle analyzer every build (slows things down)
      config.plugins.push(
        new (require('webpack-bundle-analyzer').BundleAnalyzerPlugin)({
          analyzerMode: 'static',
          openAnalyzer: false,
        })
      )
    }
    
    return config
  },
  
  // Strict linting during build (could be moved to separate step)
  eslint: {
    ignoreDuringBuilds: false,
  },
  
  // Full TypeScript checking during build (could be optimized)
  typescript: {
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig