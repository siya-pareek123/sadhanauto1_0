import { useAuthStore } from '@/store/authStore';
import BookingHistory from './components/BookingHistory';
import { LogOut, Settings, CreditCard, Shield, ChevronRight } from 'lucide-react';

export default function ProfilePage() {
  const { user, signOut } = useAuthStore();

  const menuItems = [
    { icon: CreditCard, label: 'Payment Methods', color: 'text-purple-500', bgColor: 'bg-purple-50' },
    { icon: Shield, label: 'Privacy & Security', color: 'text-green-500', bgColor: 'bg-green-50' },
    { icon: Settings, label: 'Settings', color: 'text-gray-500', bgColor: 'bg-gray-50' },
  ];

  return (
    <div className="pb-12">
      {/* Profile Header */}
      <div className="bg-white p-8 rounded-b-[3rem] shadow-sm border-b border-gray-100 mb-8">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} 
              alt="Avatar" 
              className="w-32 h-32 rounded-[2.5rem] bg-gray-100 shadow-xl border-4 border-white mb-6"
            />
            <div className="absolute bottom-6 right-0 bg-blue-600 p-2 rounded-2xl border-4 border-white text-white shadow-lg">
              <Settings size={16} />
            </div>
          </div>
          <h1 className="text-3xl font-black mb-1">{user?.email?.split('@')[0]}</h1>
          <p className="text-gray-400 font-medium">{user?.email}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-10">
          <StatCard label="Rides" value="12" />
          <StatCard label="Rating" value="4.9" />
          <StatCard label="Points" value="450" />
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-3 mb-10">
        {menuItems.map((item, index) => (
          <button 
            key={index}
            className="w-full flex items-center justify-between p-5 bg-white rounded-3xl hover:bg-gray-50 transition-colors shadow-sm border border-gray-50"
          >
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-2xl ${item.bgColor} ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="font-bold text-gray-800">{item.label}</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        ))}
        
        <button 
          onClick={() => signOut()}
          className="w-full flex items-center space-x-4 p-5 bg-red-50 rounded-3xl hover:bg-red-100 transition-colors group"
        >
          <div className="p-3 rounded-2xl bg-white text-red-500 shadow-sm group-hover:scale-110 transition-transform">
            <LogOut size={20} />
          </div>
          <span className="font-bold text-red-600">Sign Out</span>
        </button>
      </div>

      {/* History Section */}
      <BookingHistory />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-4 bg-gray-50 rounded-[2rem] border border-gray-100">
      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-black text-gray-800">{value}</p>
    </div>
  );
}
