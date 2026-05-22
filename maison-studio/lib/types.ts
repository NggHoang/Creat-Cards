export interface AnalysisRow {
  label: string;
  text: string;
  score: number;
}

export interface CardData {
  name: string;
  highlight: string;
  eyebrow: string;
  tagline: string;
  reference: string;
  address1: string;
  address2: string;
  area: string;
  plot: string;
  floors: string;
  bedrooms: string;
  price: string;
  priceUnit: string;
  pricePerUnit?: string;
  legalLine1: string;
  legalLine2: string;
  saleName: string;
  saleRole: string;
  salePhone: string;
  saleEmail: string;
  description: string;
  analysis: AnalysisRow[];
  brandShort: string;
  brandName: string;
  brandTag: string;
  /** Public URL or signed URL to the hero image stored in Supabase Storage. */
  imageUrl: string;
}

export interface CardRow {
  id: string;
  owner_id: string;
  name: string;
  data: CardData;
  image_path: string | null;
  created_at: string;
  updated_at: string;
}

export type ViewMode = 'portrait' | 'noir' | 'both';
