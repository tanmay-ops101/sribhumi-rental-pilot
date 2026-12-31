export default function MusicSystemsPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-[#14213D]">Sribhumi Rental Pilot</h1>
          <div className="flex gap-4">
            <a href="/support" className="text-[#C85A32] hover:text-[#A04628] font-medium">
              Support
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C85A32] hover:text-[#A04628] font-medium"
            >
              WhatsApp Help
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Music Systems & DJ Equipment</h1>
          <p className="text-gray-600 text-lg">
            Professional audio equipment for weddings, parties, and events.
          </p>
        </div>

        {/* Equipment Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-5xl mb-4">🔊</div>
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Speakers</h2>
            <p className="text-gray-600 mb-4">
              High-quality speakers from small party size to large wedding events.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Party speakers (100-500W)</li>
              <li>• Wedding speakers (1000W+)</li>
              <li>• Subwoofers</li>
              <li>• Active/Passive options</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-5xl mb-4">🎤</div>
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Microphones</h2>
            <p className="text-gray-600 mb-4">
              Wireless and wired microphones for vocals, speeches, and announcements.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Wireless UHF microphones</li>
              <li>• Handheld microphones</li>
              <li>• Lavalier/lapel mics</li>
              <li>• DJ microphones</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-5xl mb-4">🎧</div>
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">DJ Equipment</h2>
            <p className="text-gray-600 mb-4">
              Complete DJ setup with mixers, controllers, and lighting.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• DJ mixers</li>
              <li>• Controllers</li>
              <li>• Turntables/CDJs</li>
              <li>• DJ lighting</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-5xl mb-4">💡</div>
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Stage Lighting</h2>
            <p className="text-gray-600 mb-4">
              Professional lighting for stage performances and events.
            </p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Moving head lights</li>
              <li>• LED pars</li>
              <li>• Strobe lights</li>
              <li>• Lighting controllers</li>
            </ul>
          </div>
        </div>

        {/* Packages */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-[#14213D] mb-6">Popular Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 border-[#C85A32] rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold text-[#14213D] mb-2">Party Package</h3>
              <p className="text-3xl font-bold text-[#C85A32] mb-4">₹2,500/day</p>
              <ul className="text-gray-600 text-sm space-y-2 mb-6">
                <li>• 2 Party Speakers</li>
                <li>• 2 Wireless Mics</li>
                <li>• Basic Mixer</li>
                <li>• Setup & teardown</li>
              </ul>
              <span className="inline-block bg-[#C85A32] text-white px-4 py-2 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold text-[#14213D] mb-2">Wedding Package</h3>
              <p className="text-3xl font-bold text-[#C85A32] mb-4">₹5,000/day</p>
              <ul className="text-gray-600 text-sm space-y-2 mb-6">
                <li>• 4 Professional Speakers</li>
                <li>• 4 Wireless Mics</li>
                <li>• DJ Equipment</li>
                <li>• Basic Lighting</li>
                <li>• Technician included</li>
              </ul>
            </div>

            <div className="border border-gray-200 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold text-[#14213D] mb-2">Premium Package</h3>
              <p className="text-3xl font-bold text-[#C85A32] mb-4">₹10,000/day</p>
              <ul className="text-gray-600 text-sm space-y-2 mb-6">
                <li>• Full Stage Setup</li>
                <li>• Professional DJ</li>
                <li>• Complete Lighting</li>
                <li>• Sound Engineer</li>
                <li>• Backup Equipment</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#14213D] text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need Audio Equipment?</h2>
          <p className="text-gray-300 mb-6">
            Contact us on WhatsApp for custom quotes based on your event requirements.
          </p>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi, I need to rent music systems for my event."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#128C7E] transition-colors"
          >
            Get Custom Quote
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#14213D] text-white py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300">© 2027 Sribhumi Rental Pilot. Phase 1 Demo.</p>
        </div>
      </footer>
    </div>
  );
}
