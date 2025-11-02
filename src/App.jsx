// src/App.jsx
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css'; // 👈 Don't forget this!
// import './assets/css/style.css';
import './assets/css/main.css';
// import './index.css';
import AppRouter from './routes/AppRouter';

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return  <AppRouter />
        
          
        
        
    
  
}

export default App;