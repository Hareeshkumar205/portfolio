import React from 'react';


const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Cloud Infrastructure as Code",
      description: "A complete AWS architecture deployed via Terraform including VPCs, EKS clusters, and RDS databases.",
      link: "#",
      tags: ["Terraform", "AWS", "EKS"]
    },
    {
      id: 2,
      title: "Automated Deployment Pipeline",
      description: "Zero-downtime deployment pipeline using GitHub Actions, Docker, and ArgoCD.",
      link: "#",
      tags: ["GitHub Actions", "Docker", "ArgoCD"]
    },
    {
      id: 3,
      title: "Developer Portal",
      description: "Internal developer portal built with React to manage microservices and view deployment status.",
      link: "#",
      tags: ["React", "Node.js", "Express"]
    }
  ];

  return (
    <section className="section container" id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="glass-card project-card">
            <h3>{project.title}</h3>
            <p className="text-secondary">{project.description}</p>
            <div className="skills-tags mt-3">
              {project.tags.map(tag => (
                <span key={tag} className="skill-tag small">{tag}</span>
              ))}
            </div>
            <a href={project.link} className="project-link text-accent mt-4">View Project &rarr;</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
