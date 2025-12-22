import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppContent from './AppContent.jsx';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './assets/css/main.css';
import './assets/css/pages.css';
import './assets/css/responsive.css';
import './assets/css/theme.css';
import AppRouter from './routes/AppRouter';
import './styles/custom-utilities.css';
const App = () => {
   useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <Router>
      <AppRouter />
      {/* removed as user performance degraded */}
      {/* <AppContent/>  */}
    </Router>
  );
};

export default App;