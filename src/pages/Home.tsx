import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Wrench, Home as HomeIcon, CheckCircle, ChevronRight } from 'lucide-react';
import CountUp from 'react-countup';
import ContactStrip from '../components/ui/ContactStrip';
import { galleryItems } from '../data/gallery';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Home() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern home exterior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/70 to-transparent"></div>
        </motion.div>

        <div className="container mx-auto px-4 z-10">
          <div className="max-w-2xl text-white">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
            >
              <motion.div variants={fadeIn} className="inline-block bg-brand-red text-white font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider">
                London's Premier Glazing Experts
              </motion.div>
              
              <h1 className="text-4xl md:text-6xl font-heading font-extrabold mb-6 leading-tight drop-shadow-md text-white">
                Quality Work | Reliable Service | <span className="text-brand-gold">Customer Satisfaction</span>
              </h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
                Expert installation of uPVC windows, doors, double glazing repairs, and comprehensive building work across Greater London.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <a href="tel:07539068397" className="bg-brand-red hover:bg-red-700 border-2 border-brand-red text-white px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg hover:shadow-brand-red/40">
                  Call Now: 075390 68397
                </a>
                <Link to="/contact" className="bg-transparent hover:bg-brand-gold border-2 border-brand-gold text-brand-gold hover:text-brand-navy px-8 py-4 rounded-md font-bold text-lg text-center transition-all shadow-lg">
                  Get Free Quote
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">What We Do</h2>
            <div className="w-24 h-1.5 bg-brand-red mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Supply & Install */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors z-10"></div>
                <img src={galleryItems[0].src} alt="uPVC Windows" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-brand-sky/30 rounded-lg flex items-center justify-center text-brand-navy mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">Supply & Install</h3>
                <ul className="space-y-2 mb-6 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> uPVC Windows & Doors</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Aluminium Windows & Doors</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Bi-Fold Doors</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Composite Doors</li>
                </ul>
                <Link to="/services" className="text-brand-red font-bold flex items-center hover:text-red-800">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>

            {/* Repairs */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 overflow-hidden">
                <img src={galleryItems[8].src} alt="Window Repairs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-brand-sky/30 rounded-lg flex items-center justify-center text-brand-navy mb-6">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">All Kind of Repairs</h3>
                <ul className="space-y-2 mb-6 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Windows & Doors Repair</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Locks, Hinges & Handles</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Misted Units Replacement</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> General Maintenance</li>
                </ul>
                <Link to="/services" className="text-brand-red font-bold flex items-center hover:text-red-800">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>

            {/* Building Work */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="h-48 overflow-hidden">
                <img src={galleryItems[9].src} alt="House Extensions" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-brand-sky/30 rounded-lg flex items-center justify-center text-brand-navy mb-6">
                  <HomeIcon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">Building Work</h3>
                <ul className="space-y-2 mb-6 text-gray-600">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> House Extensions & New Build</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Skim Plaster & K Render</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> Bathrooms & Tiling</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-brand-red mr-2" /> And Much More</li>
                </ul>
                <Link to="/services" className="text-brand-red font-bold flex items-center hover:text-red-800">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-navy text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Years Experience', value: 15, suffix: '+' },
              { label: 'Projects Completed', value: 850, suffix: '+' },
              { label: 'Happy Customers', value: 100, suffix: '%' },
              { label: 'Service Coverage', value: 1, suffix: ' London' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold mb-2 drop-shadow-sm">
                  {typeof stat.value === 'number' && stat.suffix !== ' London' ? (
                    <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                  ) : stat.value}
                  {stat.suffix}
                </div>
                <div className="text-sm md:text-base font-semibold uppercase tracking-wider text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">Our Recent Work</h2>
              <div className="w-24 h-1.5 bg-brand-red rounded-full"></div>
            </motion.div>
            <Link to="/gallery" className="hidden md:flex items-center text-brand-navy font-bold hover:text-brand-red transition-colors">
              View Full Gallery <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryItems.slice(0, 8).map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer"
              >
                <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  <span className="text-sm font-semibold text-brand-sky mb-1">{item.category}</span>
                  <h4 className="font-heading font-bold truncate">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/gallery" className="inline-flex items-center justify-center bg-brand-navy text-white px-8 py-3 rounded-md font-bold w-full">
              View Full Gallery <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}