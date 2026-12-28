export type ProductType = "affiliate" | "resell";
export type AffiliatePlatform = "myntra" | "meesho";

export interface Product {
  id: string;
  product_code: string; // e.g. 'ZR-001'
  product_type: ProductType;
  platform: AffiliatePlatform | null;
  title: string;
  description: string | null;
  original_price: number;
  discounted_price: number;
  image_urls: string[];
  sizes: string[];
  affiliate_url: string | null;
  tryon_enabled: boolean;
  buy_clicks: number;
  tryon_count: number;
  is_active: boolean;
  created_at?: string;
}

export interface SiteSettings {
  id: number;
  whatsapp_number: string;
  global_daily_tryon_cap: number;
  global_tryons_today: number;
  is_tryon_enabled: boolean;
}
