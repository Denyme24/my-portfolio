import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Routes from the previous version of the site.
  async redirects() {
    return [
      { source: '/projects', destination: '/work', permanent: true },
      { source: '/experience', destination: '/#experience', permanent: true },
      {
        source: '/achievements',
        destination: '/#recognition',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
