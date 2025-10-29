/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.externals.push('pino-pretty', 'encoding');
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
      config.module.rules.push({
        test: /@metamask/,
        use: 'null-loader',
      });
    }
    return config;
  },
};

export default nextConfig;
