import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTrackingStore } from '@/store/trackingStore';
import Map from '@/components/map/Map';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Star, X, Zap } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import ChatDrawer from './components/ChatDrawer';
import { startTrackingSimulation } from '@/services/trackingService';

export default function TrackingPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { status, setStatus, setProviderInfo, setProviderLocation, setEta, resetTracking, providerInfo, eta } = useTrackingStore();
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (!bookingId) {
      navigate('/dashboard');
      return;
    }

    // 1. Fetch initial booking state
    const fetchInitialState = async () => {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          provider:provider_profiles(*)
        `)
        .eq('id', bookingId)
        .single();

      if (data) {
        setStatus(data.status);
        if (data.provider) {
          setProviderInfo({
            name: data.provider.full_name,
            phone: data.provider.phone,
            rating: data.provider.rating || 4.5,
            vehicleNumber: data.provider.vehicle_number,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.provider.full_name}`,
          });
        }
      }
      setLoading(false);
    };

    fetchInitialState();

    // 2. Subscribe to Realtime Updates
    const channel = supabase
      .channel(`booking_${bookingId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'bookings',
          filter: `id=eq.${bookingId}`,
        },
        (payload) => {
          const newStatus = payload.new.status;
          setStatus(newStatus);
          
          // If location is updated in the booking (some apps do this)
          if (payload.new.provider_location) {
            // Parse PostGIS point or JSON
            const [lng, lat] = payload.new.provider_location.coordinates;
            setProviderLocation({ lat, lng });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      resetTracking();
    };
  }, [bookingId, navigate, setStatus, setProviderInfo, setProviderLocation, resetTracking]);

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col">
      {/* Header */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10 pointer-events-none">
        <div className="flex space-x-2 pointer-events-auto">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-3 bg-white rounded-2xl shadow-xl hover:scale-105 transition-transform"
          >
            <X size={24} />
          </button>
          
          {status === 'pending' && (
            <button 
              onClick={() => startTrackingSimulation(bookingId!)}
              className="px-4 py-3 bg-blue-600 text-white rounded-2xl shadow-xl flex items-center space-x-2 font-bold hover:bg-blue-700 transition-colors animate-pulse"
            >
              <Zap size={18} fill="currentColor" />
              <span>Simulate Driver Found</span>
            </button>
          )}
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-xl font-bold pointer-events-auto">
          {status === 'pending' ? 'Finding Provider...' : status.replace('_', ' ').toUpperCase()}
        </div>
      </div>

      {/* Map (Full Screen) */}
      <div className="flex-1">
        <Map />
      </div>

      {/* Provider Card Overlay */}
      <AnimatePresence>
        {providerInfo && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[3rem] shadow-2xl p-8 z-20"
          >
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8" />
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <img src={providerInfo.avatar} alt="Provider" className="w-16 h-16 rounded-2xl bg-gray-100" />
                <div>
                  <h3 className="text-xl font-bold">{providerInfo.name}</h3>
                  <div className="flex items-center text-yellow-500 font-bold">
                    <Star size={16} fill="currentColor" className="mr-1" />
                    {providerInfo.rating}
                  </div>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{providerInfo.vehicleNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 font-medium">ETA</p>
                <p className="text-2xl font-black text-blue-600">{eta}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center space-x-2 py-4 bg-blue-50 text-blue-600 font-bold rounded-2xl hover:bg-blue-100 transition-colors">
                <Phone size={20} />
                <span>Call</span>
              </button>
              <button 
                onClick={() => setShowChat(true)}
                className="flex items-center justify-center space-x-2 py-4 bg-green-50 text-green-600 font-bold rounded-2xl hover:bg-green-100 transition-colors"
              >
                <MessageCircle size={20} />
                <span>Chat</span>
              </button>
            </div>

            {status !== 'completed' && (
              <button className="w-full mt-4 py-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-colors">
                Cancel Booking
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showChat && (
          <ChatDrawer 
            bookingId={bookingId!} 
            onClose={() => setShowChat(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
