// src/components/GlobalIntro.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/images/logos/whiteLogo.png";
import "./css/GlobalIntro.css";

const coreValues = [
  {
    description:
      "S – Sustainable care <br/> T – Trusted service <br/> A – Affordable protection <br/> R – Reliable support",
  },
];
const GlobalIntro = ({ onCompleted }) => {
  const [stage, setStage] = useState("typing");
  const [displayText, setDisplayText] = useState("");
  const [introCompleted, setIntroCompleted] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  // Combined texts array: brand intro + core value descriptions
  const texts = [
    "We are S-T-A-R...",
    ...coreValues.map((value) => value.description),
  ];

  useEffect(() => {
    const isRefresh =
      (performance &&
        performance.getEntriesByType("navigation")[0]?.type === "reload") ||
      (window.performance &&
        window.performance.navigation?.type ===
          window.performance.navigation.TYPE_RELOAD);

    if (!isRefresh && sessionStorage.getItem("introShown") === "true") {
      setIntroCompleted(true);
      onCompleted();
      return;
    }

    let index = 0;
    let typingInterval;
    let textSequenceTimer;

    const typeNextText = () => {
      if (currentTextIndex >= texts.length) {
        sessionStorage.setItem("introShown", "true");
        setTimeout(() => {
          setIntroCompleted(true);
          onCompleted();
        }, 50); // Final delay reduced to 50ms
        return;
      }

      const currentText = texts[currentTextIndex];
      index = 0;
      setDisplayText("");

      // Ultra-fast typing (5ms per character)
      typingInterval = setInterval(() => {
        if (index <= currentText.length) {
          setDisplayText(currentText.slice(0, index));
          index++;
        } else {
          clearInterval(typingInterval);
          // Minimal delay before next text
          textSequenceTimer = setTimeout(() => {
            setCurrentTextIndex((prev) => prev + 1);
          }, 20); // Reduced to 20ms
        }
      }, 20); // Ultra-fast typing speed (5ms per character)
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
        transition={{ duration: 0.1, ease: "easeOut" }} // Faster fade (100ms)
        className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
        style={{
          zIndex: 9999,
          background: "#000",
          overflow: "hidden",
        }}
      >
        <div className="text-center px-3">
          <div className="mb-3">
            <img
              src={logo}
              alt="Star Micro Insurance"
              height="60"
              className="opacity-90"
            />
          </div>

          <h1
            className="fw-bold mb-0"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              // color:'var(--accent)'
              color: "white",
            }}
            dangerouslySetInnerHTML={{
              __html: displayText.replace(/\n/g, "<br/>"),
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GlobalIntro;