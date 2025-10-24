import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Cohort Management System",
    description:
      "Learner and cohort management with assignment flows and auto-refresh UX.",
    tech: ["React", "Spring Boot", "PostgreSQL", "Axios", "TailwindCSS"],
    img: "/images/cohort.png",
    repo: "#",
    demo: "#",
  },
  {
    title: "Online Housing System",
    description:
      "Property browsing and management with auth and Redux Toolkit state.",
    tech: ["React", "Redux Toolkit", "Spring Boot", "SQL Server"],
    img: "/images/housing.png",
    repo: "https://github.com/rohit9304/Housing-system",
    demo: "#",
  },
  {
    title: "IBM Microservices (Work)",
    description:
      "Containerized microservices deployed to IBM Cloud with caching & CI/CD.",
    tech: ["Spring Boot", "Docker", "IBM Cloud", "GitHub Actions"],
    img: "/images/ibm-micro.png",
    repo: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-8">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  );
}
