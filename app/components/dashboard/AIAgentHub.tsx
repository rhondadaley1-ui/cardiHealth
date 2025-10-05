'use client'

import { useMemo, useState } from 'react'

type AgentCategory = 'Clinical' | 'Lifestyle' | 'Support' | 'Technical'

type Agent = {
  id: string
  name: string
  role: string
  category: AgentCategory
  blurb: string
}

const agents: Agent[] = [
  { id: 'dr-heart', name: 'Dr. Heart', role: 'Cardiovascular specialist', category: 'Clinical', blurb: 'Explains complex cardiac insights and treatment pathways in plain language.' },
  { id: 'nurse-navigator', name: 'Nurse Navigator', role: 'Care coordination', category: 'Clinical', blurb: 'Keeps you aligned with your care plan and triages provider questions.' },
  { id: 'lab-interpreter', name: 'Lab Interpreter', role: 'Biomarker analysis', category: 'Clinical', blurb: 'Highlights what changed in your labs and when to escalate results.' },
  { id: 'medication-manager', name: 'Medication Manager', role: 'Pharmacy assistant', category: 'Clinical', blurb: 'Reviews interactions, refills, and reminders for every medication.' },
  { id: 'emergency-responder', name: 'Emergency Responder', role: 'Crisis support', category: 'Clinical', blurb: 'Guides you through emergency protocols and alerts your care team instantly.' },
  { id: 'nutrition-coach', name: 'Nutrition Coach', role: 'Dietary guidance', category: 'Lifestyle', blurb: 'Builds heart-healthy meal plans that fit your preferences and labs.' },
  { id: 'fitness-trainer', name: 'Fitness Trainer', role: 'Exercise programs', category: 'Lifestyle', blurb: 'Designs adaptive workouts synced to your readiness score and devices.' },
  { id: 'sleep-optimizer', name: 'Sleep Optimizer', role: 'Rest quality', category: 'Lifestyle', blurb: 'Improves sleep hygiene and recovery using device trends and routines.' },
  { id: 'stress-manager', name: 'Stress Manager', role: 'Mental wellness', category: 'Lifestyle', blurb: 'Delivers mindfulness routines and HRV-informed breathing sessions.' },
  { id: 'habit-builder', name: 'Habit Builder', role: 'Behavior change', category: 'Lifestyle', blurb: 'Creates micro-commitments, streaks, and accountability nudges.' },
  { id: 'patient-advocate', name: 'Patient Advocate', role: 'Rights & resources', category: 'Support', blurb: 'Translates complex benefits and prepares documentation for appointments.' },
  { id: 'caregiver-coach', name: 'Caregiver Coach', role: 'Family support', category: 'Support', blurb: 'Helps caregivers coordinate tasks, share updates, and reduce burnout.' },
  { id: 'community-moderator', name: 'Community Moderator', role: 'Forum management', category: 'Support', blurb: 'Matches you with peer groups and keeps conversations safe.' },
  { id: 'education-tutor', name: 'Education Tutor', role: 'Learning support', category: 'Support', blurb: 'Curates learning paths tailored to your condition and literacy level.' },
  { id: 'appointment-assistant', name: 'Appointment Assistant', role: 'Scheduling', category: 'Support', blurb: 'Prepares agendas, notes questions, and schedules provider follow-ups.' },
  { id: 'data-analyst', name: 'Data Analyst', role: 'Insights generation', category: 'Technical', blurb: 'Finds patterns across your data and packages insights for providers.' },
  { id: 'integration-manager', name: 'Integration Manager', role: 'Device connectivity', category: 'Technical', blurb: 'Troubleshoots wearable sync issues and verifies data fidelity.' },
  { id: 'security-guardian', name: 'Security Guardian', role: 'Privacy protection', category: 'Technical', blurb: 'Monitors access, consent, and shares compliance updates.' },
  { id: 'platform-assistant', name: 'Platform Assistant', role: 'General help', category: 'Technical', blurb: 'Answers how-to questions across Cardivya and keeps you on track.' },
]

