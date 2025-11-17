// src/App.jsx
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
import './assets/css/main.css';
import './assets/css/pages.css';
import './assets/css/responsive.css';
import './assets/css/theme.css';
import AppRouter from './routes/AppRouter';
import './App.css';

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return  <AppRouter />
        
          
        
        
    
  
}

export default App;