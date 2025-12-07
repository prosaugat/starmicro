// src/pages/Home.jsx

import SEO from '../components/SEO';
import WhyChooseUs from '../components/whyChooseUs/WhyChooseUs';
import HeroSlider from '../components/heros/HeroSlider';
import Products from './products/Products';
import NoticeModal from '../components/popver/NoticeModal';
import CEOMessage from '../pagedetail/ceo/CEOMessage';
import Testimonials from './test/Testimonials';
import IntroSection from '../components/IntroSection';
import GetInTouch from './GetInTouch';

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
        <GetInTouch/>
        <Testimonials/>
        <NoticeModal />
      </div>
    </>
  );
};

export default Home;