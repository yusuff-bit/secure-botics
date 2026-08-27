'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const company = String(formData.get('company') ?? '').trim()
  const service = String(formData.get('service') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) {
    return {
      status: 'error',
      message: 'Please fill in your name, email, and message.',
    }
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailValid) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
    }
  }

  // In a real deployment, forward this to email/CRM/database here.
  console.log('[v0] Contact submission:', {
    name,
    email,
    company,
    service,
    message,
  })

  return {
    status: 'success',
    message:
      'Thank you for reaching out. Our team will get back to you within one business day.',
  }
}
