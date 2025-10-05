import MainNav from '../components/MainNav'

const settingsSections = [
  {
    title: 'Profile Settings',
    items: [
      { label: 'Personal Information', description: 'Name, date of birth, contact details', action: 'Edit' },
      { label: 'Medical History', description: 'Conditions, allergies, family history', action: 'Update' },
      { label: 'Emergency Contacts', description: 'Who to notify in case of emergency', action: 'Manage' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { label: 'Medication Reminders', description: 'Daily alerts for scheduled doses', action: 'Configure' },
      { label: 'Appointment Alerts', description: 'Reminders before upcoming visits', action: 'Configure' },
      { label: 'Health Insights', description: 'AI-generated recommendations and patterns', action: 'Configure' },
      { label: 'Care Team Messages', description: 'Updates from your providers', action: 'Configure' },
    ],
  },
  {
    title: 'Privacy & Security',
    items: [
      { label: 'Data Sharing Preferences', description: 'Control who sees your health data', action: 'Manage' },
      { label: 'Two-Factor Authentication', description: 'Add extra security to your account', action: 'Enable' },
      { label: 'Connected Devices', description: 'Manage wearables and health apps', action: 'Review' },
      { label: 'Download My Data', description: 'Export your complete health record', action: 'Request' },
    ],
  },
  {
    title: 'Integrations',
    items: [
      { label: 'Wearable Devices', description: 'Apple Health, Fitbit, Garmin, Oura Ring', action: 'Manage' },
      { label: 'EHR Systems', description: 'Epic, Cerner, Allscripts connections', action: 'Manage' },
      { label: 'Lab Partners', description: 'Quest Diagnostics, LabCorp sync', action: 'Manage' },
      { label: 'Telemedicine', description: 'Zoom Healthcare, Teladoc access', action: 'Manage' },
    ],
  },
  {
    title: 'Accessibility',
    items: [
      { label: 'Language & Region', description: 'Choose your preferred language', action: 'Change' },
      { label: 'Text Size', description: 'Adjust font size for readability', action: 'Adjust' },
      { label: 'High Contrast Mode', description: 'Improve visibility for low vision', action: 'Toggle' },
      { label: 'Screen Reader Support', description: 'Optimize for assistive technology', action: 'Configure' },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Subscription Plan', description: 'Current: Balanced Support (Level 2)', action: 'Upgrade' },
      { label: 'Billing Information', description: 'Payment method and history', action: 'Manage' },
      { label: 'Change Password', description: 'Update your account password', action: 'Change' },
      { label: 'Delete Account', description: 'Permanently remove your data', action: 'Request' },
    ],
  },
]

export default function SettingsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <header className="rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Settings</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Manage Your Cardivya Experience</h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Control your profile, notifications, privacy, integrations, and accessibility preferences.
          </p>
        </header>

        <div className="mt-10 space-y-8">
          {settingsSections.map((section) => (
            <section key={section.title} className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">{section.title}</h2>
              <div className="mt-6 space-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 md:flex-row md:items-center"
                  >
                    <div>
                      <p className="text-base font-semibold text-slate-900">{item.label}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                    <button className="inline-flex items-center justify-center rounded-full border border-brand-teal px-5 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                      {item.action}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-10 rounded-3xl bg-brand-teal p-8 text-white shadow-brand-lg">
          <h2 className="text-xl font-semibold">Need Help?</h2>
          <p className="mt-2 text-sm text-teal-50">
            Our support team is available 24/7 to assist with account issues, technical problems, or general questions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-teal shadow-sm transition hover:bg-brand-seafoam">
              Contact Support
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              View Help Center
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
