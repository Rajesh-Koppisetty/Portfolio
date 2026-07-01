import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const Internship = () => {
  const responsibilities = [
    'Built highly responsive user interfaces utilizing HTML5, CSS3, and Bootstrap 5.',
    'Developed reusable functional React.js components incorporating Hooks and State management.',
    'Integrated JSON Server mock environments for rapid frontend prototyping and feature verification.',
    'Connected component actions with REST APIs to perform CRUD operations asynchronously.',
    'Optimized code assets and load properties, decreasing bundle loads and improving core web metrics.'
  ];

  return (
    <section id="internship" className="section-padding internship-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            Professional Background
          </h5>
          <h2>My Internship</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row justify-content-center mt-2">
          <div className="col-lg-9" data-aos="fade-up" data-aos-delay="100">
            {/* Timeline node */}
            <div className="timeline-container position-relative">
              <div className="timeline-line"></div>
              
              <div className="timeline-item position-relative">
                {/* Timeline node icon */}
                <div className="timeline-node-icon d-flex align-items-center justify-content-center text-white bg-primary">
                  <FiBriefcase size={20} />
                </div>
                
                {/* Timeline card contents */}
                <motion.div 
                  whileHover={{ y: -4 }}
                  className="glass-card timeline-card"
                >
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-4">
                    <div>
                      <h3 className="fw-bold fs-4 text-gradient mb-1">Frontend Developer Intern</h3>
                      <h4 className="fw-semibold fs-5 text-color-main">Quantifix Technologies Pvt Ltd</h4>
                    </div>
                    
                    <div className="d-flex align-items-center gap-2 text-muted bg-color-light p-2 rounded-3 border">
                      <FiCalendar />
                      <span className="small fw-medium">Nov 2025 – Feb 2026</span>
                    </div>
                  </div>

                  <h5 className="fw-semibold mb-3 text-gradient-secondary">Key Responsibilities:</h5>
                  
                  <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                    {responsibilities.map((task, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="d-flex align-items-start gap-3"
                      >
                        <span className="text-primary mt-1 flex-shrink-0">
                          <FiCheckCircle size={18} />
                        </span>
                        <span className="text-muted small leading-relaxed">{task}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .timeline-container {
          padding-left: 50px;
        }
        .timeline-line {
          position: absolute;
          left: 19px;
          top: 0;
          height: 100%;
          width: 3px;
          background: linear-gradient(180deg, var(--primary-color) 0%, var(--secondary-color) 100%);
          opacity: 0.3;
        }
        .timeline-node-icon {
          position: absolute;
          left: -50px;
          top: 20px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          box-shadow: 0 0 10px var(--glow-color);
          z-index: 2;
        }
        .timeline-card {
          border: 1px solid var(--card-border);
        }
        @media (max-width: 576px) {
          .timeline-container {
            padding-left: 30px;
          }
          .timeline-line {
            left: 9px;
          }
          .timeline-node-icon {
            left: -30px;
            width: 28px;
            height: 28px;
            top: 25px;
          }
          .timeline-node-icon svg {
            width: 14px;
            height: 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default Internship;
