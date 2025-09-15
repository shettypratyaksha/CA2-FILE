import React from "react";

export default function Project({ project }) {
  return (
    <div className="project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p><strong>Type:</strong> {project.type}</p>
      <p><strong>Domain:</strong> {project.domain}</p>
      <p><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
      <a href={project.link} target="_blank" rel="noopener noreferrer">
       View Project
      </a>


    </div>
  );
}
