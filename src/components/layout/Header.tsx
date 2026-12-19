import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../ui/Logo';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-brand-gold">
      {/* Top Bar */}
      <div className="bg-gray-50 text-brand-navy border-b border-gray-200 py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm font-medium">
          <div className="flex items-center space-x-6">
            <a href="mailto:londongcltd@gmail.com" className="flex items-center hover:text-brand-red transition-colors">
              <Mail className="w-4 h-4 mr-2 text-brand-gold" /> londongcltd@gmail.com
            </a>
            <div className="flex items-center text-gray-600">
              <span className="font-semibold text-brand-navy mr-2">Serving:</span> Greater London Area
            </div>
          </div>
          <div className="flex items-center space-x-5">
            <a href="tel:07539068397" className="flex items-center font-bold text-brand-red hover:text-brand-navy transition-colors">
              <Phone className="w-4 h-4 mr-2 text-brand-gold" /> 075390 68397
            </a>
            <span className="text-gray-300">|</span>
            <a href="tel:07448168265" className="flex items-center font-bold text-brand-red hover:text-brand-navy transition-colors">
              <Phone className="w-4 h-4 mr-2 text-brand-gold" /> 07448 168265
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex justify-between items-center relative z-20">
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-semibold text-sm uppercase tracking-wide transition-colors relative group ${
                  isActive(link.path) ? 'text-brand-red' : 'text-brand-navy hover:text-brand-red'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-gold transition-all duration-300 ${
                  isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="bg-brand-red hover:bg-brand-navy text-white px-6 py-2.5 rounded-md font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 border border-brand-red hover:border-brand-gold"
            >
              Get Free Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-brand-navy focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm z-10 md:hidden top-[72px]"
              onClick={() => setIsOpen(false)}
            />

            {/* Sliding Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-[72px] right-0 h-[calc(100vh-72px)] w-[85%] max-w-sm bg-white shadow-2xl z-20 md:hidden flex flex-col border-l-4 border-brand-gold"
            >
              <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col space-y-2">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center justify-between text-xl font-bold py-4 border-b border-gray-100 ${
                        isActive(link.path) ? 'text-brand-red' : 'text-brand-navy'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                      <ChevronRight className={`w-5 h-5 ${isActive(link.path) ? 'text-brand-gold' : 'text-gray-300'}`} />
                    </Link>
                  </motion.div>
                ))}

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-8 flex flex-col space-y-4 mt-auto"
                >
                  <a href="tel:07539068397" className="flex items-center justify-center bg-gray-100 text-brand-navy py-4 rounded-lg font-bold border border-gray-200">
                    <Phone className="w-5 h-5 mr-3 text-brand-gold" /> Call 075390 68397
                  </a>
                  <Link 
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center bg-brand-red text-white py-4 rounded-lg font-bold shadow-lg shadow-brand-red/20 border border-brand-red"
                  >
                    Get Free Quote
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}