export default function PGPage() {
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
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Paying Guest (PG) Accommodations</h1>
          <p className="text-gray-600 text-lg">
            Find verified PG accommodations in Sribhumi and surrounding areas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🏠</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Verified Listings</h2>
            <p className="text-gray-600">
              All PG accommodations are personally verified by our team before listing.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">📍</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Location Details</h2>
            <p className="text-gray-600">
              Clear location information with distance from key areas and landmarks.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">💰</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Transparent Pricing</h2>
            <p className="text-gray-600">
              No hidden charges. All costs including food, electricity, and amenities clearly listed.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">📱</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Direct Contact</h2>
            <p className="text-gray-600">
              Connect directly with PG owners via WhatsApp for quick responses.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🛡️</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Safety First</h2>
            <p className="text-gray-600">
              Background checks on PG owners and safety guidelines for all listings.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">📸</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Real Photos</h2>
            <p className="text-gray-600">
              Actual photos of rooms, common areas, and facilities - no stock images.
            </p>
          </div>
        </div>

        {/* What to Expect */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-[#14213D] mb-6">What You'll Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#14213D] mb-3">Room Information</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Room size and type (single, double, shared)</li>
                <li>• Attached/common bathroom details</li>
                <li>• Furniture and amenities included</li>
                <li>• Meal plans available</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#14213D] mb-3">Location & Access</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Distance from NIT Silchar, colleges, markets</li>
                <li>• Nearby transport options</li>
                <li>• Security and safety features</li>
                <li>• Nearby shops, restaurants, and facilities</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#14213D] text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Looking for PG Accommodation?</h2>
          <p className="text-gray-300 mb-6">
            Contact us on WhatsApp to get personalized recommendations based on your budget and preferences.
          </p>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi, I'm looking for PG accommodation in Sribhumi."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#128C7E] transition-colors"
          >
            Get PG Recommendations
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
