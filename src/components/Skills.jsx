import React, { useEffect, useState, useRef } from 'react';
import * as Data from '../data';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Use data from the import, with a fallback to empty object
  const skillsData = Data.skills || {};

  useEffect(() => {
    // We'll use a lower threshold to ensure it triggers early
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px' 
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Safety fallback: If it hasn't triggered in 2 seconds, just show it
    const timer = setTimeout(() => setIsVisible(true), 2000);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
      clearTimeout(timer);
    };
  }, []);

  const getGradient = (index) => {
    const gradients = [
      'linear-gradient(90deg, #00f0ff, #b026ff)',
      'linear-gradient(90deg, #b026ff, #00f0ff)',
      'linear-gradient(90deg, #00f0ff, #ffffff)',
      'linear-gradient(90deg, #ffffff, #b026ff)',
      'linear-gradient(90deg, #b026ff, #ffffff)'
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)', overflow: 'hidden' }} ref={sectionRef}>
      <div className="container">
        <h2 className="heading-secondary">Technical Proficiency</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          marginTop: '3rem'
        }}>
          {Object.entries(skillsData).map(([category, items], index) => (
            <div key={category} className="glass-panel" style={{
              padding: '2.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              animation: `slideUp 0.8s ease forwards ${index * 0.1}s`,
              opacity: 0,
            }}>
              <h3 style={{ 
                fontSize: '1.4rem', 
                textTransform: 'capitalize',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                fontWeight: 600
              }}>
                <span style={{
                  width: '35px',
                  height: '3px',
                  background: getGradient(index),
                  borderRadius: '2px'
                }}></span>
                {category}
              </h3>
              
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}>
                {Array.isArray(items) && items.map((skill, i) => {
                  // Robust data handling: check if it's an object or just a string
                  const isObj = typeof skill === 'object' && skill !== null;
                  const name = isObj ? skill.name : skill;
                  const level = isObj ? (skill.level || 80) : 85; 

                  return (
                    <div key={i} style={{ width: '100%' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '0.7rem'
                      }}>
                        <span style={{ 
                          fontSize: '1.05rem', 
                          fontWeight: 500,
                          color: 'var(--text-primary)'
                        }}>{name}</span>
                        <span style={{ 
                          fontSize: '0.9rem', 
                          fontFamily: 'monospace',
                          color: 'var(--accent-cyan)'
                        }}>{level}%</span>
                      </div>
                      
                      {/* Bar Background */}
                      <div style={{
                        width: '100%',
                        height: '10px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '999px',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.05)'
                      }}>
                        {/* Animated Fill */}
                        <div style={{
                          height: '100%',
                          width: isVisible ? `${level}%` : '0%',
                          background: getGradient(index),
                          borderRadius: '999px',
                          transition: 'width 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
                          transitionDelay: `${(index * 0.1) + (i * 0.05)}s`,
                          position: 'relative',
                          boxShadow: `0 0 15px ${index % 2 === 0 ? 'rgba(0, 240, 255, 0.3)' : 'rgba(176, 38, 255, 0.3)'}`
                        }}>
                          {/* Shimmer overlay */}
                          <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                            animation: 'shimmer 2.5s infinite linear',
                          }}></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
