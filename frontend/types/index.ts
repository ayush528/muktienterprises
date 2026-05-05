export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  is_active: number;
  sort_order: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category_id?: number;
  category_name?: string;
  category_slug?: string;
  description?: string;
  price: number;
  stock: number;
  unit: string;
  brand?: string;
  sku?: string;
  image_url?: string;
  is_featured: number;
  is_active: number;
  created_at: string;
}

export interface SiteContent {
  hero_title?: string;
  hero_subtitle?: string;
  hero_cta?: string;
  about_text?: string;
  whatsapp_number?: string;
  contact_phone?: string;
  contact_address?: string;
  business_hours?: string;
}
