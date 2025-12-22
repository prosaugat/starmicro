// src/AppContent.jsx
import { useState, useEffect } from 'react';
import GlobalIntro from './components/GlobalIntro';
import AppRouter from './routes/AppRouter';

const AppContent = () => {
  const [introCompleted, setIntroCompleted] = useState(false);

  const handleIntroComplete = () => {
    setIntroCompleted(true);
  };

  return (
    <>
      {!introCompleted ? (
        <GlobalIntro onCompleted={handleIntroComplete} />
      ) : (
        <AppRouter />
      )}
    </>
  );
};

export default AppContent;