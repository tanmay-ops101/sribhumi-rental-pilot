export default function ListYourShopPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-[#14213D]">Sribhumi Rental Pilot</h1>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C85A32] hover:text-[#A04628] font-medium"
          >
            WhatsApp Help
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-[#14213D] mb-6">List Your Shop</h1>

          <div className="space-y-6 mb-8">
            <p className="text-gray-700 text-lg">
              Join our 1-month free trial and reach more customers in Sribhumi.
            </p>

            <div className="bg-[#FAF7F2] rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold text-[#14213D]">What you get:</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[#C85A32] mr-2">✓</span>
                  <span>Free listing for 1 month (no upfront cost)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#C85A32] mr-2">✓</span>
                  <span>Reach local customers searching for rentals online</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#C85A32] mr-2">✓</span>
                  <span>We handle enquiries via WhatsApp - you confirm bookings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#C85A32] mr-2">✓</span>
                  <span>No commission during trial period</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#14213D] text-white rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold">How it works:</h2>
              <ol className="space-y-2 text-gray-300 list-decimal list-inside">
                <li>We photograph your best rental items</li>
                <li>Items appear on our catalog with your pricing</li>
                <li>Customers enquire via WhatsApp</li>
                <li>You confirm availability and handle pickup/return</li>
                <li>After trial, we discuss commission or subscription model</li>
              </ol>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border-t pt-8">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-4">Get Started</h2>
            <p className="text-gray-600 mb-6">
              Send us a message on WhatsApp to schedule a setup visit. We'll come to your shop,
              photograph your items, and get you started within 24 hours.
            </p>

            <a
              href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to list my shop on Sribhumi Rental Pilot."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full bg-[#25D366] text-white font-semibold py-4 px-6 rounded-lg hover:bg-[#128C7E] transition-colors text-lg"
            >
              <svg
                className="w-6 h-6 mr-3"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contact Us on WhatsApp
            </a>
          </div>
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
