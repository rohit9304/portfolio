import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[72vh] flex items-center">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
            Rohit Sharma
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl">
            Application Developer — React, Redux Toolkit, Spring Boot. I build
            scalable microservices and fast, responsive UIs deployed to cloud.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/Rohit_Sharma_Resume.pdf"
              className="inline-flex items-center gap-2 bg-teal-400 text-slate-900 px-5 py-2 rounded-md font-medium shadow hover:scale-105 transition"
            >
              Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-slate-600 px-5 py-2 rounded-md text-slate-200 hover:bg-slate-800 transition"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex gap-6 text-slate-300">
            <div>
              <div className="text-2xl font-semibold">2</div>
              <div className="text-sm">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">3+</div>
              <div className="text-sm">Deployed Services</div>
            </div>
            <div>
              <div className="text-2xl font-semibold">20%</div>
              <div className="text-sm">Frontend perf gain</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="w-full h-[360px] rounded-2xl bg-gradient-to-tr from-indigo-700 to-teal-500 shadow-2xl overflow-hidden transform -rotate-3">
              <div className="p-6 text-slate-900">
                <div className="font-bold text-lg">
                  Featured Project Snapshot
                </div>
                <div className="mt-3 text-sm opacity-90">
                  Cohort Management System — React + Spring Boot + PostgreSQL
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="h-28 bg-white/80 rounded-lg" />
                  <div className="h-28 bg-white/80 rounded-lg" />
                  <div className="h-28 bg-white/80 rounded-lg" />
                  <div className="h-28 bg-white/80 rounded-lg" />
                </div>
              </div>
            </div>

            <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-orange-400/30 blur-xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
