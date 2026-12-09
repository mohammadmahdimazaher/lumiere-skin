export type CartItem = {
  productId: number;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
};

const CART_KEY = "lumiere_cart";

export function readCart(): CartItem[] {
  try {
    const value = localStorage.getItem(CART_KEY);
    return value ? JSON.parse(value) as CartItem[] : [];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("lumiere-cart-updated"));
}

export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}