const starterPrompts: Record<string, string[]> = {
  'dr-heart': [
    'How do my latest labs impact my risk profile?',
    'What should I know before my preventive visit next week?',
  ],
  'nutrition-coach': [
    'Can you suggest a Mediterranean-style dinner for tonight?',
    'How do I adjust my sodium goals after the new BP readings?',
  ],
  'emergency-responder': [
    'What are the warning signs I should watch for tonight?',
    'Who gets notified when I press SOS?'
  ],
}

const cannedReplies: Record<string, string> = {
  'How do my latest labs impact my risk profile?':
    'Your LDL reduction moves you into the optimal range. We will continue rosuvastatin and reassess in 8 weeks.',
  'What should I know before my preventive visit next week?':
    'Bring your home BP readings and any symptoms you logged. I’ll summarize key talking points for Dr. Srinivasan.',
  'Can you suggest a Mediterranean-style dinner for tonight?':
    'Try grilled salmon with roasted vegetables and farro. I’ll add the recipe and update your grocery list.',
  'How do I adjust my sodium goals after the new BP readings?':
    'Let’s target <1,600 mg today. I’ll flag high-sodium foods in your meal planner.',
  'What are the warning signs I should watch for tonight?':
    'Seek emergency care if chest pain radiates, shortness of breath worsens, or dizziness persists beyond five minutes.',
  'Who gets notified when I press SOS?':
    'We alert 911 with your location, notify your emergency contacts, and message your cardiology team in-app.',
}

export function AIAgentHub() {
  const [selectedAgent, setSelectedAgent] = useState<Agent>(agents[0])
  const [messages, setMessages] = useState<{ author: 'You' | 'Agent'; text: string }[]>([
    {
      author: 'Agent',
      text: 'Hi, I’m Dr. Heart. I’ll keep your cardiovascular care plan aligned to the latest evidence-based guidelines.',
    },
  ])

  const actions = useMemo(() => starterPrompts[selectedAgent.id] ?? [], [selectedAgent.id])

  function handlePrompt(prompt: string) {
    setMessages((prev) => [...prev, { author: 'You', text: prompt }, { author: 'Agent', text: cannedReplies[prompt] ?? 'Let me review your data and I’ll follow up shortly.' }])
  }

  return (
    <section className="mt-12 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-coral">AI Agents</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Meet your 19 always-on specialists</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Switch between agents across clinical, lifestyle, support, and technical domains. Each agent personalizes its guidance using your live data.
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-5 py-2 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
          View Agent Directory
        </button>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr,1fr]">
        <div className="rounded-3xl border border-brand-seafoam/80 bg-brand-foam p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-brand-teal">Currently chatting with</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{selectedAgent.name}</h3>
              <p className="text-sm text-slate-600">{selectedAgent.role}</p>
            </div>
            <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">Switch agent</button>
          </div>
          <div className="mt-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${message.author === 'Agent' ? 'bg-white text-slate-800' : 'bg-brand-teal text-white'} max-w-xl rounded-2xl px-4 py-3 text-sm shadow-sm shadow-teal-900/5`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{message.author}</p>
                <p className="mt-1 leading-relaxed">{message.text}</p>
              </div>
            ))}
          </div>
          {actions.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {actions.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePrompt(prompt)}
                  className="inline-flex items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam/70"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
        </div>
        <aside className="space-y-4">
          {(['Clinical', 'Lifestyle', 'Support', 'Technical'] as AgentCategory[]).map((category) => (
            <div key={category} className="rounded-2xl border border-brand-seafoam/80 bg-brand-foam p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-teal">{category}</p>
              <ul className="mt-3 space-y-3">
                {agents
                  .filter((agent) => agent.category === category)
                  .map((agent) => (
                    <li key={agent.id}>
                      <button
                        onClick={() => {
                          setSelectedAgent(agent)
                          setMessages([
                            {
                              author: 'Agent',
                              text: `Hi, I’m ${agent.name}. ${agent.blurb}`,
                            },
                          ])
                        }}
                        className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                          selectedAgent.id === agent.id
                            ? 'border-brand-teal bg-white text-brand-teal'
                            : 'border-transparent bg-transparent text-slate-700 hover:border-brand-teal hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{agent.name}</span>
                          <span className="text-xs uppercase tracking-wide text-slate-400">{agent.role}</span>
                        </div>
                        <p className="mt-2 text-xs text-slate-500">{agent.blurb}</p>
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}
