import { createClient } from "@/lib/supabase/server"

export interface ContactSubmission {
  name: string
  email: string
  phone?: string
  subject: string
  category: string
  message: string
}

export async function submitContactForm(data: ContactSubmission) {
  const supabase = createClient()

  try {
    const { data: submission, error } = await supabase
      .from("contact_submissions")
      .insert([
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          subject: data.subject,
          category: data.category,
          message: data.message,
          status: "new",
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single()

    if (error) throw error

    return { success: true, data: submission }
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return { success: false, error: "Failed to submit contact form" }
  }
}

export async function getContactStats() {
  const supabase = createClient()

  try {
    // Get total contact submissions
    const { count: totalSubmissions } = await supabase
      .from("contact_submissions")
      .select("*", { count: "exact", head: true })

    // Get pending submissions
    const { count: pendingSubmissions } = await supabase
      .from("contact_submissions")
      .select("*", { count: "exact", head: true })
      .eq("status", "new")

    return {
      totalSubmissions: totalSubmissions || 0,
      pendingSubmissions: pendingSubmissions || 0,
    }
  } catch (error) {
    console.error("Error fetching contact stats:", error)
    return {
      totalSubmissions: 0,
      pendingSubmissions: 0,
    }
  }
}
