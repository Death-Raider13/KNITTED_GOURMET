"use client"

import { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, XCircle, Mail, Clock } from "lucide-react"

// Mock data for demonstration purposes
interface EmailLogEntry {
  id: string
  timestamp: string
  recipient: string
  subject: string
  status: "sent" | "failed" | "pending"
  provider: string
  attempts: number
  error?: string
}

const mockEmailLogs: EmailLogEntry[] = [
  {
    id: "e001",
    timestamp: "2024-07-25T10:00:00Z",
    recipient: "customer@example.com",
    subject: "Welcome to KNITTED_GOURMET",
    status: "sent",
    provider: "Resend",
    attempts: 1,
  },
  {
    id: "e002",
    timestamp: "2024-07-25T10:05:00Z",
    recipient: "vendor@example.com",
    subject: "Vendor Account Activation",
    status: "failed",
    provider: "Brevo",
    attempts: 2,
    error: "API rate limit exceeded",
  },
  {
    id: "e003",
    timestamp: "2024-07-25T10:10:00Z",
    recipient: "admin@example.com",
    subject: "New User Registered",
    status: "sent",
    provider: "SMTP",
    attempts: 1,
  },
  {
    id: "e004",
    timestamp: "2024-07-25T10:15:00Z",
    recipient: "customer2@example.com",
    subject: "Verify Your Email",
    status: "pending",
    provider: "Resend",
    attempts: 1,
  },
  {
    id: "e005",
    timestamp: "2024-07-25T10:20:00Z",
    recipient: "failed@example.com",
    subject: "Password Reset",
    status: "failed",
    provider: "Resend",
    attempts: 3,
    error: "Invalid recipient address",
  },
]

export function EmailSystemMonitor() {
  const [emailLogs, setEmailLogs] = useState<EmailLogEntry[]>(mockEmailLogs)
  const [statusSummary, setStatusSummary] = useState({
    total: 0,
    sent: 0,
    failed: 0,
    pending: 0,
  })

  useEffect(() => {
    // In a real application, you would fetch this data from a backend API
    // For now, we'll use mock data and simulate updates
    const updateSummary = () => {
      const total = emailLogs.length
      const sent = emailLogs.filter((log) => log.status === "sent").length
      const failed = emailLogs.filter((log) => log.status === "failed").length
      const pending = emailLogs.filter((log) => log.status === "pending").length
      setStatusSummary({ total, sent, failed, pending })
    }

    updateSummary()

    // Simulate new logs or status changes over time
    const interval = setInterval(() => {
      // Example: Add a new random log entry
      const newLog: EmailLogEntry = {
        id: `e${emailLogs.length + 1}`,
        timestamp: new Date().toISOString(),
        recipient: `user${emailLogs.length + 1}@example.com`,
        subject: "New Notification",
        status: Math.random() > 0.8 ? "failed" : "sent",
        provider: ["Resend", "Brevo", "SMTP"][Math.floor(Math.random() * 3)],
        attempts: Math.floor(Math.random() * 3) + 1,
        error: Math.random() > 0.9 ? "Temporary server error" : undefined,
      }
      // To avoid infinite growth in demo, cap at 10 logs
      setEmailLogs((prevLogs) => [newLog, ...prevLogs].slice(0, 10))
    }, 15000) // Add a new log every 15 seconds

    return () => clearInterval(interval)
  }, [emailLogs]) // Re-run effect when emailLogs change to update summary

  const getStatusBadge = (status: EmailLogEntry["status"]) => {
    switch (status) {
      case "sent":
        return <Badge variant="success">Sent</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: EmailLogEntry["status"]) => {
    switch (status) {
      case "sent":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="h-6 w-6" /> Email System Monitor
        </CardTitle>
        <CardDescription>Overview of email delivery status and recent logs.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="text-center p-4">
            <CardTitle className="text-xl">{statusSummary.total}</CardTitle>
            <CardDescription>Total Emails</CardDescription>
          </Card>
          <Card className="text-center p-4 border-green-200 bg-green-50">
            <CardTitle className="text-xl text-green-700">{statusSummary.sent}</CardTitle>
            <CardDescription>Sent Successfully</CardDescription>
          </Card>
          <Card className="text-center p-4 border-red-200 bg-red-50">
            <CardTitle className="text-xl text-red-700">{statusSummary.failed}</CardTitle>
            <CardDescription>Failed Deliveries</CardDescription>
          </Card>
          <Card className="text-center p-4 border-yellow-200 bg-yellow-50">
            <CardTitle className="text-xl text-yellow-700">{statusSummary.pending}</CardTitle>
            <CardDescription>Pending</CardDescription>
          </Card>
        </div>

        <h3 className="text-lg font-semibold mb-4">Recent Email Logs</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Recipient</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead>Attempts</TableHead>
                <TableHead>Error</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emailLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="whitespace-nowrap text-sm">
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm">{log.recipient}</TableCell>
                  <TableCell className="text-sm">{log.subject}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(log.status)}
                      {getStatusBadge(log.status)}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{log.provider}</TableCell>
                  <TableCell className="text-sm">{log.attempts}</TableCell>
                  <TableCell className="text-sm text-red-500">{log.error || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
