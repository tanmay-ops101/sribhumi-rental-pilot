interface FilterChipsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterChips({ selectedCategory, onCategoryChange }: FilterChipsProps) {
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'men', label: 'Men (Sherwani / Blazer)' },
    { id: 'women', label: 'Women (Lehenga / Saree)' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'costumes', label: 'Costumes' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === category.id
              ? 'bg-[#C85A32] text-white'
              : 'bg-white text-[#14213D] hover:bg-gray-100'
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
