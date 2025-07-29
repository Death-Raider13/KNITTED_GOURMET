"use server"

// Mock user database - In production, this would be in your database
const mockUsers = [
  {
    id: 1,
    email: "lateefedidi4@gmail.com",
    password: "lovers@1203",
    type: "admin",
    name: "Admin User",
    verified: true,
  },
  {
    id: 2,
    email: "vendor@example.com",
    password: "password123",
    type: "vendor",
    name: "Test Vendor",
    businessName: "Test Business",
    verified: true,
  },
  {
    id: 3,
    email: "customer@example.com",
    password: "password123",
    type: "customer",
    name: "Test Customer",
    verified: true,
  },
]

// Mock session storage (in a real app, use cookies/JWT)
let currentSession: {
  id: number
  email: string
  type: string
  name: string
  businessName?: string
  verified: boolean
  signedUpAt: string
} | null = null

export async function signInAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const user = mockUsers.find((u) => u.email === email && u.password === password)

  if (user) {
    if (!user.verified) {
      return { success: false, message: "Please verify your email address first." }
    }
    currentSession = {
      id: user.id,
      email: user.email,
      type: user.type,
      name: user.name,
      businessName: (user as any).businessName,
      verified: user.verified,
      signedUpAt: new Date().toISOString(),
    }
    return { success: true, message: "Sign in successful!", user: currentSession }
  } else {
    return { success: false, message: "Invalid email or password." }
  }
}

export async function signUpAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string
  const name = formData.get("name") as string
  const accountType = formData.get("accountType") as "customer" | "vendor"

  if (mockUsers.some((u) => u.email === email)) {
    return { success: false, message: "User with this email already exists." }
  }

  const newUserId = mockUsers.length > 0 ? Math.max(...mockUsers.map((u) => u.id)) + 1 : 1
  const newUser = {
    id: newUserId,
    email,
    password,
    name,
    type: accountType,
    verified: false, // New users are unverified
  } as any // Use any for now to allow businessName for vendor

  if (accountType === "vendor") {
    newUser.businessName = formData.get("businessName") as string
  }

  mockUsers.push(newUser)

  // Simulate sending verification email - this would be handled by email.ts action
  // For now, just return success and let the client redirect to verify-email
  return { success: true, message: "Sign up successful! Please verify your email.", userId: newUserId }
}

export async function logoutAction() {
  currentSession = null
  return { success: true, message: "Logged out successfully." }
}

export async function getUserSessionAction() {
  if (currentSession) {
    return { success: true, user: currentSession }
  }
  return { success: false, user: null }
}
