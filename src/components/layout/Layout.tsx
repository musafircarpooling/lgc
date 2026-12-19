import { ReactNode } from 'react';
import { Phone } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from '../ui/WhatsAppFloat';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      
      {/* Floating WhatsApp Icon */}
      <WhatsAppFloat />

      {/* Sticky Mobile Call Button */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 p-3 bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a 
          href="tel:07539068397" 
          className="flex items-center justify-center w-full bg-brand-red text-white py-3.5 rounded-lg font-bold text-lg shadow-lg active:transform active:scale-95 transition-all"
        >
          <Phone className="w-5 h-5 mr-2 animate-pulse" />
          Call Now for Free Quote
        </a>
      </div>
      {/* Spacer for sticky mobile button */}
      <div className="h-20 md:hidden block" />
    </div>
  );
}
