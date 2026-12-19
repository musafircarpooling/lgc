import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSrc from '../../assets/logo-transparent.png';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 400);
          return 100;
        }
        return prev + 4;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
        >
          {/* Logo with glass shine sweep */}
          <div className="relative overflow-hidden rounded-2xl mb-10 px-8 py-4">
            {/* Shine sweep overlay */}
            <motion.div
              initial={{ x: '-150%' }}
              animate={{ x: '250%' }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
              className="absolute inset-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-brand-sky-dark/20 to-transparent skew-x-[-20deg] pointer-events-none"
            />

            <motion.img
              src={logoSrc}
              alt="London Glazing & Construction Ltd"
              className="h-28 md:h-40 w-auto object-contain relative z-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>

          {/* Progress bar */}
          <div className="w-64 max-w-[80vw]">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-navy via-brand-red to-brand-gold rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-center text-brand-navy/80 text-sm font-bold tracking-wide">
              Loading… {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
