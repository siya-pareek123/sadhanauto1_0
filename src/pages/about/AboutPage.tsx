export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black text-gray-900 mb-8">Moving India, One Service at a Time.</h1>
        <p className="text-xl text-gray-500 leading-relaxed mb-12">
          Founded in 2024, Sadhan was built with a simple mission: to make logistics and utility services as easy as ordering food. 
          We bridge the gap between service providers and those who need them through technology.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center mt-20">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000" 
          alt="Our Mission" 
          className="rounded-[3rem] shadow-2xl"
        />
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-gray-900">Our Core Values</h2>
          <div className="space-y-6">
            <ValueItem title="Transparency" description="Every rupee you pay is accounted for with clear breakdown." />
            <ValueItem title="Efficiency" description="Our algorithms ensure the closest provider reaches you in minutes." />
            <ValueItem title="Quality" description="Only the best-rated providers stay on the platform." />
          </div>
        </div>
      </div>
    </div>
  );
}

function ValueItem({ title, description }: any) {
  return (
    <div className="p-8 bg-gray-50 rounded-3xl">
      <h3 className="text-xl font-bold mb-2 text-blue-600">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}
