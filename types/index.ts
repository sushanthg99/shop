export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  login: (email: string, password: string) => Promise<"ok" | "wrong_password" | "not_found">;
  register: (name: string, email: string, password: string) => Promise<"ok" | "already_exists">;
  loginAsGuest: () => void;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
