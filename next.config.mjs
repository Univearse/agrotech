/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // tomiwa: Configure external image domains for next/image component
    domains: [
      'images.unsplash.com', // Allow Unsplash images as specified in user requirements
    ],
    // tomiwa: Alternative modern configuration using remotePatterns (recommended)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
