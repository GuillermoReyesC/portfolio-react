import React, { useState, useRef, useEffect } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiDotNet,
  SiLaravel,
  SiNodeDotJs,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiGithub,
  SiWordpress,
} from "react-icons/si/index.js";
import {
  FaMicrosoft,
  FaCode,
  FaLink,
  FaExchangeAlt,
} from "react-icons/fa/index.js";
import { DiVisualstudio } from "react-icons/di/index.js";

const skillCategories = [
  {
    id: "frontend",
    name: "Frontend",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
        gradient: "from-cyan-500 to-blue-600",
    skills: [
      { name: "HTML5", level: 85, icon: <SiHtml5 className="w-7 h-7 text-orange-500" /> },
      { name: "CSS3/Tailwind", level: 85, icon: <SiCss3 className="w-7 h-7 text-blue-500" /> },
      { name: "JavaScript", level: 75, icon: <SiJavascript className="w-7 h-7 text-yellow-400" /> },
      { name: "React.js", level: 65, icon: <SiReact className="w-7 h-7 text-cyan-400" /> },
      { name: "TypeScript", level: 40, icon: <SiTypescript className="w-7 h-7 text-blue-400" /> },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
        gradient: "from-violet-500 to-purple-600",
    skills: [
      { name: "C#", level: 60, icon: <SiDotNet className="w-7 h-7 text-purple-400" /> },
      { name: "ASP.NET", level: 55, icon: <SiDotNet className="w-7 h-7 text-violet-400" /> },
      { name: ".NET Core", level: 50, icon: <SiDotNet className="w-7 h-7 text-slate-300" /> },
      { name: "PHP / Laravel", level: 55, icon: <SiLaravel className="w-7 h-7 text-red-400" /> },
      { name: "Node.js", level: 45, icon: <SiNodeDotJs className="w-7 h-7 text-green-400" /> },
    ],
  },
  {
    id: "database",
    name: "Bases de Datos",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
        gradient: "from-amber-500 to-orange-600",
        skills: [
      { name: "SQL Server", level: 65, icon: <FaMicrosoft className="w-7 h-7 text-orange-400" /> },
      { name: "MySQL", level: 60, icon: <SiMysql className="w-7 h-7 text-blue-400" /> },
      { name: "MongoDB", level: 40, icon: <SiMongodb className="w-7 h-7 text-green-500" /> },
      { name: "PostgreSQL", level: 50, icon: <SiPostgresql className="w-7 h-7 text-sky-400" /> },
    ],
  },
  {
    id: "tools",
    name: "Herramientas",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
                gradient: "from-emerald-500 to-teal-600",
    skills: [
      { name: "Git / GitHub", level: 70, icon: <SiGithub className="w-7 h-7 text-white" /> },
      { name: "WordPress", level: 70, icon: <SiWordpress className="w-7 h-7 text-blue-300" /> },
      { name: "ETL (SSIS)", level: 55, icon: <FaExchangeAlt className="w-6 h-6 text-teal-400" /> },
      { name: "Visual Studio 2022", level: 60, icon: <DiVisualstudio className="w-7 h-7 text-violet-400" /> },
            { name: "VS Code", level: 75, icon: <FaCode className="w-6 h-6 text-sky-400" /> },
      { name: "REST APIs", level: 65, icon: <FaLink className="w-6 h-6 text-emerald-400" /> },
    ],
  },
];

function SkillOrb({ name, level, icon, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div ref={ref} className="group relative flex flex-col items-center gap-2 p-3">
      {/* Círculo de progreso circular */}
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
          {/* Fondo circular */}
          <circle
            cx="40" cy="40" r="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-gray-700"
          />
          {/* Barra de progreso */}
          <circle
            cx="40" cy="40" r="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 34}`}
            strokeDashoffset={isVisible ? `${2 * Math.PI * 34 * (1 - level / 100)}` : `${2 * Math.PI * 34}`}
            className="text-cyan-400 transition-all duration-1000 ease-out"
            style={{ filter: "drop-shadow(0 0 6px rgba(6, 182, 212, 0.5))" }}
          />
        </svg>
                {/* Icono en el centro */}
                <div className="absolute inset-0 flex items-center justify-center">
          <div className="transition-transform duration-300 group-hover:scale-110">{icon}</div>
        </div>
      </div>
      {/* Nombre */}
      <span className="text-xs text-gray-400 font-medium text-center group-hover:text-white transition-colors">
        {name}
      </span>
      {/* Porcentaje flotante en hover */}
      <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white border border-cyan-500/50 rounded-full px-2 py-0.5 text-xs text-cyan-400 font-bold shadow-lg shadow-cyan-500/20">
        {level}%
      </div>
    </div>
  );
}

export default function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const activeData = skillCategories.find((c) => c.id === activeCategory);

  return (
    <section
      id="skills-bar"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-transparent to-gray-900/50" />

      <div className="relative container px-5 mx-auto">
        {/* Encabezado */}
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-900/20 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-mono tracking-wider mb-4">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            Competencias Técnicas
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Mi Stack
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Tecnologías con las que he trabajado profesionalmente, ordenadas por categoría y nivel de dominio.
          </p>
        </div>

        {/* Tabs de categorías */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${
                activeCategory === cat.id
                  ? `bg-gradient-to-r ${cat.gradient} text-white border-transparent shadow-lg`
                  : "bg-gray-800/50 text-gray-400 border-gray-700 hover:border-gray-500 hover:text-gray-300"
              }`}
            >
              <span className={activeCategory === cat.id ? "text-white" : "text-gray-500"}>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de skills */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 justify-items-center">
            {activeData.skills.map((skill, i) => (
              <SkillOrb key={skill.name} {...skill} index={i} />
            ))}
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-gray-600 text-xs">
            <span className="w-20 h-px bg-gray-700" />
            <span>Haz clic en las categorías para explorar</span>
            <span className="w-20 h-px bg-gray-700" />
          </div>
        </div>
      </div>
    </section>
  );
}
