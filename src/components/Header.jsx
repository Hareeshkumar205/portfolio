import React from 'react';


const Header = () => {
  return (
    <header className="header-glass">
      <div className="container header-content">
        <a href="#" className="logo">
          Hareesh<span className="text-accent">.</span>
        </a>
        
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
        </nav>
        
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="glass-button">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="glass-button">
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
