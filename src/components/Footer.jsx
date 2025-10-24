import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 mt-12">
      <div className="container mx-auto px-6 text-center text-slate-400">
        <div>Built with React, TailwindCSS • Rohit Sharma • Bengaluru</div>
        <div className="mt-2">
          LinkedIn:{" "}
          <a href="https://linkedin.com/in/rohit9304" className="text-teal-300">
            rohit9304
          </a>
        </div>
      </div>
    </footer>
  );
}
