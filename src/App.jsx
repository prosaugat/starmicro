import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './assets/css/main.css';
import './assets/css/pages.css';
import './assets/css/responsive.css';
import './assets/css/theme.css';
import AppRouter from './routes/AppRouter';
import GlobalIntro from './components/GlobalIntro';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  return (
    <>
      {showIntro ? (
        <GlobalIntro onCompleted={handleIntroComplete} />
      ) : (
        // <BrowserRouter>
          <AppRouter />
        //<</BrowserRouter> 

      )}
    </>
  );
}

export default App;