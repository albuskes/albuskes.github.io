import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to My Portfolio</h1>
        <p>I'm a passionate developer creating amazing web experiences</p>
        <Link to="/about" className="cta-button">Learn More About Me</Link>
      </section>
      
      <section className="features">
        <h2>What I Do</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Web Development</h3>
            <p>Creating responsive and modern web applications using the latest technologies.</p>
          </div>
          <div className="feature-card">
            <h3>UI/UX Design</h3>
            <p>Designing intuitive and beautiful user interfaces that delight users.</p>
          </div>
          <div className="feature-card">
            <h3>Problem Solving</h3>
            <p>Tackling complex challenges with creative and efficient solutions.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
