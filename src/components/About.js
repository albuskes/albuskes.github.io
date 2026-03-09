import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about">
      <section className="about-header">
        <h1>About Me</h1>
        <Link to="/" className="back-link">← Back to Home</Link>
      </section>
      
      <section className="about-content">
        <div className="about-text">
          <h2>Hello! I'm a Web Developer</h2>
          <p>
            I'm passionate about creating beautiful, functional web applications that make a difference. 
            My journey in web development started with curiosity and has grown into a career I love.
          </p>
          <p>
            I specialize in modern JavaScript frameworks, responsive design, and creating seamless user experiences. 
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
            or sharing knowledge with the developer community.
          </p>
          
          <h3>Skills & Technologies</h3>
          <div className="skills-grid">
            <div className="skill-category">
              <h4>Frontend</h4>
              <ul>
                <li>React</li>
                <li>JavaScript/ES6+</li>
                <li>HTML5 & CSS3</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            <div className="skill-category">
              <h4>Tools</h4>
              <ul>
                <li>Git & GitHub</li>
                <li>VS Code</li>
                <li>Chrome DevTools</li>
                <li>npm/yarn</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
