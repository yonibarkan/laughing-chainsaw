import React from 'react';
import { FaCode, FaLightbulb, FaUsers, FaRocket, FaChartLine, FaBuilding } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a senior product leader with over 20 years of experience driving innovation and transformation 
              within global consulting organizations. My expertise spans product management, product design, 
              product development, and solution architecture across diverse industries.
            </p>
            <p>
              Currently serving as VP Product Management – Innovation & Assets at Deloitte Consulting, 
              I lead technology and innovation initiatives that leverage Generative AI to transform 
              software development lifecycles and enhance operational efficiency. I manage dynamic, 
              cross-functional teams and have influenced over $60M in services revenue.
            </p>
            <p>
              My background includes leadership roles at Appirio (Wipro), where I served as VP and Global Head 
              of Product and Innovation, developing and launching multiple Salesforce-based solutions that 
              generated over $61M in revenue. I'm passionate about combining deep industry knowledge with 
              cutting-edge technology to deliver transformative business solutions.
            </p>
          </div>
          
          <div className="about-features">
            <div className="feature">
              <div className="feature-icon">
                <FaRocket />
              </div>
              <h3>Product Leadership</h3>
              <p>20+ years driving product strategy and innovation across global organizations</p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <FaLightbulb />
              </div>
              <h3>AI & Innovation</h3>
              <p>Leading Generative AI initiatives and emerging technology transformation</p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <FaBuilding />
              </div>
              <h3>Industry Expertise</h3>
              <p>Deep knowledge across Healthcare, Financial Services, Retail, and Government sectors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
