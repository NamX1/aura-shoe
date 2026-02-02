import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Definisi tipe data item di keranjang
export interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: any) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  getTotalPrice: () => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      
      addToCart: (product) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);

        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({ cart: [...currentCart, { ...product, quantity: 1 }] });
        }
        set({ isCartOpen: true }); // Otomatis buka cart pas nambah barang
      },

      removeFromCart: (id) => set({ cart: get().cart.filter((item) => item.id !== id) }),

      updateQuantity: (id, delta) => {
        set({
          cart: get().cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
          ),
        });
      },

      getTotalPrice: () => {
        return get().cart.reduce((total, item) => {
          // Bersihkan string harga (IDR 2.499.000 -> 2499000)
          const priceNum = parseInt(item.price.replace(/[^0-9]/g, ""));
          return total + priceNum * item.quantity;
        }, 0);
      },
    }),
    { name: 'aura-cart-storage' } // Data tersimpan aman di localStorage
  )
);