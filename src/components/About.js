import React from "react";

export default function About() {
  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Fondo con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800" />
      
      <div className="relative container mx-auto flex px-10 py-20 md:flex-row flex-col items-center">
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          {/* Etiqueta */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-900/30 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-mono tracking-wider mb-6">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            Disponible para proyectos
          </div>
          
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-white">
            Hola, Soy <span className="text-cyan-400">Guillermo </span>
            <br className="hidden lg:inline-block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              Full Stack Developer
            </span>
          </h1>
            
          <p className="mb-8 leading-relaxed text-gray-300 max-w-lg">
            Desarrollador Full-Stack con experiencia profesional en tecnologías 
            <span className="text-cyan-400 font-semibold"> Microsoft</span> como ASP.NET, .NET Core, 
            también trabajo con <span className="text-blue-400 font-semibold">JavaScript</span> con React, Node.js y más.
            <br /><br />
            Actualmente trabajo en <a href="https://www.viumi.cl/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">Viumi Ltda.</a>, 
            donde desarrollamos soluciones web y aplicaciones a medida, además de dar soporte y analizar grandes volúmenes de
            datos con SQL Server y realizar procesos de ETL
            
            <br /><br />
            He trabajado en proyectos que abarcan desde el desarrollo de interfaces de usuario atractivas y funcionales,
            hasta la lógica de negocio en el backend, siguiendo buenas prácticas de desarrollo y asegurando la calidad del código y las respectivas reglas de negocio.
          </p>
  
          
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-white bg-gradient-to-r from-cyan-500 to-blue-600 border-0 py-3 px-8 focus:outline-none hover:shadow-lg hover:shadow-cyan-500/25 rounded-lg text-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Trabajemos Juntos
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-gray-400 bg-gray-800 border border-gray-700 py-3 px-8 focus:outline-none hover:bg-gray-700 hover:text-white rounded-lg text-lg transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Ver Proyectos
            </a>
          </div>
        </div>
        
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <div className="relative">
            {/* Círculo decorativo detrás */}
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-full blur-3xl" />
            
            <img
              className="relative object-cover object-center rounded-2xl shadow-2xl border border-gray-700/50"
              alt="Guillermo Reyes"
              src="me_again.jpg"
            />
            
            {/* Badge de experiencia */}
            <div className="absolute -bottom-4 -right-4 bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🚀</div>
                <div>
                  <div className="text-white font-bold">4+ años</div>
                  <div className="text-gray-400 text-xs">Experiencia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
