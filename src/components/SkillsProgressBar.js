import React from "react";
import SkillBar from 'react-skillbars';
import { colors, devSkills } from "../data";

export default function SkillsProgressBar() {
  return (
    <section id="skills-bar" className="py-20">
      <div className="container px-5 py-10 mx-auto">
        <div className="text-center mb-16">
          <div className="w-full flex justify-center mb-4">
            <span className="text-5xl">📊</span>
          </div>
          <h1 className="sm:text-4xl text-3xl font-medium title-font text-white mb-4">
            Nivel de Competencias
          </h1>
          <p className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-400">
            Porcentaje estimado de dominio en cada tecnología.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <SkillBar 
            skills={devSkills} 
            colors={colors} 
            height={'1.8vh'} 
            symbol={'%'} 
            animationDelay={500} 
            animationThreshold={0.6}
          />
        </div>
      </div>
    </section>
  );
}