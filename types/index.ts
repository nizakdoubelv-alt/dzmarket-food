export interface Food {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Traditional' | 'Fast Food' | 'Sweets' | 'Drinks';
  city: string;
  sellerId: string;
  sellerName: string;
  whatsapp: string;
  image: string;
  isFeatured?: boolean;
}

export interface Seller {
  id: string;
  name: string;
  city: string;
  whatsapp: string;
  description: string;
  image?: string;
}
