// actions/auth.ts
"use server"

import { cookies } from 'next/headers'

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

export async function signInAction(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const user = mockUsers.find((u) => u.email === email && u.password === password)

  if (user) {
    if (!user.verified) {
      return { success: false, message: "Please verify your email address first." }
    }
    
    const sessionData = {
      id: user.id,
      email: user.email,
      type: user.type,
      name: user.name,
      businessName: (user as any).businessName,
      verified: user.verified,
      signedUpAt: new Date().toISOString(),
    }

    // Store session in cookie
    cookies().set('mock-session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
    })

    return { success: true, message: "Sign in successful!", user: sessionData }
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
  } as any

  if (accountType === "vendor") {
    newUser.businessName = formData.get("businessName") as string
  }

  mockUsers.push(newUser)

  return { success: true, message: "Sign up successful! Please verify your email.", userId: newUserId }
}

export async function logoutAction() {
  cookies().delete('mock-session')
  return { success: true, message: "Logged out successfully." }
}

export async function getUserSessionAction() {
  try {
    const sessionCookie = cookies().get('mock-session')
    if (sessionCookie) {
      const sessionData = JSON.parse(sessionCookie.value)
      return { success: true, user: sessionData }
    }
  } catch (error) {
    console.error('Error parsing session:', error)
    // Clean up invalid cookie
    cookies().delete('mock-session')
  }
  return { success: false, user: null }
}
