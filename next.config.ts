import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: '/resources/career', destination: '/company/careers', permanent: true },
      { source: '/insights', destination: '/resources', permanent: true },
      {
        source: '/insights/:slug',
        destination: '/resources/blog/:slug',
        permanent: true,
      },
    ]
  },
  images: {
    localPatterns: [{ pathname: '/brand/**' }, { pathname: '/images/**' }],
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
}

export default nextConfig
