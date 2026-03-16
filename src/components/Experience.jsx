import React from 'react';
import { experience } from '../data';

const Experience = () => {
  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="heading-secondary">Experience & Education</h2>
        
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative'
        }}>
          {/* Vertical Line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '0',
            bottom: '0',
            width: '2px',
            background: 'var(--glass-border)'
          }}></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {experience.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: '2rem',
                  position: 'relative',
                  opacity: 0,
                  animation: `slideUp 0.8s ease forwards ${index * 0.2}s`
                }}>
                  {/* Timeline Dot & Icon */}
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: item.type === 'work' ? 'var(--accent-cyan)' : 'var(--accent-purple)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 2,
                    flexShrink: 0,
                    boxShadow: `0 0 15px ${item.type === 'work' ? 'rgba(0, 240, 255, 0.4)' : 'rgba(176, 38, 255, 0.4)'}`
                  }}>
                    <Icon size={20} color="#fff" />
                  </div>

                  {/* Content Card */}
                  <div className="glass-panel" style={{
                    padding: '2rem',
                    flex: 1,
                    position: 'relative'
                  }}>
                    {/* Connecting triangle */}
                    <div style={{
                      position: 'absolute',
                      left: '-10px',
                      top: '15px',
                      width: '0',
                      height: '0',
                      borderTop: '10px solid transparent',
                      borderBottom: '10px solid transparent',
                      borderRight: '10px solid var(--glass-border)'
                    }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: '600', color: 'var(--text-primary)' }}>{item.title}</h3>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', fontWeight: '500' }}>{item.organization}</h4>
                      </div>
                      <span style={{
                        padding: '0.4rem 1rem',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        color: 'var(--text-secondary)'
                      }}>
                        {item.duration}
                      </span>
                    </div>
                    
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
