/** @type {import('next').NextConfig} */
const nextConfig = {
  // Domain and URL configuration
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
    ]
  },

  // Redirect configuration for domain management
  async redirects() {
    return [
      // Redirect www to non-www (or vice versa based on preference)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.knittedgourmet.ng',
          },
        ],
        destination: 'https://knittedgourmet.ng/:path*',
        permanent: true,
      },
      // Redirect old Vercel domain to custom domain (when ready)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'knitted-gourmet.vercel.app',
          },
        ],
        destination: 'https://knittedgourmet.ng/:path*',
        permanent: true,
      },
    ]
  },

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Security headers
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          // Performance headers
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ],
      },
      // Static assets caching
      {
        source: '/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ],
      },
      // API routes headers
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.NODE_ENV === 'production' 
              ? 'https://knittedgourmet.ng' 
              : '*'
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS'
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization'
          }
        ],
      }
    ]
  },

  // Image optimization
  images: {
    domains: [
      'knittedgourmet.ng',
      'www.knittedgourmet.ng',
      'knittedgourmet.com',
      'www.knittedgourmet.com',
      'knitted-gourmet.vercel.app',
      'localhost'
    ],
    formats: ['image/webp', 'image/avif'],
    unoptimized: true,
  },

  // Experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@/components/ui'],
  },

  // Environment variables
  env: {
    CUSTOM_KEY: 'knitted-gourmet-nigeria',
  },

  // Compression
  compress: true,

  // PoweredBy header removal
  poweredByHeader: false,

  // Trailing slash handling
  trailingSlash: false,

  // Generate ETags
  generateEtags: true,

  // Output configuration
  output: 'standalone',

  // ESLint and TypeScript configurations
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
