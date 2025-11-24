import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const services = [
  'UI/UX Design',
  'Product Strategy',
  'User Research',
  'Prototyping',
  'Design Systems',
  'Front-end Development'
] as const;

export const About = () => {
  return (
    <section 
      id="about" 
      className="w-full py-20 md:py-28 flex justify-center"
      aria-labelledby="about-heading"
    >
      <div className="w-full max-w-7xl px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Image on the left */}
          <div className="relative w-full h-full min-h-[400px] lg:min-h-[600px]">
            <div className="relative w-full h-full max-w-full">
              <img
                src="/about-img.png"
                alt="Alexandre Repetto, Product Designer"
                className="rounded-2xl w-full h-full object-cover object-center"
                width={600}
                height={600}
                loading="lazy"
              />
            </div>
          </div>

          {/* Content on the right */}
          <div className="space-y-10">
            <header>
              <h2 
                id="about-heading"
                className="text-4xl md:text-5xl font-bold text-foreground/90 mb-6"
              >
                About
              </h2>
              
              <div className="prose prose-lg text-muted-foreground max-w-none space-y-6">
                <p>
                  I'm a product designer with over 5 years of experience 
                  helping brands tell their stories through thoughtful design and 
                  strategic thinking.
                </p>
                <p>
                  My approach combines deep research, human-centered design principles, 
                  and cutting-edge technology to create experiences that not only look 
                  beautiful but also drive meaningful results.
                </p>
                <p>
                  When I'm not designing, you can find me exploring new cities, 
                  photographing landscapes, or experimenting with new creative technologies.
                </p>
              </div>
            </header>

            {/* Services & Expertise */}
            <section aria-labelledby="services-heading">
              <h3 
                id="services-heading"
                className="text-2xl font-semibold mb-6 text-foreground/90"
              >
                Services & Expertise
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => (
                  <li key={service} className="flex items-center space-x-3">
                    <span 
                      className="w-2 h-2 rounded-full bg-primary flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-foreground/90">{service}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="pt-4">
              <Link to="/about" className="block w-fit">
                <motion.button 
                  className="px-6 py-3 border border-foreground hover:bg-foreground hover:text-background transition-all duration-300 rounded text-base font-medium flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See more
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;