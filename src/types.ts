/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number; // Price per night in IDR
  capacity: number; // Maximum guest capacity
  size: number; // Room size in square meters
  bed: string; // Bed configuration (e.g., "1 Queen Bed", "2 Single Beds")
  features: string[]; // Standard room amenities
  isAthleticSpecial: boolean; // Highlights specific features tailored for athletes
  athleticFeatures: string[]; // Athlete features (e.g., "Protein shaker provided", "Foam roller", "Extra gear storage")
  imageUrl: string; // Curated background image for the room
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  iconName: string; // Corresponds to Lucide icons
  category: 'athletic' | 'syariah' | 'general';
}

export interface Review {
  id: string;
  author: string;
  role: string; // e.g., "Atlit Nasional Bulutangkis", "Keluarga Wisatawan"
  rating: number; // Max 5
  text: string;
  date: string;
  avatarUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'syariah' | 'atlit' | 'reservasi' | 'umum';
}

export interface AddOnService {
  id: string;
  name: string;
  description: string;
  price: number; // Additional cost in IDR
  unit: 'per_malam' | 'per_item' | 'per_orang';
}
