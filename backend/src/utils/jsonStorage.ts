import fs from 'fs';
import path from 'path';

// Use absolute path to data directory
const DATA_DIR = path.resolve(__dirname, '../../../data');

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

export interface Booking {
  id: string;
  itemId: string;
  itemName: string;
  enquirerName: string;
  enquirerContact: string;
  eventDate: string;
  returnDate: string;
  status: 'enquiry' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export function readItems(): Item[] {
  try {
    const filePath = path.join(DATA_DIR, 'items.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading items.json:', error);
    return [];
  }
}

export function writeItems(items: Item[]): void {
  try {
    const filePath = path.join(DATA_DIR, 'items.json');
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing items.json:', error);
  }
}

export function readBookings(): Booking[] {
  try {
    const filePath = path.join(DATA_DIR, 'bookings.json');
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading bookings.json:', error);
    return [];
  }
}

export function writeBookings(bookings: Booking[]): void {
  try {
    const filePath = path.join(DATA_DIR, 'bookings.json');
    fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing bookings.json:', error);
  }
}
