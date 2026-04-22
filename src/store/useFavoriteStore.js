import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoriteStore = create(
  persist(
    (set) => ({
      favorites: [], // Our list of names
      
      toggleFavorite: (name) => set((state) => {
        const isFavorite = state.favorites.includes(name);
        if (isFavorite) {
          // Remove it
          return { favorites: state.favorites.filter(fav => fav !== name) };
        } else {
          // Add it
          return { favorites: [...state.favorites, name] };
        }
      }),
    }),
    {
      name: 'pokemon-favorites', // Unique name for localStorage
    }
  )
);