"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, Globe, Shield, Zap, ExternalLink, Copy, AlertTriangle } from "lucide-react"
import { useState } from "react"

export default function DomainIntegrationGuide() {
  const [copiedText, setCopiedText] = useState("")

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(""), 2000)
  }

  const dnsRecords = [
    { type: "A", name: "@", value: "76.76.19.61", ttl: "3600" },
    { type: "CNAME", name: "www", value: "cname.vercel-dns.com", ttl: "3600" },
    { type: "MX", name: "@", value: "10 mail.your-domain.com", ttl: "3600" },
    { type: "TXT", name: "@", value: "v=spf1 include:_spf.google.com ~all", ttl: "3600" },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">
          🌐 Custom Domain Integration Guide
        </h1>
        <p className="text-xl text-muted-foreground">
          Complete guide to setting up your custom domain for KNITTED_GOURMET Nigeria
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="purchase">Purchase</TabsTrigger>
          <TabsTrigger value="dns">DNS Setup</TabsTrigger>
          <TabsTrigger value="vercel">Vercel Config</TabsTrigger>
          <TabsTrigger value="ssl">SSL & Security</TabsTrigger>
          <TabsTrigger value="testing">Testing</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Domain Integration Overview
              </CardTitle>
              <CardDescription>
                Transform your KNITTED_GOURMET platform with a professional custom domain
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">🎯 Recommended Domains</h3>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      knittedgourmet.ng (Nigeria)
                    </Badge>
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      knittedgourmet.com (Global)
                    </Badge>
                    <Badge variant="outline" className="text-purple-600 border-purple-600">
                      knittedgourmet.africa (Africa)
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">✨ Benefits</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Professional brand identity
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Better SEO rankings
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Custom email addresses
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Enhanced trust & credibility
                    </li>
                  </ul>
                </div>
              </div>

              <Alert>
                <Zap className="h-4 w-4" />
                <AlertTitle>Quick Start</AlertTitle>
                <AlertDescription>
                  Estimated setup time: 15-30 minutes. Domain propagation: 24-48 hours.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchase" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>🛒 Domain Purchase Options</CardTitle>
              <CardDescription>Choose the best domain registrar for your needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="border-green-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-600">Nigeria (.ng)</CardTitle>
                    <CardDescription>Perfect for local Nigerian market</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-2xl font-bold">₦15,000/year</div>
                    <ul className="text-sm space-y-1">
                      <li>• Local Nigerian presence</li>
                      <li>• Better local SEO</li>
                      <li>• Trusted by Nigerians</li>
                    </ul>
                    <Button className="w-full" asChild>
                      <a href="https://nira.org.ng" target="_blank" rel="noopener noreferrer">
                        Register .ng Domain <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-blue-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-600">Global (.com)</CardTitle>
                    <CardDescription>International recognition</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-2xl font-bold">$12/year</div>
                    <ul className="text-sm space-y-1">
                      <li>• Global recognition</li>
                      <li>• Easy to remember</li>
                      <li>• International expansion</li>
                    </ul>
                    <Button className="w-full" asChild>
                      <a href="https://namecheap.com" target="_blank" rel="noopener noreferrer">
                        Register .com Domain <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-purple-600">Africa (.africa)</CardTitle>
                    <CardDescription>Continental identity</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-2xl font-bold">$25/year</div>
                    <ul className="text-sm space-y-1">
                      <li>• African identity</li>
                      <li>• Unique branding</li>
                      <li>• Continental reach</li>
                    </ul>
                    <Button className="w-full" asChild>
                      <a href="https://registry.africa" target="_blank" rel="noopener noreferrer">
                        Register .africa Domain <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Pro Tip</AlertTitle>
                <AlertDescription>
                  Consider purchasing multiple extensions (.ng, .com) to protect your brand and redirect them to your
                  main domain.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>🔧 DNS Configuration</CardTitle>
              <CardDescription>Set up DNS records to point your domain to Vercel</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Required DNS Records</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Value</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">TTL</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dnsRecords.map((record, index) => (
                        <tr key={index}>
                          <td className="border border-gray-300 px-4 py-2">
                            <Badge variant="outline">{record.type}</Badge>
                          </td>
                          <td className="border border-gray-300 px-4 py-2 font-mono text-sm">{record.name}</td>
                          <td className="border border-gray-300 px-4 py-2 font-mono text-sm">{record.value}</td>
                          <td className="border border-gray-300 px-4 py-2">{record.ttl}</td>
                          <td className="border border-gray-300 px-4 py-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => copyToClipboard(record.value, `${record.type}-${index}`)}
                            >
                              {copiedText === `${record.type}-${index}` ? "Copied!" : <Copy className="h-4 w-4" />}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Important</AlertTitle>
                <AlertDescription>
                  DNS changes can take 24-48 hours to propagate globally. Use tools like{" "}
                  <a
                    href="https://dnschecker.org"
                    className="text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    DNSChecker.org
                  </a>{" "}
                  to monitor propagation status.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vercel" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>⚡ Vercel Configuration</CardTitle>
              <CardDescription>Configure your domain in Vercel dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Step-by-Step Setup</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">1</Badge>
                    <div>
                      <h4 className="font-medium">Access Vercel Dashboard</h4>
                      <p className="text-sm text-muted-foreground">
                        Go to{" "}
                        <a
                          href="https://vercel.com/dashboard"
                          className="text-blue-600 hover:underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          vercel.com/dashboard
                        </a>{" "}
                        and select your KNITTED_GOURMET project
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">2</Badge>
                    <div>
                      <h4 className="font-medium">Navigate to Domains</h4>
                      <p className="text-sm text-muted-foreground">
                        Click on "Settings" → "Domains" in your project dashboard
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">3</Badge>
                    <div>
                      <h4 className="font-medium">Add Your Domain</h4>
                      <p className="text-sm text-muted-foreground">
                        Click "Add" and enter your domain (e.g., knittedgourmet.ng)
                      </p>
                      <div className="mt-2 p-3 bg-gray-50 rounded-md font-mono text-sm">knittedgourmet.ng</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">4</Badge>
                    <div>
                      <h4 className="font-medium">Configure Redirects</h4>
                      <p className="text-sm text-muted-foreground">
                        Add www.knittedgourmet.ng and set it to redirect to knittedgourmet.ng
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">5</Badge>
                    <div>
                      <h4 className="font-medium">Verify Configuration</h4>
                      <p className="text-sm text-muted-foreground">
                        Vercel will automatically verify your DNS settings and issue SSL certificates
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">Environment Variables to Update</h4>
                <div className="space-y-2 text-sm">
                  <div className="font-mono bg-white p-2 rounded border">
                    NEXT_PUBLIC_SITE_URL=https://knittedgourmet.ng
                  </div>
                  <div className="font-mono bg-white p-2 rounded border">
                    NEXT_PUBLIC_API_URL=https://knittedgourmet.ng/api
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ssl" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                SSL Certificate & Security
              </CardTitle>
              <CardDescription>Ensure your domain is secure with HTTPS</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Automatic SSL with Vercel</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium text-green-600">✅ What Vercel Provides</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Automatic SSL certificate generation</li>
                      <li>• Let's Encrypt integration</li>
                      <li>• Auto-renewal every 90 days</li>
                      <li>• HTTP to HTTPS redirects</li>
                      <li>• Edge network optimization</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-blue-600">🔧 Additional Security</h4>
                    <ul className="text-sm space-y-1">
                      <li>• HSTS headers enabled</li>
                      <li>• Security headers configured</li>
                      <li>• DDoS protection included</li>
                      <li>• Global CDN acceleration</li>
                      <li>• Bot protection available</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Alert>
                <Shield className="h-4 w-4" />
                <AlertTitle>Security Best Practices</AlertTitle>
                <AlertDescription>
                  Vercel automatically handles SSL certificates and security headers. No additional configuration
                  needed!
                </AlertDescription>
              </Alert>

              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Security Headers (Auto-configured)</h4>
                <div className="text-sm space-y-1 font-mono">
                  <div>Strict-Transport-Security: max-age=31536000</div>
                  <div>X-Frame-Options: DENY</div>
                  <div>X-Content-Type-Options: nosniff</div>
                  <div>Referrer-Policy: strict-origin-when-cross-origin</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="testing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>🧪 Testing & Verification</CardTitle>
              <CardDescription>Verify your domain setup is working correctly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Testing Checklist</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Domain resolves to correct IP address</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">HTTPS certificate is valid and trusted</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">www redirect works properly</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">All pages load correctly</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Email functionality works with new domain</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">SEO metadata updated</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Useful Testing Tools</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <h4 className="font-medium mb-2">DNS Propagation</h4>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://dnschecker.org" target="_blank" rel="noopener noreferrer">
                        Check DNS <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-medium mb-2">SSL Certificate</h4>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://www.ssllabs.com/ssltest/" target="_blank" rel="noopener noreferrer">
                        Test SSL <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-medium mb-2">Page Speed</h4>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer">
                        Test Speed <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-medium mb-2">SEO Check</h4>
                    <Button variant="outline" size="sm" asChild>
                      <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer">
                        Search Console <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    </Button>
                  </Card>
                </div>
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Once all tests pass, your custom domain is ready for production use. Don't forget to update your
                  marketing materials and social media links!
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
