import { Facebook, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2 font-display uppercase tracking-wider">AR. MOTORS</h3>
            <p className="text-sm">Your trusted partner for used two-wheelers in Kolkata.</p>
          </div>
          
          <div className="flex gap-6">
            <a 
              href="https://www.facebook.com/profile.php?id=110750261624874" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Visit our Facebook page"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://www.instagram.com/ar.motors_/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Visit our Instagram page"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://wa.me/916289176023" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="Chat with us on WhatsApp"
            >
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-900 mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} AR. MOTORS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
