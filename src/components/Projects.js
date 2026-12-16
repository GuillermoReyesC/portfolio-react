import React, { useState } from "react";
import { projects } from "../data";
import { FaEye } from "react-icons/fa/index.js";

const BrowserPreview = ({ link }) => {
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl border border-gray-700">
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 mx-4 px-3 py-1 bg-gray-700 rounded text-xs text-gray-400 truncate text-center">
          {link.replace("https://", "")}
        </div>
      </div>
      <div className="w-full h-full">
        <iframe
          src={link}
          title="Vista previa del sitio web"
          className="w-full h-full"
          style={{ minHeight: "250px" }}
          sandbox="allow-scripts allow-same-origin"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 cursor-pointer" />
    </div>
  );
};

export default function Projects() {
  const [showMore, setShowMore] = useState(false);
  const websiteProjects = projects.filter((p) => p.category === "website");
  const appProjects = projects.filter((p) => p.category === "app");

  return (
    <section id="projects" className="text-gray-400 bg-gray-900 body-font">
      <div className="container px-5 py-10 mx-auto text-center lg:px-40">
        <div className="flex flex-col w-full mb-20">
          <div className="w-full flex justify-center mb-4">
            <span className="text-6xl">💻</span>
          </div>
          <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-white">
            WebApps & Websites desarrollados
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Tanto como por hobby, cursos de desarrollo, aprendizaje y pruebas técnicas, he logrado
            realizar distintos proyectos, algunos difíciles pero todos entretenidos de hacer.
          </p>
        </div>

        {/* Grid de sitios web */}
        <div className="flex flex-wrap -m-3">
          {websiteProjects.map((project, index) => (
            <div key={index} className="sm:w-1/2 w-full p-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative rounded-lg overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-500"
              >
                <div className="relative w-full h-56 md:h-64">
                  <BrowserPreview link={project.link} />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <h2 className="tracking-widest text-xs title-font font-medium text-cyan-400 mb-1 uppercase">
                      {project.subtitle}
                    </h2>
                    <h1 className="title-font text-base font-medium text-white mb-1">
                      {project.title}
                    </h1>
                    <p className="text-xs text-gray-300 leading-relaxed mb-2">
                      {project.description}
                    </p>
                    {project.techs && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {project.techs.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-[10px] bg-gray-800/80 border border-gray-700 rounded text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs text-cyan-400">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Visitar sitio
                    </span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Apps / Laboratorios */}
        {showMore && (
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
              <div className="pt-8">
                <h3 className="text-lg font-medium text-gray-300 mb-6">
                  Proyectos de pruebas públicos
                </h3>
                <div className="space-y-3">
                  {appProjects.map((app, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-800/30 border border-gray-700 hover:border-cyan-500/30 hover:bg-gray-800/50 transition-all duration-300 group"
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-700/50 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-200 font-medium group-hover:text-cyan-400 transition-colors">
                            {app.title}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {app.techs.map((tech) => (
                            <span
                              key={tech}
                              className="px-1.5 py-0.5 text-[10px] bg-gray-800 border border-gray-700 rounded text-gray-500"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {/* Icono de ojo que previsualiza en hover */}
                        <a
                          href={app.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Vista previa"
                          className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
                        >
                          <FaEye className="w-4 h-4" />
                        </a>
                        {/* Flecha al sitio web */}
                        <a
                          href={app.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Ir al sitio"
                          className="text-gray-600 hover:text-cyan-400 transition-colors flex-shrink-0"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {appProjects.length > 0 && (
          <div className="mt-10">
            <button
              onClick={() => setShowMore(!showMore)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 border border-gray-700 hover:border-cyan-500/50 rounded-xl text-sm text-gray-400 hover:text-white transition-all duration-300 group"
            >
              <span>
                {showMore ? "Ver menos" : `Ver proyectos de pruebas públicos (${appProjects.length})`}
              </span>
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${showMore ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
