import { motion } from 'framer-motion';
import { Users, Award, Shield } from 'lucide-react';
import ContactStrip from '../components/ui/ContactStrip';

export default function About() {
  return (
    <div className="pt-0">
      {/* Header */}
      <div className="bg-brand-navy text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
           <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            About <span className="text-brand-gold">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto"
          >
            London Glazing & Construction Ltd is your trusted partner for high-quality property improvements across Greater London.
          </motion.p>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-3xl font-heading font-bold text-brand-navy mb-4">Quality Work & Reliable Service</h2>
              <div className="w-16 h-1 bg-brand-red mb-6" />
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  At London Glazing & Construction Ltd, we take immense pride in transforming homes and businesses with our premium glazing and construction services. With over 15 years of industry experience, we have built a reputation for excellence, reliability, and unparalleled craftsmanship.
                </p>
                <p>
                  Whether you need a simple double glazing repair, a complete set of energy-efficient uPVC windows, or a full house extension, our team of fully qualified tradesmen handles every project with the utmost care and professionalism.
                </p>
                <p>
                  Our ethos is simple: 100% customer satisfaction. We don't just build and install; we listen to your needs, provide expert advice, and deliver results that exceed expectations, on time and within budget.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 grid grid-cols-2 gap-4"
            >
              <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600" alt="Work 1" className="rounded-lg shadow-md w-full h-48 object-cover" />
              <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600" alt="Work 2" className="rounded-lg shadow-md w-full h-48 object-cover mt-8" />
              <img src="https://images.unsplash.com/photo-1604709177227-3977c2756461?auto=format&fit=crop&q=80&w=600" alt="Work 3" className="rounded-lg shadow-md w-full h-48 object-cover" />
              <img src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=600" alt="Work 4" className="rounded-lg shadow-md w-full h-48 object-cover mt-8" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-brand-navy mb-4">Why Choose Us</h2>
            <div className="w-24 h-1.5 bg-brand-red mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Expert Team', desc: 'Our installers and builders are fully trained, insured, and experienced in handling complex projects.' },
              { icon: Shield, title: 'Guaranteed Quality', desc: 'We supply only the highest quality materials and offer comprehensive guarantees on our workmanship.' },
              { icon: Award, title: 'Competitive Pricing', desc: 'We provide transparent, free, no-obligation quotes with no hidden fees or pushy sales tactics.' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-brand-sky/30 rounded-full flex items-center justify-center text-brand-navy mx-auto mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />
    </div>
  );
}