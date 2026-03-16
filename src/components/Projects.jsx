import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="heading-secondary">Featured Projects</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          marginTop: '3rem'
        }}>
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={project.id} className="glass-panel" style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                overflow: 'hidden',
                position: 'relative',
                animation: `fadeIn 1s ease forwards ${index * 0.2}s`,
                opacity: 0
              }}>
                {/* Glow effect on hover */}
                <div className="card-glow" style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle, rgba(176, 38, 255, 0.1) 0%, transparent 60%)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  pointerEvents: 'none',
                  zIndex: 0
                }}></div>

                <div style={{ padding: '2.5rem 2rem 1.5rem', flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(0, 240, 255, 0.1)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-cyan)'
                    }}>
                      <Icon size={24} />
                    </div>
                    
                    <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                      <Github size={22} />
                    </a>
                  </div>
                  
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ padding: '0 2rem 2rem', zIndex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
                    {project.techStack.map((tech, i) => (
                      <span key={i} style={{
                        color: 'var(--accent-cyan)',
                        fontSize: '0.8rem',
                        fontFamily: 'monospace',
                        background: 'rgba(0, 240, 255, 0.05)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        border: '1px solid rgba(0, 240, 255, 0.1)'
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CSS purely for the hover effect child element via injecting a style tag */}
                <style dangerouslySetInnerHTML={{__html: `
                  .glass-panel:hover .card-glow { opacity: 1 !important; transform: rotate(10deg); }
                `}} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
