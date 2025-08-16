// Mock authentication service for preview environment
export interface User {
  id: string
  email: string
  name: string
  type: "customer" | "vendor" | "admin"
  verified: boolean
  createdAt: string
}

// Mock user database
const mockUsers: User[] = [
  {
    id: "1",
    email: "lateefedidi4@gmail.com",
    name: "Admin Lateef",
    type: "admin",
    verified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    email: "edidifathia73@gmail.com",
    name: "Admin Fathia",
    type: "admin",
    verified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    email: "customer@example.com",
    name: "Test Customer",
    type: "customer",
    verified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    email: "vendor@example.com",
    name: "Test Vendor",
    type: "vendor",
    verified: true,
    createdAt: new Date().toISOString(),
  },
]

// Mock passwords (in real app, these would be hashed)
const mockPasswords: Record<string, string> = {
  "lateefedidi4@gmail.com": "lovers@1203",
  "edidifathia73@gmail.com": "admin123",
  "customer@example.com": "password123",
  "vendor@example.com": "password123",
}

export class MockAuthService {
  static async signIn(email: string, password: string): Promise<{ user: User | null; error: string | null }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers.find((u) => u.email === email)
    if (!user) {
      return { user: null, error: "User not found" }
    }

    const correctPassword = mockPasswords[email]
    if (password !== correctPassword) {
      return { user: null, error: "Invalid password" }
    }

    if (!user.verified) {
      return { user: null, error: "Email not confirmed" }
    }

    return { user, error: null }
  }

  static async signUp(
    email: string,
    password: string,
    name: string,
    type: "customer" | "vendor" = "customer",
  ): Promise<{ user: User | null; error: string | null }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const existingUser = mockUsers.find((u) => u.email === email)
    if (existingUser) {
      return { user: null, error: "User already exists" }
    }

    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      email,
      name,
      type,
      verified: false, // New users need to verify email
      createdAt: new Date().toISOString(),
    }

    mockUsers.push(newUser)
    mockPasswords[email] = password

    return { user: newUser, error: null }
  }

  static async verifyEmail(email: string, code: string): Promise<{ success: boolean; error: string | null }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = mockUsers.find((u) => u.email === email)
    if (!user) {
      return { success: false, error: "User not found" }
    }

    // For demo purposes, accept any 6-character code
    if (code.length === 6) {
      user.verified = true
      return { success: true, error: null }
    }

    return { success: false, error: "Invalid verification code" }
  }

  static getCurrentUser(): User | null {
    const userData = localStorage.getItem("currentUser")
    return userData ? JSON.parse(userData) : null
  }

  static setCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user))
  }

  static signOut(): void {
    localStorage.removeItem("currentUser")
    localStorage.removeItem("rememberUser")
  }
}
