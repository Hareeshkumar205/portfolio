import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Senior Software Engineer (Cloud Operations)",
      company: "Aptiv",
      period: "Dec 2024 - Present",
      description: "Managed cloud infrastructure across AWS and Azure. Automated infrastructure deployments using GitHub Actions and Terraform following IaC best practices. Monitored infrastructure using Datadog and Opsgenie, and provided weekend on-call support in a global follow-the-sun model.",
      tech: ["AWS", "Azure", "Terraform", "GitHub Actions", "Datadog", "Opsgenie"]
    },
    {
      id: 2,
      role: "DevOps Engineer & Senior DevOps Engineer",
      company: "APCFSS",
      period: "Nov 2021 - Dec 2024",
      description: "Implemented Kubernetes with AWS EKS for backend services and migrated services from EKS to ECS. Automated build and deployment processes using AWS CodePipeline and SonarQube. Managed RDS instances, CloudWatch metrics, and S3/CloudFront for frontend provisioning.",
      tech: ["AWS EKS", "AWS ECS", "CodePipeline", "Kubernetes", "SonarQube", "CloudWatch"]
    },
    {
      id: 3,
      role: "Linux System Engineer",
      company: "Calin Info Systems Pvt. Ltd",
      period: "Aug 2020 - Nov 2021",
      description: "Managed system resources and operated Linux open-source operating systems. Performed regular system backups, recovery procedures, and utilized bash shell scripting for daily automation tasks within a DevOps environment.",
      tech: ["Linux", "Bash Scripting", "System Administration", "Incident Management"]
    }
  ];

  return (
    <section className="section container" id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="experience-list">
        {experiences.map(exp => (
          <div key={exp.id} className="glass-card experience-item">
            <div className="exp-header">
              <h3>{exp.role}</h3>
              <span className="text-accent">{exp.period}</span>
            </div>
            <h4 className="text-secondary">{exp.company}</h4>
            <p>{exp.description}</p>
            <div className="skills-tags mt-3">
              {exp.tech.map(tech => (
                <span key={tech} className="skill-tag small">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
