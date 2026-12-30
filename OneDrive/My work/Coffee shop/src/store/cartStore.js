import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(persist((set, get) => ({
  items: [],
  drawerOpen: false,
  setDrawerOpen: (drawerOpen) => set({ drawerOpen }),
  addItem: (product, options = {}) => {
    const key = `${product.id}-${options.size || 'Regular'}-${options.temperature || 'Hot'}`
    const existing = get().items.find((item) => item.key === key)
    if (existing) {
      set({ items: get().items.map((item) => item.key === key ? { ...item, quantity: item.quantity + (options.quantity || 1) } : item) })
    } else {
      set({ items: [...get().items, { ...product, key, quantity: options.quantity || 1, size: options.size || 'Regular', temperature: options.temperature || 'Hot' }] })
    }
  },
  updateQuantity: (key, quantity) => set({ items: get().items.map((item) => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item) }),
  removeItem: (key) => set({ items: get().items.filter((item) => item.key !== key) }),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}), { name: 'brew-bean-cart' }))
