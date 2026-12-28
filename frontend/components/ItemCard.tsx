import Image from 'next/image';
import Link from 'next/link';

interface ItemCardProps {
  id: string;
  name: string;
  category: string;
  dailyRent: number;
  deposit: number;
  status: string;
  image: string;
}

export default function ItemCard({ id, name, category, dailyRent, deposit, status, image }: ItemCardProps) {
  return (
    <Link href={`/item/${id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 right-2">
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
              status === 'available'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {status === 'available' ? 'Available' : 'Booked'}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-[#14213D] mb-2">{name}</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p className="font-medium text-[#C85A32]">₹{dailyRent} / event</p>
            <p>Deposit: ₹{deposit} at shop</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
