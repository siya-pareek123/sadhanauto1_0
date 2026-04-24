import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronRight, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookingHistory() {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data) setBookings(data);
      setLoading(false);
    };

    fetchHistory();
  }, [user]);

  const filteredBookings = bookings.filter(b => 
    filter === 'all' || b.status === filter
  );

  if (loading) {
    return (
      <div className="pt-32 px-6 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-500 font-medium">Manage and track all your service history.</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-2xl">
          {['all', 'pending', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === f ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2.5rem] p-20 text-center">
            <p className="text-gray-400 font-bold text-xl">No bookings found</p>
            <Link to="/dashboard" className="text-blue-600 font-bold mt-4 inline-block hover:underline">
              Book your first ride now
            </Link>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking }: { booking: any }) {
  const isPending = booking.status === 'pending';
  const isCompleted = booking.status === 'completed';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all group"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-xl ${
              isCompleted ? 'bg-green-50 text-green-600' : 
              isPending ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'
            }`}>
              {isCompleted ? <CheckCircle2 size={24} /> : 
               isPending ? <Clock size={24} /> : <XCircle size={24} />}
            </div>
            <div>
              <h3 className="font-black text-xl text-gray-900 capitalize">
                {booking.service_type.replace('_', ' ')}
              </h3>
              <div className="flex items-center text-sm text-gray-400 space-x-3 mt-1">
                <span className="flex items-center"><Calendar size={14} className="mr-1" /> {new Date(booking.created_at).toLocaleDateString()}</span>
                <span>•</span>
                <span className="font-bold text-gray-900">₹{booking.total_price}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pl-2 border-l-2 border-gray-50">
            <div className="flex items-center text-sm text-gray-500">
              <MapPin size={14} className="mr-2 text-blue-600" />
              <span className="truncate">{booking.pickup_address}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <div className="w-[14px] flex justify-center mr-2">•</div>
              <span className="truncate">{booking.drop_address}</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-3 w-full md:w-auto">
          {isPending ? (
            <Link 
              to={`/tracking/${booking.id}`}
              className="flex-1 md:flex-none px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2"
            >
              <span>Track Live</span>
              <ChevronRight size={20} />
            </Link>
          ) : (
            <Link 
              to="/dashboard"
              className="flex-1 md:flex-none px-8 py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all text-center"
            >
              Rebook
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
