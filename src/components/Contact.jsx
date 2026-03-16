import React from 'react';
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { personalInfo } from '../data';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="heading-secondary">Get In Touch</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          marginTop: '3rem'
        }}>
          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Let's build something <br/> <span className="text-gradient">amazing together.</span>
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '1rem' }}>
              I'm currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Email</h4>
                  <a href={`mailto:${personalInfo.email}`} style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '1.1rem' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-cyan)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', background: 'rgba(176, 38, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-purple)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Location</h4>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '1.1rem' }}>{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Expanded Socials */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', padding: 0, borderRadius: '50%' }}>
                <Github size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', padding: 0, borderRadius: '50%' }}>
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form Placeholder (can be made functional later with a service like formspree) */}
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your Name</label>
                <input type="text" id="name" style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                placeholder="John Doe" />
              </div>

              <div>
                <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
                <input type="email" id="email" style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Message</label>
                <textarea id="message" rows="4" style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'border-color 0.3s',
                  resize: 'none'
                }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                placeholder="Hello Akshay, I'd like to work with you on..."></textarea>
              </div>

              <button className="btn btn-primary" style={{
                marginTop: '1rem',
                width: '100%',
                background: 'var(--accent-gradient)',
                color: '#fff',
                border: 'none',
                padding: '1rem',
                fontSize: '1.1rem',
                fontWeight: 600
              }} onClick={(e) => {
                e.preventDefault();
                alert('This is a placeholder form! Please reach out directly via email to run.');
              }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
