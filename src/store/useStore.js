// Zustand store for global state management
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Auth state
      user: null,
      userData: null, // Store user data from Firestore (role, userType, etc.)
      isAuthenticated: false,
      loading: false,
      
      // Set user after login
      setUser: (user, userData = null) => set({ 
        user, 
        userData,
        isAuthenticated: !!user,
        loading: false 
      }),
      
      // Clear user after logout
      clearUser: () => set({ 
        user: null,
        userData: null, 
        isAuthenticated: false,
        loading: false 
      }),
      
      // Set loading state
      setLoading: (loading) => set({ loading }),
      
      // Cart state for POS
      cart: [],
      cartTotal: 0,
      
      // Add item to cart
      addToCart: (item) => {
        const cart = get().cart;
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
          const updatedCart = cart.map(cartItem =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem
          );
          set({ cart: updatedCart });
        } else {
          set({ cart: [...cart, { ...item, quantity: 1 }] });
        }
        
        // Update total
        get().updateCartTotal();
      },
      
      // Remove item from cart
      removeFromCart: (itemId) => {
        const updatedCart = get().cart.filter(item => item.id !== itemId);
        set({ cart: updatedCart });
        get().updateCartTotal();
      },
      
      // Update item quantity
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }
        
        const updatedCart = get().cart.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        );
        set({ cart: updatedCart });
        get().updateCartTotal();
      },
      
      // Clear cart
      clearCart: () => {
        set({ cart: [], cartTotal: 0 });
      },
      
      // Update cart total
      updateCartTotal: () => {
        const cart = get().cart;
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ cartTotal: total });
      },
      
      // Menu items state
      menuItems: [],
      setMenuItems: (items) => set({ menuItems: items }),
      
      // Pending orders state
      pendingOrders: [],
      setPendingOrders: (orders) => set({ pendingOrders: orders }),
      
      // Orders state
      orders: [],
      setOrders: (orders) => set({ orders: orders }),
    }),
    {
      name: 'burgerrick-store', // Key for localStorage
      partialize: (state) => ({
        user: state.user,
        userData: state.userData,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
