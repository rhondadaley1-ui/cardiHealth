'use client'

import { FormEvent, useState } from 'react'

type SymptomEntry = {
  id: number
  symptom: string
  severity: 'Mild' | 'Moderate' | 'Severe'
  note: string
  timestamp: string
}

const severityOptions: SymptomEntry['severity'][] = ['Mild', 'Moderate', 'Severe']

export function SymptomLogger() {
  const [entries, setEntries] = useState<SymptomEntry[]>([
    {
      id: 1,
      symptom: 'Chest tightness',
      severity: 'Mild',
      note: 'Occurred after uphill walk, resolved with rest.',
      timestamp: 'Oct 21 • 18:10',
    },
    {
      id: 2,
      symptom: 'Shortness of breath',
      severity: 'Moderate',
      note: 'Triggered during high pollen count. Improved after inhaler use.',
      timestamp: 'Oct 18 • 07:40',
    },
  ])
  const [symptom, setSymptom] = useState('')
  const [severity, setSeverity] = useState<SymptomEntry['severity']>('Mild')
  const [note, setNote] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!symptom.trim()) return

    const timestamp = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date())

    setEntries((prev) => [
      {
        id: Date.now(),
        symptom,
        severity,
        note,
        timestamp,
      },
      ...prev,
    ])

    setSymptom('')
    setSeverity('Mild')
    setNote('')
  }

  return (
    <section className="mt-12 grid gap-6 lg:grid-cols-[1.4fr,1fr]">
      <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">Symptoms</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Log new symptoms</h2>
            <p className="mt-2 text-sm text-slate-600">
              Document what you’re feeling and Cardivya will detect emerging patterns and alert your care team when needed.
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Symptom
            <input
              value={symptom}
              onChange={(event) => setSymptom(event.target.value)}
              placeholder="e.g. Palpitations"
              className="rounded-xl border border-brand-seafoam/80 bg-brand-foam px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-seafoam"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Severity
            <select
              value={severity}
              onChange={(event) => setSeverity(event.target.value as SymptomEntry['severity'])}
              className="rounded-xl border border-brand-seafoam/80 bg-brand-foam px-4 py-2 text-sm text-slate-700 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-seafoam"
            >
              {severityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium text-slate-700">
            Notes
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Add context, triggers, or relief actions"
              className="rounded-xl border border-brand-seafoam/80 bg-brand-foam px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-seafoam"
            />
          </label>
          <div className="md:col-span-2 flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-white shadow-brand-lg transition hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Log Symptom
            </button>
            <button
              type="button"
              onClick={() => {
                setSymptom('')
                setSeverity('Mild')
                setNote('')
              }}
              className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-5 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
      <aside className="space-y-4 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
        <h3 className="text-lg font-semibold text-slate-900">Recent entries</h3>
        <ul className="space-y-3">
          {entries.map((entry) => (
            <li key={entry.id} className="rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-4">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                <span>{entry.symptom}</span>
                <span className="text-brand-teal">{entry.severity}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{entry.note}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-400">{entry.timestamp}</p>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  )
}
