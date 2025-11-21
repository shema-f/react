import React, { useState } from 'react';
import './EventsSection.css';

const EventsSection = () => {
  const [showDemo, setShowDemo] = useState({});

  const toggleDemo = (questionId) => {
    setShowDemo(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Question 6: Toggle Button
  const ToggleButton = () => {
    const [isOn, setIsOn] = useState(false);
    
    return (
      <button 
        onClick={() => setIsOn(!isOn)}
        style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: isOn ? '#28a745' : '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 'bold'
        }}
      >
        {isOn ? 'ON' : 'OFF'}
      </button>
    );
  };

  // Question 7: Counter Component
  const Counter = () => {
    const [count, setCount] = useState(0);
    
    return (
      <div style={{ textAlign: 'center' }}>
        <h3>Count: {count}</h3>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
          <button 
            onClick={() => setCount(count - 1)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Decrement
          </button>
          <button 
            onClick={() => setCount(count + 1)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Increment
          </button>
          <button 
            onClick={() => setCount(0)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007acc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Reset
          </button>
        </div>
      </div>
    );
  };

  // Question 8: Hover Color Change
  const HoverDiv = () => {
    const [backgroundColor, setBackgroundColor] = useState('#252526');
    
    return (
      <div
        style={{
          width: '200px',
          height: '100px',
          backgroundColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          border: '2px solid #3e3e42',
          transition: 'background-color 0.3s ease',
          cursor: 'pointer'
        }}
        onMouseEnter={() => setBackgroundColor('#007acc')}
        onMouseLeave={() => setBackgroundColor('#252526')}
      >
        Hover over me!
      </div>
    );
  };

  // Question 9: Form with Console Log
  const ConsoleForm = () => {
    const [input, setInput] = useState('');
    
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('User input:', input);
      alert(`Check console for: "${input}"`);
      setInput('');
    };
    
    return (
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter something..."
          style={{
            padding: '0.5rem',
            border: '1px solid #3e3e42',
            borderRadius: '4px',
            backgroundColor: '#1e1e1e',
            color: '#d4d4d4',
            minWidth: '200px'
          }}
        />
        <button 
          type="submit"
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Submit
        </button>
      </form>
    );
  };

  // Question 10: Dropdown Menu
  const DropdownMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const options = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];
    
    return (
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#2d2d30',
            color: '#d4d4d4',
            border: '1px solid #3e3e42',
            borderRadius: '4px',
            cursor: 'pointer',
            minWidth: '150px'
          }}
        >
          Select Option ▾
        </button>
        
        {isOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: '#2d2d30',
            border: '1px solid #3e3e42',
            borderRadius: '4px',
            marginTop: '0.25rem',
            zIndex: 1000
          }}>
            {options.map((option, index) => (
              <div
                key={index}
                onClick={() => {
                  console.log('Selected:', option);
                  setIsOpen(false);
                }}
                style={{
                  padding: '0.5rem 1rem',
                  cursor: 'pointer',
                  borderBottom: index < options.length - 1 ? '1px solid #3e3e42' : 'none'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#3e3e42'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const Question = ({ number, title, description, children, code }) => (
    <div className="question">
      <div className="question-header">
        <h3 className="question-title">{title}</h3>
        <span className="question-number">Q{number}</span>
      </div>
      <p className="question-description">{description}</p>
      
      <div className="code-container">
        <div className="code-header">
          <span className="code-title">Solution Code</span>
          <button 
            className="demo-toggle"
            onClick={() => toggleDemo(number)}
          >
            {showDemo[number] ? 'Hide Demo' : 'Show Demo'}
          </button>
        </div>
        <div className="code-content">
          <pre className="code-editor">{code}</pre>
          {showDemo[number] && (
            <div className="live-demo">
              <div className="demo-title">Live Demo</div>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="events-container">
      <h2>2. Events</h2>
      
      <Question
        number={6}
        title="Toggle ON/OFF Button"
        description="Create a button that toggles between 'ON' and 'OFF' states when clicked."
        code={`const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <button 
      onClick={() => setIsOn(!isOn)}
      style={{
        backgroundColor: isOn ? '#28a745' : '#dc3545'
      }}
    >
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
};`}
      >
        <div className="demo-component">
          <ToggleButton />
        </div>
      </Question>

      <Question
        number={7}
        title="Counter with Increment/Decrement"
        description="Build a counter component with increment and decrement buttons."
        code={`const Counter = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};`}
      >
        <div className="demo-component">
          <Counter />
        </div>
      </Question>

      <Question
        number={8}
        title="Hover Background Color Change"
        description="Create a component that changes the background color of a div when hovered over."
        code={`const HoverDiv = () => {
  const [backgroundColor, setBackgroundColor] = useState('#252526');
  
  return (
    <div
      style={{ backgroundColor }}
      onMouseEnter={() => setBackgroundColor('#007acc')}
      onMouseLeave={() => setBackgroundColor('#252526')}
    >
      Hover over me!
    </div>
  );
};`}
      >
        <div className="demo-component">
          <HoverDiv />
        </div>
      </Question>

      <Question
        number={9}
        title="Form with Console Log"
        description="Build a form that logs the user's input to the console when the form is submitted."
        code={`const ConsoleForm = () => {
  const [input, setInput] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('User input:', input);
    setInput('');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter something..."
      />
      <button type="submit">Submit</button>
    </form>
  );
};`}
      >
        <div className="demo-component">
          <ConsoleForm />
        </div>
      </Question>

      <Question
        number={10}
        title="Dropdown Menu"
        description="Create a dropdown menu component that shows and hides options when clicked."
        code={`const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const options = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];
  
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setIsOpen(!isOpen)}>
        Select Option ▾
      </button>
      
      {isOpen && (
        <div style={{ position: 'absolute', top: '100%' }}>
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => {
                console.log('Selected:', option);
                setIsOpen(false);
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};`}
      >
        <div className="demo-component">
          <DropdownMenu />
        </div>
      </Question>

      <div className="explanation">
        <h4>Event Handling in React:</h4>
        <p><strong>Synthetic Events:</strong> React uses synthetic events that work across different browsers.</p>
        <p><strong>Event Handlers:</strong> Functions that are called when events occur (onClick, onChange, onSubmit, etc.).</p>
        <p><strong>State Updates:</strong> Events often trigger state updates which cause re-renders.</p>
        <p><strong>Prevent Default:</strong> Use e.preventDefault() to prevent default browser behavior.</p>
        <p><strong>Event Bubbling:</strong> Events bubble up through the DOM tree unless stopped with e.stopPropagation().</p>
      </div>
    </div>
  );
};

export default EventsSection;