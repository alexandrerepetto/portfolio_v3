import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [{
  title: "Buddy App",
  category: "UX/UI Design",
  image: "/lovable-uploads/74fad75b-42b2-41cc-a2e2-e658ca284319.png",
  link: "/project/buddy-app"
}, {
  title: "BlinkPlanet Explorer",
  category: "Product Design",
  image: "/lovable-uploads/9a8dc1fb-1e13-4b46-a8ea-cc1229617aba.png",
  link: "/project/bpx"
}, {
  title: "Morgis Product Discovery & Strategy",
  category: "Product Strategy",
  image: "/lovable-uploads/19e7ddb6-369a-457c-9919-45770a0a36d5.png",
  link: "/project/morgis"
}];

const Work = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section id="work" className="py-16 px-[10px] sm:px-6">
      <div className="mx-auto w-full max-w-[1440px]">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-[48px] font-light mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
          >
            {"Work".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            A collection of projects that showcase my approach to design 
            and creative problem-solving.
          </motion.p>
        </motion.div>
        
        <div className="flex flex-col items-center w-full max-w-[1440px] mx-auto gap-2 sm:gap-4 md:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="w-full"
            >
              <Link to={project.link} className="block cursor-pointer relative group">
                <motion.div 
                  className="relative rounded-lg overflow-hidden w-full"
                  style={{
                    aspectRatio: '1.8/1',
                    maxHeight: '600px',
                    height: '100%',
                    width: '100%'
                  }}
                  whileHover={{ 
                    scale: 1.01,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 w-full h-full">
                    <motion.img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover"
                      style={{
                        maxHeight: '600px',
                        objectFit: 'cover'
                      }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    {/* Gradiente sobre a imagem - da esquerda para a direita */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2b2b2b] via-[#2b2b2b88] to-transparent opacity-50" />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 sm:px-6 sm:pb-6 md:px-8 md:pb-8 lg:px-12 lg:pb-12">
                    <div className="w-full max-w-[1440px] mx-auto text-left">
                      <motion.div 
                        className="text-[10px] sm:text-sm md:text-base text-white/80 mb-1 sm:mb-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        {project.category}
                      </motion.div>
                      <motion.h3 
                        className="text-[20px] sm:text-[32px] md:text-[40px] lg:text-[56px] font-medium text-white"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{ lineHeight: 1.2 }}
                      >
                        {project.title}
                      </motion.h3>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;