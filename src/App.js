import React from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import SkillsGrid from "./components/SkillsGrid";
import Testimonials from "./components/Testimonials";
import WorkMap from "./components/WorkMap";

export default function App() {
  return (
    <main className="text-gray-400 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 body-font overflow-x-hidden">
      <Navbar />
      <About />
      <Projects />
      <SkillsGrid />
      <WorkMap />
      <Testimonials />
      <Contact />
    </main>
  );
}
