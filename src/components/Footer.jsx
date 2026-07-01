import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUp } from 'react-icons/fi';
import '../css/footer.css';

const Footer = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

  return (
    <footer className="footer-section position-relative overflow-hidden py-5">
      {/* Visual border spacer */}
      <div className="container border-top pt-5">
        <div className="row gy-4 align-items-center">
          {/* Brand/Signature */}
          <div className="col-md-4 text-center text-md-start">
            <h3 
              onClick={() => handleScrollTo('hero')}
              className="fw-bold text-gradient mb-2 d-inline-block"
              style={{ cursor: 'pointer', letterSpacing: '1px' }}
            >
              RK
            </h3>
            <p className="text-muted small mb-0">Java Full Stack Developer</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 text-center">
            <div className="d-flex flex-wrap justify-content-center gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.target)}
                  className="footer-link border-0 bg-transparent text-color-footer small fw-medium"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="col-md-4 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a 
                href="https://github.com/Rajesh-Koppisetty" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-btn d-flex align-items-center justify-content-center"
                aria-label="GitHub Profile"
              >
                <FiGithub size={16} />
              </a>
              <a 
                href="https://www.linkedin.com/in/rajesh-koppisetty-java-fullstack/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-btn d-flex align-items-center justify-content-center"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={16} />
              </a>
              <a 
                href="mailto:rajeshkoppisetty12@gmail.com" 
                className="footer-social-btn d-flex align-items-center justify-content-center"
                aria-label="Email Contact"
              >
                <FiMail size={16} />
              </a>
              <a 
                href="tel:+919866800124" 
                className="footer-social-btn d-flex align-items-center justify-content-center"
                aria-label="Phone Contact"
              >
                <FiPhone size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright section */}
        <div className="row mt-5">
          <div className="col text-center">
            <p className="text-muted small mb-0">
              &copy; {new Date().getFullYear()} Rajesh Koppisetty. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
