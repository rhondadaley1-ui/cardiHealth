import { NextResponse } from 'next/server'
import { z } from 'zod'

const submissionSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  organization: z.string().max(120).optional().or(z.literal('')),
})

type WaitlistEntry = z.infer<typeof submissionSchema> & { timestamp: string }

const waitlistEntries: WaitlistEntry[] = []

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)

  if (!body) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }

  const parsed = submissionSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().formErrors[0] ?? 'Validation error' }, { status: 400 })
  }

  waitlistEntries.push({ ...parsed.data, timestamp: new Date().toISOString() })

  return NextResponse.json({ status: 'ok' }, { status: 201 })
}

export async function GET() {
  return NextResponse.json({
    total: waitlistEntries.length,
    latestSubmission: waitlistEntries.at(-1) ?? null,
  })
}
