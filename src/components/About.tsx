import { User, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 rounded-full z-0"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gray-100 rounded-full z-0"></div>
            <img
              src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="About AR Motors"
              className="relative z-10 rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
          
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 uppercase font-display">About <span className="text-red-600">AR. MOTORS</span></h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Welcome to AR. MOTORS, your trusted destination for quality used two-wheelers in Kolkata. 
              We specialize in offering a wide range of bikes and scooties that are thoroughly inspected 
              to ensure reliability and performance.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Whether you are looking for a fuel-efficient scooter for your daily commute or a powerful 
              bike for weekend rides, we have something for everyone. Our transparent pricing and 
              customer-first approach make us the preferred choice for second-hand vehicles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Verified Documents</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Quality Tested Vehicles</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Best Market Prices</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700 font-medium">Instant Transfer Assistance</span>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 font-display uppercase">Meet the Team</h3>
              <div className="flex items-center gap-4">
                <div className="bg-red-100 p-3 rounded-full text-red-600">
                  <User size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Rohan / Rohit</p>
                  <p className="text-sm text-gray-500">Owners & Sales Managers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
