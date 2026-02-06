export interface Product {
  id: string;
  name: string;
  price: number;
  brand: string;
  category: string;
  image?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FilterState {
  brands: string[];
  priceRange: {
    min: number;
    max: number;
  };
  searchQuery: string;
}