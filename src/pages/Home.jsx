// src/pages/Home.jsx
import HeroSection from '../components/HeroSection';
import SEO from '../components/SEO';
import WhyChooseUs from '../components/WhyChooseUs';
import HeroSlider from '../components/HeroSlider';
import Products from './Products';
import NoticeModal from '../components/popver/NoticeModal';

const Home = () => {
  return (
    <>
      <div className="page-home">
        <SEO
          title="Home"
          description="Explore affordable non-life insurance solutions and claim services for peace of mind."
        />
        <section className="hero-section">
          <div className="container-fluid px-0">
            <HeroSlider />
            <HeroSection />
          </div>
        </section>


        {/* Insurance Products Section */}
        <section className="py-5 py-md-6"style={{background:" #523001b1", borderBottom:"5px solid var(--accent)"}}>
          <div className="container">
            <div className="row g-4">
              <Products />
            </div>
          </div>
        </section>

        {/* Why People Trust Us Section */}
        <WhyChooseUs />

 {/* <section className="roadblock"> */}

      <NoticeModal />
    {/* </section> */}
      </div>
      



    </>
  );
};

export default Home;