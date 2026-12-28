const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export interface Item {
  id: string;
  name: string;
  category: 'men' | 'women' | 'accessories' | 'costumes';
  subcategory: string;
  size: string;
  dailyRent: number;
  deposit: number;
  shopArea: string;
  status: 'available' | 'booked';
  images: string[];
  description: string;
}

export async function getItems(category?: string): Promise<Item[]> {
  try {
    const url = category
      ? `${API_BASE_URL}/api/items?category=${category}`
      : `${API_BASE_URL}/api/items`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch items');
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching items:', error);
    return [];
  }
}

export async function getItemById(id: string): Promise<Item | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/items/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch item');
    }
    return response.json();
  } catch (error) {
    console.error('Error fetching item:', error);
    return null;
  }
}
