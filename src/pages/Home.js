import React from 'react';

const Home = () => {
  return (
    <div className="home-page fade-in">
      <div className="floating" style={{ marginBottom: '3rem' }}>
        <h1>🚀 React Assignment Mastery</h1>
        <p style={{ fontSize: '1.3rem', color: '#cbd5e1' }}>
          Comprehensive solutions to 30 React.js questions with interactive demos
        </p>
      </div>

      <div className="form-grid">
        <div className="demo-component slide-in-left" style={{ animationDelay: '0.1s' }}>
          <h3 style={{ color: '#6366f1', marginBottom: '1rem' }}>🎯 What You'll Learn</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #3730a3' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              React Components & Props
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #3730a3' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              Event Handling & State Management
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #3730a3' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              Forms & Validation
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #3730a3' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              React Router & Navigation
            </li>
            <li style={{ padding: '0.75rem 0', borderBottom: '1px solid #3730a3' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              Performance Optimization
            </li>
            <li style={{ padding: '0.75rem 0' }}>
              <span style={{ color: '#06d6a0', marginRight: '0.5rem' }}>✓</span>
              Real-world Registration Forms
            </li>
          </ul>
        </div>

        <div className="demo-component slide-in-left" style={{ animationDelay: '0.2s' }}>
          <h3 style={{ color: '#f59e0b', marginBottom: '1rem' }}>🎮 How to Use This App</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{ 
                background: '#6366f1', 
                color: 'white', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '0.8rem',
                flexShrink: 0
              }}>1</span>
              <div>
                <strong>Browse Sections</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: '#cbd5e1', fontSize: '0.9rem' }}>
                  Use the navigation bar to explore different React concepts
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{ 
                background: '#06d6a0', 
                color: 'white', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '0.8rem',
                flexShrink: 0
              }}>2</span>
              <div>
                <strong>View Solutions</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: '#cbd5e1', fontSize: '0.9rem' }}>
                  Study the code examples with VS Code-style syntax highlighting
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{ 
                background: '#f59e0b', 
                color: 'white', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '0.8rem',
                flexShrink: 0
              }}>3</span>
              <div>
                <strong>Try Live Demos</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: '#cbd5e1', fontSize: '0.9rem' }}>
                  Click "Show Demo" to interact with working examples
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{ 
                background: '#8b5cf6', 
                color: 'white', 
                borderRadius: '50%', 
                width: '24px', 
                height: '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '0.8rem',
                flexShrink: 0
              }}>4</span>
              <div>
                <strong>Search & Filter</strong>
                <p style={{ margin: '0.25rem 0 0 0', color: '#cbd5e1', fontSize: '0.9rem' }}>
                  Use the search bar to find specific questions quickly
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="explanation" style={{ marginTop: '3rem' }}>
        <h4>🌟 Perfect for Students & Developers</h4>
        <p>This application is designed to help you master React.js fundamentals through practical examples and interactive learning. Whether you're preparing for exams, interviews, or building real-world projects, these solutions provide the foundation you need.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
            <strong>Interactive</strong>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>Live demos for every concept</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
            <strong>Comprehensive</strong>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>30 questions covering all basics</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💡</div>
            <strong>Educational</strong>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>Clear explanations & best practices</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🚀</div>
            <strong>Modern</strong>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>Latest React patterns & hooks</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;