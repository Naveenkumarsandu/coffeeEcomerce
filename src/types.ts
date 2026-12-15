export interface Product {
  id: string;
  name: string;
  origin: string;
  category: 'light' | 'medium' | 'dark';
  price: number;
  weight: string;
  description: string;
  notes: string[];
  roastLevel: number; // 1-5
  image: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutForm {
  name: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}
