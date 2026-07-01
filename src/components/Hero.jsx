import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiDownload, FiArrowRight, FiBriefcase } from 'react-icons/fi';
import { SiSpringboot, SiReact, SiMysql } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import '../css/hero.css';

const TypingEffect = () => {
  const words = ['Aspiring Java Full Stack Developer', 'MCA Graduate', 'Software Engineer'];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState('');

  // Typing effect loop
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500); // Wait before backspacing
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setText(words[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <span className="typing-text text-gradient-secondary fw-bold">
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
};

const Hero = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section d-flex align-items-center min-vh-100 position-relative overflow-hidden">
      {/* Background Glowing Blobs */}
      <div className="blob blob-primary" />
      <div className="blob blob-secondary" />
      
      <div className="container position-relative z-3 pt-5">
        <div className="row align-items-center gy-5">
          {/* Left Text Column */}
          <div className="col-lg-6 order-2 order-lg-1 text-center text-lg-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h5 className="greeting mb-3 text-uppercase fw-semibold" style={{ letterSpacing: '2px', color: 'var(--primary-color)' }}>
                Hello, I'm
              </h5>
              <h1 className="name mb-3 fw-bold display-3 text-color-main">
                Rajesh Koppisetty
              </h1>
              
              <div className="typing-wrapper mb-4 fs-2 fw-semibold">
                <TypingEffect />
              </div>

              <p className="tagline mb-5 fs-5 text-muted max-w-lg">
                "An aspiring Java Full Stack Developer passionate about building scalable, responsive and modern web applications using Java, Spring Boot, React.js and MySQL."
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mb-5">
                <a
                  href="/Koppisetty_Rajesh_Resume.pdf" 
                  download="Koppisetty_Rajesh_Resume.pdf"
                  className="btn btn-premium d-flex align-items-center gap-2"
                >
                  <FiDownload size={18} />
                  <span>Download Resume</span>
                </a>
                
                <button
                  onClick={() => handleScrollTo('projects')}
                  className="btn btn-premium-outline d-flex align-items-center gap-2"
                >
                  <span>View Projects</span>
                  <FiArrowRight size={18} />
                </button>
              </div>

              {/* Social Connections */}
              <div className="d-flex justify-content-center justify-content-lg-start gap-4">
                <a
                  href="https://github.com/Rajesh-Koppisetty" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-btn d-flex align-items-center justify-content-center"
                  aria-label="GitHub Profile"
                >
                  <FiGithub size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/rajesh-koppisetty-java-fullstack/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-btn d-flex align-items-center justify-content-center"
                  aria-label="LinkedIn Profile"
                >
                  <FiLinkedin size={20} />
                </a>
                <a 
                  href="mailto:rajeshkoppisetty12@gmail.com" 
                  className="social-icon-btn d-flex align-items-center justify-content-center"
                  aria-label="Email Contact"
                >
                  <FiMail size={20} />
                </a>
                <a 
                  href="tel:+919866800124" 
                  className="social-icon-btn d-flex align-items-center justify-content-center"
                  aria-label="Phone Contact"
                >
                  <FiPhone size={20} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Full Photo */}
          <div className="col-lg-6 order-1 order-lg-2 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-img-wrapper mx-auto position-relative"
              style={{ maxWidth: '380px' }}
            >
              {/* Glowing decorative backdrop */}
              <motion.div 
                animate={{
                  scale: [0.95, 1.02, 0.95],
                  opacity: [0.22, 0.32, 0.22]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="position-absolute w-100 h-100 top-0 start-0 rounded-4 z-0"
                style={{
                  background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
                  filter: 'blur(25px)',
                }}
              />
              
              {/* Glassmorphic border frame */}
              <motion.div 
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                  transition: { duration: 0.3 }
                }}
                className="position-relative z-1 p-2 rounded-4 overflow-hidden"
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  cursor: 'pointer'
                }}
              >
                <img 
                  src="/profile.jpg" 
                  alt="Koppisetty Rajesh" 
                  className="img-fluid rounded-3 w-100"
                  style={{ 
                    maxHeight: '480px', 
                    objectFit: 'cover',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fb = document.getElementById('avatar-fallback-hero');
                    if (fb) fb.style.display = 'flex';
                  }}
                />

                {/* Fallback Initials Avatar if profile.jpg is missing */}
                <div 
                  id="avatar-fallback-hero"
                  style={{
                    display: 'none',
                    width: '100%',
                    height: '350px',
                    background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    fontFamily: 'system-ui, sans-serif'
                  }}
                >
                  <span style={{ fontSize: '72px', fontWeight: 'bold', letterSpacing: '2px' }}>KR</span>
                  <span style={{ fontSize: '14px', opacity: 0.8, marginTop: '12px' }}>Koppisetty Rajesh</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
