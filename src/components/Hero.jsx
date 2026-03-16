import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const Hero = () => {
  return (
    <section id="home" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '6rem' // Account for navbar
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '4rem',
        flexWrap: 'wrap-reverse'
      }}>
        {/* Left Column: Text */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          maxWidth: '650px',
          position: 'relative',
          zIndex: 1,
          flex: '1 1 400px'
        }}>
          {/* Decorative element */}
          <div className="animate-fade-in delay-100" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            borderRadius: '9999px',
            marginBottom: '2rem',
            fontSize: '0.9rem',
            color: 'var(--accent-cyan)'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></span>
            Available for new opportunities
          </div>

          <h1 className="heading-primary animate-slide-up delay-200">
            Hi, I'm <br />
            <span className="text-gradient animate-float" style={{ display: 'inline-block' }}>{personalInfo.name}</span>
          </h1>
          
          <h2 className="animate-slide-up delay-300" style={{
            fontSize: 'clamp(1.2rem, 3vw, 2rem)',
            fontWeight: 400,
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            lineHeight: 1.4
          }}>
            {personalInfo.title}
          </h2>
          
          <p className="animate-slide-up delay-400" style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            marginBottom: '3rem',
            maxWidth: '600px',
            lineHeight: 1.8
          }}>
            I engineer scalable backend systems, integrate intelligent AI features, and design user-friendly web platforms that deliver exceptional digital experiences.
          </p>
          
          <div className="animate-slide-up delay-500" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary" style={{
              background: 'var(--accent-gradient)',
              color: '#fff',
              border: 'none',
              fontWeight: 600
            }}>
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me <Mail size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="animate-fade-in delay-600" style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            marginTop: '4rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--glass-border)',
            width: '100%',
            maxWidth: '300px'
          }}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
              <Github size={24} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} onMouseEnter={(e) => e.target.style.color = '#0077b5'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${personalInfo.email}`} style={{ color: 'var(--text-secondary)' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
              <Mail size={24} />
            </a>
          </div>
        </div>

        {/* Right Column: Profile Image */}
        <div className="animate-fade-in delay-300" style={{
          position: 'relative',
          flex: '1 1 300px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1
        }}>
          { personalInfo.profileImage && (
            <div className="animate-float" style={{ animationDuration: '8s' }}>
              <div style={{
                  width: 'min(350px, 80vw)',
                  height: 'min(350px, 80vw)',
                  borderRadius: '50%',
                  padding: '8px',
                  background: 'var(--accent-gradient)',
                  boxShadow: '0 0 50px rgba(0, 240, 255, 0.3)'
              }}>
                <img src={personalInfo.profileImage} alt={personalInfo.name} style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%',
                    border: '6px solid var(--bg-color)'
                }} />
              </div>
            </div>
          )}
        </div>

        {/* Abstract background graphics */}
        <div style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(0,240,255,0.05) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          zIndex: 0,
          pointerEvents: 'none'
        }} className="animate-float"></div>
      </div>
    </section>
  );
};

export default Hero;
