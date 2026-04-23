import { Room, FurnitureItem, HouseConfig } from './types';

export interface HousePreset {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: string;
  config: HouseConfig;
  rooms: Omit<Room, 'id'>[];
  furniture: Omit<FurnitureItem, 'id'>[];
  features: string[];
  bedrooms: number;
  bathrooms: number;
  floors: number;
  hasSecretRoom?: boolean;
  secretRoomIndex?: number;
}

export const PRESETS: HousePreset[] = [
  {
    id: 'mansion',
    name: 'Luxury Mansion',
    icon: '🏰',
    description: 'A sprawling estate with grand living spaces, multiple bedrooms, theater room, and a SECRET hidden lounge. Premium luxury living at its finest.',
    category: 'Luxury',
    config: { width: 80, height: 60, unit: 'ft', name: 'Luxury Mansion' },
    bedrooms: 5,
    bathrooms: 4,
    floors: 2,
    hasSecretRoom: true,
    secretRoomIndex: 17,
    features: ['Grand Entrance', 'Home Theater', 'Wine Cellar', 'Secret Lounge 🔒', 'Smart Home AC'],
    rooms: [
      // Row 1: Living areas (y=0-18)
      { name: 'Grand Living', x: 0, y: 0, width: 24, height: 18, color: '#3b82f6' },
      { name: 'Large Kitchen', x: 24, y: 0, width: 20, height: 16, color: '#f97316' },
      { name: 'Dining Room', x: 44, y: 0, width: 18, height: 16, color: '#ec4899' },
      { name: 'Master Suite', x: 62, y: 0, width: 18, height: 22, color: '#8b5cf6' },
      // Row 2: Support rooms (y=16-24)
      { name: 'Pantry', x: 24, y: 16, width: 10, height: 6, color: '#d97706' },
      { name: 'Hallway', x: 34, y: 16, width: 10, height: 12, color: '#a3a3a3' },
      { name: 'Master Bath', x: 44, y: 16, width: 10, height: 10, color: '#14b8a6' },
      { name: 'Walk-in Closet', x: 54, y: 16, width: 8, height: 10, color: '#78716c' },
      // Row 3: Bedrooms (y=18-32)
      { name: 'Bedroom 2', x: 0, y: 18, width: 16, height: 14, color: '#8b5cf6' },
      { name: 'Bedroom 3', x: 16, y: 18, width: 16, height: 14, color: '#8b5cf6' },
      { name: 'Bedroom 4', x: 32, y: 28, width: 14, height: 12, color: '#8b5cf6' },
      { name: 'Bedroom 5', x: 46, y: 26, width: 16, height: 14, color: '#8b5cf6' },
      // Row 4: Baths & amenities (y=28-40)
      { name: 'Bathroom 2', x: 54, y: 26, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Bathroom 3', x: 62, y: 22, width: 10, height: 8, color: '#14b8a6' },
      { name: 'Bathroom 4', x: 72, y: 22, width: 8, height: 8, color: '#14b8a6' },
      // Row 5: Entertainment (y=32-44)
      { name: 'Home Theater', x: 0, y: 32, width: 20, height: 14, color: '#7c3aed' },
      { name: 'Laundry', x: 20, y: 32, width: 12, height: 8, color: '#eab308' },
      { name: 'Home Gym', x: 20, y: 40, width: 12, height: 8, color: '#059669' },
      { name: 'Office', x: 32, y: 40, width: 14, height: 12, color: '#22c55e' },
      // Row 6: Bottom (y=44-60)
      { name: 'Garage (3-car)', x: 0, y: 46, width: 24, height: 14, color: '#6b7280' },
      { name: 'Wine Cellar', x: 24, y: 46, width: 14, height: 10, color: '#78716c' },
      { name: 'Storage', x: 38, y: 46, width: 10, height: 8, color: '#78716c' },
      // SECRET ROOM - hidden behind wine cellar
      { name: '🤫 Secret Lounge', x: 38, y: 54, width: 22, height: 6, color: '#dc2626', isSecret: true },
      { name: 'Utility Room', x: 46, y: 40, width: 12, height: 8, color: '#eab308' },
      { name: 'Entry Hall', x: 60, y: 30, width: 20, height: 10, color: '#a3a3a3' },
      { name: 'Hallway 2', x: 60, y: 40, width: 20, height: 6, color: '#a3a3a3' },
    ],
    furniture: [
      // Grand Living
      { type: 'sofa', name: 'Grand Sofa', icon: '🛋️', x: 2, y: 2, width: 8, height: 4, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee Table', icon: '☕', x: 4, y: 7, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: '85" TV', icon: '📺', x: 2, y: 15, width: 8, height: 1, rotation: 0, roomId: null },
      { type: 'armchair', name: 'Lounge Chair', icon: '🪑', x: 14, y: 2, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'fireplace', name: 'Fireplace', icon: '🔥', x: 10, y: 15, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 19, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 20, y: 12, width: 2, height: 2, rotation: 0, roomId: null },
      // Kitchen
      { type: 'stove', name: 'Pro Stove', icon: '🍳', x: 25, y: 1, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Double Fridge', icon: '🧊', x: 25, y: 4, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 38, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Dining
      { type: 'dining-table', name: 'Grand Table', icon: '🍽️', x: 48, y: 3, width: 8, height: 8, rotation: 0, roomId: null },
      // Master Suite
      { type: 'bed-double', name: 'King Bed', icon: '🛏️', x: 66, y: 2, width: 6, height: 8, rotation: 0, roomId: null },
      { type: 'wardrobe', name: 'Walk-in', icon: '👔', x: 63, y: 1, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 75, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Master Bath
      { type: 'bathtub', name: 'Garden Tub', icon: '🛁', x: 45, y: 17, width: 4, height: 6, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 50, y: 17, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Rain Shower', icon: '🚿', x: 50, y: 21, width: 3, height: 3, rotation: 0, roomId: null },
      // Bedrooms
      { type: 'bed-double', name: 'Queen Bed', icon: '🛏️', x: 3, y: 20, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 12, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'bed-double', name: 'Queen Bed', icon: '🛏️', x: 19, y: 20, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 28, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'bed-single', name: 'Single Bed', icon: '🛏️', x: 34, y: 30, width: 3, height: 7, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk', icon: '💻', x: 40, y: 30, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'bed-single', name: 'Single Bed', icon: '🛏️', x: 49, y: 28, width: 3, height: 7, rotation: 0, roomId: null },
      // Bathrooms
      { type: 'shower', name: 'Shower', icon: '🚿', x: 55, y: 27, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 59, y: 27, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 63, y: 23, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 67, y: 23, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 73, y: 23, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 77, y: 23, width: 2, height: 3, rotation: 0, roomId: null },
      // Theater
      { type: 'sofa', name: 'Theater Seating', icon: '🛋️', x: 2, y: 34, width: 8, height: 4, rotation: 0, roomId: null },
      { type: 'tv', name: 'Projector Screen', icon: '📺', x: 2, y: 43, width: 10, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 15, y: 32, width: 3, height: 1, rotation: 0, roomId: null },
      // Laundry
      { type: 'washer', name: 'Washer', icon: '🔄', x: 21, y: 33, width: 3, height: 3, rotation: 0, roomId: null },
      // Gym
      { type: 'treadmill', name: 'Treadmill', icon: '🏃', x: 21, y: 41, width: 3, height: 6, rotation: 0, roomId: null },
      // Office
      { type: 'desk', name: 'Executive Desk', icon: '💻', x: 34, y: 42, width: 5, height: 3, rotation: 0, roomId: null },
      { type: 'bookshelf', name: 'Bookshelf', icon: '📚', x: 34, y: 46, width: 5, height: 1, rotation: 0, roomId: null },
      // Secret Lounge
      { type: 'sofa', name: 'Velvet Sofa', icon: '🛋️', x: 40, y: 55, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'safe', name: 'Hidden Safe', icon: '🔒', x: 55, y: 55, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Bar Table', icon: '☕', x: 48, y: 55, width: 4, height: 2, rotation: 0, roomId: null },
      // Wine Cellar
      { type: 'bookshelf', name: 'Wine Rack', icon: '📚', x: 25, y: 47, width: 4, height: 1, rotation: 0, roomId: null },
      // Doors between rooms
      { type: 'door', name: 'Front Door', icon: '🚪', x: 65, y: 39, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 23, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 43, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 35, y: 20, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 8, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 20, y: 24, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 15, y: 32, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 34, y: 38, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Secret Door', icon: '🚪', x: 38, y: 52, width: 3, height: 1, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'family-home',
    name: 'Family Home',
    icon: '🏡',
    description: 'A warm and cozy 3-bedroom family home with an open-concept living area. Compact and efficient with AC throughout.',
    category: 'Standard',
    config: { width: 50, height: 38, unit: 'ft', name: 'Family Home' },
    bedrooms: 3,
    bathrooms: 2,
    floors: 1,
    features: ['Open Kitchen', 'AC Throughout', 'Kids Rooms'],
    rooms: [
      // Row 1 (y=0-16)
      { name: 'Living Room', x: 0, y: 0, width: 18, height: 16, color: '#3b82f6' },
      { name: 'Kitchen', x: 18, y: 0, width: 16, height: 14, color: '#f97316' },
      { name: 'Dining Room', x: 34, y: 0, width: 16, height: 14, color: '#ec4899' },
      // Row 2 (y=14-26)
      { name: 'Hallway', x: 18, y: 14, width: 16, height: 4, color: '#a3a3a3' },
      { name: 'Master Bedroom', x: 0, y: 16, width: 14, height: 12, color: '#8b5cf6' },
      { name: 'Kids Room 1', x: 14, y: 18, width: 12, height: 10, color: '#8b5cf6' },
      { name: 'Kids Room 2', x: 26, y: 18, width: 12, height: 10, color: '#8b5cf6' },
      { name: 'Master Bath', x: 34, y: 14, width: 8, height: 10, color: '#14b8a6' },
      { name: 'Bathroom', x: 42, y: 14, width: 8, height: 10, color: '#14b8a6' },
      // Row 3 (y=28-38)
      { name: 'Garage', x: 0, y: 28, width: 16, height: 10, color: '#6b7280' },
      { name: 'Laundry', x: 16, y: 28, width: 8, height: 10, color: '#eab308' },
      { name: 'Office', x: 24, y: 28, width: 14, height: 10, color: '#22c55e' },
      { name: 'Storage', x: 38, y: 24, width: 12, height: 6, color: '#78716c' },
      { name: 'Pantry', x: 38, y: 30, width: 12, height: 8, color: '#d97706' },
    ],
    furniture: [
      // Living Room
      { type: 'sofa', name: 'Family Sofa', icon: '🛋️', x: 2, y: 2, width: 7, height: 3, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee Table', icon: '☕', x: 3, y: 6, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: 'TV', icon: '📺', x: 2, y: 13, width: 6, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 14, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Kitchen
      { type: 'stove', name: 'Stove', icon: '🍳', x: 19, y: 1, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Fridge', icon: '🧊', x: 19, y: 4, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 30, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Dining
      { type: 'dining-table', name: 'Dining Table', icon: '🍽️', x: 38, y: 3, width: 5, height: 6, rotation: 0, roomId: null },
      // Master Bedroom
      { type: 'bed-double', name: 'Queen Bed', icon: '🛏️', x: 2, y: 18, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'wardrobe', name: 'Wardrobe', icon: '👔', x: 9, y: 17, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 10, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      // Kids Rooms
      { type: 'bed-single', name: 'Kids Bed', icon: '🛏️', x: 16, y: 20, width: 3, height: 6, rotation: 0, roomId: null },
      { type: 'desk', name: 'Study Desk', icon: '💻', x: 21, y: 20, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'bed-single', name: 'Kids Bed', icon: '🛏️', x: 28, y: 20, width: 3, height: 6, rotation: 0, roomId: null },
      // Bathrooms
      { type: 'shower', name: 'Shower', icon: '🚿', x: 35, y: 15, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 39, y: 15, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'bathtub', name: 'Bathtub', icon: '🛁', x: 43, y: 15, width: 3, height: 5, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 46, y: 15, width: 2, height: 3, rotation: 0, roomId: null },
      // Laundry
      { type: 'washer', name: 'Washer', icon: '🔄', x: 17, y: 29, width: 3, height: 3, rotation: 0, roomId: null },
      // Office
      { type: 'desk', name: 'Office Desk', icon: '💻', x: 26, y: 30, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'bookshelf', name: 'Bookshelf', icon: '📚', x: 30, y: 30, width: 4, height: 1, rotation: 0, roomId: null },
      // Doors
      { type: 'door', name: 'Front Door', icon: '🚪', x: 8, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 18, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 34, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 6, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 18, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 30, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 24, y: 28, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 14, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'studio',
    name: 'Studio Apartment',
    icon: '🏢',
    description: 'A compact and efficient studio layout optimized for urban living. Everything you need in a smart footprint with AC.',
    category: 'Compact',
    config: { width: 28, height: 22, unit: 'ft', name: 'Studio Apartment' },
    bedrooms: 0,
    bathrooms: 1,
    floors: 1,
    features: ['Murphy Bed', 'Open Plan', 'AC Unit'],
    rooms: [
      { name: 'Living / Sleeping', x: 0, y: 0, width: 16, height: 14, color: '#3b82f6' },
      { name: 'Kitchenette', x: 16, y: 0, width: 12, height: 10, color: '#f97316' },
      { name: 'Bathroom', x: 16, y: 10, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Entry Hall', x: 16, y: 18, width: 12, height: 4, color: '#a3a3a3' },
      { name: 'Closet', x: 24, y: 10, width: 4, height: 8, color: '#78716c' },
      { name: 'Study Nook', x: 0, y: 14, width: 10, height: 8, color: '#22c55e' },
    ],
    furniture: [
      { type: 'sofa', name: 'Sofa Bed', icon: '🛋️', x: 2, y: 2, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'bed-single', name: 'Murphy Bed', icon: '🛏️', x: 10, y: 1, width: 3, height: 7, rotation: 0, roomId: null },
      { type: 'tv', name: 'TV', icon: '📺', x: 2, y: 11, width: 5, height: 1, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee Table', icon: '☕', x: 3, y: 6, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 12, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Compact Fridge', icon: '🧊', x: 17, y: 1, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'stove', name: 'Stove', icon: '🍳', x: 17, y: 5, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 17, y: 11, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 21, y: 11, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'door', name: 'Front Door', icon: '🚪', x: 18, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'wardrobe', name: 'Closet', icon: '👔', x: 25, y: 11, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'desk', name: 'Study Desk', icon: '💻', x: 1, y: 15, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'bookshelf', name: 'Bookshelf', icon: '📚', x: 5, y: 19, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 13, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'modern-loft',
    name: 'Modern Loft',
    icon: '🏗️',
    description: 'An open-concept industrial loft with high ceilings, exposed materials, and a flowing layout for modern creatives.',
    category: 'Modern',
    config: { width: 45, height: 32, unit: 'ft', name: 'Modern Loft' },
    bedrooms: 1,
    bathrooms: 1,
    floors: 1,
    features: ['Open Concept', 'Exposed Brick', 'AC System'],
    rooms: [
      { name: 'Open Living', x: 0, y: 0, width: 26, height: 18, color: '#3b82f6' },
      { name: 'Kitchen', x: 26, y: 0, width: 19, height: 12, color: '#f97316' },
      { name: 'Mezzanine Bed', x: 26, y: 12, width: 14, height: 10, color: '#8b5cf6' },
      { name: 'Bathroom', x: 40, y: 12, width: 5, height: 10, color: '#14b8a6' },
      { name: 'Workshop', x: 0, y: 18, width: 18, height: 14, color: '#22c55e' },
      { name: 'Entry/Storage', x: 18, y: 18, width: 14, height: 14, color: '#78716c' },
      { name: 'Utility', x: 32, y: 22, width: 13, height: 10, color: '#eab308' },
    ],
    furniture: [
      { type: 'sofa', name: 'Sectional', icon: '🛋️', x: 2, y: 2, width: 8, height: 4, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee Table', icon: '☕', x: 4, y: 7, width: 5, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: 'TV', icon: '📺', x: 2, y: 15, width: 8, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 20, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'armchair', name: 'Reading Chair', icon: '🪑', x: 14, y: 2, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'bookshelf', name: 'Bookshelf', icon: '📚', x: 20, y: 1, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'stove', name: 'Island Stove', icon: '🍳', x: 28, y: 2, width: 4, height: 3, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Fridge', icon: '🧊', x: 40, y: 1, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'dining-table', name: 'Bar Table', icon: '🍽️', x: 30, y: 6, width: 4, height: 4, rotation: 0, roomId: null },
      { type: 'bed-double', name: 'Loft Bed', icon: '🛏️', x: 28, y: 14, width: 6, height: 7, rotation: 0, roomId: null },
      { type: 'shower', name: 'Rain Shower', icon: '🚿', x: 41, y: 13, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 41, y: 17, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'desk', name: 'Workbench', icon: '💻', x: 2, y: 20, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'treadmill', name: 'Treadmill', icon: '🏃', x: 10, y: 26, width: 3, height: 6, rotation: 0, roomId: null },
      { type: 'door', name: 'Front Door', icon: '🚪', x: 20, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 26, y: 6, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 22, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'washer', name: 'Washer', icon: '🔄', x: 34, y: 24, width: 3, height: 3, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'tiny-house',
    name: 'Tiny House',
    icon: '🏠',
    description: 'A minimalist tiny house that maximizes every square inch. Compact, eco-friendly, perfect for solo living.',
    category: 'Compact',
    config: { width: 18, height: 14, unit: 'ft', name: 'Tiny House' },
    bedrooms: 1,
    bathrooms: 1,
    floors: 1,
    features: ['Loft Bed', 'Multi-functional', 'Eco AC'],
    rooms: [
      { name: 'Main Living', x: 0, y: 0, width: 10, height: 8, color: '#3b82f6' },
      { name: 'Kitchen', x: 10, y: 0, width: 8, height: 6, color: '#f97316' },
      { name: 'Bathroom', x: 10, y: 6, width: 5, height: 5, color: '#14b8a6' },
      { name: 'Sleeping Loft', x: 0, y: 8, width: 8, height: 6, color: '#8b5cf6' },
      { name: 'Storage', x: 15, y: 6, width: 3, height: 5, color: '#78716c' },
      { name: 'Entry', x: 8, y: 8, width: 4, height: 6, color: '#a3a3a3' },
    ],
    furniture: [
      { type: 'sofa', name: 'Fold-out Sofa', icon: '🛋️', x: 1, y: 1, width: 5, height: 3, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Fold Table', icon: '☕', x: 2, y: 5, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: 'Wall TV', icon: '📺', x: 1, y: 6, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'Mini AC', icon: '❄️', x: 6, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Mini Fridge', icon: '🧊', x: 11, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'stove', name: 'Stove', icon: '🍳', x: 14, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 11, y: 7, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 13, y: 7, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'bed-double', name: 'Loft Bed', icon: '🛏️', x: 1, y: 9, width: 4, height: 4, rotation: 0, roomId: null },
      { type: 'door', name: 'Front Door', icon: '🚪', x: 9, y: 13, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Herb Garden', icon: '🌱', x: 6, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'office',
    name: 'Office Building',
    icon: '🏛️',
    description: 'A professional office layout with open workstations, meeting rooms, and climate control throughout.',
    category: 'Commercial',
    config: { width: 55, height: 36, unit: 'ft', name: 'Office Building' },
    bedrooms: 0,
    bathrooms: 2,
    floors: 1,
    features: ['Open Plan', 'AC System', 'Meeting Rooms', 'Break Area'],
    rooms: [
      { name: 'Reception', x: 0, y: 0, width: 10, height: 10, color: '#3b82f6' },
      { name: 'Open Workspace', x: 10, y: 0, width: 24, height: 16, color: '#22c55e' },
      { name: 'Conference Room', x: 34, y: 0, width: 21, height: 12, color: '#8b5cf6' },
      { name: 'Manager Office', x: 34, y: 12, width: 12, height: 10, color: '#ec4899' },
      { name: 'Server Room', x: 46, y: 12, width: 9, height: 10, color: '#78716c' },
      { name: 'Break Room', x: 0, y: 10, width: 10, height: 10, color: '#f97316' },
      { name: 'Bathroom (M)', x: 0, y: 20, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Bathroom (F)', x: 8, y: 20, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Kitchenette', x: 16, y: 20, width: 10, height: 8, color: '#f97316' },
      { name: 'Meeting Room 2', x: 34, y: 22, width: 14, height: 10, color: '#8b5cf6' },
      { name: 'Lounge', x: 26, y: 20, width: 8, height: 8, color: '#0284c7' },
      { name: 'Hallway', x: 10, y: 16, width: 24, height: 4, color: '#a3a3a3' },
      { name: 'Storage', x: 48, y: 22, width: 7, height: 10, color: '#78716c' },
    ],
    furniture: [
      { type: 'desk', name: 'Reception Desk', icon: '💻', x: 2, y: 3, width: 5, height: 2, rotation: 0, roomId: null },
      { type: 'sofa', name: 'Waiting Sofa', icon: '🛋️', x: 1, y: 6, width: 5, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 5, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Desks
      { type: 'desk', name: 'Desk 1', icon: '💻', x: 12, y: 2, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 2', icon: '💻', x: 18, y: 2, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 3', icon: '💻', x: 24, y: 2, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 4', icon: '💻', x: 12, y: 6, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 5', icon: '💻', x: 18, y: 6, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 6', icon: '💻', x: 24, y: 6, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 7', icon: '💻', x: 12, y: 10, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 8', icon: '💻', x: 18, y: 10, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'desk', name: 'Desk 9', icon: '💻', x: 24, y: 10, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 28, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Conference
      { type: 'dining-table', name: 'Conference Table', icon: '🍽️', x: 38, y: 2, width: 8, height: 8, rotation: 0, roomId: null },
      // Manager
      { type: 'desk', name: 'Manager Desk', icon: '💻', x: 36, y: 14, width: 6, height: 3, rotation: 0, roomId: null },
      // Break Room
      { type: 'dining-table', name: 'Break Table', icon: '🍽️', x: 2, y: 13, width: 4, height: 5, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Fridge', icon: '🧊', x: 6, y: 11, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee', icon: '☕', x: 2, y: 18, width: 3, height: 2, rotation: 0, roomId: null },
      // Bathrooms
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 1, y: 21, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 4, y: 21, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 9, y: 21, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 12, y: 21, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 1, y: 25, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 9, y: 25, width: 3, height: 3, rotation: 0, roomId: null },
      // Kitchenette
      { type: 'stove', name: 'Stove', icon: '🍳', x: 17, y: 21, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Fridge', icon: '🧊', x: 22, y: 21, width: 2, height: 2, rotation: 0, roomId: null },
      // Meeting Room 2
      { type: 'dining-table', name: 'Meeting Table', icon: '🍽️', x: 37, y: 24, width: 6, height: 5, rotation: 0, roomId: null },
      // Doors
      { type: 'door', name: 'Front Door', icon: '🚪', x: 3, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 10, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 34, y: 6, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 34, y: 14, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 10, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 7, y: 1, width: 2, height: 2, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'penthouse',
    name: 'Penthouse Suite',
    icon: '🌟',
    description: 'A top-floor penthouse with panoramic views, luxury finishes, private terrace, and a SECRET wine grotto hidden behind the bar.',
    category: 'Luxury',
    config: { width: 60, height: 42, unit: 'ft', name: 'Penthouse Suite' },
    bedrooms: 3,
    bathrooms: 3,
    floors: 1,
    hasSecretRoom: true,
    secretRoomIndex: 14,
    features: ['Panoramic Views', 'Private Terrace', 'Secret Wine Grotto 🔒', 'Full AC'],
    rooms: [
      // Row 1 (y=0-16)
      { name: 'Grand Living', x: 0, y: 0, width: 22, height: 16, color: '#3b82f6' },
      { name: 'Gourmet Kitchen', x: 22, y: 0, width: 16, height: 12, color: '#f97316' },
      { name: 'Dining Room', x: 38, y: 0, width: 14, height: 12, color: '#ec4899' },
      { name: 'Master Suite', x: 52, y: 0, width: 8, height: 16, color: '#8b5cf6' },
      // Row 2 (y=12-24)
      { name: 'Master Bath', x: 22, y: 12, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Walk-in Closet', x: 30, y: 12, width: 8, height: 8, color: '#78716c' },
      { name: 'Guest Bedroom', x: 38, y: 12, width: 14, height: 12, color: '#8b5cf6' },
      { name: 'Bedroom 3', x: 52, y: 16, width: 8, height: 12, color: '#8b5cf6' },
      // Row 3 (y=16-28)
      { name: 'Terrace', x: 0, y: 16, width: 22, height: 10, color: '#22c55e' },
      // Row 4 (y=24-34)
      { name: 'Guest Bath', x: 22, y: 24, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Laundry', x: 30, y: 20, width: 8, height: 6, color: '#eab308' },
      { name: 'Bar/Lounge', x: 38, y: 24, width: 14, height: 10, color: '#0284c7' },
      // Row 5 (y=28-42) Bottom
      { name: 'Home Gym', x: 0, y: 26, width: 14, height: 10, color: '#059669' },
      { name: 'Wine Cellar', x: 0, y: 36, width: 14, height: 6, color: '#78716c' },
      { name: 'Secret Grotto', x: 14, y: 32, width: 16, height: 10, color: '#dc2626', isSecret: true },
      { name: 'Hallway', x: 30, y: 26, width: 8, height: 16, color: '#a3a3a3' },
      { name: 'Service', x: 38, y: 34, width: 10, height: 8, color: '#6b7280' },
      { name: 'Bathroom 3', x: 48, y: 28, width: 12, height: 8, color: '#14b8a6' },
      { name: 'Storage', x: 48, y: 36, width: 12, height: 6, color: '#78716c' },
    ],
    furniture: [
      // Grand Living
      { type: 'sofa', name: 'Designer Sofa', icon: '🛋️', x: 2, y: 2, width: 8, height: 4, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Glass Table', icon: '☕', x: 4, y: 7, width: 5, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: '85" TV', icon: '📺', x: 2, y: 13, width: 8, height: 1, rotation: 0, roomId: null },
      { type: 'fireplace', name: 'Fireplace', icon: '🔥', x: 12, y: 13, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 17, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Kitchen
      { type: 'stove', name: 'Pro Kitchen', icon: '🍳', x: 23, y: 1, width: 4, height: 3, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Wine Fridge', icon: '🧊', x: 23, y: 5, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 33, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Dining
      { type: 'dining-table', name: '12-Seater', icon: '🍽️', x: 41, y: 2, width: 8, height: 6, rotation: 0, roomId: null },
      // Master Suite
      { type: 'bed-double', name: 'Cal King', icon: '🛏️', x: 53, y: 2, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 55, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Master Bath
      { type: 'bathtub', name: 'Soaking Tub', icon: '🛁', x: 23, y: 13, width: 3, height: 5, rotation: 0, roomId: null },
      { type: 'shower', name: 'Steam Shower', icon: '🚿', x: 27, y: 13, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 27, y: 17, width: 2, height: 3, rotation: 0, roomId: null },
      // Guest Bedroom
      { type: 'bed-double', name: 'Queen Bed', icon: '🛏️', x: 41, y: 14, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 47, y: 12, width: 3, height: 1, rotation: 0, roomId: null },
      // Bedroom 3
      { type: 'bed-single', name: 'Day Bed', icon: '🛏️', x: 54, y: 18, width: 3, height: 6, rotation: 0, roomId: null },
      // Terrace
      { type: 'plant', name: 'Palm Tree', icon: '🌱', x: 2, y: 18, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'plant', name: 'Plant', icon: '🌱', x: 16, y: 18, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'hot-tub', name: 'Hot Tub', icon: '♨️', x: 8, y: 20, width: 4, height: 4, rotation: 0, roomId: null },
      // Bar/Lounge
      { type: 'desk', name: 'Bar Counter', icon: '💻', x: 40, y: 26, width: 6, height: 2, rotation: 0, roomId: null },
      { type: 'sofa', name: 'Bar Sofa', icon: '🛋️', x: 40, y: 30, width: 6, height: 3, rotation: 0, roomId: null },
      // Gym
      { type: 'treadmill', name: 'Treadmill', icon: '🏃', x: 2, y: 28, width: 3, height: 6, rotation: 0, roomId: null },
      // Secret Grotto
      { type: 'sofa', name: 'Velvet Chaise', icon: '🛋️', x: 16, y: 34, width: 5, height: 3, rotation: 0, roomId: null },
      { type: 'safe', name: 'Hidden Safe', icon: '🔒', x: 26, y: 38, width: 2, height: 2, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Wine Table', icon: '☕', x: 22, y: 34, width: 4, height: 2, rotation: 0, roomId: null },
      // Bathrooms
      { type: 'shower', name: 'Shower', icon: '🚿', x: 23, y: 25, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 27, y: 25, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 50, y: 30, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 54, y: 30, width: 2, height: 3, rotation: 0, roomId: null },
      // Laundry
      { type: 'washer', name: 'Washer', icon: '🔄', x: 31, y: 21, width: 3, height: 3, rotation: 0, roomId: null },
      // Wardrobe
      { type: 'wardrobe', name: 'Walk-in', icon: '👔', x: 31, y: 13, width: 3, height: 2, rotation: 0, roomId: null },
      // Doors
      { type: 'door', name: 'Front Door', icon: '🚪', x: 30, y: 34, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 22, y: 6, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 38, y: 6, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 14, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 22, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 38, y: 18, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Secret Door', icon: '🚪', x: 14, y: 30, width: 3, height: 1, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'cottage',
    name: 'Country Cottage',
    icon: '🏡',
    description: 'A charming cottage with a cozy fireplace, wrap-around porch feel, and rustic country living at its finest.',
    category: 'Standard',
    config: { width: 36, height: 28, unit: 'ft', name: 'Country Cottage' },
    bedrooms: 2,
    bathrooms: 1,
    floors: 1,
    features: ['Fireplace', 'AC', 'Garden View'],
    rooms: [
      { name: 'Cozy Living', x: 0, y: 0, width: 16, height: 12, color: '#3b82f6' },
      { name: 'Country Kitchen', x: 16, y: 0, width: 14, height: 10, color: '#f97316' },
      { name: 'Bathroom', x: 30, y: 0, width: 6, height: 8, color: '#14b8a6' },
      { name: 'Master Bedroom', x: 0, y: 12, width: 14, height: 10, color: '#8b5cf6' },
      { name: 'Guest Bedroom', x: 14, y: 10, width: 12, height: 10, color: '#8b5cf6' },
      { name: 'Utility', x: 26, y: 8, width: 6, height: 6, color: '#eab308' },
      { name: 'Pantry', x: 30, y: 14, width: 6, height: 6, color: '#d97706' },
      { name: 'Porch Entry', x: 26, y: 20, width: 10, height: 8, color: '#a3a3a3' },
      { name: 'Hallway', x: 14, y: 20, width: 12, height: 4, color: '#a3a3a3' },
      { name: 'Garden Shed', x: 0, y: 22, width: 14, height: 6, color: '#6b7280' },
    ],
    furniture: [
      { type: 'sofa', name: 'Cozy Sofa', icon: '🛋️', x: 2, y: 2, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'armchair', name: 'Rocker', icon: '🪑', x: 10, y: 2, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Coffee Table', icon: '☕', x: 4, y: 6, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'fireplace', name: 'Fireplace', icon: '🔥', x: 8, y: 10, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'tv', name: 'TV', icon: '📺', x: 2, y: 10, width: 5, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 12, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'stove', name: 'Stove', icon: '🍳', x: 17, y: 1, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Fridge', icon: '🧊', x: 17, y: 4, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'dining-table', name: 'Farm Table', icon: '🍽️', x: 22, y: 2, width: 5, height: 5, rotation: 0, roomId: null },
      { type: 'shower', name: 'Shower', icon: '🚿', x: 31, y: 1, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 31, y: 5, width: 2, height: 3, rotation: 0, roomId: null },
      { type: 'bathtub', name: 'Clawfoot Tub', icon: '🛁', x: 33, y: 5, width: 3, height: 4, rotation: 0, roomId: null },
      { type: 'bed-double', name: 'Queen Bed', icon: '🛏️', x: 2, y: 14, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'wardrobe', name: 'Armoire', icon: '👔', x: 9, y: 13, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 10, y: 12, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'bed-double', name: 'Guest Bed', icon: '🛏️', x: 16, y: 12, width: 5, height: 6, rotation: 0, roomId: null },
      { type: 'washer', name: 'Washer', icon: '🔄', x: 27, y: 9, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'door', name: 'Front Door', icon: '🚪', x: 28, y: 20, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 16, y: 6, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 6, y: 12, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 14, y: 14, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Garden', icon: '🌱', x: 2, y: 23, width: 4, height: 2, rotation: 0, roomId: null },
      { type: 'plant', name: 'Flowers', icon: '🌱', x: 8, y: 23, width: 3, height: 2, rotation: 0, roomId: null },
    ],
  },
  {
    id: 'rugged-industrial',
    name: 'Rugged Industrial',
    icon: '🔩',
    description: 'A full rugged industrial build with exposed concrete, steel beams, workshop, heavy-duty garage, and raw materials aesthetic. Built tough for engineers and makers.',
    category: 'Modern',
    config: { width: 50, height: 38, unit: 'ft', name: 'Rugged Industrial' },
    bedrooms: 1,
    bathrooms: 2,
    floors: 1,
    features: ['Exposed Concrete', 'Steel Frame', 'Workshop', 'Heavy-Duty AC', 'Industrial Kitchen'],
    rooms: [
      // Top row: Main living spaces
      { name: 'Industrial Loft', x: 0, y: 0, width: 22, height: 16, color: '#3b82f6' },
      { name: 'Industrial Kitchen', x: 22, y: 0, width: 16, height: 14, color: '#f97316' },
      { name: 'Workshop', x: 38, y: 0, width: 12, height: 14, color: '#22c55e' },
      // Middle row
      { name: 'Bedroom/Bunk', x: 0, y: 16, width: 14, height: 12, color: '#8b5cf6' },
      { name: 'Bathroom', x: 14, y: 14, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Utility/Laundry', x: 22, y: 14, width: 10, height: 8, color: '#eab308' },
      { name: 'Tool Storage', x: 32, y: 14, width: 8, height: 8, color: '#78716c' },
      { name: 'Welding Bay', x: 40, y: 14, width: 10, height: 10, color: '#6b7280' },
      // Bottom row
      { name: 'Heavy Garage', x: 0, y: 28, width: 20, height: 10, color: '#6b7280' },
      { name: 'Hallway', x: 14, y: 22, width: 14, height: 6, color: '#a3a3a3' },
      { name: 'Bathroom 2', x: 28, y: 22, width: 8, height: 8, color: '#14b8a6' },
      { name: 'Pantry', x: 36, y: 22, width: 6, height: 8, color: '#d97706' },
      { name: 'Server/ Electrical', x: 42, y: 24, width: 8, height: 10, color: '#78716c' },
      { name: 'Entry', x: 20, y: 28, width: 14, height: 10, color: '#a3a3a3' },
      { name: 'Lounge', x: 34, y: 30, width: 16, height: 8, color: '#0284c7' },
    ],
    furniture: [
      // Industrial Loft
      { type: 'sofa', name: 'Leather Couch', icon: '🛋️', x: 2, y: 2, width: 7, height: 4, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Steel Table', icon: '☕', x: 3, y: 7, width: 5, height: 2, rotation: 0, roomId: null },
      { type: 'tv', name: 'TV', icon: '📺', x: 2, y: 13, width: 6, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'Industrial AC', icon: '❄️', x: 17, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'fireplace', name: 'Steel Fireplace', icon: '🔥', x: 10, y: 13, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'armchair', name: 'Leather Chair', icon: '🪑', x: 14, y: 2, width: 3, height: 3, rotation: 0, roomId: null },
      // Kitchen
      { type: 'stove', name: 'Commercial Stove', icon: '🍳', x: 23, y: 1, width: 4, height: 3, rotation: 0, roomId: null },
      { type: 'fridge', name: 'Steel Fridge', icon: '🧊', x: 23, y: 5, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'dining-table', name: 'Steel Table', icon: '🍽️', x: 28, y: 3, width: 6, height: 6, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 33, y: 0, width: 3, height: 1, rotation: 0, roomId: null },
      // Workshop
      { type: 'desk', name: 'Workbench', icon: '💻', x: 39, y: 1, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'bookshelf', name: 'Parts Shelf', icon: '📚', x: 39, y: 5, width: 6, height: 1, rotation: 0, roomId: null },
      { type: 'treadmill', name: 'Drill Press', icon: '🏃', x: 39, y: 8, width: 3, height: 5, rotation: 0, roomId: null },
      // Bedroom
      { type: 'bed-double', name: 'Bunk Bed', icon: '🛏️', x: 2, y: 18, width: 5, height: 7, rotation: 0, roomId: null },
      { type: 'wardrobe', name: 'Locker', icon: '👔', x: 9, y: 17, width: 3, height: 2, rotation: 0, roomId: null },
      { type: 'ac', name: 'AC Unit', icon: '❄️', x: 10, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      // Bathroom
      { type: 'shower', name: 'Shower', icon: '🚿', x: 15, y: 15, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 19, y: 15, width: 2, height: 3, rotation: 0, roomId: null },
      // Utility
      { type: 'washer', name: 'Washer', icon: '🔄', x: 23, y: 15, width: 3, height: 3, rotation: 0, roomId: null },
      // Tool Storage
      { type: 'bookshelf', name: 'Tool Rack', icon: '📚', x: 33, y: 15, width: 5, height: 1, rotation: 0, roomId: null },
      { type: 'safe', name: 'Tool Safe', icon: '🔒', x: 33, y: 18, width: 2, height: 2, rotation: 0, roomId: null },
      // Welding Bay
      { type: 'desk', name: 'Welding Table', icon: '💻', x: 42, y: 16, width: 5, height: 3, rotation: 0, roomId: null },
      // Bath 2
      { type: 'shower', name: 'Shower', icon: '🚿', x: 29, y: 23, width: 3, height: 3, rotation: 0, roomId: null },
      { type: 'toilet', name: 'Toilet', icon: '🚽', x: 33, y: 23, width: 2, height: 3, rotation: 0, roomId: null },
      // Server Room
      { type: 'bookshelf', name: 'Server Rack', icon: '📚', x: 43, y: 25, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'ac', name: 'Server AC', icon: '❄️', x: 45, y: 24, width: 3, height: 1, rotation: 0, roomId: null },
      // Lounge
      { type: 'sofa', name: 'Break Couch', icon: '🛋️', x: 36, y: 32, width: 6, height: 3, rotation: 0, roomId: null },
      { type: 'coffee-table', name: 'Table', icon: '☕', x: 42, y: 32, width: 3, height: 2, rotation: 0, roomId: null },
      // Doors
      { type: 'door', name: 'Front Door', icon: '🚪', x: 22, y: 30, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Garage Door', icon: '🚪', x: 6, y: 28, width: 4, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 22, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 38, y: 8, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 10, y: 16, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 28, y: 22, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'door', name: 'Door', icon: '🚪', x: 14, y: 22, width: 3, height: 1, rotation: 0, roomId: null },
      { type: 'plant', name: 'Cactus', icon: '🌱', x: 18, y: 2, width: 2, height: 2, rotation: 0, roomId: null },
    ],
  },
];

export function getPresetById(id: string): HousePreset | undefined {
  return PRESETS.find(p => p.id === id);
}
