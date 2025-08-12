/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false, // set true to know more about theme and ssr/static usecases
};

module.exports = nextConfig;
