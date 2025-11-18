// src/components/GlobalIntro.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GradientText from './GradientText';
import './css/GlobalIntro.css';
import logo from '../assets/images/logo.png';
const coreValues = [
  {
    id: '1',
    title: 'Sustainable',
    icon: '🌱',
    description: 'Sustainable Protection for Every Generation'
  },
  {
    id: '2',
    title: 'Trustworthy',
    icon: '🤝',
    description: 'Trust That Stands the Test of Time'
  },
  {
    id: '3',
    title: 'Affordable',
    icon: '💰',
    description: 'Affordable Security, Uncompromised Care'
  },
  {
    id: '4',
    title: 'Reliable',
    icon: '⚙️',
    description: 'Reliable When It Matters Most'
  },
  {
    id: '5',
    title: 'Star Micro Insurance',
    icon: '⭐',
    description: 'Shining a Light on Inclusive Insurance Solutions'
  }
];

const GlobalIntro = ({ onCompleted }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= coreValues.length - 1) {
          clearInterval(timer);
          setTimeout(onCompleted, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [onCompleted]);

  const current = coreValues[currentIndex];
  const isLastItem = currentIndex === coreValues.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        key={currentIndex}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="global-intro fixed w-100 h-100 top-0 start-0 z-index-10000 overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #000 0%, #D4AF37 50%, #000000ff 100%)',
        }}
      >
        {/* CENTERED WITH BOOTSTRAP — NO PADDING */}
        <div className="h-100 d-flex align-items-center justify-content-center">
          {isLastItem ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center px-3"
            >
              <div className="d-flex justify-content-center mb-4">
                <div 
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "64px",
                    height: "64px",
                    background: 'linear-gradient(135deg, #D4AF37 0%, #958d60ff 100%)',
                    boxShadow: '0 4px 12px rgba(212, 175, 55, 0.4)'
                  }}
                >
                  <img src={logo} alt="logo" />
                </div>
              </div>
              
              <h1 className="display-5 fw-bold mb-2">
                <GradientText 
                  colors={['#D4AF37', '#FFD700']}
                  animationSpeed={5}
                >
                  Star Micro Insurance
                </GradientText>
              </h1>
              
              <p className="text-gray-200 fs-5 max-w-md mx-auto">
                Shining a Light on Inclusive Insurance Solutions
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-2xl px-3"
            >
              <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                <span className="text-white-75 fs-3 fw-medium">We are</span>
                <span className="fs-2">{current.icon}</span>
                
                <GradientText 
                  colors={['#D4AF37', '#FFD700']}
                  animationSpeed={8}
                  className="fs-3 fw-bold"
                >
                  {current.title}
                </GradientText>
              </div>

              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white-75 fs-5 max-w-xl mx-auto"
              >
                {current.description}
              </motion.p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GlobalIntro;