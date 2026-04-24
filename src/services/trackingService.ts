import { supabase } from '@/lib/supabase';
import { useTrackingStore } from '@/store/trackingStore';
import { useNotificationStore } from '@/store/notificationStore';

export const createBooking = async (bookingData: any) => {
  const { data, error } = await supabase
    .from('bookings')
    .insert([bookingData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const startTrackingSimulation = (bookingId: string) => {
  const { setStatus, setProviderLocation, setProviderInfo, setEta } = useTrackingStore.getState();
  const { addNotification } = useNotificationStore.getState();

  // Initial setup
  setProviderInfo({
    name: 'Rajesh Kumar',
    phone: '+91 9876543210',
    rating: 4.8,
    vehicleNumber: 'DL 1CA 1234',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
  });

  // Simulation steps
  setTimeout(() => {
    setStatus('accepted');
    addNotification('Your booking has been accepted!', 'success');
  }, 3000);

  setTimeout(() => {
    setStatus('en_route');
    addNotification('Provider is on the way!', 'info');
    
    // Simulate movement every 3 seconds
    let step = 0;
    const interval = setInterval(() => {
      if (step >= 5) {
        clearInterval(interval);
        setStatus('completed');
        addNotification('Service completed! Thank you.', 'success');
        return;
      }
      
      // Moving provider closer to a fake location
      setProviderLocation({ lat: 28.6139 + (step * 0.001), lng: 77.2090 + (step * 0.001) });
      setEta(`${5 - step} mins`);
      step++;
    }, 3000);
  }, 10000);
};
