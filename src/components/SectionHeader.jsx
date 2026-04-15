import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332] mb-4">
        {title}
        <div className="w-24 h-1 bg-[#d4a574] mx-auto mt-4"></div>
      </h2>
      {subtitle && (
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;