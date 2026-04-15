import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-block';
  
  const variants = {
    primary: 'bg-[#d4a574] text-[#1a2332] hover:bg-[#c29669] shadow-lg hover:shadow-xl',
    secondary: 'bg-[#4a7c7e] text-white hover:bg-[#3d6668] shadow-lg hover:shadow-xl',
    outline: 'border-2 border-[#d4a574] text-[#d4a574] hover:bg-[#d4a574] hover:text-[#1a2332]'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;