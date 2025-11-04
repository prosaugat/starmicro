// src/components/ProductCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaTruck, FaLock, FaShieldAlt } from 'react-icons/fa';


const iconMap = {
  car: <FaCar className="product-card__icon" />,
  truck: <FaTruck className="product-card__icon" />,
  lock: <FaLock className="product-card__icon" />,
  shield: <FaShieldAlt className="product-card__icon" />,
};

const ProductCard = ({ title, icon, description, className = "" }) => {
 
  return (
    <motion.div
      className={`product-card p-4 rounded-3 ${className}`}
      whileHover={{ 
        y: -8,
        boxShadow: '0 10px 20px rgba(230, 166, 0, 0.2)',
        transition: { duration: 0.3 }
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-3">{iconMap[icon] || <span className="product-card__icon">📄</span>}</div>
      <h3 className="h5 fw-bold mb-2 product-card__title">
        {title}
      </h3>
      <p className="mb-0 product-card__description">
        {description}
      </p>
    </motion.div>
  );
};

export default ProductCard;