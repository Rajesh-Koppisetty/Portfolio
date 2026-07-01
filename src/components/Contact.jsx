import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import '../css/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState(null); // 'success', 'error', or null
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear validation error when typing
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/cd74df6d8459c4c62cf12663eb441456", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `Portfolio Contact: ${formData.subject}`,
          message: formData.message,
          _captcha: "false"
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setFormStatus('error');
    } finally {
      setIsSubmitting(false);
      
      // Clear status after 5 seconds
      setTimeout(() => {
        setFormStatus(null);
      }, 5000);
    }
  };

  const contactDetails = [
    {
      icon: <FiMail size={18} />,
      label: 'Email',
      value: 'rajeshkoppisetty12@gmail.com',
      link: 'mailto:rajeshkoppisetty12@gmail.com'
    },
    {
      icon: <FiPhone size={18} />,
      label: 'Phone',
      value: '+91 98668 00124',
      link: 'tel:+919866800124'
    },
    {
      icon: <FiMapPin size={18} />,
      label: 'Location',
      value: 'Madhapur, Hyderabad, Telangana',
      link: null
    }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: <FiGithub size={20} />, url: 'https://github.com' },
    { name: 'LinkedIn', icon: <FiLinkedin size={20} />, url: 'https://linkedin.com' },
  ];

  return (
    <section id="contact" className="section-padding contact-section position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-container" data-aos="fade-up">
          <h5 className="text-uppercase text-center text-primary fw-semibold mb-2" style={{ letterSpacing: '2px' }}>
            Get In Touch
          </h5>
          <h2>Contact Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row g-5 mt-2">
          {/* Left Column: Direct Info & Google Map */}
          <div className="col-lg-5" data-aos="fade-right" data-aos-delay="100">
            <h3 className="fw-bold mb-4">Let's Connect</h3>
            <p className="text-muted mb-4 small leading-relaxed">
              If you have any project ideas, software employment offers, or simple general inquiries, feel free to contact me. I will respond to your queries as soon as possible.
            </p>

            {/* Contact Info Cards */}
            <div className="d-flex flex-column gap-3 mb-4">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx} 
                  className="d-flex align-items-center gap-3 p-3 rounded-3"
                  style={{
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  <div className="text-primary">{detail.icon}</div>
                  <div>
                    <h5 className="small fw-semibold text-muted mb-0">{detail.label}</h5>
                    {detail.link ? (
                      <a href={detail.link} className="text-color-main text-decoration-none fw-medium small">
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-color-main fw-medium small">{detail.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Grid */}
            <div className="d-flex gap-3 mb-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-btn d-flex align-items-center justify-content-center"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Google Map removed per request */}
          </div>

          {/* Right Column: Contact Form */}
          <div className="col-lg-7" data-aos="fade-left" data-aos-delay="200">
            <div className="glass-card contact-form-card" style={{ border: '1px solid var(--card-border)' }}>
              <h3 className="fw-bold mb-4">Send Message</h3>

              {/* Form Success / Error feedback */}
              <AnimatePresence>
                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="alert alert-success d-flex align-items-center gap-2 mb-4"
                  >
                    <FiCheckCircle size={18} />
                    <span>Thank you! Your message has been sent successfully.</span>
                  </motion.div>
                )}
                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="alert alert-danger d-flex align-items-center gap-2 mb-4"
                  >
                    <FiAlertCircle size={18} />
                    <span>Failed to send your message. Please try again.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-4">
                  {/* Name field */}
                  <div className="col-md-6">
                    <div className="form-floating position-relative">
                      <input 
                        type="text" 
                        className={`form-control custom-input ${errors.name ? 'is-invalid' : ''}`}
                        id="name" 
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="name">Your Name</label>
                      {errors.name && (
                        <div className="invalid-feedback d-flex align-items-center gap-1 mt-1">
                          <FiAlertCircle size={14} />
                          <span>{errors.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="col-md-6">
                    <div className="form-floating position-relative">
                      <input 
                        type="email" 
                        className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                        id="email" 
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="email">Your Email</label>
                      {errors.email && (
                        <div className="invalid-feedback d-flex align-items-center gap-1 mt-1">
                          <FiAlertCircle size={14} />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subject field */}
                  <div className="col-12">
                    <div className="form-floating position-relative">
                      <input 
                        type="text" 
                        className={`form-control custom-input ${errors.subject ? 'is-invalid' : ''}`}
                        id="subject" 
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="subject">Subject</label>
                      {errors.subject && (
                        <div className="invalid-feedback d-flex align-items-center gap-1 mt-1">
                          <FiAlertCircle size={14} />
                          <span>{errors.subject}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="col-12">
                    <div className="form-floating position-relative">
                      <textarea 
                        className={`form-control custom-input ${errors.message ? 'is-invalid' : ''}`}
                        id="message" 
                        placeholder="Your Message"
                        style={{ height: '150px' }}
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                      <label htmlFor="message">Your Message</label>
                      {errors.message && (
                        <div className="invalid-feedback d-flex align-items-center gap-1 mt-1">
                          <FiAlertCircle size={14} />
                          <span>{errors.message}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 mt-4">
                    <motion.button 
                      whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn btn-premium w-100 d-flex align-items-center justify-content-center gap-2 py-3"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <FiSend />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
