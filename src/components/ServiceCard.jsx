import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ image, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#d4a574]"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1a2332] mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button className="text-[#d4a574] font-semibold hover:underline transition-all">
          Learn More →
        </button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;