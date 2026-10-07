import { ArrowRightIcon } from "@heroicons/react/solid";
import React from "react";

export default function Navbar() {
  return (
        <header className="bg-gray-900/90 backdrop-blur-md md:sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-800 flex flex-wrap items-center text-base justify-center">
          <a href="#projects" className="mr-5 text-gray-400 hover:text-cyan-400 transition-colors">
            Proyectos
          </a>
          <a href="#skills" className="mr-5 text-gray-400 hover:text-cyan-400 transition-colors">
            Habilidades
          </a>
          <a href="#testimonials" className="mr-5 text-gray-400 hover:text-cyan-400 transition-colors">
            Testimonios
          </a>
          <a href="https://github.com/GuillermoReyesC" target="_blank" rel="noreferrer" className="mr-5 text-gray-400 hover:text-cyan-400 transition-colors">
            GitHub
          </a>
        </nav>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <a
            href="https://www.linkedin.com/in/guillermo-reyes-dev/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0 py-2 px-4 focus:outline-none hover:shadow-lg hover:shadow-cyan-500/25 rounded-lg text-sm transition-all duration-300"
          >
            Contáctame
            <ArrowRightIcon className="w-4 h-4 ml-1" />
          </a>
        </div>
      </div>
    </header>
  );
}
