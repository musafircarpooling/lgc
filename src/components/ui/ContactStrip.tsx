import { Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContactStrip() {
  return (
    <section className="bg-brand-navy py-12 border-b-[4px] border-brand-red">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">Ready to start your project?</h2>
            <p className="text-brand-sky text-lg">Get in touch for a free, no-obligation quote today.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <a 
              href="tel:07539068397" 
              className="w-full sm:w-auto flex items-center justify-center bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5 mr-3" />
              Call 075390 68397
            </a>
            <Link 
              to="/contact" 
              className="w-full sm:w-auto flex items-center justify-center bg-white hover:bg-gray-100 text-brand-navy px-8 py-4 rounded-md font-bold text-lg transition-colors shadow-lg group"
            >
              <Mail className="w-5 h-5 mr-3 text-brand-red" />
              Contact Us
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}