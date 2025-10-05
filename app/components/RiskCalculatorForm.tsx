'use client'

import { useState } from 'react'
import { z } from 'zod'

const riskSchema = z.object({
  age: z
    .number({ invalid_type_error: 'Age is required' })
    .min(20, 'We currently support adults 20+')
    .max(90, 'Please consult a clinician for ages above 90'),
  systolic: z
    .number({ invalid_type_error: 'Systolic blood pressure is required' })
    .min(90)
    .max(220),
  hdl: z
    .number({ invalid_type_error: 'HDL cholesterol is required' })
    .min(20)
    .max(120),
  ldl: z
    .number({ invalid_type_error: 'LDL cholesterol is required' })
    .min(40)
    .max(250),
  smoker: z.boolean(),
  diabetic: z.boolean(),
})

type RiskResult = {
  score: number
  tier: 'low' | 'moderate' | 'high'
  insights: string[]
}

function calculateRisk(data: z.infer<typeof riskSchema>): RiskResult {
  const ageFactor = data.age * 0.35
  const systolicFactor = (data.systolic - 110) * 0.25
  const ldlFactor = (data.ldl - 100) * 0.2
  const hdlFactor = (55 - data.hdl) * 0.3
  const lifestyleFactor = (data.smoker ? 12 : 0) + (data.diabetic ? 15 : 0)

  const rawScore = 5 + ageFactor + systolicFactor + ldlFactor + hdlFactor + lifestyleFactor
  const score = Math.min(Math.max(Math.round(rawScore), 1), 99)

  let tier: RiskResult['tier'] = 'low'
  if (score >= 70) {
    tier = 'high'
  } else if (score >= 40) {
    tier = 'moderate'
  }

  const insights: string[] = []

  if (score >= 70) {
    insights.push('Prioritize a telehealth visit with your cardiology team within the next 72 hours.')
  } else if (score >= 40) {
    insights.push('Schedule a check-in with your clinician to review biometrics within the next 2 weeks.')
  } else {
    insights.push('Maintain your current routine and continue tracking vitals daily.')
  }

  if (data.ldl > 130) {
    insights.push('Discuss lipid management strategies and statin eligibility with your care team.')
  }

  if (data.hdl < 45) {
    insights.push('Incorporate more omega-3 rich foods and moderate activity to elevate HDL cholesterol.')
  }

  if (data.systolic > 140) {
    insights.push('Introduce breathing exercises and review anti-hypertensive adherence with your clinician.')
  }

  if (data.smoker) {
    insights.push('A smoke-free month can reduce your 10-year cardiovascular risk by up to 30%.')
  }

  if (data.diabetic) {
    insights.push('Sync CGM data with Cardivya to optimize glucose variability and heart outcomes.')
  }

  return { score, tier, insights }
}

export default function RiskCalculatorForm() {
  const [result, setResult] = useState<RiskResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const payload = {
      age: Number(formData.get('age')),
      systolic: Number(formData.get('systolic')),
      hdl: Number(formData.get('hdl')),
      ldl: Number(formData.get('ldl')),
      smoker: formData.get('smoker') === 'yes',
      diabetic: formData.get('diabetic') === 'yes',
    }

    const parsed = riskSchema.safeParse(payload)

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check your entries and try again.')
      setResult(null)
      return
    }

    const risk = calculateRisk(parsed.data)
    setResult(risk)
  }

  return (
    <div className="rounded-3xl bg-white/90 p-8 shadow-brand-lg shadow-teal-900/10 backdrop-blur">
      <form className="space-y-6" onSubmit={onSubmit} noValidate>
        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Age
            <input
              className="rounded-2xl border border-brand-seafoam px-4 py-3 text-base font-normal text-slate-800 shadow-sm focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/40"
              name="age"
              type="number"
              min={20}
              max={90}
              required
              placeholder="54"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Systolic blood pressure (mmHg)
            <input
              className="rounded-2xl border border-brand-seafoam px-4 py-3 text-base font-normal text-slate-800 shadow-sm focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/40"
              name="systolic"
              type="number"
              min={90}
              max={220}
              required
              placeholder="118"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            HDL cholesterol (mg/dL)
            <input
              className="rounded-2xl border border-brand-seafoam px-4 py-3 text-base font-normal text-slate-800 shadow-sm focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/40"
              name="hdl"
              type="number"
              min={20}
              max={120}
              required
              placeholder="52"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            LDL cholesterol (mg/dL)
            <input
              className="rounded-2xl border border-brand-seafoam px-4 py-3 text-base font-normal text-slate-800 shadow-sm focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/40"
              name="ldl"
              type="number"
              min={40}
              max={250}
              required
              placeholder="132"
            />
          </label>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <fieldset className="flex flex-col gap-3 rounded-2xl border border-brand-seafoam px-4 py-4">
            <legend className="text-sm font-semibold text-slate-700">Do you currently smoke?</legend>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <input className="h-4 w-4 text-brand-teal focus:ring-brand-teal" type="radio" name="smoker" value="no" defaultChecked />
              No
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <input className="h-4 w-4 text-brand-teal focus:ring-brand-teal" type="radio" name="smoker" value="yes" />
              Yes
            </label>
          </fieldset>
          <fieldset className="flex flex-col gap-3 rounded-2xl border border-brand-seafoam px-4 py-4">
            <legend className="text-sm font-semibold text-slate-700">Have you been diagnosed with diabetes?</legend>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <input className="h-4 w-4 text-brand-teal focus:ring-brand-teal" type="radio" name="diabetic" value="no" defaultChecked />
              No
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-slate-600">
              <input className="h-4 w-4 text-brand-teal focus:ring-brand-teal" type="radio" name="diabetic" value="yes" />
              Yes
            </label>
          </fieldset>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark"
          >
            Generate risk score
          </button>
          <p className="text-xs text-slate-500">
            Cardivya’s quick score blends guideline-aligned heuristics with adaptive coaching. Always consult your clinician for diagnosis.
          </p>
        </div>
      </form>
      <div aria-live="polite" className="mt-8 rounded-2xl border border-brand-seafoam bg-white/80 p-6">
        {error ? (
          <p className="text-sm font-semibold text-brand-coral-deep">{error}</p>
        ) : result ? (
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Your 10-year risk outlook</p>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p className="text-4xl font-semibold text-slate-900">{result.score}%</p>
              <span
                className={`rounded-full px-4 py-1 text-sm font-semibold text-white ${
                  result.tier === 'high'
                    ? 'bg-brand-coral-deep'
                    : result.tier === 'moderate'
                    ? 'bg-brand-teal-deep'
                    : 'bg-brand-teal'
                }`}
              >
                {result.tier === 'high' ? 'High Risk' : result.tier === 'moderate' ? 'Moderate Risk' : 'Low Risk'}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {result.insights.map((insight) => (
                <li key={insight} className="flex items-start gap-2">
                  <span aria-hidden className="mt-1 inline-flex h-2 w-2 rounded-full bg-brand-teal" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-slate-600">
            Complete the form to see how your biomarkers influence your personalized risk profile.
          </p>
        )}
      </div>
    </div>
  )
}
