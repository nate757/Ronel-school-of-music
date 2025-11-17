import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ children, to, variant = 'primary', className = '', onClick }) => {
  const baseStyles = 'px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block text-center';
  
  const variants = {
    primary: 'bg-gold-500 hover:bg-gold-600 text-gray-900',
    secondary: 'bg-transparent border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-gray-900',
    dark: 'bg-gray-800 hover:bg-gray-700 text-white',
  };

  const buttonContent = (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (to) {
    return <Link to={to}>{buttonContent}</Link>;
  }

  return (
    <button onClick={onClick} className="inline-block">
      {buttonContent}
    </button>
  );
};

export default Button;
