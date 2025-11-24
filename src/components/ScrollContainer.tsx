import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ScrollContainerProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export const ScrollContainer = ({ children, id, className = '' }: ScrollContainerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1.02]);

  return (
    <motion.section
      id={id}
      ref={containerRef}
      style={{ opacity, scale }}
      className={`relative flex items-center py-16 px-6 overflow-hidden ${!className.includes('h-[') && !className.includes('h-') ? 'min-h-[300px]' : ''} ${className}`}
    >
      <motion.div 
        className="w-full h-full"
        style={{ y }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
};