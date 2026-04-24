import { create } from 'zustand';

export type BookingStatus = 'pending' | 'accepted' | 'en_route' | 'completed' | 'cancelled';

interface TrackingState {
  bookingId: string | null;
  status: BookingStatus;
  providerLocation: { lat: number; lng: number } | null;
  providerInfo: {
    name: string;
    phone: string;
    rating: number;
    vehicleNumber: string;
    avatar: string;
  } | null;
  eta: string;
  
  setBookingId: (id: string) => void;
  setStatus: (status: BookingStatus) => void;
  setProviderLocation: (location: { lat: number; lng: number }) => void;
  setProviderInfo: (info: any) => void;
  setEta: (eta: string) => void;
  resetTracking: () => void;
}

export const useTrackingStore = create<TrackingState>((set) => ({
  bookingId: null,
  status: 'pending',
  providerLocation: null,
  providerInfo: null,
  eta: '',

  setBookingId: (bookingId) => set({ bookingId }),
  setStatus: (status) => set({ status }),
  setProviderLocation: (providerLocation) => set({ providerLocation }),
  setProviderInfo: (providerInfo) => set({ providerInfo }),
  setEta: (eta) => set({ eta }),
  resetTracking: () => set({
    bookingId: null,
    status: 'pending',
    providerLocation: null,
    providerInfo: null,
    eta: '',
  }),
}));
