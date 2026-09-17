/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  compress: true,
  swcMinify: true,
  output: 'export', // Static HTML export
  distDir: 'dist', // Custom build directory
  experimental: {
    optimizeCss: true, // Enable CSS optimization
  },
  webpack: (config, { isServer }) => {
    // Optimize client-side bundles only
    if (!isServer) {
      config.optimization.minimize = true;
      config.optimization.minimizer = [
        ...config.optimization.minimizer,
        // Add any additional minimizers if needed
      ];
    }
    return config;
  },
}

export default nextConfig
