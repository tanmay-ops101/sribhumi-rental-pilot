export default function BanquetHallPage() {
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
          <h1 className="text-4xl font-bold text-[#14213D] mb-4">Banquet Hall Rentals</h1>
          <p className="text-gray-600 text-lg">
            Premium venues for weddings, receptions, corporate events, and celebrations.
          </p>
        </div>

        {/* Venue Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🎪</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Multiple Capacities</h2>
            <p className="text-gray-600">
              Halls ranging from 100 to 1000+ guests for intimate to grand events.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🍽️</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Catering Options</h2>
            <p className="text-gray-600">
              In-house catering or bring your own caterer. Multiple cuisine options available.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🏨</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Accommodation</h2>
            <p className="text-gray-600">
              On-site or nearby guest rooms for out-of-town guests.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🚗</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Parking</h2>
            <p className="text-gray-600">
              Ample parking space for cars and buses.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🎨</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">Decoration</h2>
            <p className="text-gray-600">
              In-house decoration services or bring your own decorators.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">📱</div>
            <h2 className="text-xl font-semibold text-[#14213D] mb-2">AV Equipment</h2>
            <p className="text-gray-600">
              Sound system, projector, and lighting available on request.
            </p>
          </div>
        </div>

        {/* Hall Types */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-[#14213D] mb-6">Types of Events We Host</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-[#FAF7F2] rounded-lg">
              <div className="text-3xl mb-2">💍</div>
              <p className="font-medium text-[#14213D]">Weddings</p>
            </div>
            <div className="text-center p-4 bg-[#FAF7F2] rounded-lg">
              <div className="text-3xl mb-2">🎓</div>
              <p className="font-medium text-[#14213D]">College Events</p>
            </div>
            <div className="text-center p-4 bg-[#FAF7F2] rounded-lg">
              <div className="text-3xl mb-2">💼</div>
              <p className="font-medium text-[#14213D]">Corporate Events</p>
            </div>
            <div className="text-center p-4 bg-[#FAF7F2] rounded-lg">
              <div className="text-3xl mb-2">🎉</div>
              <p className="font-medium text-[#14213D]">Parties & Functions</p>
            </div>
          </div>
        </div>

        {/* Booking Process */}
        <div className="bg-[#14213D] text-white rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Booking Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C85A32] mb-2">1</div>
              <h3 className="font-semibold mb-2">Inquiry</h3>
              <p className="text-sm text-gray-300">Contact us with your date and requirements</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C85A32] mb-2">2</div>
              <h3 className="font-semibold mb-2">Visit</h3>
              <p className="text-sm text-gray-300">Schedule a site visit to see the venue</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C85A32] mb-2">3</div>
              <h3 className="font-semibold mb-2">Booking</h3>
              <p className="text-sm text-gray-300">Confirm booking with advance payment</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#C85A32] mb-2">4</div>
              <h3 className="font-semibold mb-2">Event</h3>
              <p className="text-sm text-gray-300">Enjoy your event with our support</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold text-[#14213D] mb-4">Ready to Book a Venue?</h2>
          <p className="text-gray-600 mb-6">
            Contact us on WhatsApp for availability and pricing information.
          </p>
          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to book a banquet hall for my event."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#25D366] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#128C7E] transition-colors"
          >
            Check Availability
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
