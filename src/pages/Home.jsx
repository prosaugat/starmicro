// src/pages/Home.jsx
import React from 'react';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import WhyTrustUs from '../components/WhyTrustUs';
import WhyChooseUs from '../components/WhyChooseUs';
import HeroSlider from '../components/HeroSlider';
import IntroSection from '../components/IntroSection';
import Milestones from '../components/Milestones';

const Home = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Explore affordable non-life insurance solutions and claim services for peace of mind."
      />
<IntroSection />
      <HeroSection />
      <HeroSlider />

      {/* Insurance Products Section */}
      <section className="py-5 py-md-6 bg-white">
        <div className="container">
          <motion.h2
            className="display-5 fw-bold text-center mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Insurance Products
          </motion.h2>

          <div className="row g-4">
            <div className="col-sm-6 col-lg-3">
              <ProductCard
                title="Private Motor Insurance"
                icon="car"
                description="Comprehensive protection for personal vehicles."
                className="product-card--bordered"
              />
            </div>
            <div className="col-sm-6 col-lg-3">
              <ProductCard
                title="Commercial Motor Insurance"
                icon="truck"
                description="Safeguard your business transport assets."
                className="product-card--bordered"
              />
            </div>
            <div className="col-sm-6 col-lg-3">
              <ProductCard
                title="Burglary Insurance"
                icon="lock"
                description="Cover against theft and burglary losses."
                className="product-card--bordered"
              />
            </div>
            <div className="col-sm-6 col-lg-3">
              <ProductCard
                title="Group Personal Accident"
                icon="shield"
                description="Secure your team with accident coverage."
                className="product-card--bordered"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why People Trust Us Section */}
      <WhyTrustUs />
      <WhyChooseUs />
      <Milestones />

    </>
  );
};

export default Home;