import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import '../css/navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', target: 'hero' },
    { name: 'About', target: 'about' },
    { name: 'Skills', target: 'skills' },
    { name: 'Projects', target: 'projects' },
    { name: 'Internship', target: 'internship' },
    { name: 'Education', target: 'education' },
    { name: 'Certificates', target: 'certificates' },
    { name: 'Contact', target: 'contact' },
  ];

  const handleLinkClick = (targetId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Scroll to section after navigation redirect
  useEffect(() => {
    if (location.pathname === '/' && location.state && location.state.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      // Clear state after scroll
      navigate('/', { replace: true, state: {} });
    }
  }, [location, navigate]);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top custom-nav ${
        isScrolled ? 'nav-scrolled' : 'nav-transparent'
      }`}
    >
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold text-gradient" onClick={() => handleLinkClick('hero')}>
          RK
        </Link>

        {/* Action controls for Desktop */}
        <div className="d-flex align-items-center gap-3 order-lg-3">
          
          <button
            className="navbar-toggler custom-toggler border-0 d-lg-none"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Menu list for Desktop */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-2">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <button
                  onClick={() => handleLinkClick(link.target)}
                  className="nav-link fw-medium border-0 bg-transparent text-color-nav"
                  style={{ cursor: 'pointer' }}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-drawer d-lg-none w-100"
          >
            <div className="container py-4 d-flex flex-column gap-3 align-items-center">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.target)}
                  className="mobile-nav-link w-100 py-2 text-center border-0 bg-transparent"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
