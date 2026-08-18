'use server'

export async function submitContactForm(formData: FormData) {
  try {
    const name = formData.get("name")?.toString() || ""
    const phone = formData.get("phone")?.toString() || ""
    const email = formData.get("email")?.toString() || ""
    const message = formData.get("message")?.toString() || ""

    if (!name || !email || !message) {
      return { success: false, error: "Please fill out all required fields." }
    }

    // Use environment variables for production credentials, fallback to the temporary ones
    const googleFormUrl = process.env.GOOGLE_FORM_URL || "https://docs.google.com/forms/d/e/1FAIpQLSeaR7a9mb9DskjYhWpoDZv1D2cgRAdfsZz6r_jS9a7ltUBwHw/formResponse"
    
    const nameEntryId = process.env.GOOGLE_FORM_ENTRY_NAME || "entry.1063745698"
    const phoneEntryId = process.env.GOOGLE_FORM_ENTRY_PHONE || "entry.1307917301"
    const emailEntryId = process.env.GOOGLE_FORM_ENTRY_EMAIL || "entry.741019568"
    const messageEntryId = process.env.GOOGLE_FORM_ENTRY_MESSAGE || "entry.1172154643"

    const params = new URLSearchParams()
    // Map our form fields to Google Forms entry IDs
    params.append(nameEntryId, name)
    params.append(phoneEntryId, phone)
    params.append(emailEntryId, email)
    params.append(messageEntryId, message)

    await fetch(googleFormUrl, {
      method: "POST",
      body: params,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    })

    return { success: true }
  } catch (error) {
    console.error("Error submitting to Google Forms:", error)
    return { success: false, error: "Failed to submit message. Please try again later." }
  }
}
