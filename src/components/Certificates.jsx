import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

const Certificates = () => {
  const certifications = [
    {
      id: 1,
      title: 'Java Full Stack Development Training',
      issuer: 'Code Begun',
      date: '2025',
      credentialLink: '#verify',
      description: 'Comprehensive training program focusing on Core Java, Spring Boot REST API architecture, ReactJS frontend bindings, Hibernate, and relational database management systems.',
      delay: 0.1
    },
    {
      id: 2,
      title: 'Web Development Certification',
      issuer: 'ExceLR EdTech',
      date: '2025',
      credentialLink: '#verify',
      description: 'Practical certification validating proficiency in HTML5, CSS3, Bootstrap 5, Javascript development, and building responsive, cross-platform user interfaces.',
      delay: 0.2
    },
    {
      id: 3,
      title: 'Java Programming Certification',
      issuer: 'Oracle Academy',
      date: '2025',
      credentialLink: '#verify',
      description: 'Acquired credential certifying mastery in object-oriented programming concepts, core syntax, data collections, interfaces, exceptions, and exception handling in Java.',
      delay: 0.3
    }
  ];

  return (
    <section id="certificates" className="section-padding certificates-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            Professional Credentials
          </h5>
          <h2>Certificates</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row g-4 mt-2">
          {certifications.map((cert) => (
            <div 
              key={cert.id} 
              className="col-12 col-md-4" 
              data-aos="zoom-in-up" 
              data-aos-delay={cert.delay * 1000}
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card cert-card h-100 d-flex flex-column"
                style={{ border: '1px solid var(--card-border)' }}
              >
                {/* Badge Icon Header */}
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div 
                    className="cert-icon-box d-flex align-items-center justify-content-center text-primary"
                    style={{
                      width: '45px',
                      height: '45px',
                      borderRadius: '10px',
                      background: 'var(--glow-color)',
                      border: '1px solid var(--card-border)'
                    }}
                  >
                    <FiAward size={22} />
                  </div>
                  <span className="small text-muted fw-medium">{cert.date}</span>
                </div>

                {/* Card Main Info */}
                <h3 className="fw-bold fs-5 mb-2 text-color-main">{cert.title}</h3>
                <h4 className="fw-semibold text-gradient-secondary fs-6 mb-3">{cert.issuer}</h4>
                <p className="text-muted small leading-relaxed flex-grow-1">
                  {cert.description}
                </p>


              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
