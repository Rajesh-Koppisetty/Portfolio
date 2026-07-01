import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loading = () => {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Increment percentage counter
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 80);

    // Fade out loader after 1.8s
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#0F172A', // Dark mode start to match premium vibes
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10000,
            overflow: 'hidden'
          }}
        >
          {/* Animated Background Gradients */}
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, rgba(124, 58, 237, 0) 70%)',
              top: '10%',
              left: '10%',
              pointerEvents: 'none'
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(37, 99, 235, 0) 70%)',
              bottom: '10%',
              right: '10%',
              pointerEvents: 'none'
            }}
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
            style={{ zIndex: 1 }}
          >
            {/* Double Ring Spinning Loader */}
            <div className="position-relative mb-4" style={{ width: '80px', height: '80px', margin: '0 auto' }}>
              <div
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  border: '3px solid transparent',
                  borderTopColor: '#2563EB',
                  borderRadius: '50%',
                  animation: 'spin 1.2s linear infinite'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  width: '60px',
                  height: '60px',
                  border: '3px solid transparent',
                  borderBottomColor: '#7C3AED',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite reverse'
                }}
              />
            </div>

            <h2 
              className="fw-bold text-white mb-2" 
              style={{ letterSpacing: '4px', fontSize: '1.8rem', fontFamily: 'var(--font-poppins)' }}
            >
              RAJESH KOPISETTY
            </h2>
            <p 
              style={{ color: '#06B6D4', letterSpacing: '2px', fontSize: '0.9rem', textTransform: 'uppercase' }}
              className="mb-4"
            >
              Java Full Stack Developer
            </p>

            {/* Percentage Bar */}
            <div 
              className="mx-auto" 
              style={{ width: '200px', height: '3px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}
            >
              <div
                style={{
                  width: `${Math.min(percent, 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)',
                  transition: 'width 0.1s ease-out'
                }}
              />
            </div>
            <p className="text-white-50 mt-2 small">{Math.min(percent, 100)}%</p>
          </motion.div>

          {/* Inject spin animation into document style */}
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loading;
