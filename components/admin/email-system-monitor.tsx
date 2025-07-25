"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EmailService } from "@/lib/email-service"
import { RefreshCw, Mail, CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function EmailSystemMonitor() {
  const [emailLogs, setEmailLogs] = useState<any[]>([])
  const [systemStatus, setSystemStatus] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadEmailLogs()
    testEmailSystem()
  }, [])

  const loadEmailLogs = () => {
    const emailService = EmailService.getInstance()
    const logs = emailService.getEmailLogs()
    setEmailLogs(logs.slice(-20)) // Show last 20 logs
  }

  const testEmailSystem = async () => {
    setIsTesting(true)
    try {
      const emailService = EmailService.getInstance()
      const status = await emailService.testEmailConfiguration()
      setSystemStatus(status)
    } catch (error) {
      console.error("Failed to test email system:", error)
    } finally {
      setIsTesting(false)
    }
  }

  const handleRefresh = () => {
    setIsLoading(true)
    loadEmailLogs()
    testEmailSystem()
    setTimeout(() => setIsLoading(false), 1000)
  }

  const sendTestEmail = async () => {
    try {
      const emailService = EmailService.getInstance()
      const result = await emailService.sendEmail({
        to: "admin@knittedgourmet.ng",
        subject: "Test Email from Admin Panel",
        html: "<p>This is a test email from the admin panel to verify email functionality.</p>",
        text: "This is a test email from the admin panel to verify email functionality.",
      })

      if (result.success) {
        toast({
          title: "Test Email Sent",
          description: `Email sent successfully via ${result.provider}`,
        })
      } else {
        toast({
          title: "Test Email Failed",
          description: result.error || "Failed to send test email",
          variant: "destructive",
        })
      }

      loadEmailLogs()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send test email",
        variant: "destructive",
      })
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "sent":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "sent":
        return <Badge className="bg-green-100 text-green-800">Sent</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="secondary">Pending</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* System Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email System Status
              </CardTitle>
              <CardDescription>Monitor email delivery system health</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isLoading || isTesting}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button size="sm" onClick={sendTestEmail}>
                Send Test Email
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {systemStatus && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-medium">Overall Status:</span>
                {systemStatus.overallStatus.includes("✅") ? (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Operational
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Issues Detected
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {systemStatus.providers.map((provider: any, index: number) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{provider.name}</span>
                      {provider.status.includes("✅") ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">Response: {provider.responseTime}ms</div>
                    <div className="text-xs">{provider.status.includes("✅") ? "Working" : "Failed"}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Email Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Email Activity</CardTitle>
          <CardDescription>Last 20 email delivery attempts</CardDescription>
        </CardHeader>
        <CardContent>
          {emailLogs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No email activity recorded yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {emailLogs.map((log, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(log.status)}
                    <div>
                      <div className="font-medium">{log.subject}</div>
                      <div className="text-sm text-muted-foreground">
                        To: {log.to}
                        {log.provider && ` • Via: ${log.provider}`}
                        {log.attempts && ` • Attempts: ${log.attempts}`}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(log.status)}
                    <div className="text-xs text-muted-foreground mt-1">{new Date(log.timestamp).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
