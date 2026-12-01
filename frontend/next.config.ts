import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL || 'http://localhost:4000';

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/keys',
          has: [{ type: 'header', key: 'x-apihub-api', value: '1' }],
          destination: `${backendUrl}/keys`,
        },
        {
          source: '/keys/:path*',
          has: [{ type: 'header', key: 'x-apihub-api', value: '1' }],
          destination: `${backendUrl}/keys/:path*`,
        },
      ],
      afterFiles: [
        { source: '/auth/:path*', destination: `${backendUrl}/auth/:path*` },
        { source: '/api/:path*', destination: `${backendUrl}/api/:path*` },
        { source: '/health', destination: `${backendUrl}/health` },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
