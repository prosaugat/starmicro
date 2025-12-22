// src/hooks/useNavigationGuard.js
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Custom hook to detect if user has navigated away from the initial page
 * Prevents intro animation from showing on route changes
 */
const useNavigationGuard = () => {
  const location = useLocation();
  const [hasNavigated, setHasNavigated] = useState(() => {
    // Initialize from localStorage to persist across page reloads if needed
    const saved = localStorage.getItem('userHasNavigated');
    return saved === 'true';
  });
  
  // Track the initial pathname when component mounts
  const [initialPathname] = useState(location.pathname);

  useEffect(() => {
    // If current pathname is different from initial pathname, user has navigated
    if (location.pathname !== initialPathname && !hasNavigated) {
      setHasNavigated(true);
      localStorage.setItem('userHasNavigated', 'true'); // Persist across reloads if needed
    }
  }, [location.pathname, initialPathname, hasNavigated]);

  /**
   * Function to manually mark navigation as occurred
   * Useful for programmatic navigation or to force the state
   */
  const markAsNavigated = () => {
    if (!hasNavigated) {
      setHasNavigated(true);
      localStorage.setItem('userHasNavigated', 'true');
    }
  };

  return {
    hasNavigated,
    markAsNavigated,
    currentPath: location.pathname,
    initialPath: initialPathname
  };
};

export default useNavigationGuard;