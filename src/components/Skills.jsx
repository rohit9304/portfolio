import React from "react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "Redux Toolkit", "TailwindCSS", "JavaScript"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Java", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Cloud & DevOps",
    items: ["IBM Cloud", "Docker", "CI/CD", "Caching"],
  },
  { title: "Tools", items: ["Git", "Jira", "Postman", "VS Code"] },
];

export default function Skills() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {skillGroups.map((g) => (
          <motion.div
            key={g.title}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-800 rounded-xl p-5"
          >
            <div className="font-semibold text-teal-300">{g.title}</div>
            <div className="mt-4 flex flex-wrap gap-3">
              {g.items.map((s) => (
                <button
                  key={s}
                  className="px-3 py-1 bg-slate-700/60 rounded-md text-sm hover:bg-slate-600 transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="bg-slate-800 rounded-xl p-5"
        >
          <div className="font-semibold text-teal-300">Highlights</div>
          <ul className="mt-4 space-y-2 text-slate-300">
            <li>
              Reduced frontend load times by 20% via lazy loading and refactor
            </li>
            <li>
              Deployed containerized microservices to IBM Cloud with CI/CD
            </li>
            <li>Designed normalized PostgreSQL schemas and JPA layers</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
