import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, Car, Droplets, ArrowRight, Shield, Clock, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-6">
              <Zap size={16} />
              <span>THE FUTURE OF BOOKING</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-8">
              Move Anything, <span className="text-blue-600">Anytime</span>, Anywhere.
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-lg">
              Sadhan is India's most intelligent multi-service booking platform. Book Cars, Trucks, and Water Tankers in just 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/login" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center space-x-2">
                <span>Start Booking Now</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl hover:bg-gray-50 transition-all border border-gray-200 flex items-center justify-center">
                See How It Works
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-600 rounded-[4rem] rotate-6 opacity-5 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1000" 
              alt="Logistics" 
              className="relative rounded-[3rem] shadow-2xl z-10"
            />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">One platform for all your logistics and utility needs. Dynamic pricing, real-time tracking.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Car size={40} className="text-blue-600" />}
              title="Car Booking"
              description="Reliable city commutes with verified drivers. Perfect for daily travel."
            />
            <ServiceCard 
              icon={<Truck size={40} className="text-orange-600" />}
              title="Truck Logistics"
              description="Move your cargo across the city with multi-capacity truck options."
            />
            <ServiceCard 
              icon={<Droplets size={40} className="text-cyan-600" />}
              title="Water Tanker"
              description="Get fresh water delivered to your doorstep. Schedule in advance."
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-12">Why Choose Sadhan?</h2>
            <div className="space-y-8">
              <FeatureItem 
                icon={<Shield className="text-blue-600" />}
                title="Verified Providers"
                description="All our drivers and vendors undergo a rigorous verification process."
              />
              <FeatureItem 
                icon={<Clock className="text-blue-600" />}
                title="Real-time Tracking"
                description="Monitor your service live from pickup to drop-off on a real-time map."
              />
              <FeatureItem 
                icon={<Zap className="text-blue-600" />}
                title="Instant Pricing"
                description="No hidden charges. Get transparent, dynamic pricing instantly."
              />
            </div>
          </div>
          <div className="bg-blue-600 rounded-[3rem] p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">Experience the best utility service in India.</h3>
            <p className="text-blue-100 mb-10 text-lg">Join thousands of users who trust Sadhan for their daily logistics needs.</p>
            <Link to="/login" className="inline-block px-10 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-xl hover:scale-105 transition-transform">
              Join Sadhan Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: any) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
      <div className="mb-8 p-4 bg-gray-50 rounded-2xl w-fit group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed mb-6">{description}</p>
      <Link to="/login" className="flex items-center space-x-2 text-blue-600 font-bold group-hover:space-x-4 transition-all">
        <span>Book Now</span>
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}

function FeatureItem({ icon, title, description }: any) {
  return (
    <div className="flex space-x-6">
      <div className="flex-shrink-0 w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold mb-2">{title}</h4>
        <p className="text-gray-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
