export interface Room {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  isSecret?: boolean;
}

export interface FurnitureItem {
  id: string;
  type: string;
  name: string;
  icon: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  roomId: string | null;
}

export interface HouseConfig {
  width: number;
  height: number;
  unit: 'ft' | 'm';
  name: string;
}

export interface FurnitureTemplate {
  type: string;
  name: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
}

export const ROOM_COLORS = [
  { name: 'Living Room', color: '#3b82f6', bg: 'bg-blue-500' },
  { name: 'Bedroom', color: '#8b5cf6', bg: 'bg-purple-500' },
  { name: 'Kitchen', color: '#f97316', bg: 'bg-orange-500' },
  { name: 'Bathroom', color: '#14b8a6', bg: 'bg-teal-500' },
  { name: 'Dining Room', color: '#ec4899', bg: 'bg-pink-500' },
  { name: 'Office', color: '#22c55e', bg: 'bg-green-500' },
  { name: 'Garage', color: '#6b7280', bg: 'bg-gray-500' },
  { name: 'Laundry', color: '#eab308', bg: 'bg-yellow-500' },
  { name: 'Hallway', color: '#a3a3a3', bg: 'bg-neutral-400' },
  { name: 'Storage', color: '#78716c', bg: 'bg-stone-500' },
  { name: 'Secret Room', color: '#dc2626', bg: 'bg-red-600' },
  { name: 'Pantry', color: '#d97706', bg: 'bg-amber-600' },
  { name: 'Gym', color: '#059669', bg: 'bg-emerald-600' },
  { name: 'Theater', color: '#7c3aed', bg: 'bg-violet-600' },
  { name: 'Lounge', color: '#0284c7', bg: 'bg-sky-600' },
];

export const FURNITURE_TEMPLATES: FurnitureTemplate[] = [
  { type: 'bed-double', name: 'Double Bed', icon: '🛏️', defaultWidth: 5, defaultHeight: 7 },
  { type: 'bed-single', name: 'Single Bed', icon: '🛏️', defaultWidth: 3, defaultHeight: 7 },
  { type: 'sofa', name: 'Sofa', icon: '🛋️', defaultWidth: 6, defaultHeight: 3 },
  { type: 'armchair', name: 'Armchair', icon: '🪑', defaultWidth: 3, defaultHeight: 3 },
  { type: 'dining-table', name: 'Dining Table', icon: '🍽️', defaultWidth: 4, defaultHeight: 6 },
  { type: 'coffee-table', name: 'Coffee Table', icon: '☕', defaultWidth: 3, defaultHeight: 2 },
  { type: 'tv', name: 'TV Stand', icon: '📺', defaultWidth: 5, defaultHeight: 1 },
  { type: 'desk', name: 'Desk', icon: '💻', defaultWidth: 4, defaultHeight: 2 },
  { type: 'bookshelf', name: 'Bookshelf', icon: '📚', defaultWidth: 4, defaultHeight: 1 },
  { type: 'fridge', name: 'Fridge', icon: '🧊', defaultWidth: 3, defaultHeight: 3 },
  { type: 'stove', name: 'Stove', icon: '🍳', defaultWidth: 3, defaultHeight: 2 },
  { type: 'shower', name: 'Shower', icon: '🚿', defaultWidth: 3, defaultHeight: 3 },
  { type: 'toilet', name: 'Toilet', icon: '🚽', defaultWidth: 2, defaultHeight: 3 },
  { type: 'bathtub', name: 'Bathtub', icon: '🛁', defaultWidth: 3, defaultHeight: 6 },
  { type: 'washer', name: 'Washer', icon: '🔄', defaultWidth: 3, defaultHeight: 3 },
  { type: 'door', name: 'Door', icon: '🚪', defaultWidth: 3, defaultHeight: 1 },
  { type: 'window', name: 'Window', icon: '🪟', defaultWidth: 3, defaultHeight: 1 },
  { type: 'plant', name: 'Plant', icon: '🌱', defaultWidth: 2, defaultHeight: 2 },
  { type: 'wardrobe', name: 'Wardrobe', icon: '👔', defaultWidth: 4, defaultHeight: 2 },
  { type: 'treadmill', name: 'Treadmill', icon: '🏃', defaultWidth: 2, defaultHeight: 6 },
  { type: 'ac', name: 'AC Unit', icon: '❄️', defaultWidth: 3, defaultHeight: 1 },
  { type: 'ceiling-fan', name: 'Ceiling Fan', icon: '💨', defaultWidth: 3, defaultHeight: 3 },
  { type: 'fireplace', name: 'Fireplace', icon: '🔥', defaultWidth: 4, defaultHeight: 1 },
  { type: 'safe', name: 'Safe', icon: '🔒', defaultWidth: 2, defaultHeight: 2 },
  { type: 'hot-tub', name: 'Hot Tub', icon: '♨️', defaultWidth: 4, defaultHeight: 4 },
];
