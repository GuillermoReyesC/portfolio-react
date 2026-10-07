import React from "react";
import { testimonials } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-800/20">
      <div className="container px-5 py-10 mx-auto text-center">
        <div className="w-full flex justify-center mb-4">
          <span className="text-5xl">💬</span>
        </div>
        <h1 className="sm:text-4xl text-3xl font-medium title-font text-white mb-4">
          Opiniones de personas con las que he trabajado
        </h1>
        <p className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-400 mb-12">
          Referencias y comentarios de personas con las que he trabajado, ya sea en proyectos profesionales, colaborativos o personales.
        </p>
        <div className="flex flex-wrap m-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="p-4 md:w-1/2 w-full">
              <div className="h-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-500/30 p-8 rounded-xl transition-all duration-300">
                {/* Comillas decorativas */}
                <div className="text-4xl text-cyan-400/20 mb-4 text-left leading-none">"</div>
                <p className="leading-relaxed mb-6 text-gray-300 italic">
                  {testimonial.quote}
                </p>
                <div className="inline-flex items-center border-t border-gray-700/50 pt-4 w-full">
                  <img
                    alt={testimonial.name}
                    src={testimonial.image}
                    className="w-12 h-12 rounded-full flex-shrink-0 object-cover object-center ring-2 ring-cyan-500/30"
                  />
                  <span className="flex-grow flex flex-col pl-4 text-left">
                    <span className="title-font font-medium text-white">
                      {testimonial.name}
                    </span>
                    <span className="text-cyan-400 text-sm uppercase tracking-wider">
                      {testimonial.company}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
