import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-0">
      {/* Header */}
      <div className="bg-brand-navy text-white py-20">
        <div className="container mx-auto px-4 text-center">
           <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Contact <span className="text-brand-gold">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Get in touch today for a free quote or to discuss your upcoming project. Our team is ready to help.
          </motion.p>
        </div>
      </div>

      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Contact Information */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full lg:w-1/3"
            >
              <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6">Contact Details</h2>
              
              <div className="space-y-6">
                <a href="tel:07539068397" className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-red mr-4 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Primary Phone</h3>
                    <p className="text-lg text-gray-700 font-semibold">075390 68397</p>
                    <span className="text-sm text-brand-red font-medium">Tap to call</span>
                  </div>
                </a>

                <a href="tel:07448168265" className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-red mr-4 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Secondary Phone</h3>
                    <p className="text-lg text-gray-700 font-semibold">07448 168265</p>
                    <span className="text-sm text-brand-red font-medium">Tap to call</span>
                  </div>
                </a>

                <a href="https://wa.me/447539068397" target="_blank" rel="noreferrer" className="flex items-start p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group border border-green-100">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-green-600 mr-4 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">WhatsApp</h3>
                    <p className="text-gray-700">Message us directly</p>
                    <span className="text-sm text-green-600 font-medium">Tap to chat</span>
                  </div>
                </a>

                <a href="mailto:londongcltd@gmail.com" className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-red mr-4 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Email Us</h3>
                    <p className="text-gray-700 break-all">londongcltd@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-red mr-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy mb-1">Service Area</h3>
                    <p className="text-gray-700">Greater London & Surrounding Areas</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full lg:w-2/3"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6">Request a Free Quote</h2>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all" placeholder="John Doe" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all" placeholder="07123 456789" required />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Service Required</label>
                      <select className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all bg-white">
                        <option>uPVC Windows & Doors</option>
                        <option>Aluminium / Bi-Folds</option>
                        <option>Double Glazing Repair</option>
                        <option>House Extensions</option>
                        <option>Bathrooms & Tiling</option>
                        <option>Plastering & Rendering</option>
                        <option>Other Building Work</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Details *</label>
                    <textarea rows={5} className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-brand-red focus:border-transparent outline-none transition-all resize-none" placeholder="Please describe what you need help with..." required></textarea>
                  </div>

                  <button type="submit" className="w-full md:w-auto flex items-center justify-center bg-brand-navy hover:bg-brand-red text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-md">
                    <Send className="w-5 h-5 mr-2" /> Send Request
                  </button>
                  <p className="text-sm text-gray-500 mt-4">
                    * By submitting this form, you agree to us contacting you regarding your quote. Your details will not be shared with third parties.
                  </p>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}