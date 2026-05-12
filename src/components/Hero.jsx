import React from 'react';

const Hero = () => {
  const skills = [
    'AWS', 'Azure', 'Kubernetes', 'Terraform', 
    'GitHub Actions', 'Datadog', 'Ansible', 'Docker',
    'CI/CD', 'Linux'
  ];

  return (
    <section className="hero-section container" id="about">
      <div className="hero-content">
        <div className="glass-card profile-card">
          <div className="profile-image-placeholder">
            <span>HJ</span>
          </div>
          <h1>Hareesh Kumar Jallu</h1>
          <h2 className="text-accent">DevOps & Cloud Operations Engineer</h2>
          <p className="bio text-secondary">
            Dynamic and results-driven DevOps Engineer with over 5+ years of expertise in cloud infrastructure, IaC tools, and DevOps practices. Adept at driving cost optimization, reducing deployment time, and ensuring 100% system reliability. Experienced in collaborating with cross-functional teams to achieve operational excellence.
          </p>
        </div>

        <div className="stats-grid">
          <div className="glass-card stat-card">
            <h3>5+</h3>
            <p className="text-secondary">Years Experience</p>
          </div>
          <div className="glass-card stat-card">
            <h3>100%</h3>
            <p className="text-secondary">System Reliability</p>
          </div>
          <div className="glass-card stat-card">
            <h3>2+</h3>
            <p className="text-secondary">Cloud Platforms</p>
          </div>
        </div>

        <div className="glass-card skills-card">
          <h3>Core Technologies</h3>
          <div className="skills-tags">
            {skills.map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
