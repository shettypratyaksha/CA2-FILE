import React, { useState } from "react";
import Project from "./Project";

const projectsData = [
  {
    title: "Finance Tracker",
    description: "Track income, expenses and generate charts.",
    type: "Personal",
    domain: "FS",
    technologies: ["React", "Chart.js"],
    link: "https://shettypratyaksha.github.io/FINANCE-TRACKER-APP/",
  },
  {
    title: "Library Management",
    description: "DBMS project for book and member tracking.",
    type: "Course",
    domain: "DBMS",
    technologies: ["MySQL", "PHP"],
    link: "#",
  },
  {
    title: "FS Practical",
    description: "Practicals built with React framework.",
    type: "Personal",
    domain: "FS",
    technologies: ["React", "CSS"],
    link: "http://localhost:3001/",
  },
];

export default function Portfolio() {
  const [filters, setFilters] = useState({ type: [], domain: [], technologies: [] });

  const handleFilterChange = (category, value) => {
    setFilters((prev) => {
      const isSelected = prev[category].includes(value);
      return {
        ...prev,
        [category]: isSelected
          ? prev[category].filter((v) => v !== value)
          : [...prev[category], value],
      };
    });
  };

  const filteredProjects = projectsData.filter((p) => {
    const typeMatch = filters.type.length === 0 || filters.type.includes(p.type);
    const domainMatch = filters.domain.length === 0 || filters.domain.includes(p.domain);
    const techMatch =
      filters.technologies.length === 0 ||
      filters.technologies.every((t) => p.technologies.includes(t));

    return typeMatch && domainMatch && techMatch;
  });

  // Collect all unique technologies from projects but exclude CSS & Chart.js
  const allTechnologies = [...new Set(
    projectsData.flatMap((p) => p.technologies)
  )].filter((tech) => tech !== "CSS" && tech !== "Chart.js");

  return (
    <section className="portfolio">
      <h1>Projects : </h1>

      {/* Filters */}
      <div className="filters">
        <div>
          <h3>Filter by Type:</h3>
          {["Course", "Personal"].map((type) => (
            <label key={type}>
              <input
                type="checkbox"
                checked={filters.type.includes(type)}
                onChange={() => handleFilterChange("type", type)}
              />{" "}
              {type}
            </label>
          ))}
        </div>

        <div>
          <h3>Filter by Domain:</h3>
          {["FS", "DBMS"].map((domain) => (
            <label key={domain}>
              <input
                type="checkbox"
                checked={filters.domain.includes(domain)}
                onChange={() => handleFilterChange("domain", domain)}
              />{" "}
              {domain}
            </label>
          ))}
        </div>

        <div>
          <h3>Filter by Technology:</h3>
          {allTechnologies.map((tech) => (
            <label key={tech}>
              <input
                type="checkbox"
                checked={filters.technologies.includes(tech)}
                onChange={() => handleFilterChange("technologies", tech)}
              />{" "}
              {tech}
            </label>
          ))}
        </div>
      </div>

      {/* Project List */}
      <div className="projects">
        {filteredProjects.map((project, idx) => (
          <Project key={idx} project={project} />
        ))}
      </div>
    </section>
  );
}
