import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] md:min-h-screen w-full flex items-center justify-center px-4 py-12 sm:p-6">
      <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight mb-6 md:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            aria-label="Alexandre Repetto"
          >
            {"ALEXANDRE".split("").map((char, i) => (
              <motion.span
                key={`first-${i}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
            <br />
            {"REPETTO".split("").map((char, i) => (
              <motion.span
                key={`last-${i}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (i + 9) * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.div 
            className="w-full max-w-2xl mb-8 md:mb-12 px-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-light leading-relaxed">
              Product designer crafting meaningful digital experiences 
              that connect brands with their users.
            </p>
          </motion.div>
          
          <motion.div 
            className="w-full flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-8 md:mt-10 px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.button 
              onClick={() => document.getElementById('work')?.scrollIntoView({
                behavior: 'smooth'
              })} 
              className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 border border-foreground hover:bg-foreground hover:text-background transition-all duration-300 rounded text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Work
            </motion.button>
            <motion.button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({
                behavior: 'smooth'
              })} 
              className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;