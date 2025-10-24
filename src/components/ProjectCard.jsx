import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project }) {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl transition"
    >
      <div className="h-44 bg-slate-700">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-300">{project.description}</p>
        <div className="mt-3 flex gap-2 flex-wrap">
          {project.tech.map((t) => (
            <span key={t} className="text-xs bg-slate-700 px-2 py-1 rounded">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex gap-3">
          {project.demo && (
            <a href={project.demo} className="text-teal-300 text-sm">
              Live
            </a>
          )}
          {project.repo && (
            <a href={project.repo} className="text-slate-300 text-sm">
              Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
