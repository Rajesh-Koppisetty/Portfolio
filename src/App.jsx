import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import AOS from 'aos';

// Import Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Loading from './components/Loading';

// Import Pages
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function App() {
  const theme = 'dark';
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme on mount to dark
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  // AOS Init & Scroll Progress Tracker
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        setScrollProgress(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // End loading screen after 2.3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2300);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Loading Splash Screen */}
      <Loading />

      {!isLoading && (
        <div className="app-container" style={{ position: 'relative', minHeight: '100vh' }}>
          {/* Scroll Progress Bar */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: `${scrollProgress}%`,
              height: '4px',
              background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color) 50%, var(--accent-color) 100%)',
              zIndex: 10001,
              transition: 'width 0.1s ease-out'
            }}
          />

          {/* Interactive Mouse Cursor */}
          <CustomCursor />

          {/* Floating Canvas Particles */}
          <ParticleBackground />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Router Content */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          {/* Page Footer */}
          <Footer />

          {/* Floating Scroll Top button */}
          <ScrollTop />
        </div>
      )}
    </>
  );
}

export default App;
