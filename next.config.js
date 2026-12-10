/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Old pages folded into others in the Dec 2026 refresh.
      { source: '/investors', destination: '/contact', permanent: true },
      { source: '/insights', destination: '/portfolio', permanent: true },
      { source: '/:path*', has: [{ type: 'host', value: 'www.goldendesert.ae' }], destination: 'https://goldendesert.ae/:path*', permanent: true },
    ];
  },
};

module.exports = nextConfig;
