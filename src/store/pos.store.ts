import { create } from 'zustand';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  discount: number;
  stockCurrent: number;
}

interface PosState {
  items: CartItem[];
  globalDiscount: number;
  customerId: string | undefined;

  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  setGlobalDiscount: (discount: number) => void;
  setCustomer: (customerId?: string) => void;
  clearCart: () => void;

  getSubtotal: () => number;
  getTotal: () => number;
}

export const usePosStore = create<PosState>((set, get) => ({
  items: [],
  globalDiscount: 0,
  customerId: undefined,

  addItem: (newItem) => {
    set((state) => {
      const existing = state.items.find((i) => i.productId === newItem.productId);
      if (existing) {
        if (existing.quantity + newItem.quantity > existing.stockCurrent) {
          throw new Error('Stock insuffisant');
        }
        return {
          items: state.items.map((i) =>
            i.productId === newItem.productId
              ? { ...i, quantity: i.quantity + newItem.quantity }
              : i,
          ),
        };
      }
      return { items: [...state.items, newItem] };
    });
  },

  updateQuantity: (productId, quantity) => {
    set((state) => {
      const existing = state.items.find((i) => i.productId === productId);
      if (existing && quantity > existing.stockCurrent) {
        throw new Error('Stock insuffisant');
      }
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.productId !== productId) };
      }
      return {
        items: state.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
      };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    }));
  },

  setGlobalDiscount: (discount) => set({ globalDiscount: discount }),

  setCustomer: (customerId) => set({ customerId }),

  clearCart: () => set({ items: [], globalDiscount: 0, customerId: undefined }),

  getSubtotal: () => {
    const { items } = get();
    return items.reduce((acc, item) => acc + item.price * item.quantity - item.discount, 0);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const { globalDiscount } = get();
    return Math.max(0, subtotal - globalDiscount);
  },
}));
