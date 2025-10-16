/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['feeds.bbci.co.uk', 'rss.cnn.com', 'www.ntv.com.tr', 'www.trthaber.com', 'www.aa.com.tr'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
