import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Configure for Replit environment  
  allowedDevOrigins: [
    'https://c4e19f20-f9a3-4192-bd1e-0643306ce0e7-00-38ws3rywy2wob.worf.replit.dev',
    'https://*.replit.dev',
    'http://localhost:5000',
    'http://127.0.0.1:5000'
  ],
};

export default nextConfig;
