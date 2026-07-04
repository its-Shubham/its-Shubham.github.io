import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import AIExpertise from "./components/AIExpertise";
import Experience from "./components/Experience";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CanvasBackground from "./components/ui/CanvasBackground";

export default function App() {
  return (
    <div className="relative min-h-screen text-white selection:bg-accent-indigo selection:text-white antialiased">
      <CanvasBackground />
      
      {/* Textured noise overlay */}
      <div className="noise-overlay" />
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <AIExpertise />
        <Experience />
        <TechStack />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
