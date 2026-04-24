import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl font-black text-gray-900 mb-8">Get in Touch</h1>
          <p className="text-xl text-gray-500 mb-12 leading-relaxed">
            Have questions about our services or want to partner with us? Our team is here to help.
          </p>

          <div className="space-y-8">
            <ContactInfo icon={<Phone size={24} />} title="Call Us" detail="+91 1800-SADHAN-00" />
            <ContactInfo icon={<Mail size={24} />} title="Email Us" detail="support@sadhan.com" />
            <ContactInfo icon={<MapPin size={24} />} title="Headquarters" detail="Cyber City, Gurugram, India" />
          </div>
        </div>

        <div className="bg-gray-50 p-10 md:p-16 rounded-[3rem]">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Send a Message</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="First Name" placeholder="John" />
              <Input label="Last Name" placeholder="Doe" />
            </div>
            <Input label="Email" placeholder="john@example.com" />
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
              <textarea 
                className="w-full bg-white border border-gray-200 rounded-2xl p-4 min-h-[150px] focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center space-x-2">
              <span>Send Message</span>
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function ContactInfo({ icon, title, detail }: any) {
  return (
    <div className="flex items-center space-x-6">
      <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">{title}</h4>
        <p className="text-xl font-bold text-gray-900">{detail}</p>
      </div>
    </div>
  );
}

function Input({ label, placeholder }: any) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-2">{label}</label>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all"
      />
    </div>
  );
}
