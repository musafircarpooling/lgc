import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ContactStrip from '../components/ui/ContactStrip';

const services = [
  {
    id: 'upvc-windows',
    title: 'uPVC & Aluminium Windows',
    description: 'We supply and install top-quality, energy-efficient uPVC and Aluminium windows. Our windows are designed to enhance your home\'s security, reduce noise, and lower energy bills.',
    features: ['A-Rated Energy Efficiency', 'High-Security Locking Systems', 'Various Styles (Casement, Sash, Tilt & Turn)', 'Sound Reduction', 'Low Maintenance'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'doors',
    title: 'Premium Doors (uPVC, Composite, Bi-Fold)',
    description: 'Make a lasting impression with our range of secure and stylish doors. From elegant composite front doors to space-saving bi-folds that seamlessly connect your indoor and outdoor spaces.',
    features: ['Composite Front Doors', 'uPVC Back Doors', 'Aluminium Bi-Fold Doors', 'French & Patio Doors', 'Multi-point Locking'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'repairs',
    title: 'Double Glazing & General Repairs',
    description: 'Don\'t replace when you can repair! Our expert technicians can fix a wide range of window and door issues, saving you money while restoring functionality and security.',
    features: ['Misted/Cloudy Glass Replacement', 'Broken Locks, Hinges & Handles', 'Drafty Windows Fixed', 'Door Alignment', 'Conservatory Repairs'],
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'building-work',
    title: 'Comprehensive Building Work',
    description: 'Beyond glazing, we offer full-scale building services. Whether you are expanding your living space with a new extension or renovating your interior, our skilled tradesmen deliver flawless results.',
    features: ['House Extensions & New Builds', 'Skim Plastering & K Render', 'Bathroom Fitting & Tiling', 'General Refurbishments', 'Project Management'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Services() {
  return (
    <div className="pt-0">
      {/* Header */}
      <div className="bg-brand-navy text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1503174971373-b1f69850bded?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center" />
        <div className="container mx-auto px-4 text-center relative z-10">
           <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Our <span className="text-brand-gold">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            Professional installation, expert repairs, and high-quality building work. We supply everything you need to transform your property.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row items-center gap-10 mb-24 last:mb-0 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-brand-red rounded-2xl transform translate-x-3 translate-y-3 opacity-20 group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="relative w-full h-[400px] object-cover rounded-2xl shadow-lg z-10"
                />
              </div>
              
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-heading font-bold text-brand-navy mb-4">{service.title}</h2>
                <div className="w-16 h-1 bg-brand-red mb-6" />
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <h3 className="text-xl font-heading font-semibold text-brand-navy mb-4">Key Features:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-brand-red mr-2 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contact" 
                  className="inline-flex items-center bg-brand-navy hover:bg-brand-red text-white px-6 py-3 rounded-md font-bold transition-colors"
                >
                  Get a Quote <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ContactStrip />
    </div>
  );
}