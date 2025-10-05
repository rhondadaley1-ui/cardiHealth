'use client'

import { useId, useState } from 'react'
import { z } from 'zod'

const waitlistSchema = z.object({
  name: z.string().min(2, 'Please share your name'),
  email: z.string().email('Enter a valid email address'),
  organization: z
    .string()
    .max(120, 'Keep organization names under 120 characters')
    .optional()
    .or(z.literal('')),
})

type SubmissionState = 'idle' | 'loading' | 'success' | 'error'

export default function WaitlistForm() {
  const nameId = useId()
  const emailId = useId()
  const orgId = useId()
  const [status, setStatus] = useState<SubmissionState>('idle')
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string>('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    setError(null)
    setSuccessMessage('')

    const formData = new FormData(event.currentTarget)
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      organization: String(formData.get('organization') ?? ''),
    }

    const parsed = waitlistSchema.safeParse(payload)

    if (!parsed.success) {
      setStatus('error')
      setError(parsed.error.issues[0]?.message ?? 'Please review the details and try again.')
      return
    }

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsed.data),
      })

      if (!response.ok) {
        throw new Error('Unable to save your request right now.')
      }

      setStatus('success')
      setSuccessMessage('Thanks for joining the waitlist! We will be in touch shortly.')
      event.currentTarget.reset()
    } catch (submissionError) {
      setStatus('error')
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong. Please try again.')
    }
  }

  const feedbackMessage =
    status === 'error' && error ? error : status === 'success' ? successMessage : ''

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full flex-col gap-4 rounded-3xl bg-white/10 p-6 text-left backdrop-blur"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor={nameId} className="text-left text-sm font-semibold text-teal-50">
          Full name
          <input
            id={nameId}
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-full border border-white/40 bg-white/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-coral focus:outline-none focus:ring-2 focus:ring-brand-coral/40"
            placeholder="Dr. Maya Srinivasan"
            autoComplete="name"
          />
        </label>
        <label htmlFor={emailId} className="text-left text-sm font-semibold text-teal-50">
          Email
          <input
            id={emailId}
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-full border border-white/40 bg-white/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-coral focus:outline-none focus:ring-2 focus:ring-brand-coral/40"
            placeholder="you@practice.com"
            autoComplete="email"
          />
        </label>
      </div>
      <label htmlFor={orgId} className="text-left text-sm font-semibold text-teal-50">
        Organization (optional)
        <input
          id={orgId}
          name="organization"
          type="text"
          className="mt-2 w-full rounded-full border border-white/40 bg-white/80 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-coral focus:outline-none focus:ring-2 focus:ring-brand-coral/40"
          placeholder="Cardiology Associates of Austin"
          autoComplete="organization"
        />
      </label>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center rounded-full bg-brand-coral px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-coral-deep disabled:cursor-not-allowed disabled:opacity-75"
      >
        {status === 'loading' ? 'Submitting...' : 'Join Waitlist'}
      </button>
      <p
        role="status"
        aria-live="polite"
        className={`text-sm font-medium ${status === 'error' ? 'text-brand-coral-deep' : 'text-teal-50'}`}
      >
        {feedbackMessage}
      </p>
    </form>
  )
}
