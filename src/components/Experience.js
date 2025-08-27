import React from 'react';
import { FaCalendar, FaMapMarkerAlt, FaExternalLinkAlt, FaBuilding, FaUsers, FaChartLine } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="experience-content">
          <div className="experience-item">
            <div className="experience-header">
              <h3>VP Product Management – Innovation & Assets</h3>
              <div className="experience-meta">
                <span><FaBuilding /> Deloitte Consulting, New York</span>
                <span><FaCalendar /> January 2021 - Present</span>
              </div>
            </div>
            <p>
              Senior product leader driving innovation and technology transformation at one of the world's largest consulting firms.
            </p>
            <ul>
              <li>Led Product and Architecture for 'AI Assist', a suite of SDLC tools embedding GenAI at each lifecycle step, enabling 30%+ efficiency gains</li>
              <li>Led Technology and Innovation team within Assets and Hybrid Business Ventures, focusing on Generative AI transformation</li>
              <li>Created and led Product and Engineering for TrueServe, a pioneering suite leveraging Conversational AI, CRM, and GenAI technology</li>
              <li>Manage a dynamic, 60+ person cross-functional team of product management, design, and development professionals</li>
              <li>Influenced over $60M in Deloitte services revenue across Healthcare, Financial Services and Tech sectors</li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-header">
              <h3>VP and Global Head of Product and Innovation</h3>
              <div className="experience-meta">
                <span><FaBuilding /> Appirio, A Wipro Company, New York</span>
                <span><FaCalendar /> July 2018 - January 2021</span>
              </div>
            </div>
            <p>
              Global leadership role managing product strategy and innovation across multiple Salesforce-based solutions.
            </p>
            <ul>
              <li>Managed a global cross-functional team of over 40 people including product design, management, development, and support</li>
              <li>Developed and launched 3 new products on Salesforce's AppExchange: Estimator, Appirio DX, and Appirio PURVUE</li>
              <li>Designed industry solutions for Financial Services, Health Care, Retail, Higher Education, Energy Utilities and Automotive</li>
              <li>Drove upwards of $61M revenue over 2 years</li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-header">
              <h3>Director - Global Solutions and Innovation</h3>
              <div className="experience-meta">
                <span><FaBuilding /> Appirio, A Wipro Company, New York</span>
                <span><FaCalendar /> April 2017 - July 2018</span>
              </div>
            </div>
            <p>
              Led solution development and innovation initiatives driving growth and thought leadership.
            </p>
            <ul>
              <li>Led the Solution and Innovation team, developing solutions that drove growth and highlighted thought leadership</li>
              <li>Built 9+ Salesforce Community and Lightning Bolt solutions across multiple industries</li>
              <li>Influenced $80+ million in revenue through strategic solution design</li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-header">
              <h3>Solution Architect</h3>
              <div className="experience-meta">
                <span><FaBuilding /> Appirio, A Wipro Company, New York</span>
                <span><FaCalendar /> November 2014 - April 2017</span>
              </div>
            </div>
            <p>
              Technical leadership role driving revenue through innovative Salesforce solutions.
            </p>
            <ul>
              <li>Partnered with Sales Leadership to drive $15+ million in revenue in 2015 and $20+ million in 2016</li>
              <li>Designed and implemented solutions for complex businesses, non-profits and government agencies</li>
              <li>Unique focus on enterprise non-profit solutions including NGO Connect and Nonprofit Success Pack</li>
              <li>President's Club 2016 and Solution Architect of the Year</li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-header">
              <h3>Manager - Global Services</h3>
              <div className="experience-meta">
                <span><FaBuilding /> Acumen Solutions, New York</span>
                <span><FaCalendar /> 2011 - 2014</span>
              </div>
            </div>
            <p>
              Managed Salesforce implementations and technical solutions across multiple industries.
            </p>
            <ul>
              <li>Designed Salesforce-based technical solutions for healthcare, med-tech, education, and government agencies</li>
              <li>Managed teams of business analysts and developers</li>
              <li>Provided sales engineering support during pre-sales activities</li>
            </ul>
          </div>

          <div className="experience-item">
            <div className="experience-header">
              <h3>Additional Leadership Experience</h3>
              <div className="experience-meta">
                <span><FaUsers /> MSCI, Scholastic, Kaplan Test Prep</span>
                <span><FaCalendar /> 2005 - 2011</span>
              </div>
            </div>
            <p>
              Progressive experience in business analysis, systems development, and process optimization.
            </p>
            <ul>
              <li>Led Salesforce instance merger analysis during MSCI acquisition of RiskMetrics</li>
              <li>Developed enterprise business analytics solution reducing operating costs by 37% at Scholastic</li>
              <li>Designed and deployed CRM system increasing close rates and outbound call activity at Kaplan</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
