// src/components/GlobalIntro.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from '../assets/images/whiteLogo.png';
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
];

const GlobalIntro = ({ onCompleted }) => {
  const [stage, setStage] = useState('typing');
  const [displayText, setDisplayText] = useState("");
  const [introCompleted, setIntroCompleted] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  // Combined texts array: brand intro + core value descriptions
  const texts = [
    "We are S-T-A-R...",
    ...coreValues.map(value => value.description)
  ];

  useEffect(() => {
    const isRefresh = 
      (performance && performance.getEntriesByType('navigation')[0]?.type === 'reload') ||
      (window.performance && window.performance.navigation?.type === window.performance.navigation.TYPE_RELOAD);

    if (!isRefresh && sessionStorage.getItem('introShown') === 'true') {
      setIntroCompleted(true);
      onCompleted();
      return;
    }

    let index = 0;
    let typingInterval;
    let textSequenceTimer;

    const typeNextText = () => {
      if (currentTextIndex >= texts.length) {
        // All texts completed
        sessionStorage.setItem('introShown', 'true');
        setTimeout(() => {
          setIntroCompleted(true);
          onCompleted();
        }, 200); // Reduced from 600ms
        return;
      }

      const currentText = texts[currentTextIndex];
      index = 0;
      setDisplayText("");

      // Ultra-fast typing (20ms per character)
      typingInterval = setInterval(() => {
        if (index <= currentText.length) {
          setDisplayText(currentText.slice(0, index));
          index++;
        } else {
          clearInterval(typingInterval);
          // Move to next text after minimal delay
          textSequenceTimer = setTimeout(() => {
            setCurrentTextIndex(prev => prev + 1);
          }, 100); // Reduced from 1500ms to 100ms
        }
      }, 20); // Ultra-fast typing speed (reduced from 60ms)
    };

    typeNextText();

    return () => {
      clearInterval(typingInterval);
      clearTimeout(textSequenceTimer);
    };
  }, [currentTextIndex, onCompleted]);

  if (introCompleted) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`text-${currentTextIndex}`}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }} // Faster fade (reduced from 0.6s)
        className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
        style={{
          zIndex: 9999,
          background: "#000",
          overflow: "hidden",
        }}
      >
        <div className="text-center px-3">
          {/* Compact logo */}
          <div className="mb-3">
            <img
              src={logo}
              alt="Star Micro Insurance"
              height="60"
              className="opacity-90"
            />
          </div>

          {/* Ultra-fast typing animation */}
          <h1
            className="fw-bold text-white mb-0"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              textShadow: "0 1px 2px rgba(0,0,0,0.3)"
            }}
          >
            {displayText}
          </h1>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GlobalIntro;