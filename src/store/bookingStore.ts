import { create } from 'zustand';
import { calculatePrice } from '@/services/pricingService';

export type ServiceType = 'car' | 'truck' | 'water_tanker';

interface BookingState {
  serviceType: ServiceType | null;
  pickup: string;
  drop: string;
  pickupCoords: { lat: number; lng: number } | null;
  dropCoords: { lat: number; lng: number } | null;
  dynamicOptions: Record<string, any>;
  price: number;
  distance: number;
  duration: string;
  
  setServiceType: (type: ServiceType) => void;
  setPickup: (address: string, coords: { lat: number; lng: number }) => void;
  setDrop: (address: string, coords: { lat: number; lng: number }) => void;
  setDynamicOption: (key: string, value: any) => void;
  setDistanceAndDuration: (distance: number, duration: string) => void;
  updatePrice: () => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  serviceType: null,
  pickup: '',
  drop: '',
  pickupCoords: null,
  dropCoords: null,
  dynamicOptions: {},
  price: 0,
  distance: 0,
  duration: '',

  setServiceType: (type) => {
    set({ serviceType: type, dynamicOptions: {} });
    get().updatePrice();
  },
  setPickup: (pickup, pickupCoords) => set({ pickup, pickupCoords }),
  setDrop: (drop, dropCoords) => set({ drop, dropCoords }),
  setDynamicOption: (key, value) => {
    set((state) => ({
      dynamicOptions: { ...state.dynamicOptions, [key]: value }
    }));
    get().updatePrice();
  },
  setDistanceAndDuration: (distance, duration) => {
    set({ distance, duration });
    get().updatePrice();
  },
  updatePrice: () => {
    const { serviceType, distance, dynamicOptions } = get();
    if (serviceType) {
      const price = calculatePrice(serviceType, distance, dynamicOptions);
      set({ price });
    }
  },
  resetBooking: () => set({
    serviceType: null,
    pickup: '',
    drop: '',
    pickupCoords: null,
    dropCoords: null,
    dynamicOptions: {},
    price: 0,
    distance: 0,
    duration: '',
  }),
}));
