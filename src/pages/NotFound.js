import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-page fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <div style={{ fontSize: '8rem', fontWeight: '800', marginBottom: '1rem' }}>
        <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </span>
      </div>
      
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
        Page Not Found
      </h2>
      
      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
        The page you're looking for doesn't exist or has been moved. Let's get you back on track!
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
        <Link 
          to="/" 
          style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          🏠 Go Home
        </Link>
        
        <button 
          onClick={() => window.history.back()}
          style={{
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            padding: '1rem 2rem',
            borderRadius: '8px',
            border: '2px solid var(--border-primary)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          ↩️ Go Back
        </button>
      </div>

      <div className="demo-component" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>💡 Quick Links</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <Link to="/components" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>Components</Link>
          <Link to="/events" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>Events</Link>
          <Link to="/forms" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>Forms</Link>
          <Link to="/routing" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>Routing</Link>
          <Link to="/memo" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>React.memo</Link>
          <Link to="/registration" style={{ color: 'var(--primary-light)', textDecoration: 'none' }}>Forms Demo</Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;