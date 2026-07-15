import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionContainerProps {
  children: ReactNode;
  id: string;
  className?: string;
}

export default function SectionContainer({ children, id, className = "" }: SectionContainerProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      transition={{
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // Custom elegant ease-out cubic-bezier
      }}
      className={`min-h-screen w-full flex flex-col justify-center items-center py-20 px-6 relative z-10 ${className}`}
    >
      {children}
    </motion.section>
  );
}
