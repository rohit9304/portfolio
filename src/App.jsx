import React from "react";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-slate-100 min-h-screen">
      <header className="sticky top-0 backdrop-blur bg-slate-900/50 z-40">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-semibold">Rohit Sharma</div>
          <nav className="hidden md:flex gap-6 text-slate-300">
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#skills" className="hover:text-white">
              Skills
            </a>
            <a href="#experience" className="hover:text-white">
              Experience
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <section id="projects" className="container mx-auto px-6 py-16">
          <Projects />
        </section>
        <section id="skills" className="container mx-auto px-6 py-16">
          <Skills />
        </section>
        <section id="experience" className="container mx-auto px-6 py-16">
          <Timeline />
        </section>
        <section id="contact" className="container mx-auto px-6 py-16">
          <ContactForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
