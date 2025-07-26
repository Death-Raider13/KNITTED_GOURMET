import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Toaster } from "@/components/ui/toaster"
import { FloatingActionButton } from "@/components/layout/fab" // Import FAB

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "KNITTED_GOURMET",
  description:
    "Your destination for authentic Nigerian confectioneries, exquisite crocheted bags, stylish clothing, and unique accessories.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingActionButton /> {/* Add FAB here */}
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
