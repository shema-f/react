import React from 'react';

const About = () => {
  const developers = [
    {
      name: "MURERWA Rollette",
      role: "Frontend Developer & React Specialist",
      image: "/images/1.jpg",
      bio: "Passionate about creating beautiful and performant user interfaces. Loves React, JavaScript, and modern web development. Dedicated to building intuitive and engaging user experiences.",
      skills: ["React", "JavaScript", "CSS3", "UI/UX", "Frontend", "Web Development"],
      contributions: [
        "Component Architecture & Design",
        "User Interface Implementation", 
        "State Management",
        "Performance Optimization",
        "Code Structure & Best Practices"
      ],
      github: "https://github.com/murerwarollette",
      linkedin: "https://linkedin.com/in/murerwarollette",
      email: "murerwa.rollette@example.com"
    },
    {
      name: "SHEMA Fiston",
      role: "Full Stack Developer & Problem Solver", 
      image: "/images/shema.png",
      bio: "Enjoys solving complex problems and building scalable applications. Expert in React ecosystem and full-stack development. Passionate about clean code and innovative solutions.",
      skills: ["React", "Node.js", "JavaScript", "Database Design", "API Development", "Problem Solving"],
      contributions: [
        "Application Architecture",
        "Routing & Navigation System",
        "Forms & Validation Logic", 
        "Backend Integration",
        "Project Planning & Execution"
      ],
      github: "https://github.com/shemafiston",
      linkedin: "https://linkedin.com/in/shemafiston",
      email: "shema.fiston@example.com"
    }
  ];

  const projectStats = [
    { number: "30", label: "React Questions", icon: "❓" },
    { number: "6", label: "Comprehensive Sections", icon: "📚" },
    { number: "1000+", label: "Lines of Code", icon: "💻" },
    { number: "2", label: "Amazing Developers", icon: "👥" }
  ];

  const handleSocialClick = (url) => {
    alert(`This would open: ${url}\n\nIn a real application, this would navigate to the actual social profile.`);
  };

  // Image component with error handling
  const DeveloperImage = ({ src, alt, name }) => {
    const [imgError, setImgError] = React.useState(false);

    if (imgError) {
      return (
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'var(--gradient-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          border: '4px solid var(--border-glow)',
          boxShadow: 'var(--shadow-glow)',
          margin: '0 auto 1.5rem',
          color: 'white'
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
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '4px solid var(--border-glow)',
          boxShadow: 'var(--shadow-glow)',
          margin: '0 auto 1.5rem',
          display: 'block'
        }}
      />
    );
  };

  return (
    <div className="about-page fade-in">
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1>About The Developers</h1>
        <p style={{ 
          fontSize: '1.3rem', 
          color: 'var(--text-secondary)', 
          maxWidth: '800px', 
          margin: '0 auto 2rem',
          lineHeight: '1.6'
        }}>
          Meet MURERWA Rollette and SHEMA Fiston - the talented developers behind this comprehensive React learning platform. 
          Together, they've created an exceptional resource for mastering React.js.
        </p>
      </div>

      {/* Developers Section */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        {developers.map((dev, index) => (
          <div key={index} className="demo-component" style={{
            textAlign: 'center',
            padding: '2.5rem 2rem',
            background: 'var(--gradient-card)',
            border: '2px solid var(--border-primary)',
            borderRadius: '20px',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background decoration */}
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '150px',
              height: '150px',
              background: 'var(--gradient-primary)',
              borderRadius: '50%',
              opacity: '0.1'
            }}></div>

            {/* Developer Image */}
            <DeveloperImage 
              src={dev.image}
              alt={`Portrait of ${dev.name}`}
              name={dev.name}
            />

            {/* Developer Info */}
            <h3 style={{ 
              color: 'var(--primary-light)', 
              marginBottom: '0.5rem',
              fontSize: '1.6rem'
            }}>
              {dev.name}
            </h3>
            
            <p style={{ 
              color: 'var(--secondary)', 
              fontWeight: '600',
              marginBottom: '1rem',
              fontSize: '1.1rem'
            }}>
              {dev.role}
            </p>

            <p style={{ 
              color: 'var(--text-secondary)', 
              marginBottom: '1.5rem',
              lineHeight: '1.6',
              fontSize: '0.95rem'
            }}>
              {dev.bio}
            </p>

            {/* Skills */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ 
                color: 'var(--text-primary)', 
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <span>🛠</span> Technical Skills
              </h4>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.5rem', 
                justifyContent: 'center' 
              }}>
                {dev.skills.map((skill, idx) => (
                  <span key={idx} style={{
                    background: 'var(--primary)',
                    color: 'white',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    transition: 'all 0.3s ease'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Contributions */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ 
                color: 'var(--text-primary)', 
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}>
                <span>🎯</span> Project Contributions
              </h4>
              <ul style={{ 
                textAlign: 'left', 
                padding: '0',
                listStyle: 'none'
              }}>
                {dev.contributions.map((contribution, idx) => (
                  <li key={idx} style={{
                    padding: '0.75rem 0',
                    borderBottom: idx < dev.contributions.length - 1 ? '1px solid var(--border-primary)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '0.9rem'
                  }}>
                    <span style={{ 
                      color: 'var(--success)',
                      fontSize: '1.1rem'
                    }}>✓</span>
                    {contribution}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <button 
                onClick={() => handleSocialClick(dev.github)}
                style={{
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  border: '2px solid var(--border-primary)',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = 'var(--shadow-sm)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>🐙</span> GitHub
              </button>
              <button 
                onClick={() => handleSocialClick(dev.linkedin)}
                style={{
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease'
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
                <span style={{ fontSize: '1.1rem' }}>💼</span> LinkedIn
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Collaborative Message */}
      <div className="demo-component" style={{
        textAlign: 'center',
        padding: '3rem 2rem',
        background: 'var(--gradient-secondary)',
        borderRadius: '20px',
        marginBottom: '3rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          fontSize: '8rem',
          opacity: '0.1',
          transform: 'rotate(15deg)'
        }}>
          ⚛️
        </div>
        
        <h2 style={{ 
          color: 'white', 
          marginBottom: '1.5rem',
          fontSize: '2.2rem'
        }}>
          🚀 Our Collaborative Mission
        </h2>
        
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          fontSize: '1.2rem',
          lineHeight: '1.7',
          maxWidth: '800px',
          margin: '0 auto 2rem'
        }}>
          "Together, we've built this comprehensive React learning platform to help students and developers 
          master modern web development. Our combined expertise in frontend and full-stack development 
          ensures that every aspect of React is covered with practical, real-world examples."
        </p>
        
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '1rem',
          background: 'rgba(255, 255, 255, 0.2)',
          padding: '1rem 2rem',
          borderRadius: '50px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}>
          <span style={{ fontSize: '1.5rem' }}>🤝</span>
          <span style={{ 
            color: 'white', 
            fontWeight: '600',
            fontSize: '1.1rem'
          }}>
            MURERWA Rollette & SHEMA Fiston - Building Together
          </span>
        </div>
      </div>

      {/* Project Statistics */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        {projectStats.map((stat, index) => (
          <div key={index} className="demo-component" style={{
            textAlign: 'center',
            padding: '2rem 1rem',
            background: 'var(--bg-tertiary)',
            borderRadius: '15px',
            border: '2px solid var(--border-primary)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              fontSize: '1.5rem',
              opacity: '0.3'
            }}>
              {stat.icon}
            </div>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '0.5rem'
            }}>
              {stat.number}
            </div>
            <div style={{
              color: 'var(--text-secondary)',
              fontWeight: '600',
              fontSize: '1rem'
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Project Highlights */}
      <div className="explanation">
        <h4>🎯 Project Achievements</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem',
          marginTop: '1.5rem'
        }}>
          <div>
            <h5 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>📚 Learning Resources</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                '30 Practical React Questions',
                'Interactive Code Examples',
                'Live Demo Components',
                'Comprehensive Explanations',
                'Real-world Use Cases',
                'Performance Optimization Tips'
              ].map((item, idx) => (
                <li key={idx} style={{ 
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--border-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ color: 'var(--success)' }}>📖</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 style={{ color: 'var(--secondary)', marginBottom: '1rem' }}>⚡ Technical Features</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[
                'Modern React Hooks',
                'Responsive Design',
                'React Router Integration',
                'Form Handling & Validation',
                'State Management',
                'Performance Optimization'
              ].map((item, idx) => (
                <li key={idx} style={{ 
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--border-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{ color: 'var(--warning)' }}>⚡</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Final Message */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '3rem',
        padding: '2rem',
        background: 'rgba(99, 102, 241, 0.1)',
        borderRadius: '15px',
        border: '1px solid var(--border-primary)'
      }}>
        <p style={{ 
          color: 'var(--text-secondary)',
          fontStyle: 'italic',
          fontSize: '1.1rem',
          margin: '0 0 1rem 0'
        }}>
          "Great things in business are never done by one person. They're done by a team of people."
        </p>
        <p style={{ 
          color: 'var(--primary-light)',
          fontWeight: '600',
          fontSize: '1.1rem'
        }}>
          - MURERWA Rollette & SHEMA Fiston
        </p>
      </div>
    </div>
  );
};

export default About;