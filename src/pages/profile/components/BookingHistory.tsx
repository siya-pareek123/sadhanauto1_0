import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function BookingHistory() {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
          setBookings(data || []);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) return <div className="p-8 text-center text-gray-500">Loading history...</div>;

  return (
    <div className="space-y-4 p-6">
      <h2 className="text-2xl font-bold mb-6">Booking History</h2>
      {bookings.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-400">No bookings yet.</p>
        </div>
      ) : (
        bookings.map((booking) => (
          <motion.div
            key={booking.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                  {booking.service_type}
                </span>
                <p className="text-xs text-gray-400 mt-2 flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {new Date(booking.created_at).toLocaleDateString()}
                </p>
              </div>
              <p className="font-black text-lg">₹{booking.total_price}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500" />
                <p className="text-sm text-gray-600 line-clamp-1">{booking.pickup_address}</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-red-500" />
                <p className="text-sm text-gray-600 line-clamp-1">{booking.drop_address}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                booking.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
              }`}>
                {booking.status.toUpperCase()}
              </span>
              <button className="text-sm font-bold text-blue-600 hover:underline">Rebook</button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}
