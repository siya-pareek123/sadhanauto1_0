import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/authStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Car, Droplets, CheckCircle2, ChevronRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProviderOnboarding() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    serviceType: '',
    vehicleNumber: '',
    capacity: '',
  });

  const handleComplete = async () => {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase.from('provider_profiles').insert([{
      id: user.id,
      full_name: formData.fullName,
      phone: formData.phone,
      service_type: formData.serviceType,
      vehicle_number: formData.vehicleNumber,
      capacity: formData.capacity,
    }]);

    if (!error) setStep(4);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20 px-6">
      <div className="max-w-xl mx-auto">
        {/* Progress Bar */}
        {step < 4 && (
          <div className="flex space-x-2 mb-12">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                  step >= s ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/5"
            >
              <h2 className="text-3xl font-black text-gray-900 mb-2">Partner with Sadhan</h2>
              <p className="text-gray-500 mb-8 font-medium">Tell us a bit about yourself to get started.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.fullName || !formData.phone}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <span>Continue</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/5"
            >
              <button onClick={() => setStep(1)} className="flex items-center text-gray-400 font-bold mb-6 hover:text-gray-900 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Back
              </button>
              <h2 className="text-3xl font-black text-gray-900 mb-2">What do you drive?</h2>
              <p className="text-gray-500 mb-8 font-medium">Select the primary service you want to provide.</p>
              
              <div className="grid grid-cols-1 gap-4 mb-8">
                <ServiceOption 
                  icon={<Car size={24} />} 
                  title="Car" 
                  desc="Standard city travel" 
                  selected={formData.serviceType === 'car'}
                  onClick={() => setFormData({...formData, serviceType: 'car'})}
                />
                <ServiceOption 
                  icon={<Truck size={24} />} 
                  title="Truck" 
                  desc="Goods & logistics" 
                  selected={formData.serviceType === 'truck'}
                  onClick={() => setFormData({...formData, serviceType: 'truck'})}
                />
                <ServiceOption 
                  icon={<Droplets size={24} />} 
                  title="Water Tanker" 
                  desc="Utility water delivery" 
                  selected={formData.serviceType === 'water_tanker'}
                  onClick={() => setFormData({...formData, serviceType: 'water_tanker'})}
                />
              </div>

              <button 
                onClick={() => setStep(3)}
                disabled={!formData.serviceType}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>Continue</span>
                <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-900/5"
            >
              <button onClick={() => setStep(2)} className="flex items-center text-gray-400 font-bold mb-6 hover:text-gray-900 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Back
              </button>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Vehicle Details</h2>
              <p className="text-gray-500 mb-8 font-medium">Final step to verify your vehicle.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. DL 01 AB 1234"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all uppercase"
                    value={formData.vehicleNumber}
                    onChange={(e) => setFormData({...formData, vehicleNumber: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    {formData.serviceType === 'water_tanker' ? 'Tank Capacity (L)' : 'Max Load (kg)'}
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. 5000"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                    value={formData.capacity}
                    onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  />
                </div>
                <button 
                  onClick={handleComplete}
                  disabled={loading || !formData.vehicleNumber}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <span>{loading ? 'Processing...' : 'Complete Registration'}</span>
                  {!loading && <ChevronRight size={20} />}
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-12 rounded-[3rem] shadow-xl text-center"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4">You're all set!</h2>
              <p className="text-gray-500 mb-10 leading-relaxed font-medium">
                Welcome to the Sadhan family. Our team will verify your documents and you'll be able to start accepting bookings shortly.
              </p>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-black transition-all"
              >
                Go to Dashboard
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex items-center justify-center space-x-3 text-gray-400">
          <ShieldCheck size={18} />
          <span className="text-sm font-bold">Secure Partner Verification</span>
        </div>
      </div>
    </div>
  );
}

function ServiceOption({ icon, title, desc, selected, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center p-6 rounded-3xl border-2 transition-all text-left ${
        selected ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-gray-200 bg-white'
      }`}
    >
      <div className={`p-4 rounded-2xl mr-6 ${selected ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}>
        {icon}
      </div>
      <div>
        <h4 className="font-black text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500 font-medium">{desc}</p>
      </div>
    </button>
  );
}
