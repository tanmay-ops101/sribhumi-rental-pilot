export default function ClothingPage() {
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
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Clothing Rentals</h1>
          <p className="text-gray-600 text-lg">
            Rent traditional and modern clothing for weddings, festivals, and special occasions.
          </p>
        </div>

        {/* Subcategories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Men's Clothing</h2>
            <p className="text-gray-600 mb-4">
              Sherwanis, blazers, suits, kurta-pajamas, and traditional wear.
            </p>
            <a href="/clothing/men" className="text-[#C85A32] hover:text-[#A04628] font-medium">
              View Men's Collection →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Women's Clothing</h2>
            <p className="text-gray-600 mb-4">
              Lehengas, sarees, anarkali suits, bridal wear, and traditional outfits.
            </p>
            <a href="/clothing/women" className="text-[#C85A32] hover:text-[#A04628] font-medium">
              View Women's Collection →
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Children's Clothing</h2>
            <p className="text-gray-600 mb-4">
              Kids' traditional wear, party outfits, and costume rentals.
            </p>
            <a href="/clothing/children" className="text-[#C85A32] hover:text-[#A04628] font-medium">
              View Children's Collection →
            </a>
          </div>
        </div>

        {/* Coming Soon Banner */}
        <div className="bg-[#14213D] text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Full Catalog Coming Soon</h2>
          <p className="text-gray-300 mb-4">
            We're currently onboarding shops and photographing their collections.
            Check back soon for the complete catalog!
          </p>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi, I'm interested in clothing rentals."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#128C7E] transition-colors"
          >
            Get Notified via WhatsApp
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
