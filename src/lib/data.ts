import type { TravelCategory, TravelItem } from './types';

export const travelCategories: TravelCategory[] = [
  {
    name: 'Top Destinations',
    slug: 'destinations',
    description: 'Discover the most sought-after cities and countries to visit in 2025 for unforgettable experiences.',
  },
  {
    name: 'Best Airlines',
    slug: 'airlines',
    description: 'Fly with the best. We rank airlines based on service, comfort, reliability, and value.',
  },
  {
    name: 'Leading Hotels',
    slug: 'hotels',
    description: 'From luxury resorts to boutique gems, find the perfect stay with our list of top-rated hotels.',
  },
];

const travelItems: TravelItem[] = [
  // Destinations
  {
    id: 'dest-1',
    name: 'Kyoto, Japan',
    categorySlug: 'destinations',
    rank: 1,
    description: 'A perfect blend of ancient tradition and modern life, offering serene temples, vibrant markets, and exquisite cuisine.',
    stats: [
      { label: 'Attraction Score', value: 98 },
      { label: 'Safety Index', value: 95 },
      { label: 'Best time to visit', value: 'Mar-May, Sep-Nov' },
    ],
  },
  {
    id: 'dest-2',
    name: 'Rome, Italy',
    categorySlug: 'destinations',
    rank: 2,
    description: 'The Eternal City is a living museum with millennia of history, art, and culture on every corner.',
    stats: [
      { label: 'Attraction Score', value: 97 },
      { label: 'Safety Index', value: 85 },
      { label: 'Best time to visit', value: 'Apr-Jun, Sep-Oct' },
    ],
  },
  {
    id: 'dest-3',
    name: 'Queenstown, New Zealand',
    categorySlug: 'destinations',
    rank: 3,
    description: "The adventure capital of the world, set against the stunning backdrop of the Southern Alps.",
    stats: [
      { label: 'Attraction Score', value: 96 },
      { label: 'Safety Index', value: 97 },
      { label: 'Best time to visit', value: 'Dec-Feb, Jun-Aug' },
    ],
  },
  // Airlines
  {
    id: 'air-1',
    name: 'Singapore Airlines',
    categorySlug: 'airlines',
    rank: 1,
    description: 'Renowned for its exceptional service, luxurious cabins, and extensive global network.',
    stats: [
      { label: 'Overall Rating', value: '9.5/10' },
      { label: 'On-time Performance', value: '88%' },
      { label: 'Fleet Size', value: 157 },
    ],
  },
  {
    id: 'air-2',
    name: 'Qatar Airways',
    categorySlug: 'airlines',
    rank: 2,
    description: 'Offers the highly acclaimed Qsuite business class and connects passengers through its modern Doha hub.',
    stats: [
      { label: 'Overall Rating', value: '9.4/10' },
      { label: 'On-time Performance', value: '85%' },
      { label: 'Fleet Size', value: 240 },
    ],
  },
  {
    id: 'air-3',
    name: 'Emirates',
    categorySlug: 'airlines',
    rank: 3,
    description: 'Known for its industry-leading in-flight entertainment and the iconic A380 experience.',
    stats: [
      { label: 'Overall Rating', value: '9.2/10' },
      { label: 'On-time Performance', value: '81%' },
      { label: 'Fleet Size', value: 270 },
    ],
  },
   {
    id: 'air-4',
    name: 'ANA All Nippon Airways',
    categorySlug: 'airlines',
    rank: 4,
    description: 'Japans largest airline, praised for its impeccable service, cleanliness, and culinary offerings.',
    stats: [
      { label: 'Overall Rating', value: '9.1/10' },
      { label: 'On-time Performance', value: '91%' },
      { label: 'Fleet Size', value: 225 },
    ],
  },
  // Hotels
  {
    id: 'hotel-1',
    name: 'Rosewood Castiglion del Bosco',
    categorySlug: 'hotels',
    rank: 1,
    description: 'A 5,000-acre country estate in the heart of the UNESCO-listed Val d\'Orcia, Tuscany.',
    stats: [
      { label: 'Guest Rating', value: '9.9/10' },
      { label: 'Price', value: '$$$$' },
      { label: 'Style', value: 'Luxury Resort' },
    ],
  },
  {
    id: 'hotel-2',
    name: 'Four Seasons Resort Bali',
    categorySlug: 'hotels',
    rank: 2,
    description: 'A collection of stunning villas with private pools, nestled in the lush Ayung River valley.',
    stats: [
      { label: 'Guest Rating', value: '9.8/10' },
      { label: 'Price', value: '$$$$' },
      { label: 'Style', value: 'Wellness Retreat' },
    ],
  },
  {
    id: 'hotel-3',
    name: 'The Peninsula Chicago',
    categorySlug: 'hotels',
    rank: 3,
    description: 'Iconic luxury hotel on the Magnificent Mile offering Far Eastern graciousness with Midwestern hospitality.',
    stats: [
      { label: 'Guest Rating', value: '9.7/10' },
      { label: 'Price', value: '$$$' },
      { label: 'Style', value: 'City Luxury' },
    ],
  },
];

export const featuredItems: TravelItem[] = [
  travelItems.find(item => item.id === 'dest-1')!,
  travelItems.find(item => item.id === 'air-1')!,
  travelItems.find(item => item.id === 'hotel-1')!,
];


export function getCategoryBySlug(slug: string): TravelCategory | undefined {
  return travelCategories.find(category => category.slug === slug);
}

export function getItemsByCategory(slug: string): TravelItem[] {
  return travelItems.filter(item => item.categorySlug === slug).sort((a,b) => a.rank - b.rank);
}

export function getAllItems(): TravelItem[] {
  return travelItems;
}

export function getItemById(id: string): TravelItem | undefined {
    return travelItems.find(item => item.id === id);
}

export function getTopPicks(slug: string, count: number): TravelItem[] {
    return getItemsByCategory(slug).slice(0, count);
}
