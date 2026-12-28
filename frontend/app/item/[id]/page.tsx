'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { getItemById, Item } from '@/lib/api';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function ItemDetailPage() {
  const params = useParams();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [eventDate, setEventDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  useEffect(() => {
    if (params.id) {
      loadItem(params.id as string);
    }
  }, [params.id]);

  const loadItem = async (id: string) => {
    setLoading(true);
    const data = await getItemById(id);
    setItem(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <p className="text-gray-600">Loading item...</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <p className="text-gray-600">Item not found.</p>
      </div>
    );
  }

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
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-lg shadow-md overflow-hidden">
              <Image
                src={item.images[0]}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
            {item.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {item.images.slice(1).map((image, index) => (
                  <div key={index} className="relative aspect-square bg-white rounded-lg shadow-md overflow-hidden">
                    <Image
                      src={image}
                      alt={`${item.name} view ${index + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 33vw, 16vw"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Item Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-[#14213D] mb-2">{item.name}</h1>
              <p className="text-gray-600">{item.description}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rent per event</span>
                <span className="text-2xl font-bold text-[#C85A32]">₹{item.dailyRent}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Refundable deposit</span>
                <span className="text-lg font-semibold text-[#14213D]">₹{item.deposit}</span>
              </div>
              <div className="border-t pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Size:</span> {item.size}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Shop area:</span> {item.shopArea}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Status:</span>{' '}
                  <span className={item.status === 'available' ? 'text-green-600' : 'text-red-600'}>
                    {item.status === 'available' ? 'Available' : 'Booked'}
                  </span>
                </p>
              </div>
            </div>

            {/* Date Picker */}
            <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
              <h3 className="font-semibold text-[#14213D]">Select Dates</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date
                  </label>
                  <input
                    type="date"
                    id="eventDate"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C85A32] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="returnDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Return Date
                  </label>
                  <input
                    type="date"
                    id="returnDate"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C85A32] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Rules Box */}
            <div className="bg-[#14213D] text-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold mb-3">Important Rules</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Pickup & return directly at the shop</li>
                <li>• Deposit & ID check happen at the shop (zero online payment)</li>
                <li>• Late returns may incur additional charges</li>
                <li>• Damage to item will be deducted from deposit</li>
              </ul>
            </div>

            {/* WhatsApp CTA */}
            {eventDate && returnDate ? (
              <WhatsAppButton item={item} eventDate={eventDate} returnDate={returnDate} />
            ) : (
              <p className="text-center text-gray-600 py-3 bg-gray-100 rounded-lg">
                Please select event and return dates first
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
