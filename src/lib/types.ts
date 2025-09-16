export interface TravelCategory {
  name: string;
  slug: string;
  description: string;
}

export interface Stat {
  label: string;
  value: string | number;
}

export interface TravelItem {
  id: string;
  name: string;
  categorySlug: string;
  rank: number;
  description: string;
  stats: Stat[];
  link?: string;
}
