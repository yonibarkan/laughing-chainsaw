import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGit, FaGithub, FaCode, FaUsers, FaChartLine, FaLightbulb, FaRocket, FaCogs } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skills = [
    {
      name: 'Product Management',
      icon: <FaUsers />,
      level: 'Expert',
      description: 'Product vision, roadmap development, and end-to-end lifecycle management'
    },
    {
      name: 'AI & Machine Learning',
      icon: <FaLightbulb />,
      level: 'Expert',
      description: 'Generative AI, Predictive AI, Agentic Frameworks, and AI integration'
    },
    {
      name: 'Salesforce Platform',
      icon: <FaCogs />,
      level: 'Expert',
      description: 'Sales Cloud, Service Cloud, Force.com, Lightning, and AppExchange development'
    },
    {
      name: 'Solution Architecture',
      icon: <FaRocket />,
      level: 'Expert',
      description: 'Technical solution design, CRM systems, and enterprise architecture'
    },
    {
      name: 'Team Leadership',
      icon: <FaUsers />,
      level: 'Expert',
      description: 'Cross-functional team management, executive engagement, and strategic leadership'
    },
    {
      name: 'Business Strategy',
      icon: <FaChartLine />,
      level: 'Expert',
      description: 'Revenue growth, market expansion, and strategic business development'
    }
  ];

  const technicalSkills = [
    'React & Modern Web Development',
    'API Design & Integration',
    'Cloud Architecture (AWS, Azure)',
    'DevOps & CI/CD Practices',
    'Data Analytics & Business Intelligence',
    'UX/UI Design Principles'
  ];

  const industryExpertise = [
    'Healthcare & Life Sciences',
    'Financial Services',
    'Retail & Consumer Goods',
    'Higher Education',
    'Energy & Utilities',
    'Non-Profit & Government'
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-content">
          <div className="current-skills">
            <h3>Core Competencies</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-icon">
                    {skill.icon}
                  </div>
                  <h4>{skill.name}</h4>
                  <span className="skill-level">{skill.level}</span>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="learning-skills">
            <h3>Technical Skills</h3>
            <div className="learning-list">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="learning-item">
                  <span className="learning-dot"></span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="learning-skills">
            <h3>Industry Expertise</h3>
            <div className="learning-list">
              {industryExpertise.map((skill, index) => (
                <div key={index} className="learning-item">
                  <span className="learning-dot"></span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-note">
            <h3>Professional Philosophy</h3>
            <p>
              I believe in driving innovation through strategic product leadership and technical excellence. 
              My approach combines deep industry knowledge with cutting-edge technology to deliver 
              transformative solutions that drive business growth and operational efficiency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
