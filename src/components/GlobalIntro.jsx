// src/components/GlobalIntro.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from '../assets/images/logo.png';
import './css/GlobalIntro.css';
const coreValues = [
  {
    id: "1",
    title: "Sustainable",
    icon: "🌱",
    description: "Sustainable Protection for Every Generation",
  },
  {
    id: "2",
    title: "Trustworthy",
    icon: "🤝",
    description: "Trust That Stands the Test of Time",
  },
  {
    id: "3",
    title: "Affordable",
    icon: "💰",
    description: "Affordable Security, Uncompromised Care",
  },
  {
    id: "4",
    title: "Reliable",
    icon: "⚙️",
    description: "Reliable When It Matters Most",
  },
  {
    id: "5",
    title: "Star Micro Insurance",
    icon: "⭐",
    description: "Shining a Light on Inclusive Insurance Solutions",
  },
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
    }, 2250);

    return () => clearInterval(timer);
  }, [onCompleted]);

  const current = coreValues[currentIndex];
  const isLastItem = currentIndex === coreValues.length - 1;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          zIndex: 9999,
          background: "linear-gradient(90deg, #000 0%, #D4AF37 50%, #000 100%)",
          overflow: "hidden",
        }}
      >
        <div className="h-100 d-flex align-items-center justify-content-center">
          {isLastItem ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center px-3"
            >
              {/* Logo Box */}
              <div
                className="ms-3 px-2"
              >
                <img
                  src={logo}
                  alt="Star Micro Insurance"
                  height="80"
                  className="d-inline-block align-text-top"
                />
              </div>


              <h1
                className="fw-bold mb-2 text-white" // Added text-white
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)", // Responsive font size
                  textShadow: "0 2px 4px rgba(0,0,0,0.3)" // Added subtle shadow for readability
                }}
              >
                <h3 className="text-warning">Star Micro Insurance</h3>
              </h1>

              <p
                className="mx-auto text-black" // Added text-black
                style={{
                  maxWidth: "480px",
                  fontSize: "clamp(1rem, 2.5vw, 1.25rem)", // Responsive font size
                  fontWeight: "500"
                }}
              >
                Shining a Light on Inclusive Insurance Solutions
              </p>
            </motion.div>
          ) : (
            // Regular slides
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center px-3"
              style={{ maxWidth: "720px" }}
            >
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 mb-3">
                <span
                  className="fw-bold text-white" // Added text-white
                  style={{ fontSize: "clamp(1.2rem, 3vw, 1.5rem)" }} // Responsive size
                >
                  We are
                </span>
                <span
                  style={{
                    fontSize: "clamp(2.5rem, 6vw, 3.5rem)", // Responsive size
                    display: "inline-block"
                  }}
                >
                  {current.icon}
                </span>

                <h1 className="text-warning"
                  style={{
                    fontSize: "clamp(1.5rem, 4vw, 2rem)", // Responsive size
                  }}
                >
                  {current.title}
                </h1>
              </div>

              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mx-auto text-black" // Added text-white
                style={{
                  maxWidth: "600px",
                  fontSize: "clamp(1.1rem, 3vw, 1.3rem)", // Responsive size
                  fontWeight: "500"
                }}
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