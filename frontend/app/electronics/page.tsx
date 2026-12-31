export default function ElectronicsPage() {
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
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Electronics Rentals</h1>
          <p className="text-gray-600 text-lg">
            Rent cameras, speakers, projectors, and other electronics for events and projects.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Cameras & Photography</h2>
            <p className="text-gray-600 mb-4">
              DSLR cameras, lenses, tripods, lighting equipment for weddings and events.
            </p>
            <span className="inline-block bg-[#C85A32] text-white px-4 py-2 rounded-full text-sm font-medium">
              Coming Soon
            </span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Audio Systems</h2>
            <p className="text-gray-600 mb-4">
              Speakers, microphones, DJ equipment for parties and functions.
            </p>
            <span className="inline-block bg-[#C85A32] text-white px-4 py-2 rounded-full text-sm font-medium">
              Coming Soon
            </span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Projectors & Displays</h2>
            <p className="text-gray-600 mb-4">
              Projectors, screens, and display equipment for presentations and events.
            </p>
            <span className="inline-block bg-[#C85A32] text-white px-4 py-2 rounded-full text-sm font-medium">
              Coming Soon
            </span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Computers & Laptops</h2>
            <p className="text-gray-600 mb-4">
              Laptops, tablets for students and professionals on short-term need.
            </p>
            <span className="inline-block bg-gray-400 text-white px-4 py-2 rounded-full text-sm font-medium">
              Under Review
            </span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Gaming Equipment</h2>
            <p className="text-gray-600 mb-4">
              Consoles, VR headsets, gaming accessories for events and parties.
            </p>
            <span className="inline-block bg-[#C85A32] text-white px-4 py-2 rounded-full text-sm font-medium">
              Coming Soon
            </span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold text-[#14213D] mb-3">Home Appliances</h2>
            <p className="text-gray-600 mb-4">
              Microwaves, air conditioners, generators for temporary use.
            </p>
            <span className="inline-block bg-gray-400 text-white px-4 py-2 rounded-full text-sm font-medium">
              Under Review
            </span>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-[#FAF7F2] border-l-4 border-[#C85A32] rounded-lg p-6">
          <h3 className="text-xl font-semibold text-[#14213D] mb-2">Important Note</h3>
          <p className="text-gray-700">
            Electronics rentals require additional security deposit and ID verification due to
            higher value and risk. We ensure all items are insured and provide damage protection.
          </p>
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
