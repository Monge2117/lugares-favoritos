import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Place } from '../types/place';

interface PlaceState {
  places: Place[];

  addPlace: (place: Place) => void;
  removePlace: (id: string) => void;
}

export const usePlaceStore = create<PlaceState>()(
  persist(
    (set) => ({
      places: [],

      addPlace: (place) =>
        set((state) => ({
          places: [...state.places, place],
        })),

      removePlace: (id) =>
        set((state) => ({
          places: state.places.filter((x) => x.id !== id),
        })),
    }),
    {
      name: 'favorite-places',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);