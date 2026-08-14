import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoriteStore {
  favoriteIds: number[]
  toggleFavorite: (productId: number) => void
  isFavorite: (productId: number) => boolean
  clearFavorites: () => void
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favoriteIds: [],

      toggleFavorite: (productId) =>
        set((state) => {
          const isAlreadyFavorite =
            state.favoriteIds.includes(productId)

          return {
            favoriteIds: isAlreadyFavorite
              ? state.favoriteIds.filter(
                  (id) => id !== productId,
                )
              : [...state.favoriteIds, productId],
          }
        }),

      isFavorite: (productId) =>
        get().favoriteIds.includes(productId),

      clearFavorites: () => set({ favoriteIds: [] }),
    }),
    {
      name: 'shoply-favorites',
    },
  ),
)