// src/pages/Home.jsx
import HeroSection from '../components/HeroSection';
import SEO from '../components/SEO';
import WhyChooseUs from '../components/WhyChooseUs';
import HeroSlider from '../components/HeroSlider';
import Products from './Products';
import WhyTrustUs from '../components/WhyTrustUs';
import MilestonesAnimation from '../components/MilestonesAnimation';

const Home = () => {
  return (
    <>
      <div className="page-home">
        <SEO
          title="Home"
          description="Explore affordable non-life insurance solutions and claim services for peace of mind."
        />
        <HeroSlider />
        <HeroSection />


        {/* Insurance Products Section */}
        <section className="py-5 py-md-6 bg-white">
          <div className="container">
            <div className="row g-4">
              <Products />
            </div>
          </div>
        </section>

        {/* Why People Trust Us Section */}
        <section className="why-choose-us">
          <WhyChooseUs />
        </section>
        <div className="row justify-content-center g-4 mb-5">
          <MilestonesAnimation />
        </div>
        <section className="why-trust-section">
          <WhyTrustUs />
        </section>
      </div>




    </>
  );
};

export default Home;