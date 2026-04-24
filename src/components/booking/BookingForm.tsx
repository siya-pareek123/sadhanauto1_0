import { useBookingStore, type ServiceType } from '@/store/bookingStore';
import { motion } from 'framer-motion';
import LocationInput from '@/components/map/LocationInput';
import Map from '@/components/map/Map';
import { useEffect } from 'react';
import { getDistanceMatrix } from '@/utils/mapUtils';
import { initializePayment } from '@/services/paymentService';
import { useAuthStore } from '@/store/authStore';
import { createBooking, startTrackingSimulation } from '@/services/trackingService';
import { useNavigate } from 'react-router-dom';

export default function BookingForm() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { 
    serviceType, setServiceType, 
    dynamicOptions, setDynamicOption,
    pickup, setPickup,
    drop, setDrop,
    pickupCoords, dropCoords,
    setDistanceAndDuration, price, distance,
    resetBooking
  } = useBookingStore();

  const handlePayment = async () => {
    if (!price || !user || !serviceType) return;

    await initializePayment({
      amount: price,
      email: user.email || '',
      contact: '', 
      onSuccess: async (response) => {
        try {
          const booking = await createBooking({
            user_id: user.id,
            service_type: serviceType,
            pickup_address: pickup,
            drop_address: drop,
            pickup_location: `POINT(${pickupCoords?.lng} ${pickupCoords?.lat})`,
            drop_location: `POINT(${dropCoords?.lng} ${dropCoords?.lat})`,
            total_price: price,
            status: 'pending',
            payment_status: 'paid',
            payment_id: response.razorpay_payment_id,
            dynamic_options: dynamicOptions,
          });

          navigate(`/tracking/${booking.id}`);
          startTrackingSimulation(booking.id);
          resetBooking();
        } catch (err) {
          console.error('Error creating booking:', err);
          alert('Payment success but booking creation failed. Please contact support.');
        }
      },
      onFailure: (error) => {
        console.error('Payment Failed:', error);
        alert('Payment failed. Please try again.');
      }
    });
  };

  useEffect(() => {
    if (pickupCoords && dropCoords) {
      getDistanceMatrix(pickupCoords, dropCoords).then(({ distance, duration }) => {
        setDistanceAndDuration(distance, duration);
      }).catch(err => console.error(err));
    }
  }, [pickupCoords, dropCoords, setDistanceAndDuration]);

  const services: { id: ServiceType; label: string; icon: string }[] = [
    { id: 'car', label: 'Car', icon: '🚗' },
    { id: 'truck', label: 'Truck', icon: '🚚' },
    { id: 'water_tanker', label: 'Water Tanker', icon: '🚛' },
  ];

  return (
    <div className="bg-white rounded-[2.5rem] p-4 md:p-8 w-full relative z-10">
      <h2 className="text-3xl font-black mb-8 text-gray-900">Where to?</h2>
      
      {/* Service Selection */}
      <div className="flex space-x-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setServiceType(service.id)}
            className={`flex-shrink-0 flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${
              serviceType === service.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-100 bg-gray-50'
            }`}
          >
            <span className="text-3xl mb-1">{service.icon}</span>
            <span className="text-sm font-semibold">{service.label}</span>
          </button>
        ))}
      </div>

      {/* Dynamic Fields based on Service */}
      {serviceType && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          {serviceType === 'truck' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Truck Capacity</label>
              <select
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={dynamicOptions.capacity || ''}
                onChange={(e) => setDynamicOption('capacity', e.target.value)}
              >
                <option value="">Select Capacity</option>
                <option value="1_ton">1 Ton</option>
                <option value="5_ton">5 Ton</option>
                <option value="10_ton">10 Ton</option>
              </select>
            </div>
          )}

          {serviceType === 'water_tanker' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Volume (Litres)</label>
              <input
                type="number"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. 5000"
                value={dynamicOptions.volume || ''}
                onChange={(e) => setDynamicOption('volume', e.target.value)}
              />
            </div>
          )}

          {/* Location Selection */}
          <div className="space-y-3">
            <LocationInput
              placeholder="Pickup Location"
              onLocationSelect={setPickup}
              value={pickup}
              className="w-full p-4 bg-gray-100 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500"
            />
            <LocationInput
              placeholder="Drop Location"
              onLocationSelect={setDrop}
              value={drop}
              className="w-full p-4 bg-gray-100 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Map Preview */}
          {(pickupCoords || dropCoords) && (
            <div className="h-48 w-full mt-4 rounded-xl overflow-hidden border border-gray-200">
              <Map />
            </div>
          )}

          {/* Pricing Breakdown */}
          {price > 0 && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-gray-50 rounded-2xl border border-gray-100"
            >
              <div className="flex justify-between text-sm mb-2 text-gray-500">
                <span>Distance</span>
                <span>{distance.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="font-bold text-gray-900">Booking Fee</span>
                <span className="text-xl font-black text-blue-600">₹{price.toFixed(2)}</span>
              </div>
            </motion.div>
          )}

          <button 
            onClick={handlePayment}
            className="w-full py-4 bg-black text-white font-bold rounded-2xl mt-4 hover:bg-gray-800 transition-colors disabled:opacity-50" 
            disabled={price === 0}
          >
            {price > 0 ? 'Pay & Confirm' : 'Select Locations'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
