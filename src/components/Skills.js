import { BadgeCheckIcon, ChipIcon } from "@heroicons/react/solid";
import React from "react";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-800/30 py-20">
      <div className="container px-5 py-10 mx-auto">
        <div className="text-center mb-16">
          <div className="w-full flex justify-center mb-4">
            <span className="text-5xl">🛠️</span>
          </div>
          <h1 className="sm:text-4xl text-3xl font-medium title-font text-white mb-4">
            Habilidades &amp; Tecnologías
          </h1>
          <p className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-400">
            Tecnologías con las que he trabajado, algunas con más profundidad que otras, 
            pero siempre aprendiendo algo nuevo.
          </p>
        </div>
        
        <div className="flex flex-wrap lg:w-4/5 sm:mx-auto sm:mb-2">
          {skills.map((skill) => (
            <div key={skill} className="p-2 sm:w-1/2 w-full">
              <div className="bg-gray-800/80 border border-gray-700/50 hover:border-cyan-500/30 rounded-xl flex p-4 h-full items-center transition-all duration-300 group">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                  <BadgeCheckIcon className="text-white w-5 h-5" />
                </div>
                <span className="title-font font-medium text-gray-300 group-hover:text-white transition-colors">
                  {skill}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
