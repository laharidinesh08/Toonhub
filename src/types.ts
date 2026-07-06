export type RarityType = 'Common' | 'Rare' | 'Epic' | 'Legendary';

export interface FigurineSpecs {
  height: string;
  material: string;
  weight: string;
  releaseYear: number;
  editionSize: number;
}

export interface ToyReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Figurine {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  rarity: RarityType;
  stock: number;
  designer: string;
  imageUrl: string;
  themeColor: string; // Tailwind interactive styling or hex color
  accentColor: string; // Secondary reactive accent
  glowColor: string; // The Plinth colored shadow glow
  glowClassName: string; // Tailwind class matching the glow color
  specs: FigurineSpecs;
  rating: number;
  reviews: ToyReview[];
}

export interface CartItem {
  figurine: Figurine;
  quantity: number;
}
