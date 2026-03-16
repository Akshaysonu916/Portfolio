import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer style={{
        padding: '2rem 1.5rem',
        textAlign: 'center',
        borderTop: '1px solid var(--glass-border)',
        marginTop: 'auto',
        background: 'var(--bg-secondary)',
        color: 'var(--text-secondary)'
      }}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Akshay Aneesh. All rights reserved.</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Built with React & Vanilla CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
