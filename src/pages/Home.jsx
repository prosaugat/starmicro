// src/pages/Home.jsx

import HeroSection from '../components/HeroSection';
import SEO from '../components/SEO';
import WhyChooseUs from '../components/WhyChooseUs';
import HeroSlider from '../components/HeroSlider';
import Products from './Products';
import NoticeModal from '../components/popver/NoticeModal';
import CEOMessage from '../pagedetail/CEOMessage'
import Testimonials from './Testimonials';
import ContactSection from './ContactSection';
import IntroSection from '../components/IntroSection';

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
          
          </div>
        </section>
        <IntroSection/>

        
        
<section className="products-section">
<Products removeMargin={true} />
</section>
        <WhyChooseUs />
        <main className="main-content">
         <CEOMessage removeMargin={true}/>
        </main>
        <ContactSection/>
        <Testimonials/>
        <NoticeModal />
      </div>
    </>
  );
};

export default Home;