'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, WishlistItem, Product } from '@/types';
import { generateId } from '@/lib/utils';

interface UserStore {
  user: User | null;
  wishlist: WishlistItem[];
  recentlyViewed: Product[];
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addToRecentlyViewed: (product: Product) => void;
  clearWishlist: () => void;
  clearRecentlyViewed: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      wishlist: [],
      recentlyViewed: [],
      isAuthenticated: false,

      login: (user) => {
        set({
          user,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          wishlist: [],
          recentlyViewed: [],
        });
      },

      updateUser: (updates) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updates },
          });
        }
      },

      addToWishlist: (product) => {
        const exists = get().wishlist.some(item => item.productId === product.id);
        if (!exists) {
          const wishlistItem: WishlistItem = {
            id: generateId(),
            productId: product.id,
            product,
            addedAt: new Date().toISOString(),
          };

          set(state => ({
            wishlist: [...state.wishlist, wishlistItem],
          }));
        }
      },

      removeFromWishlist: (productId) => {
        set(state => ({
          wishlist: state.wishlist.filter(item => item.productId !== productId),
        }));
      },

      isInWishlist: (productId) => {
        return get().wishlist.some(item => item.productId === productId);
      },

      addToRecentlyViewed: (product) => {
        const currentList = get().recentlyViewed;
        const filtered = currentList.filter(item => item.id !== product.id);
        const updated = [product, ...filtered].slice(0, 10); // Keep last 10 items
        
        set({
          recentlyViewed: updated,
        });
      },

      clearWishlist: () => {
        set({ wishlist: [] });
      },

      clearRecentlyViewed: () => {
        set({ recentlyViewed: [] });
      },
    }),
    {
      name: 'user-storage',
    }
  )
);