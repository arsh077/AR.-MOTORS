import { inventory } from '../data/inventory';
import { MessageCircle, Gauge, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function Inventory() {
  return (
    <section id="inventory" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 uppercase font-display">Our Latest <span className="text-red-600">Inventory</span></h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our collection of quality used bikes and scooties. All vehicles are inspected and ready for the road.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inventory.map((bike, index) => (
            <motion.div
              key={bike.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                  {bike.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-display">{bike.name}</h3>
                
                <div className="flex items-center gap-4 text-gray-600 mb-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} className="text-red-500" />
                    <span>{bike.year}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge size={16} className="text-red-500" />
                    <span>{bike.km}</span>
                  </div>
                </div>

                <a
                  href={bike.whatsappLink || "https://wa.me/916289176023"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold transition-colors uppercase tracking-wide"
                >
                  <MessageCircle size={20} />
                  Inquire on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/c/110750261624874"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors uppercase"
          >
            View Full Catalog on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
