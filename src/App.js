import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './styles/App.css';

// Import pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Import all sections - use correct section filenames
import ComponentsSection from './Components/ComponentsSection/ComponentsSection';
import EventsSection from './Components/EventsSection/EventsSection';
import FormsSection from './Components/FormsSection/FormsSection';
import RoutingSection from './Components/RoutingSection/RoutingSection';
import RegistrationForms from './Components/RegistrationForms/RegistrationForms';
import MemoSection from './Components/MemoSection/MemoSection'; 

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'components', name: '1. Components', component: ComponentsSection },
    { id: 'events', name: '2. Events', component: EventsSection },
    { id: 'forms', name: '3. Forms Handling', component: FormsSection },
    { id: 'routing', name: '4. Routing', component: RoutingSection },
    { id: 'memo', name: '5. React.memo', component: MemoSection },
    { id: 'registration', name: 'Registration Forms', component: RegistrationForms }
  ];

  const filteredSections = sections.filter(section => 
    section.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderActiveSection = () => {
    if (activeSection === 'home') return <Home />;
    if (activeSection === 'about') return <About />;
    if (activeSection === 'contact') return <Contact />;
    
    const section = sections.find(s => s.id === activeSection);
    if (section) {
      const SectionComponent = section.component;
      return <SectionComponent />;
    }
    
    return <NotFound />;
  };

  return (
    <Router>
      <div className="app">
        {/* Stunning Header */}
        <header className="app-header fade-in">
          <h1>React Assignment Solutions</h1>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </header>

        {/* Modern Navigation */}
        <nav className="main-nav">
          <Link 
            to="/" 
            onClick={() => setActiveSection('home')}
            className={activeSection === 'home' ? 'active' : ''}
          >
            🏠 Home
          </Link>
          <Link 
            to="/about" 
            onClick={() => setActiveSection('about')}
            className={activeSection === 'about' ? 'active' : ''}
          >
            ℹ️ About
          </Link>
          <Link 
            to="/contact" 
            onClick={() => setActiveSection('contact')}
            className={activeSection === 'contact' ? 'active' : ''}
          >
            📞 Contact
          </Link>
          
          {filteredSections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`nav-btn ${activeSection === section.id ? 'active' : ''}`}
            >
              {section.name}
            </button>
          ))}
        </nav>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={renderActiveSection()} />
            <Route path="/about" element={renderActiveSection()} />
            <Route path="/contact" element={renderActiveSection()} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;