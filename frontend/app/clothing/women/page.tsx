export default function WomensClothingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <a href="/clothing" className="text-[#C85A32] hover:text-[#A04628] font-medium text-sm">
              ← Back to Clothing
            </a>
            <h1 className="text-xl font-bold text-[#14213D]">Women's Clothing Rentals</h1>
          </div>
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
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Women's Clothing Collection</h1>
          <p className="text-gray-600 text-lg">
            Elegant traditional and modern women's wear for all occasions.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Lehengas</h2>
            <p className="text-gray-600 mb-4">
              Bridal and party lehengas with intricate embroidery and designer work.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Sarees</h2>
            <p className="text-gray-600 mb-4">
              Silk, cotton, and designer sarees for weddings, pujas, and parties.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Anarkali Suits</h2>
            <p className="text-gray-600 mb-4">
              Elegant floor-length anarkali suits for sangeet, mehendi, and receptions.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Bridal Wear</h2>
            <p className="text-gray-600 mb-4">
              Complete bridal outfits including lehenga, saree, and accessories.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Salwar Kameez</h2>
            <p className="text-gray-600 mb-4">
              Traditional salwar kameez in various designs and fabrics.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-[#14213D] mb-3">Gowns & Dresses</h2>
            <p className="text-gray-600 mb-4">
              Western gowns, evening dresses, and party wear for modern occasions.
            </p>
            <span className="text-[#C85A32] font-medium">View Collection →</span>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#14213D] text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Can't Find What You Need?</h2>
          <p className="text-gray-300 mb-6">
            Contact us on WhatsApp with your requirements and we'll help you find the perfect outfit.
          </p>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi, I'm looking for women's clothing rentals."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#128C7E] transition-colors"
          >
            Get Custom Help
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
