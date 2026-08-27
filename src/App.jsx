import React, { useState, useEffect } from 'react';
import BackgroundGlow from './components/BackgroundGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Works from './components/Works';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);

  // Scroll Spy for Navbar Active Item
  useEffect(() => {
    const sections = ["home", "about", "services", "skills", "work", "experience", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0D0221] text-[#F5F3FF] font-body selection:bg-[#D946EF] selection:text-white overflow-x-hidden antialiased">
      <BackgroundGlow />
      <Navbar activeSection={activeSection} />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Works onSelectProject={(p) => setSelectedProject(p)} />
        <ExperienceEducation />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
