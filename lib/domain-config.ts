// Domain configuration utilities
export const DOMAIN_CONFIG = {
  // Primary domain (update this when you get your custom domain)
  PRIMARY_DOMAIN: process.env.NEXT_PUBLIC_SITE_URL || "https://knitted-gourmet.vercel.app",

  // API base URL
  API_BASE_URL: process.env.NEXT_PUBLIC_API_URL || "/api",

  // Email domain for custom email addresses
  EMAIL_DOMAIN: process.env.NEXT_PUBLIC_EMAIL_DOMAIN || "knittedgourmet.ng",

  // CDN/Asset domain (optional)
  ASSET_DOMAIN: process.env.NEXT_PUBLIC_ASSET_DOMAIN || "",

  // Supported domains for CORS
  ALLOWED_ORIGINS: [
    "https://knittedgourmet.ng",
    "https://www.knittedgourmet.ng",
    "https://knittedgourmet.com",
    "https://www.knittedgourmet.com",
    "https://knittedgourmet.africa",
    "https://www.knittedgourmet.africa",
    "http://localhost:3000", // Development
    "https://knitted-gourmet.vercel.app", // Vercel preview
  ],
}

// Utility functions
export function getBaseUrl(): string {
  return DOMAIN_CONFIG.PRIMARY_DOMAIN
}

export function getApiUrl(endpoint = ""): string {
  const baseUrl = getBaseUrl()
  const apiBase = DOMAIN_CONFIG.API_BASE_URL
  return `${baseUrl}${apiBase}${endpoint}`
}

export function getAssetUrl(path: string): string {
  const assetDomain = DOMAIN_CONFIG.ASSET_DOMAIN
  const baseUrl = getBaseUrl()
  return assetDomain ? `${assetDomain}${path}` : `${baseUrl}${path}`
}

export function isAllowedOrigin(origin: string): boolean {
  return DOMAIN_CONFIG.ALLOWED_ORIGINS.includes(origin)
}

// Email utilities
export function getCustomEmailAddress(localPart: string): string {
  return `${localPart}@${DOMAIN_CONFIG.EMAIL_DOMAIN}`
}

// SEO utilities
export function getCanonicalUrl(path = ""): string {
  const baseUrl = getBaseUrl()
  return `${baseUrl}${path}`
}

// Domain validation
export function validateDomain(domain: string): boolean {
  const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/
  return domainRegex.test(domain)
}

// Environment detection
export function isDevelopment(): boolean {
  return process.env.NODE_ENV === "development"
}

export function isProduction(): boolean {
  return process.env.NODE_ENV === "production"
}

export function isCustomDomain(): boolean {
  return !DOMAIN_CONFIG.PRIMARY_DOMAIN.includes("vercel.app")
}
