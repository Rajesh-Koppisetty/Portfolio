import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div 
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{
        padding: '20px',
        position: 'relative',
        zIndex: 5
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-card text-center"
        style={{
          maxWidth: '500px',
          width: '100%',
          border: '1px solid var(--card-border)'
        }}
      >
        <h1 
          className="text-gradient display-1 fw-bold mb-3"
          style={{ fontSize: '7rem', letterSpacing: '-2px' }}
        >
          404
        </h1>
        <h2 className="fw-semibold mb-3">Page Not Found</h2>
        <p className="text-muted mb-4">
          The page you are looking for might have been removed, had its name changed,
          or is temporarily unavailable.
        </p>
        <Link to="/" className="btn btn-premium d-inline-flex align-items-center gap-2">
          <FiHome size={18} />
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
