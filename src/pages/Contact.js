import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const developers = [
    {
      name: "MURERWA Rollette",
      role: "Frontend Developer & React Specialist",
      image: "/images/1.jpg",
      email: "murerwa.rollette@example.com",
      phone: "+250 78X XXX XXX",
      github: "https://github.com/murerwarollette",
      linkedin: "https://linkedin.com/in/murerwarollette",
      location: "Kigali, Rwanda",
      bio: "Specialized in React.js, modern JavaScript, and creating beautiful user interfaces. Passionate about performance optimization and clean code."
    },
    {
      name: "SHEMA Fiston",
      role: "Full Stack Developer & Problem Solver",
      image: "/images/shema.png", 
      email: "shema.fiston@example.com",
      phone: "+250 798603694",
      github: "https://github.com/shemafiston",
      linkedin: "https://linkedin.com/in/shemafiston",
      location: "Kigali, Rwanda",
      bio: "Expert in full-stack development with React and Node.js. Loves solving complex problems and building scalable applications."
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleSocialClick = (platform, url) => {
    // In a real app, this would open the actual social link
    alert(`This would open ${platform}: ${url}\n\nIn a real application, this would navigate to our actual ${platform} profile.`);
  };

  // Image component with error handling
  const DeveloperImage = ({ src, alt, name }) => {
    const [imgError, setImgError] = React.useState(false);

    if (imgError) {
      return (
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: 'var(--gradient-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          border: '3px solid var(--border-glow)',
          boxShadow: 'var(--shadow-glow)',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {name.split(' ').map(n => n[0]).join('')}
        </div>
      );
    }

    return (
      <img 
        src={src} 
        alt={alt}
        onError={() => setImgError(true)}
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '3px solid var(--border-glow)',
          boxShadow: 'var(--shadow-glow)'
        }}
      />
    );
  };

  return (
    <div className="contact-page fade-in">
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>Get In Touch</h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--text-secondary)', 
          maxWidth: '700px', 
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Have questions about React, this project, or want to collaborate? 
          We'd love to hear from you! Reach out to either of us directly.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
        gap: '3rem',
        maxWidth: '1200px', 
        margin: '0 auto'
      }}>
        {/* Contact Form */}
        <div className="demo-component" style={{ padding: '2rem' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>💬 Send us a Message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'var(--bg-secondary)',
                  border: '2px solid var(--border-primary)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                placeholder="Enter your full name"
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'var(--bg-secondary)',
                  border: '2px solid var(--border-primary)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'var(--bg-secondary)',
                  border: '2px solid var(--border-primary)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                placeholder="What is this regarding?"
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-primary)', fontWeight: '500' }}>
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: 'var(--bg-secondary)',
                  border: '2px solid var(--border-primary)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit'
                }}
                placeholder="Tell us about your project or question..."
              />
            </div>
            
            <button 
              type="submit"
              style={{
                background: 'var(--gradient-primary)',
                color: 'white',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = 'var(--shadow-glow)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              📧 Send Message
            </button>
          </form>
        </div>

        {/* Developers Contact Information */}
        <div>
          <h3 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
            👥 Contact Us Directly
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {developers.map((dev, index) => (
              <div key={index} className="demo-component" style={{
                padding: '1.5rem',
                background: 'var(--gradient-card)',
                border: '2px solid var(--border-primary)',
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <DeveloperImage 
                    src={dev.image}
                    alt={`Portrait of ${dev.name}`}
                    name={dev.name}
                  />
                  
                  <div style={{ flex: 1 }}>
                    <h4 style={{ 
                      color: 'var(--primary-light)', 
                      margin: '0 0 0.25rem 0',
                      fontSize: '1.2rem'
                    }}>
                      {dev.name}
                    </h4>
                    <p style={{ 
                      color: 'var(--secondary)', 
                      margin: '0 0 0.5rem 0',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}>
                      {dev.role}
                    </p>
                    <p style={{ 
                      color: 'var(--text-secondary)', 
                      margin: 0,
                      fontSize: '0.85rem',
                      lineHeight: '1.4'
                    }}>
                      {dev.bio}
                    </p>
                  </div>
                </div>

                {/* Contact Details */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '0.75rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>📧</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {dev.email}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>📱</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {dev.phone}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>📍</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {dev.location}
                    </span>
                  </div>
                </div>

                {/* Social Links */}
                <div style={{ 
                  display: 'flex', 
                  gap: '0.75rem',
                  justifyContent: 'center'
                }}>
                  <button 
                    onClick={() => handleSocialClick('GitHub', dev.github)}
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-primary)',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.3s ease',
                      flex: 1
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'var(--primary)';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'var(--bg-secondary)';
                      e.target.style.color = 'var(--text-primary)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <span>🐙</span> GitHub
                  </button>
                  
                  <button 
                    onClick={() => handleSocialClick('LinkedIn', dev.linkedin)}
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-primary)',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.3s ease',
                      flex: 1
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#0077b5';
                      e.target.style.color = 'white';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'var(--bg-secondary)';
                      e.target.style.color = 'var(--text-primary)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    <span>💼</span> LinkedIn
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Contact Info */}
          <div className="demo-component" style={{
            padding: '1.5rem',
            background: 'var(--bg-tertiary)',
            borderRadius: '12px',
            border: '2px solid var(--border-primary)',
            marginTop: '1.5rem'
          }}>
            <h4 style={{ 
              color: 'var(--primary-light)', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              ⚡ Quick Response
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ 
                  background: 'var(--success)', 
                  color: 'white',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>✓</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Typically respond within 24 hours
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ 
                  background: 'var(--warning)', 
                  color: 'white',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>💬</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Available for React.js consultations
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ 
                  background: 'var(--primary)', 
                  color: 'white',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem'
                }}>🤝</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Open for collaboration projects
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collaboration Section */}
      <div className="explanation" style={{ marginTop: '4rem' }}>
        <h4>🚀 Let's Build Something Amazing Together</h4>
        <p>Whether you're a student learning React, a developer looking to collaborate, or a company seeking React expertise, we're here to help. Our combined experience in frontend and full-stack development makes us the perfect partners for your next project.</p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1.5rem',
          marginTop: '1.5rem'
        }}>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚛️</div>
            <h5 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>React Development</h5>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Custom React applications, component libraries, and performance optimization
            </p>
          </div>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
            <h5 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}>UI/UX Design</h5>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Beautiful, responsive interfaces with modern design principles
            </p>
          </div>
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔧</div>
            <h5 style={{ color: 'var(--warning)', marginBottom: '0.5rem' }}>Consultation</h5>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Code reviews, architecture planning, and React best practices
            </p>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '3rem',
        padding: '2rem',
        background: 'var(--gradient-primary)',
        borderRadius: '15px',
        color: 'white'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>Ready to Start Your Next Project?</h3>
        <p style={{ marginBottom: '2rem', opacity: '0.9' }}>
          Get in touch with us today and let's discuss how we can help bring your ideas to life!
        </p>
        <button 
          onClick={() => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            background: 'white',
            color: 'var(--primary)',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(255,255,255,0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          📧 Send us a Message
        </button>
      </div>
    </div>
  );
};

export default Contact;