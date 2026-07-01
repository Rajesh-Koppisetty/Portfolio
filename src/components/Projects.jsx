import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import '../css/projects.css';

const Projects = () => {
  const projectList = [
  {
    id: 1,
    title: 'Crop Disease Detection System',
    image: '/crop.png',
    description:
      'Developed a responsive web application that identifies crop diseases from uploaded plant images using machine learning and recommends suitable, eco-friendly pesticides to help farmers improve crop health.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap 5'],
    demoLink: '#demo',
    githubLink: 'https://github.com',
    delay: 0.1
  },
  {
    id: 2,
    title: 'Online Shopping Platform',
    image: '/ecommers.png',
    description:
      'Built a full-stack e-commerce platform with product browsing and filtering, shopping cart, order management, and secure REST API integration using Spring Boot and MySQL.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'REST API', 'JavaScript'],
    demoLink: 'https://online-shopping-website-plum.vercel.app/',
    githubLink: 'https://github.com/Rajesh-Koppisetty/Online_Shopping_Website',
    delay: 0.3
  },
  {
    id: 3,
    title: 'PizzaOn Website',
    image: '/pizza.png',
    description:
      'Developed a full-stack online pizza ordering application with user authentication, interactive menu browsing, shopping cart functionality, order placement, and responsive UI powered by React.js and Spring Boot.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'REST API', 'JavaScript'],
    demoLink: 'https://pizza-on-website.vercel.app/',
    githubLink: 'https://github.com/Rajesh-Koppisetty/PizzaOn_Website',
    delay: 0.3
  },
  {
    id: 4,
    title: 'Netflix Clone',
    image: '/netflix.png',
    description:
      'Created a responsive Netflix-inspired streaming interface with movie categories, banners, trailers, and modern UI components, delivering an engaging user experience using React.js.',
    technologies: [ 'HTML', 'CSS', 'Bootstrap', 'Java Script'],
    demoLink: 'https://rajesh-koppisetty.github.io/Netflix_Clone/',
    githubLink: 'https://github.com/Rajesh-Koppisetty/Netflix_Clone',
    delay: 0.3
  },
  {
    id: 5,
    title: 'Online Services Website',
    image: '/services.png',
    description:
      'Designed and developed a responsive service booking platform that allows users to explore available services, view service details, and submit booking requests through an intuitive interface.',
    technologies: [ 'HTML', 'CSS', 'Bootstrap 5','Java Script'],
    demoLink: 'https://rajesh-koppisetty.github.io/online_services_website/',
    githubLink: 'https://github.com/Rajesh-Koppisetty/online_services_website',
    delay: 0.3
  },
  {
    id: 6,
    title: 'Job Board Platform',
    image: '/job.png',
    description:
      'Built a modern job portal where users can browse job listings, search opportunities, and apply for positions through a clean, responsive interface with dynamic data management.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    demoLink: 'https://nexus-job-board-iota.vercel.app/',
    githubLink: 'https://github.com/Rajesh-Koppisetty/Nexus_Job_Board',
    delay: 0.3
  }
];

  return (
    <section id="projects" className="section-padding projects-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            My Portfolio
          </h5>
          <h2>Recent Projects</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row g-4 mt-2">
          {projectList.map((project) => (
            <div 
              key={project.id} 
              className="col-12 col-md-6" 
              data-aos="fade-up" 
              data-aos-delay={project.delay * 1000}
            >
              <div className="glass-card project-card p-0 overflow-hidden h-100 d-flex flex-column">
                {/* Project Image Container with Hover Overlay */}
                <div className="project-img-container position-relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="img-fluid project-img"
                    style={{ width: '100%', height: '260px', objectFit: 'cover' }}
                  />
                  {/* Glassmorphic hover overlay */}
                  <div className="project-overlay d-flex align-items-center justify-content-center gap-3">
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.demoLink} 
                      className="btn-overlay-link d-flex align-items-center justify-content-center"
                      onClick={(e) => { if(project.demoLink === '#demo') { e.preventDefault(); alert('Demo project clicked! (Demo placeholder)'); } }}
                      aria-label="Live Demo link"
                    >
                      <FiExternalLink size={20} />
                    </motion.a>
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn-overlay-link d-flex align-items-center justify-content-center"
                      aria-label="GitHub Repository"
                    >
                      <FiGithub size={20} />
                    </motion.a>
                  </div>
                </div>

                {/* Project Details */}
                <div className="project-details p-4 d-flex flex-column flex-grow-1">
                  <h3 className="fw-bold fs-4 mb-3 text-color-main">{project.title}</h3>
                  <p className="text-muted small mb-4 flex-grow-1 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Tags */}
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons for responsive mobile view (where overlays might not show on hover) */}
                  <div className="project-actions-mobile d-flex gap-3 d-md-none mt-auto">
                    <a 
                      href={project.demoLink} 
                      className="btn btn-premium btn-sm flex-fill text-center"
                      onClick={(e) => { if(project.demoLink === '#demo') { e.preventDefault(); alert('Demo project clicked! (Demo placeholder)'); } }}
                    >
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-premium-outline btn-sm flex-fill text-center"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
