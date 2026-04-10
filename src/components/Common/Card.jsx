import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', padding = 'p-6', hover = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        bg-white rounded-2xl shadow-lg ${padding}
        ${hover ? 'transition-all duration-300 hover:shadow-xl' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;