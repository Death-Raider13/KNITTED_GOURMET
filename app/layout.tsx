import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { ChatWidget } from "@/components/ai-chat/chat-widget"
import { getBaseUrl, getCanonicalUrl } from "@/lib/domain-config"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KNITTED_GOURMET Nigeria - Premium Nigerian Marketplace",
  description:
    "Your destination for Nigerian confectioneries, crocheted bags, clothing, and accessories. Discover authentic Nigerian products from verified vendors.",
  keywords:
    "Nigerian marketplace, confectioneries, crocheted bags, Nigerian clothing, accessories, handmade, artisan, Nigeria",
  authors: [{ name: "KNITTED_GOURMET Team" }],
  creator: "KNITTED_GOURMET",
  publisher: "KNITTED_GOURMET Nigeria",

  // Open Graph metadata
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: getBaseUrl(),
    siteName: "KNITTED_GOURMET Nigeria",
    title: "KNITTED_GOURMET Nigeria - Premium Nigerian Marketplace",
    description: "Your destination for Nigerian confectioneries, crocheted bags, clothing, and accessories",
    images: [
      {
        url: `${getBaseUrl()}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "KNITTED_GOURMET Nigeria - Premium Nigerian Marketplace",
      },
    ],
  },

  // Twitter metadata
  twitter: {
    card: "summary_large_image",
    site: "@knittedgourmet",
    creator: "@knittedgourmet",
    title: "KNITTED_GOURMET Nigeria - Premium Nigerian Marketplace",
    description: "Your destination for Nigerian confectioneries, crocheted bags, clothing, and accessories",
    images: [`${getBaseUrl()}/twitter-image.jpg`],
  },

  // Additional metadata
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Canonical URL
  alternates: {
    canonical: getCanonicalUrl(),
  },

  // Verification
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_SITE_VERIFICATION,
  },

  // App-specific metadata
  applicationName: "KNITTED_GOURMET",
  category: "E-commerce",
  classification: "Business",

  // Manifest
  manifest: "/manifest.json",

  // Icons
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Additional meta tags for Nigerian market */}
        <meta name="geo.region" content="NG" />
        <meta name="geo.country" content="Nigeria" />
        <meta name="geo.placename" content="Nigeria" />
        <meta name="language" content="English" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Structured data for Nigerian business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "KNITTED_GOURMET Nigeria",
              url: getBaseUrl(),
              logo: `${getBaseUrl()}/logo.png`,
              description:
                "Premium Nigerian marketplace for confectioneries, crocheted bags, clothing, and accessories",
              address: {
                "@type": "PostalAddress",
                addressCountry: "NG",
                addressRegion: "Nigeria",
              },
              sameAs: [
                "https://facebook.com/knittedgourmet",
                "https://twitter.com/knittedgourmet",
                "https://instagram.com/knittedgourmet",
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <ChatWidget />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
