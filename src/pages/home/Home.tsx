import { useAuthStore } from '@/store/authStore';
import BookingForm from '@/components/booking/BookingForm';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Greeting & Stats */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
            >
              <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome back!</h1>
              <p className="text-gray-500 font-medium">{user?.email}</p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-5 bg-blue-50 rounded-3xl border border-blue-100 text-center">
                  <p className="text-[10px] text-blue-600 uppercase tracking-widest font-black mb-1">Active</p>
                  <p className="text-2xl font-black text-gray-900">0</p>
                </div>
                <div className="p-5 bg-purple-50 rounded-3xl border border-purple-100 text-center">
                  <p className="text-[10px] text-purple-600 uppercase tracking-widest font-black mb-1">Points</p>
                  <p className="text-2xl font-black text-gray-900">150</p>
                </div>
              </div>
            </motion.div>

            <div className="hidden lg:block space-y-6">
              <h3 className="text-xl font-bold px-2">Active Offers</h3>
              <PromoCard 
                title="50% Off First Truck Ride" 
                code="TRUCK50" 
                bgColor="bg-orange-50" 
                borderColor="border-orange-100"
                textColor="text-orange-600" 
              />
              <PromoCard 
                title="Free Water Tanker Delivery" 
                code="H2OFREE" 
                bgColor="bg-cyan-50" 
                borderColor="border-cyan-100"
                textColor="text-cyan-600" 
              />
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-2 rounded-[3rem] shadow-2xl shadow-blue-900/5"
            >
              <BookingForm />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PromoCard({ title, code, bgColor, textColor, borderColor }: any) {
  return (
    <div className={`p-6 rounded-[2rem] ${bgColor} border ${borderColor} hover:scale-[1.02] transition-transform cursor-pointer`}>
      <h4 className={`font-bold text-lg mb-4 ${textColor}`}>{title}</h4>
      <div className="bg-white px-4 py-2 rounded-xl inline-block border border-gray-100 shadow-sm">
        <span className="text-sm font-mono font-bold text-gray-700">Code: {code}</span>
      </div>
    </div>
  );
}
