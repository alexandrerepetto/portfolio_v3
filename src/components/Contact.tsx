import { motion } from 'framer-motion';

export const Contact = () => {
  return (
    <section id="contact" className="relative flex items-center justify-center h-[300px] max-h-[300px] overflow-hidden">
      <div className="w-full">
        <section className="px-6 w-full">
          <div className="container max-w-4xl text-center mx-auto">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-light mb-6">Let's Work Together</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Ready to bring your vision to life? I'd love to hear about your project
                and explore how we can create something amazing together.
              </p>
              <div className="space-y-6">
                <a 
                  href="mailto:alexandrerepetto93@gmail.com"
                  className="inline-block text-lg md:text-2xl lg:text-3xl font-light hover:text-muted-foreground transition-colors duration-300 text-center"
                >
                  alexandrerepetto93@gmail.com
                </a>
                <div className="flex justify-center space-x-8">
                  <a 
                    href="https://www.linkedin.com/in/alexandre-repetto/" 
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </section>
  );
};