import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Yoni Barkan</span>
          </h1>
          <p className="hero-subtitle">
            VP Product Management – Innovation & Assets at Deloitte Consulting
          </p>
          <p className="hero-description">
            Senior product leader with 20+ years of experience driving innovation and transformation 
            within global consulting organizations. I specialize in leveraging Generative AI, 
            emerging technologies, and strategic product leadership to deliver transformative 
            business solutions that drive growth and operational efficiency.
          </p>
          
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => document.getElementById('experience').scrollIntoView({ behavior: 'smooth' })}
            >
              View My Experience
            </button>
          </div>

          <div className="hero-social">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href="mailto:your.email@example.com" className="social-link">
              <FaEnvelope />
            </a>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="hero-avatar">
            <div className="avatar-placeholder">
              <span>YB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
