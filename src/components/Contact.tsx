import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-bold mb-2 uppercase font-display">Visit <span className="text-red-600">Us</span></h2>
            <p className="text-gray-400 mb-10 text-lg">
              Come visit our showroom to test drive your next bike. We are conveniently located near Royal City.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 p-3 rounded-lg text-red-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-display">Location</h3>
                  <p className="text-gray-300 leading-relaxed">
                    10/2 Kabitirtha Sarani (Watgung Street)<br />
                    Khidirpur, Near Royal City<br />
                    Kolkata, West Bengal 700023
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/AY8XJAiB88ScqAhSA" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-red-500 mt-2 hover:text-red-400 font-medium"
                  >
                    <Navigation size={16} />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 p-3 rounded-lg text-red-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-display">Call Us</h3>
                  <p className="text-gray-300 mb-2">For inquiries and appointments:</p>
                  <div className="flex flex-col gap-2">
                    <a href="tel:6289176023" className="text-xl font-bold hover:text-red-500 transition-colors">
                      +91 62891 76023
                    </a>
                    <a href="tel:9903522336" className="text-xl font-bold hover:text-red-500 transition-colors">
                      +91 99035 22336
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 p-3 rounded-lg text-red-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-display">Opening Hours</h3>
                  <p className="text-gray-300">
                    Monday - Sunday: 10:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.664687926462!2d88.3246753!3d22.5480045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02775a6a6a6a6b%3A0x6a6a6a6a6a6a6a6a!2s10%2F2%2C%20Kabitirtha%20Sarani%2C%20Watgunge%2C%20Watganj%2C%20Kolkata%2C%20West%20Bengal%20700023!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="AR Motors Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
