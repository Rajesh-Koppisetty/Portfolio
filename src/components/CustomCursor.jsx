import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailingPosition, setTrailingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const trailingRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef();

  useEffect(() => {
    // Detect mobile/touch devices
    const checkMobile = () => {
      const mobileMatch = window.matchMedia('(max-width: 991px)').matches || 
                          ('ontouchstart' in window) || 
                          (navigator.maxTouchPoints > 0);
      setIsMobile(mobileMatch);
      if (!mobileMatch) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Dynamic Hover Detection
    const addHoverListeners = () => {
      const hoverables = document.querySelectorAll(
        'a, button, input, select, textarea, [role="button"], .hoverable, .btn'
      );
      
      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    // Run hover setup initially and set up mutation observer for dynamic changes
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [isMobile]);

  // Smooth lerp movement loop for the trailing ring
  useEffect(() => {
    if (isMobile) return;

    const render = () => {
      const speed = 0.15; // Speed factor for cursor trail (0.1 = slower/smoother)
      trailingRef.current.x += (position.x - trailingRef.current.x) * speed;
      trailingRef.current.y += (position.y - trailingRef.current.y) * speed;
      
      setTrailingPosition({ x: trailingRef.current.x, y: trailingRef.current.y });
      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(requestRef.current);
  }, [position, isMobile]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Center Dot */}
      <div
        style={{
          position: 'fixed',
          top: position.y,
          left: position.x,
          width: '8px',
          height: '8px',
          backgroundColor: 'var(--primary-color)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
          pointerEvents: 'none',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s'
        }}
      />
      {/* Outer Ring */}
      <div
        style={{
          position: 'fixed',
          top: trailingPosition.y,
          left: trailingPosition.x,
          width: isHovered ? '45px' : '24px',
          height: isHovered ? '45px' : '24px',
          border: '1.5px solid var(--secondary-color)',
          backgroundColor: isHovered ? 'rgba(124, 58, 237, 0.05)' : 'transparent',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 9998,
          pointerEvents: 'none',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s, border-color 0.2s',
          boxShadow: isHovered ? '0 0 15px var(--glow-color)' : 'none'
        }}
      />
    </>
  );
};

export default CustomCursor;
