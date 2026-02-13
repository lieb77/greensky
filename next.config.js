module.exports = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'paullieberman.org',
        port: '',
        pathname: '/sites/default/files/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'cdn.bsky.app',
        port: '',
        pathname: '/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'bsky.social',
        port: '',
        pathname: '/**',
        search: '',
      },
    ],
  },
  reactStrictMode: true,
}
