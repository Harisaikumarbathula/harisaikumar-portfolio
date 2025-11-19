import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  // Theme state
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Apply theme to HTML tag for Bootstrap 5.3
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main className="flex-grow-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Contact />
    </div>
  );
}

export default App;