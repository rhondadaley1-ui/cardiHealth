export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Cardivya
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">
            AI-Powered Cardiovascular Health Platform
          </p>
          <p className="text-lg text-gray-600">
            Your intelligent companion for heart health management
          </p>
        </header>

        {/* Hero Section */}
        <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Transform Your Cardiovascular Health
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Cardivya combines cutting-edge AI with personalized behavioral support to help you 
              monitor, understand, and improve your heart health. Our platform provides 24/7 monitoring, 
              early warning detection, and evidence-based interventions designed to create lasting healthy habits.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-4xl mb-3">🫀</div>
                <h3 className="font-semibold text-gray-900 mb-2">24/7 Monitoring</h3>
                <p className="text-sm text-gray-600">
                  Continuous health tracking with early warning detection
                </p>
              </div>
              
              <div className="text-center p-6 bg-indigo-50 rounded-lg">
                <div className="text-4xl mb-3">🤖</div>
                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Insights</h3>
                <p className="text-sm text-gray-600">
                  Personalized recommendations based on your health data
                </p>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-semibold text-gray-900 mb-2">Behavior Change</h3>
                <p className="text-sm text-gray-600">
                  Evidence-based interventions for lasting habits
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
              <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Key Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Health Dashboard</h3>
              <p className="text-sm text-gray-600">
                Comprehensive view of your cardiovascular health metrics from multiple sources
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Device Integration</h3>
              <p className="text-sm text-gray-600">
                Connect with Apple Health, Fitbit, Garmin, and other wearable devices
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Telemedicine</h3>
              <p className="text-sm text-gray-600">
                Direct access to healthcare providers through integrated video consultations
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Gamification</h3>
              <p className="text-sm text-gray-600">
                Engaging features that make healthy habits sustainable and rewarding
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            Platform Overview
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Active Users</div>
            </div>
            
            <div>
              <div className="text-4xl font-bold mb-2">$1.74M</div>
              <div className="text-blue-100">ARR (2025)</div>
            </div>
            
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime SLA</div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Integrations
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Wearable Devices</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Apple Health & Apple Watch</li>
                  <li>✓ Google Fit</li>
                  <li>✓ Fitbit</li>
                  <li>✓ Garmin</li>
                  <li>✓ Whoop & Oura Ring</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Healthcare Systems</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Epic & Cerner (FHIR)</li>
                  <li>✓ Quest Diagnostics</li>
                  <li>✓ LabCorp</li>
                  <li>✓ Zoom Healthcare</li>
                  <li>✓ Teladoc</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Section */}
        <section className="text-center mb-12">
          <div className="inline-flex items-center gap-4 bg-white rounded-lg shadow-md px-8 py-4">
            <span className="text-green-600 font-semibold">✓ HIPAA Compliant</span>
            <span className="text-gray-300">|</span>
            <span className="text-green-600 font-semibold">✓ WCAG AA</span>
            <span className="text-gray-300">|</span>
            <span className="text-green-600 font-semibold">✓ SOC 2</span>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600">
          <p className="mb-2">
            <strong>Cardivya</strong> - DHStx Healthcare Division
          </p>
          <p className="text-sm">
            Stage: Prototyping | Version: 0.1.0
          </p>
          <p className="text-sm mt-4">
            <a href="https://github.com/dhstx/cardiHealth" className="text-blue-600 hover:underline">
              GitHub
            </a>
            {' · '}
            <a href="https://cardivya.com" className="text-blue-600 hover:underline">
              Website
            </a>
            {' · '}
            <a href="/api/health" className="text-blue-600 hover:underline">
              API Health
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}
