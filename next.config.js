/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['cardivya.com'],
  },
  env: {
    APP_NAME: 'Cardivya',
    APP_VERSION: '0.1.0',
  },
}

module.exports = nextConfig
