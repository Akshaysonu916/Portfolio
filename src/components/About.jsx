import React from 'react';
import { User, Code, Server, Lightbulb } from 'lucide-react';
import { personalInfo } from '../data';

const About = () => {
  const cards = [
    {
      icon: <Server size={32} color="var(--accent-purple)" />,
      title: "Backend Development",
      desc: "Robust architecure with Python & Django"
    },
    {
      icon: <Lightbulb size={32} color="var(--accent-cyan)" />,
      title: "AI Integration",
      desc: "Smart features using NLP & ML"
    },
    {
      icon: <Code size={32} color="#fff" />,
      title: "Interactive UI",
      desc: "Dynamic web experiences"
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="heading-secondary">About Me</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
          marginTop: '3rem'
        }}>
          {/* Text Content */}
          <div className="glass-panel" style={{ padding: '3rem', position: 'relative' }}>
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              width: '60px',
              height: '60px',
              background: 'var(--accent-gradient)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(176, 38, 255, 0.4)'
            }}>
              <User size={30} color="#fff" />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              {personalInfo.bio.map((paragraph, index) => (
                <p key={index} style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '1.05rem',
                  lineHeight: '1.8'
                }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Value Props */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>
            {cards.map((card, index) => (
              <div key={index} className="glass-panel" style={{
                padding: '2rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.5rem',
                transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.borderColor = 'var(--accent-cyan)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}>
                <div style={{
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {card.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 600 }}>{card.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
