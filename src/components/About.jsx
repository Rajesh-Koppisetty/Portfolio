import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiCode, FiBookOpen, FiActivity, FiDownload } from 'react-icons/fi';
import '../css/about.css';

const AnimatedCounter = ({ target, duration = 1.5, suffix = '', decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(target);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = 40;
    const totalSteps = Math.round(totalMiliseconds / incrementTime);
    const stepIncrement = (end - start) / totalSteps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const nextValue = start + stepIncrement * currentStep;
      
      if (currentStep >= totalSteps) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(nextValue);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
};

const About = () => {
  const cards = [
    {
      id: 1,
      icon: <FiAward size={24} />,
      title: 'Experience',
      stat: 'Fresher',
      subtitle: 'Open to Opportunities',
      delay: 0.1
    },
    {
      id: 2,
      icon: <FiCode size={24} />,
      title: 'Projects',
      stat: <AnimatedCounter target="5" suffix="+" />,
      subtitle: 'Built Java & React Systems',
      delay: 0.2
    },
    {
      id: 3,
      icon: <FiBookOpen size={24} />,
      title: 'Education',
      stat: <AnimatedCounter target="8.12" decimals={2} />,
      subtitle: 'MCA CGPA / ACET',
      delay: 0.3
    },
    {
      id: 4,
      icon: <FiActivity size={24} />,
      title: 'Internship',
      stat: <AnimatedCounter target="4" suffix=" Months" />,
      subtitle: 'Frontend Dev / Quantifix',
      delay: 0.4
    }
  ];

  return (
    <section id="about" className="section-padding about-section overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            Get To Know
          </h5>
          <h2>About Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row align-items-center gy-5 mt-2">
          {/* Bio text column */}
          <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
            <h3 className="fw-bold mb-4">
              An Aspiring Java Full Stack Developer based in India
            </h3>
            
            <p className="text-muted mb-4 fs-6 leading-relaxed">
              Motivated and detail-oriented aspiring Java Full Stack Developer and recent MCA graduate with hands-on internship experience in Spring Boot, React.js, JavaScript and MySQL. Passionate about building scalable web applications, optimizing databases, and continuously learning new cutting-edge technologies.
            </p>
            
            <p className="text-muted mb-5 fs-6 leading-relaxed">
              My core capability lies in bridging frontend fluidity with robust, object-oriented backend designs. From creating pixel-perfect glassmorphic user interfaces to deploying secure REST APIs and structuring relational databases, I strive to write clean, reusable, and efficient code.
            </p>

            <div className="d-flex justify-content-center justify-content-lg-start">
              <a
                href="/Koppisetty_Rajesh_Resume.pdf"
                download="Koppisetty_Rajesh_Resume.pdf"
                className="btn btn-premium d-flex align-items-center gap-2"
              >
                <FiDownload size={18} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Cards column */}
          <div className="col-lg-6">
            <div className="row g-4">
              {cards.map((card) => (
                <div key={card.id} className="col-sm-6" data-aos="zoom-in-up" data-aos-delay={card.delay * 1000}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="glass-card about-card h-100 d-flex flex-column align-items-start"
                  >
                    <div className="card-icon-wrapper mb-3 d-flex align-items-center justify-content-center text-primary">
                      {card.icon}
                    </div>
                    <h4 className="fw-semibold fs-5 mb-2 card-title-text">{card.title}</h4>
                    <span className="display-6 fw-bold text-gradient mb-2">{card.stat}</span>
                    <span className="text-muted small">{card.subtitle}</span>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
