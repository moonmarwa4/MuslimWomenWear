import { Globe, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-pink-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Shipping Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Shipping Info</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Delivery Time</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Track Your Order</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Services</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Payment Methods</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">About Us</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">About MODESTA</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-sm text-warm-gray hover:text-pink-600 transition-colors">Our Story</a></li>
            </ul>
          </div>

          {/* Customer Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4">Customer Services</h4>
            <p className="text-sm text-warm-gray mb-4">support@modesta.com</p>
            <h5 className="text-xs font-semibold text-gray-900 mb-3">Follow us</h5>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Website">
                <Globe size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Email">
                <Mail size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Message">
                <MessageCircle size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="mt-12 pt-8 border-t border-pink-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-warm-gray mr-2">We accept</span>
              <div className="flex gap-2">
                {['Visa', 'MC', 'PayPal', 'Apple'].map((method) => (
                  <div
                    key={method}
                    className="px-2.5 py-1 border border-gray-200 rounded text-[10px] font-semibold text-gray-600 bg-gray-50"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-warm-gray">
              &copy; {new Date().getFullYear()} MODESTA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
