export default function SupportPage() {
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
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-[#14213D] mb-6">Support Center</h1>
          <p className="text-gray-600 text-lg mb-8">
            We're here to help! Find answers to common questions or contact us directly.
          </p>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">💬</div>
              <h2 className="text-2xl font-semibold mb-2">WhatsApp Support</h2>
              <p className="text-green-100">
                Chat with us instantly for quick responses
              </p>
            </a>

            <a
              href="mailto:support@sribhumirental.com"
              className="bg-[#14213D] text-white rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">📧</div>
              <h2 className="text-2xl font-semibold mb-2">Email Support</h2>
              <p className="text-gray-300">
                Send us detailed queries and we'll respond within 24 hours
              </p>
            </a>
          </div>

          {/* FAQ Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#14213D] mb-6">Frequently Asked Questions</h2>

            <div className="space-y-4">
              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  How does the rental process work?
                </summary>
                <p className="text-gray-600 mt-3">
                  Browse items, check availability, and contact us via WhatsApp. We'll confirm
                  the booking, you pay deposit at pickup, use the item, and return it on the
                  agreed date. Deposit is refunded after inspection.
                </p>
              </details>

              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  What if I damage the item?
                </summary>
                <p className="text-gray-600 mt-3">
                  Minor wear and tear is covered by the deposit. For significant damage, we'll
                  assess the repair cost and deduct it from your deposit. We always communicate
                  clearly before any deductions.
                </p>
              </details>

              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  Can I extend my rental period?
                </summary>
                <p className="text-gray-600 mt-3">
                  Yes, extensions are possible if the item is available. Contact us at least
                  24 hours before your return date. Additional charges will apply based on the
                  daily rate.
                </p>
              </details>

              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  How do I become a shop partner?
                </summary>
                <p className="text-gray-600 mt-3">
                  Visit our "List Your Shop" page or contact us on WhatsApp. We'll visit your
                  shop, photograph your items, and get you started within 24 hours. There's a
                  free 1-month trial period.
                </p>
              </details>

              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  What payment methods do you accept?
                </summary>
                <p className="text-gray-600 mt-3">
                  Currently, we accept cash and UPI payments at the shop. Online payment
                  integration is coming soon for added convenience.
                </p>
              </details>

              <details className="bg-[#FAF7F2] rounded-lg p-4">
                <summary className="font-semibold text-[#14213D] cursor-pointer">
                  Is delivery available?
                </summary>
                <p className="text-gray-600 mt-3">
                  Delivery service is not yet available. Currently, pickup and return are done
                  directly at the shop. We're exploring delivery options for the future.
                </p>
              </details>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-[#14213D] text-white rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-gray-300 mb-6">
              Our team is available Monday to Saturday, 10 AM to 7 PM.
            </p>
            <div className="space-y-3">
              <p className="flex items-center">
                <span className="text-2xl mr-3">📱</span>
                <span>WhatsApp: +91 XXXXX XXXXX</span>
              </p>
              <p className="flex items-center">
                <span className="text-2xl mr-3">📧</span>
                <span>Email: support@sribhumirental.com</span>
              </p>
              <p className="flex items-center">
                <span className="text-2xl mr-3">📍</span>
                <span>Location: Sribhumi, Karimganj, Assam</span>
              </p>
            </div>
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
