'use client';

import { useState, useEffect } from 'react';
import ItemCard from '@/components/ItemCard';
import FilterChips from '@/components/FilterChips';
import { getItems, Item } from '@/lib/api';

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, [selectedCategory]);

  const loadItems = async () => {
    setLoading(true);
    const category = selectedCategory === 'all' ? undefined : selectedCategory;
    const data = await getItems(category);
    setItems(data);
    setLoading(false);
  };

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

      {/* Hero Section */}
      <section className="bg-[#14213D] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need something for one wedding or fest?
          </h2>
          <p className="text-lg text-gray-300">
            Rent locally in Sribhumi. Browse clothing, electronics, PG, music systems, and banquet halls.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-[#14213D] mb-6">Browse Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <a href="/clothing" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">👔</div>
            <h3 className="text-xl font-semibold text-[#14213D] mb-2">Clothing</h3>
            <p className="text-gray-600 mb-3">
              Men's, women's, and children's traditional and modern wear.
            </p>
            <span className="text-[#C85A32] font-medium">Explore →</span>
          </a>

          <a href="/electronics" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📷</div>
            <h3 className="text-xl font-semibold text-[#14213D] mb-2">Electronics</h3>
            <p className="text-gray-600 mb-3">
              Cameras, speakers, projectors, and other electronics.
            </p>
            <span className="text-[#C85A32] font-medium">Explore →</span>
          </a>

          <a href="/pg" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-[#14213D] mb-2">PG Accommodation</h3>
            <p className="text-gray-600 mb-3">
              Verified paying guest accommodations in Sribhumi.
            </p>
            <span className="text-[#C85A32] font-medium">Explore →</span>
          </a>

          <a href="/music-systems" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-semibold text-[#14213D] mb-2">Music Systems</h3>
            <p className="text-gray-600 mb-3">
              Speakers, microphones, DJ equipment for events.
            </p>
            <span className="text-[#C85A32] font-medium">Explore →</span>
          </a>

          <a href="/banquet-hall" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🎪</div>
            <h3 className="text-xl font-semibold text-[#14213D] mb-2">Banquet Halls</h3>
            <p className="text-gray-600 mb-3">
              Premium venues for weddings, receptions, and events.
            </p>
            <span className="text-[#C85A32] font-medium">Explore →</span>
          </a>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-[#14213D] mb-6">Featured Clothing Items</h2>
          <FilterChips
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading items...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No items found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <ItemCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  category={item.category}
                  dailyRent={item.dailyRent}
                  deposit={item.deposit}
                  status={item.status}
                  image={item.images[0]}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#14213D] text-white py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300">© 2027 Sribhumi Rental Pilot. Phase 1 Demo.</p>
        </div>
      </footer>
    </div>
  );
}
