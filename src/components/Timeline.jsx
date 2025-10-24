import React from "react";
import { motion } from "framer-motion";

const items = [
  {
    title: "Application Developer — IBM India Pvt. Ltd",
    date: "Feb 2024 - Present",
    bullets: [
      "React.js frontend, Redux Toolkit, Spring Boot microservices",
      "Deployed containerized services to IBM Cloud with CI/CD",
      "Reduced frontend load times by ~20% through refactor and lazy loading",
    ],
  },
  {
    title: "Software Developer — NetSrishti LLP",
    date: "Aug 2023 - Jan 2024",
    bullets: [
      "Worked on frontend and testing using React and Redux Toolkit",
      "Implemented RESTful APIs and collaborated with clients",
      "Used Jira and Git in Agile sprints",
    ],
  },
];

export default function Timeline() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6">Experience</h2>
      <div className="space-y-6">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            className="bg-slate-800 p-5 rounded-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{it.title}</div>
                <div className="text-sm text-slate-400">{it.date}</div>
              </div>
            </div>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              {it.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
