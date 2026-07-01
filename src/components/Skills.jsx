import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiJavascript,
  SiHtml5,
  SiReact,
  SiBootstrap,
  SiSpringboot,
  SiApachemaven,
  SiMysql,
  SiGithub,
  SiPostman,
  SiGit
} from 'react-icons/si';
import { FaJava, FaCss3Alt, FaDatabase, FaCode, FaNodeJs } from 'react-icons/fa';
import '../css/skills.css';

// Simple animated progress bar component
const SkillBar = ({ percentage }) => {
  const barRef = useRef(null);
  const isInView = useInView(barRef, { once: true, margin: '-50px' });
  return (
    <div className="skill-progress-bg" ref={barRef}>
      <motion.div
        initial={{ width: '0%' }}
        animate={isInView ? { width: `${percentage}%` } : { width: '0%' }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="skill-progress-fill"
      />
    </div>
  );
};

const Skills = () => {
  const skills = [
    { name: 'Java', icon: <FaJava />, percentage: 90 },
    { name: 'JavaScript', icon: <SiJavascript />, percentage: 85 },
    { name: 'React.js', icon: <SiReact />, percentage: 85 },
    { name: 'HTML5', icon: <SiHtml5 />, percentage: 95 },
    { name: 'CSS3', icon: <FaCss3Alt />, percentage: 90 },
    { name: 'Bootstrap', icon: <SiBootstrap />, percentage: 90 },
    { name: 'Spring Boot', icon: <SiSpringboot />, percentage: 85 },
    { name: 'Maven', icon: <SiApachemaven />, percentage: 75 },
    {name: 'JDBC', icon: <SiApachemaven />, percentage: 75 },
    { name: 'MySQL', icon: <SiMysql />, percentage: 85 },
    { name: 'Git', icon: <SiGit />, percentage: 85 },
    { name: 'GitHub', icon: <SiGithub />, percentage: 85 },
    { name: 'Postman', icon: <SiPostman />, percentage: 80 },
    { name: 'VS Code', icon: <FaCode />, percentage: 85 }
  ];

  return (
    <section id="skills" className="section-padding skills-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            Technical Expertise
          </h5>
          <h2>My Skills</h2>
          <div className="title-underline" />
        </div>

        <div className="row g-4 mt-3">
          {skills.map((skill, idx) => (
            <div key={skill.name} className="col-12 col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="glass-card skill-card h-100 d-flex flex-column align-items-center p-4">
                <div className="skill-icon text-accent mb-3" style={{ fontSize: '2rem' }}>
                  {skill.icon}
                </div>
                <h4 className="fw-medium text-color-main mb-2">{skill.name}</h4>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
